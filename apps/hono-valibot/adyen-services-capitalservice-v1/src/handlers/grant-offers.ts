import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const grantOffersHandler = new Hono()
  .get(
    '/grantOffers',
    sValidator('query', v.object({ accountHolderId: v.pipe(v.string(), v.minCodePoints(1)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/grantOffers/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
