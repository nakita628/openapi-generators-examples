import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const grantOffersHandler = new Hono()
  .get(
    '/grantOffers',
    sValidator('query', z.object({ accountHolderId: z.string().min(1) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/grantOffers/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
