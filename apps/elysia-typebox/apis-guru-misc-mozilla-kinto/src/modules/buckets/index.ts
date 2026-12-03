import { Elysia, t } from 'elysia'
import { BucketsModel } from './model'

export const buckets = new Elysia()
  .get('/buckets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BucketsModel.get_bucketsQuery,
    headers: BucketsModel.get_bucketsHeaders,
    response: {
      200: BucketsModel.get_bucketsResponse200,
      304: t.Void(),
      400: BucketsModel.get_bucketsResponse400,
      401: BucketsModel.get_bucketsResponse401,
      403: BucketsModel.get_bucketsResponse403,
      406: BucketsModel.get_bucketsResponse406,
      412: BucketsModel.get_bucketsResponse412,
      default: BucketsModel.get_bucketsResponsedefault,
    },
    detail: { tags: ['Buckets'], operationId: 'get_buckets' },
  })
  .get('/buckets/monitor/collections/changes/records', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BucketsModel.get_changessQuery,
    headers: BucketsModel.get_changessHeaders,
    response: {
      200: BucketsModel.get_changessResponse200,
      304: t.Void(),
      400: BucketsModel.get_changessResponse400,
      401: BucketsModel.get_changessResponse401,
      403: BucketsModel.get_changessResponse403,
      406: BucketsModel.get_changessResponse406,
      412: BucketsModel.get_changessResponse412,
      default: BucketsModel.get_changessResponsedefault,
    },
    detail: { tags: ['Changess'], operationId: 'get_changess' },
  })
  .get('/buckets/:bucket_id/collections/:collection_id/changeset', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.getCollectionChangesetParams,
    query: BucketsModel.getCollectionChangesetQuery,
    response: { default: t.Void() },
    detail: { tags: ['Collection-changeset'], operationId: 'get_collection-changeset' },
  })
  .get('/buckets/:bucket_id/collections', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.get_collectionsParams,
    query: BucketsModel.get_collectionsQuery,
    headers: BucketsModel.get_collectionsHeaders,
    response: {
      200: BucketsModel.get_collectionsResponse200,
      304: t.Void(),
      400: BucketsModel.get_collectionsResponse400,
      401: BucketsModel.get_collectionsResponse401,
      403: BucketsModel.get_collectionsResponse403,
      406: BucketsModel.get_collectionsResponse406,
      412: BucketsModel.get_collectionsResponse412,
      default: BucketsModel.get_collectionsResponsedefault,
    },
    detail: { tags: ['Collections'], operationId: 'get_collections' },
  })
  .get(
    '/buckets/:bucket_id/collections/:collection_id/records',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: BucketsModel.get_recordsParams,
      query: BucketsModel.get_recordsQuery,
      headers: BucketsModel.get_recordsHeaders,
      response: {
        200: BucketsModel.get_recordsResponse200,
        304: t.Void(),
        400: BucketsModel.get_recordsResponse400,
        401: BucketsModel.get_recordsResponse401,
        403: BucketsModel.get_recordsResponse403,
        406: BucketsModel.get_recordsResponse406,
        412: BucketsModel.get_recordsResponse412,
        default: BucketsModel.get_recordsResponsedefault,
      },
      detail: { tags: ['Records'], operationId: 'get_records' },
    },
  )
  .get(
    '/buckets/:bucket_id/collections/:collection_id/records/:id',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: BucketsModel.get_recordParams,
      query: BucketsModel.get_recordQuery,
      headers: BucketsModel.get_recordHeaders,
      response: {
        200: BucketsModel.get_recordResponse200,
        304: t.Void(),
        400: BucketsModel.get_recordResponse400,
        401: BucketsModel.get_recordResponse401,
        403: BucketsModel.get_recordResponse403,
        404: BucketsModel.get_recordResponse404,
        406: BucketsModel.get_recordResponse406,
        412: BucketsModel.get_recordResponse412,
        default: BucketsModel.get_recordResponsedefault,
      },
      detail: { tags: ['Records'], operationId: 'get_record' },
    },
  )
  .post(
    '/buckets/:bucket_id/collections/:collection_id/records/:id/attachment',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: BucketsModel.create_attachmentParams,
      response: { default: t.Void() },
      detail: { tags: ['Attachment'], operationId: 'create_attachment' },
    },
  )
  .delete(
    '/buckets/:bucket_id/collections/:collection_id/records/:id/attachment',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: BucketsModel.delete_attachmentParams,
      response: { default: t.Void() },
      detail: { tags: ['Attachment'], operationId: 'delete_attachment' },
    },
  )
  .get('/buckets/:bucket_id/collections/:collection_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.get_collectionParams,
    query: BucketsModel.get_collectionQuery,
    headers: BucketsModel.get_collectionHeaders,
    response: {
      200: BucketsModel.get_collectionResponse200,
      304: t.Void(),
      400: BucketsModel.get_collectionResponse400,
      401: BucketsModel.get_collectionResponse401,
      403: BucketsModel.get_collectionResponse403,
      404: BucketsModel.get_collectionResponse404,
      406: BucketsModel.get_collectionResponse406,
      412: BucketsModel.get_collectionResponse412,
      default: BucketsModel.get_collectionResponsedefault,
    },
    detail: { tags: ['Collections'], operationId: 'get_collection' },
  })
  .get('/buckets/:bucket_id/groups', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.get_groupsParams,
    query: BucketsModel.get_groupsQuery,
    headers: BucketsModel.get_groupsHeaders,
    response: {
      200: BucketsModel.get_groupsResponse200,
      304: t.Void(),
      400: BucketsModel.get_groupsResponse400,
      401: BucketsModel.get_groupsResponse401,
      403: BucketsModel.get_groupsResponse403,
      406: BucketsModel.get_groupsResponse406,
      412: BucketsModel.get_groupsResponse412,
      default: BucketsModel.get_groupsResponsedefault,
    },
    detail: { tags: ['Groups'], operationId: 'get_groups' },
  })
  .get('/buckets/:bucket_id/groups/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.get_groupParams,
    query: BucketsModel.get_groupQuery,
    headers: BucketsModel.get_groupHeaders,
    response: {
      200: BucketsModel.get_groupResponse200,
      304: t.Void(),
      400: BucketsModel.get_groupResponse400,
      401: BucketsModel.get_groupResponse401,
      403: BucketsModel.get_groupResponse403,
      404: BucketsModel.get_groupResponse404,
      406: BucketsModel.get_groupResponse406,
      412: BucketsModel.get_groupResponse412,
      default: BucketsModel.get_groupResponsedefault,
    },
    detail: { tags: ['Groups'], operationId: 'get_group' },
  })
  .get('/buckets/:bucket_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.get_bucketParams,
    query: BucketsModel.get_bucketQuery,
    headers: BucketsModel.get_bucketHeaders,
    response: {
      200: BucketsModel.get_bucketResponse200,
      304: t.Void(),
      400: BucketsModel.get_bucketResponse400,
      401: BucketsModel.get_bucketResponse401,
      403: BucketsModel.get_bucketResponse403,
      404: BucketsModel.get_bucketResponse404,
      406: BucketsModel.get_bucketResponse406,
      412: BucketsModel.get_bucketResponse412,
      default: BucketsModel.get_bucketResponsedefault,
    },
    detail: { tags: ['Buckets'], operationId: 'get_bucket' },
  })
