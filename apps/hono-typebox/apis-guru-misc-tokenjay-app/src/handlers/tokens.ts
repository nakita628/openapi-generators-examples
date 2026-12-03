import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const tokensHandler = new Hono()
  .get(
    '/tokens/check/:tokenId/:tokenName',
    tbValidator('param', Type.Object({ tokenId: Type.String(), tokenName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tokens/listBlocked', (c) => { throw new Error('Not implemented') })
  .get('/tokens/listGenuine', (c) => { throw new Error('Not implemented') })
  .get('/tokens/prices/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/tokens/prices/:tokenId',
    tbValidator('param', Type.Object({ tokenId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
