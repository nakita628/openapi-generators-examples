import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const grantOffersHandler = new Hono()
  .get('/grantOffers', sValidator('query', z.object({ accountHolderId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/grantOffers/:grantOfferId',
    sValidator('param', z.object({ grantOfferId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
