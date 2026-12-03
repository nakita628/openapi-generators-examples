import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DescribeIndexStatsRequestSchema, DescribeIndexStatsResponseSchema } from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(DescribeIndexStatsResponseSchema)),
          },
        },
        description: 'A successful response',
      },
    },
    summary: 'Describe Index Stats',
    tags: ['Vector Operations'],
  }),
  validator('json', Schema.toStandardSchemaV1(DescribeIndexStatsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
