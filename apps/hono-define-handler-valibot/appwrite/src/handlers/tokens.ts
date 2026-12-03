import { Hono } from 'hono'
import {
  getTokensBucketsBucketIdFilesFileIdHandler,
  postTokensBucketsBucketIdFilesFileIdHandler,
  getTokensTokenIdHandler,
  deleteTokensTokenIdHandler,
  patchTokensTokenIdHandler,
} from '../routes'

export const tokensHandler = new Hono()
  .get(
    '/tokens/buckets/:bucketId/files/:fileId',
    getTokensBucketsBucketIdFilesFileIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tokens/buckets/:bucketId/files/:fileId',
    postTokensBucketsBucketIdFilesFileIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tokens/:tokenId',
    getTokensTokenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tokens/:tokenId',
    deleteTokensTokenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tokens/:tokenId',
    patchTokensTokenIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
