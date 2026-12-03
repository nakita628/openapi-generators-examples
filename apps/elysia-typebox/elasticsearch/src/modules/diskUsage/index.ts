import { Elysia } from 'elysia'
import { DiskUsageModel } from './model'

export const diskUsage = new Elysia().post('/:alias/_disk_usage', ({ params, query }) => { throw new Error('Not implemented') }, {
  params: DiskUsageModel.indicesDiskUsageParams,
  query: DiskUsageModel.indicesDiskUsageQuery,
  response: { 200: DiskUsageModel.indicesDiskUsageResponse200 },
  detail: {
    tags: ['indices'],
    summary: 'Analyze the index disk usage',
    description:
      'Analyze the disk usage of each field of an index or data stream.\nThis API might not support indices created in previous Elasticsearch versions.\nThe result of a small index can be inaccurate as some parts of an index might not be analyzed by the API.\n\nNOTE: The total size of fields of the analyzed shards of the index in the response is usually smaller than the index `store_size` value because some small metadata files are ignored and some parts of data files might not be scanned by the API.\nSince stored fields are stored together in a compressed format, the sizes of stored fields are also estimates and can be inaccurate.\nThe stored size of the `_id` field is likely underestimated while the `_source` field is overestimated.\n\nFor usage examples see the External documentation or refer to [Analyze the index disk usage example](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/index-disk-usage) for an example.',
    operationId: 'indices-disk-usage',
  },
})
