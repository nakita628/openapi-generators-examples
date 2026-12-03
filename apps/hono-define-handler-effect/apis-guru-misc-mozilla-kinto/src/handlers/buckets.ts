import { Hono } from 'hono'
import {
  getBucketsHandler,
  getBucketsMonitorCollectionsChangesRecordsHandler,
  getBucketsBidCollectionsCidChangesetHandler,
  getBucketsBucketIdCollectionsHandler,
  getBucketsBucketIdCollectionsCollectionIdRecordsHandler,
  getBucketsBucketIdCollectionsCollectionIdRecordsIdHandler,
  postBucketsBucketIdCollectionsCollectionIdRecordsIdAttachmentHandler,
  deleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachmentHandler,
  getBucketsBucketIdCollectionsIdHandler,
  getBucketsBucketIdGroupsHandler,
  getBucketsBucketIdGroupsIdHandler,
  getBucketsIdHandler,
} from '../routes'

export const bucketsHandler = new Hono()
  .get(
    '/buckets',
    getBucketsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/buckets/monitor/collections/changes/records',
    getBucketsMonitorCollectionsChangesRecordsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/buckets/:bid/collections/:cid/changeset',
    getBucketsBidCollectionsCidChangesetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/buckets/:bucket_id/collections',
    getBucketsBucketIdCollectionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/buckets/:bucket_id/collections/:collection_id/records',
    getBucketsBucketIdCollectionsCollectionIdRecordsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/buckets/:bucket_id/collections/:collection_id/records/:id',
    getBucketsBucketIdCollectionsCollectionIdRecordsIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/buckets/:bucket_id/collections/:collection_id/records/:id/attachment',
    postBucketsBucketIdCollectionsCollectionIdRecordsIdAttachmentHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/buckets/:bucket_id/collections/:collection_id/records/:id/attachment',
    deleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachmentHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/buckets/:bucket_id/collections/:id',
    getBucketsBucketIdCollectionsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/buckets/:bucket_id/groups',
    getBucketsBucketIdGroupsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/buckets/:bucket_id/groups/:id',
    getBucketsBucketIdGroupsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/buckets/:id',
    getBucketsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
