import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetLastBlockNumberSchema } from '../components'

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

export const getLastBlockNumberHandler = new Hono().post(
  '/getLastBlockNumber',
  describeRoute({
    deprecated: false,
    description: 'Returns the block number of the last mined ethereum block.',
    operationId: 'getLastBlockNumber',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: { blocknumber: 10892021, ok: true },
            schema: resolver(toStandardSchemaV1(GetLastBlockNumberSchema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'getLastBlockNumber',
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
