import { Elysia } from 'elysia'
import { BucketsModel } from './model'

export const buckets = new Elysia().get(
  '/buckets/:namespace/:repo/resolve/:path',
  ({ params, query, headers }) => { throw new Error('Not implemented') },
  {
    params: BucketsModel.getBucketsByNamespaceByRepoResolveByPathParams,
    query: BucketsModel.getBucketsByNamespaceByRepoResolveByPathQuery,
    headers: BucketsModel.getBucketsByNamespaceByRepoResolveByPathHeaders,
    response: {
      200: BucketsModel.getBucketsByNamespaceByRepoResolveByPathResponse200,
      302: BucketsModel.getBucketsByNamespaceByRepoResolveByPathResponse302,
      400: BucketsModel.getBucketsByNamespaceByRepoResolveByPathResponse400,
      404: BucketsModel.getBucketsByNamespaceByRepoResolveByPathResponse404,
    },
    detail: {
      tags: ['buckets'],
      summary: 'Get file metadata',
      description: 'Returns file metadata including size, hash, and links to XET authentication',
      operationId: 'getBucketsByNamespaceByRepoResolveByPath',
    },
  },
)
