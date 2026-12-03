import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const tokensHandler = new Hono()
  .get(
    '/tokens/check/:tokenId/:tokenName',
    sValidator('param', z.object({ tokenId: z.string(), tokenName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tokens/listBlocked', (c) => { throw new Error('Not implemented') })
  .get('/tokens/listGenuine', (c) => { throw new Error('Not implemented') })
  .get('/tokens/prices/all', (c) => { throw new Error('Not implemented') })
  .get('/tokens/prices/:tokenId', sValidator('param', z.object({ tokenId: z.string() })), (c) => { throw new Error('Not implemented') })
