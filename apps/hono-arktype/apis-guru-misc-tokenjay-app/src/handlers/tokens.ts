import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const tokensHandler = new Hono()
  .get(
    '/tokens/check/:tokenId/:tokenName',
    sValidator('param', type({ tokenId: 'string', tokenName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tokens/listBlocked', (c) => { throw new Error('Not implemented') })
  .get('/tokens/listGenuine', (c) => { throw new Error('Not implemented') })
  .get('/tokens/prices/all', (c) => { throw new Error('Not implemented') })
  .get('/tokens/prices/:tokenId', sValidator('param', type({ tokenId: 'string' })), (c) => { throw new Error('Not implemented') })
