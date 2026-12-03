import { Hono } from 'hono'
import {
  getBucketKeyUploadIdHandler,
  postBucketKeyUploadIdHandler,
  deleteBucketKeyUploadIdHandler,
  putBucketKeyXAmzCopySourceHandler,
  getBucketHandler,
  putBucketHandler,
  deleteBucketHandler,
  headBucketHandler,
  postBucketKeyUploadsHandler,
  getBucketKeyHandler,
  putBucketKeyHandler,
  deleteBucketKeyHandler,
  headBucketKeyHandler,
  getBucketKeyTaggingHandler,
  putBucketKeyTaggingHandler,
  deleteBucketKeyTaggingHandler,
  getBucketKeyAclHandler,
  putBucketKeyAclHandler,
  getBucketKeyAttributesXAmzObjectAttributesHandler,
  getBucketKeyLegalHoldHandler,
  putBucketKeyLegalHoldHandler,
  getBucketKeyRetentionHandler,
  putBucketKeyRetentionHandler,
  getBucketKeyTorrentHandler,
  postBucketKeyRestoreHandler,
  postBucketKeySelectSelectType2Handler,
  putBucketKeyPartNumberUploadIdHandler,
  putBucketKeyXAmzCopySourcePartNumberUploadIdHandler,
} from '../routes'

export const bucketHandler = new Hono()
  .get(
    '/:Bucket/:Key#uploadId',
    getBucketKeyUploadIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Bucket/:Key#uploadId',
    postBucketKeyUploadIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Bucket/:Key#uploadId',
    deleteBucketKeyUploadIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket/:Key#x-amz-copy-source',
    putBucketKeyXAmzCopySourceHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Bucket',
    getBucketHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket',
    putBucketHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Bucket',
    deleteBucketHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/:Bucket',
    headBucketHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Bucket/:Key#uploads',
    postBucketKeyUploadsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Bucket/:Key',
    getBucketKeyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket/:Key',
    putBucketKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Bucket/:Key',
    deleteBucketKeyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/:Bucket/:Key',
    headBucketKeyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Bucket/:Key#tagging',
    getBucketKeyTaggingHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket/:Key#tagging',
    putBucketKeyTaggingHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Bucket/:Key#tagging',
    deleteBucketKeyTaggingHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Bucket/:Key#acl',
    getBucketKeyAclHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket/:Key#acl',
    putBucketKeyAclHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Bucket/:Key#attributes&x-amz-object-attributes',
    getBucketKeyAttributesXAmzObjectAttributesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Bucket/:Key#legal-hold',
    getBucketKeyLegalHoldHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket/:Key#legal-hold',
    putBucketKeyLegalHoldHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Bucket/:Key#retention',
    getBucketKeyRetentionHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket/:Key#retention',
    putBucketKeyRetentionHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Bucket/:Key#torrent',
    getBucketKeyTorrentHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Bucket/:Key#restore',
    postBucketKeyRestoreHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Bucket/:Key#select&select-type=2',
    postBucketKeySelectSelectType2Handler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket/:Key#partNumber&uploadId',
    putBucketKeyPartNumberUploadIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket/:Key#x-amz-copy-source&partNumber&uploadId',
    putBucketKeyXAmzCopySourcePartNumberUploadIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
