import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const eventHandler = new Hono()
  .get(
    '/event',
    tbValidator(
      'query',
      Type.Object({ limit: Type.Optional(Type.String()), offset: Type.Optional(Type.String()) }),
    ),
    tbValidator('header', Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_id',
    tbValidator('param', Type.Object({ event_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
