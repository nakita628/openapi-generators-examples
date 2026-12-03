import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErreurSchema, LISTENOIREReponseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const setlistenoireHandler = new Hono().post(
  '/setlistenoire',
  describeRoute({
    description:
      "Ajoute un numero en liste noire. Une fois ajouté, les requêtes d'envoi de SMS marketing vers ce numéro seront refusées.",
    operationId: 'setListeNoire',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(LISTENOIREReponseSchema)) },
        },
        description: 'Successful response',
      },
      '400': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErreurSchema)) } },
        description: 'Erreur',
      },
    },
    summary: 'Ajoute un numero en liste noire',
    tags: ['setListeNoire'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({ keyid: Type.String(), setlisteNoire: Type.Literal('1'), num: Type.String() }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
