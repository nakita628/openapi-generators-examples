import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const grantOffersHandler = new Hono()
  .get('/grantOffers', sValidator('query', type({ accountHolderId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/grantOffers/:grantOfferId',
    sValidator('param', type({ grantOfferId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
