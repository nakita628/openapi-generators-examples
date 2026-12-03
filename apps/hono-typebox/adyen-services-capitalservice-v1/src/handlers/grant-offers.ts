import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const grantOffersHandler = new Hono()
  .get(
    '/grantOffers',
    tbValidator('query', Type.Object({ accountHolderId: Type.String({ minLength: 1 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/grantOffers/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
