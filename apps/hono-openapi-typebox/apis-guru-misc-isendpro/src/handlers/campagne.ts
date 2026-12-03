import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErreurSchema } from '../components'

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

export const campagneHandler = new Hono().get(
  '/campagne',
  describeRoute({
    description:
      "Retourne les SMS envoyés sur une période donnée en fonction d'une date de début et d'une date de fin. \n\nLes dates sont au format YYYY-MM-DD hh:mm. \n\nLe fichier rapport de campagne est sous la forme d'un fichier zip + contenant un fichier csv contenant le détail des envois.\n",
    operationId: 'getCampagne',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
          file: { schema: resolver(toStandardSchemaV1(Type.String())) },
        },
        description: 'Successful response',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErreurSchema)) },
          file: { schema: resolver(toStandardSchemaV1(ErreurSchema)) },
        },
        description: 'Erreur',
      },
    },
    summary: 'Retourne les SMS envoyés sur une période donnée',
    tags: ['campagne'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        keyid: Type.String(),
        rapportCampagne: Type.Literal('1'),
        date_deb: Type.String(),
        date_fin: Type.String(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
