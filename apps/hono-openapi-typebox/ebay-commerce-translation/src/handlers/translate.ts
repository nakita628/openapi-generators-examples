import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, TranslateRequestSchema, TranslateResponseSchema } from '../components'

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

export const translateHandler = new Hono().post(
  '/translate',
  describeRoute({
    description: 'Translates input text inot a given language.',
    operationId: 'translate',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TranslateResponseSchema)) },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(Type.Object({ errors: Type.Optional(Type.Array(ErrorSchema)) })),
            ),
          },
        },
        description: 'Bad Request',
      },
      '500': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(Type.Object({ errors: Type.Optional(Type.Array(ErrorSchema)) })),
            ),
          },
        },
        description: 'Internal Server Error',
      },
    },
    security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope'] }],
    tags: ['language'],
  }),
  validator('json', toStandardSchemaV1(TranslateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
