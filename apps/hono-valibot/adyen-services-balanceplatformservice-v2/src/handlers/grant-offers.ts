import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const grantOffersHandler = new Hono()
  .get('/grantOffers', sValidator('query', v.object({ accountHolderId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/grantOffers/:grantOfferId',
    sValidator('param', v.object({ grantOfferId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
