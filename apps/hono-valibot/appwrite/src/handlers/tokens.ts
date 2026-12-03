import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const tokensHandler = new Hono()
  .get(
    '/tokens/buckets/:bucketId/files/:fileId',
    sValidator('param', v.object({ bucketId: v.string(), fileId: v.string() })),
    sValidator('query', v.partial(v.object({ queries: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tokens/buckets/:bucketId/files/:fileId',
    sValidator('param', v.object({ bucketId: v.string(), fileId: v.string() })),
    sValidator(
      'json',
      v.partial(v.object({ expire: v.pipe(v.string(), v.description('Token expiry date')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tokens/:tokenId', sValidator('param', v.object({ tokenId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/tokens/:tokenId', sValidator('param', v.object({ tokenId: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/tokens/:tokenId',
    sValidator('param', v.object({ tokenId: v.string() })),
    sValidator(
      'json',
      v.partial(v.object({ expire: v.pipe(v.string(), v.description('File token expiry date')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
