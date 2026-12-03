import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const tokensHandler = new Hono()
  .get(
    '/tokens/buckets/:bucketId/files/:fileId',
    sValidator('param', z.object({ bucketId: z.string(), fileId: z.string() })),
    sValidator('query', z.object({ queries: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tokens/buckets/:bucketId/files/:fileId',
    sValidator('param', z.object({ bucketId: z.string(), fileId: z.string() })),
    sValidator(
      'json',
      z.object({ expire: z.string().meta({ description: 'Token expiry date' }).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tokens/:tokenId', sValidator('param', z.object({ tokenId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/tokens/:tokenId', sValidator('param', z.object({ tokenId: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/tokens/:tokenId',
    sValidator('param', z.object({ tokenId: z.string() })),
    sValidator(
      'json',
      z.object({
        expire: z.string().meta({ description: 'File token expiry date' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
