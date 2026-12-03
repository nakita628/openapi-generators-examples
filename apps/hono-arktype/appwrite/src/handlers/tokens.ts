import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const tokensHandler = new Hono()
  .get(
    '/tokens/buckets/:bucketId/files/:fileId',
    sValidator('param', type({ bucketId: 'string', fileId: 'string' })),
    sValidator('query', type({ 'queries?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tokens/buckets/:bucketId/files/:fileId',
    sValidator('param', type({ bucketId: 'string', fileId: 'string' })),
    sValidator('json', type({ 'expire?': type('string').describe('Token expiry date') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tokens/:tokenId', sValidator('param', type({ tokenId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/tokens/:tokenId', sValidator('param', type({ tokenId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/tokens/:tokenId',
    sValidator('param', type({ tokenId: 'string' })),
    sValidator('json', type({ 'expire?': type('string').describe('File token expiry date') })),
    (c) => { throw new Error('Not implemented') },
  )
