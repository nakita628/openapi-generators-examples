import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DescribeIndexStatsRequestSchema, DescribeIndexStatsResponseSchema } from '../components'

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

export const describeIndexStatsHandler = new Hono().post(
  '/describe_index_stats',
  describeRoute({
    description:
      "The `DescribeIndexStats` operation returns statistics about the index's contents, including the vector count per namespace and the number of dimensions.",
    operationId: 'DescribeIndexStats',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DescribeIndexStatsResponseSchema)),
          },
        },
        description: 'A successful response',
      },
    },
    summary: 'Describe Index Stats',
    tags: ['Vector Operations'],
  }),
  validator('json', toStandardSchemaV1(DescribeIndexStatsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
