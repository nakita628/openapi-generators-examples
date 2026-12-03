import { Hono } from 'hono'
import { postBulkMd5Handler, postBulkSha1Handler } from '../routes'

export const bulkHandler = new Hono()
  .post(
    '/bulk/md5',
    postBulkMd5Handler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bulk/sha1',
    postBulkSha1Handler(async (c) => { throw new Error('Not implemented') }),
  )
