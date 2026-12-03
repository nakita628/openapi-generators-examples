import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const tokensHandler = new Hono()
  .get(
    '/tokens/buckets/:bucketId/files/:fileId',
    tbValidator('param', Type.Object({ bucketId: Type.String(), fileId: Type.String() })),
    tbValidator('query', Type.Object({ queries: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tokens/buckets/:bucketId/files/:fileId',
    tbValidator('param', Type.Object({ bucketId: Type.String(), fileId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ expire: Type.Optional(Type.String({ description: 'Token expiry date' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tokens/:tokenId', tbValidator('param', Type.Object({ tokenId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/tokens/:tokenId',
    tbValidator('param', Type.Object({ tokenId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tokens/:tokenId',
    tbValidator('param', Type.Object({ tokenId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        expire: Type.Optional(Type.String({ description: 'File token expiry date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
