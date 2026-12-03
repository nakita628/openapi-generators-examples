import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const grantOffersHandler = new Hono()
  .get(
    '/grantOffers',
    tbValidator('query', Type.Object({ accountHolderId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/grantOffers/:grantOfferId',
    tbValidator('param', Type.Object({ grantOfferId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
