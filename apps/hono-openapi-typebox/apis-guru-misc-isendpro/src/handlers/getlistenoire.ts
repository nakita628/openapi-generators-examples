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

export const getlistenoireHandler = new Hono().post(
  '/getlistenoire',
  describeRoute({
    description: 'Retourne un fichier csv zippé contenant la liste noire',
    operationId: 'getListeNoire',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'Successful response',
      },
      '400': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErreurSchema)) } },
        description: 'Erreur',
      },
    },
    summary: 'Retourne le liste noire',
    tags: ['getListeNoire'],
  }),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ keyid: Type.String(), getListeNoire: Type.Literal('1') })),
  ),
  (c) => { throw new Error('Not implemented') },
)
