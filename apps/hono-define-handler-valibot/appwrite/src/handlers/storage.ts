import { Hono } from 'hono'
import {
  getStorageBucketsHandler,
  postStorageBucketsHandler,
  getStorageBucketsBucketIdHandler,
  putStorageBucketsBucketIdHandler,
  deleteStorageBucketsBucketIdHandler,
  getStorageBucketsBucketIdFilesHandler,
  postStorageBucketsBucketIdFilesHandler,
  getStorageBucketsBucketIdFilesFileIdHandler,
  putStorageBucketsBucketIdFilesFileIdHandler,
  deleteStorageBucketsBucketIdFilesFileIdHandler,
  getStorageBucketsBucketIdFilesFileIdDownloadHandler,
  getStorageBucketsBucketIdFilesFileIdPreviewHandler,
  getStorageBucketsBucketIdFilesFileIdViewHandler,
} from '../routes'

export const storageHandler = new Hono()
  .get(
    '/storage/buckets',
    getStorageBucketsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/storage/buckets',
    postStorageBucketsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/storage/buckets/:bucketId',
    getStorageBucketsBucketIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/storage/buckets/:bucketId',
    putStorageBucketsBucketIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/storage/buckets/:bucketId',
    deleteStorageBucketsBucketIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/storage/buckets/:bucketId/files',
    getStorageBucketsBucketIdFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/storage/buckets/:bucketId/files',
    postStorageBucketsBucketIdFilesHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/storage/buckets/:bucketId/files/:fileId',
    getStorageBucketsBucketIdFilesFileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/storage/buckets/:bucketId/files/:fileId',
    putStorageBucketsBucketIdFilesFileIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/storage/buckets/:bucketId/files/:fileId',
    deleteStorageBucketsBucketIdFilesFileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/storage/buckets/:bucketId/files/:fileId/download',
    getStorageBucketsBucketIdFilesFileIdDownloadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/storage/buckets/:bucketId/files/:fileId/preview',
    getStorageBucketsBucketIdFilesFileIdPreviewHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/storage/buckets/:bucketId/files/:fileId/view',
    getStorageBucketsBucketIdFilesFileIdViewHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
