import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetGasPriceSchema } from '../components'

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

export const getGasPriceHandler = new Hono().post(
  '/getGasPrice',
  describeRoute({
    deprecated: false,
    description: 'Returns the current gas price in GWEI.',
    operationId: 'getGasPrice',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: { gasprice: 70, ok: true },
            schema: resolver(toStandardSchemaV1(GetGasPriceSchema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'getGasPrice',
    tags: ['Info Requests'],
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        authorization: Type.String({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
