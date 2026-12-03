import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetBlockSchema, GetBlockRequestSchema } from '../components'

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

export const getBlockHandler = new Hono().post(
  '/getBlock',
  describeRoute({
    deprecated: false,
    description: 'Returns information of an ethereum block with or without transactions',
    operationId: 'getBlock',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              block_number: '5000000',
              difficulty: '2546613975853490',
              gas_limit: '8000029',
              gas_used: '7994053',
              hash: '0x7d5a4369273c723454ac137f48a4f142b097aa2779464e6505f1b1c5e37b5382',
              miner: '0xb2930B35844a230f00E51431aCAe96Fe543a0347',
              ok: true,
              parent_hash: '0xcae4df80f5862e4321690857eded0d8a40136dafb8155453920bade5bd0c46c0',
              size_in_bytes: '24017',
              time_stamp: '2018-01-30 14:41:33',
              transactions_count: '109',
            },
            schema: resolver(toStandardSchemaV1(GetBlockSchema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'getBlock',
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
  validator('json', toStandardSchemaV1(GetBlockRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
