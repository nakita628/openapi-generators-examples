import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const tokensHandler = new Hono()
  .get(
    '/tokens/check/:tokenId/:tokenName',
    sValidator('param', v.object({ tokenId: v.string(), tokenName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tokens/listBlocked', (c) => { throw new Error('Not implemented') })
  .get('/tokens/listGenuine', (c) => { throw new Error('Not implemented') })
  .get('/tokens/prices/all', (c) => { throw new Error('Not implemented') })
  .get('/tokens/prices/:tokenId', sValidator('param', v.object({ tokenId: v.string() })), (c) => { throw new Error('Not implemented') })
