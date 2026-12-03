import { Elysia } from 'elysia'
import {
  DescribeIndexStatsRequestSchema,
  DescribeIndexStatsResponseSchema,
  IndexNamespaceStatsSchema,
  VectorDimensionalitySchema,
  VectorFilterSchema,
} from '../../components/schemas'
import { DescribeIndexStatsModel } from './model'

export const describeIndexStats = new Elysia()
  .model({
    DescribeIndexStatsRequest: DescribeIndexStatsRequestSchema,
    DescribeIndexStatsResponse: DescribeIndexStatsResponseSchema,
    IndexNamespaceStats: IndexNamespaceStatsSchema,
    VectorDimensionality: VectorDimensionalitySchema,
    VectorFilter: VectorFilterSchema,
  })
  .post('/describe_index_stats', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DescribeIndexStatsRequest',
    response: { 200: 'DescribeIndexStatsResponse' },
    detail: {
      tags: ['Vector Operations'],
      summary: 'Describe Index Stats',
      description:
        "The `DescribeIndexStats` operation returns statistics about the index's contents, including the vector count per namespace and the number of dimensions.",
      operationId: 'DescribeIndexStats',
    },
  })
