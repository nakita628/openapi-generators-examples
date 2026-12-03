import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetExchangeRateSchema, GetExchangeRateRequestSchema } from '../components'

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

export const getExchangeRateHandler = new Hono().post(
  '/getExchangeRate',
  describeRoute({
    deprecated: false,
    description: 'Returns the current Ethereum price in Euro or US Dollar.',
    operationId: 'getExchangeRate',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: { currency: 'eur', ok: true, rate: 321.2 },
            schema: resolver(toStandardSchemaV1(GetExchangeRateSchema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'getExchangeRate',
    tags: ['Info Requests'],
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        authorization: Type.String({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(GetExchangeRateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
