import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const promotionHandler = new Hono()
  .get(
    '/promotion',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(Type.String()),
        marketplace_id: Type.String(),
        offset: Type.Optional(Type.String()),
        promotion_status: Type.Optional(Type.String()),
        promotion_type: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/promotion/:promotion_id/get_listing_set',
    tbValidator('param', Type.Object({ promotion_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/promotion/:promotion_id/pause',
    tbValidator('param', Type.Object({ promotion_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/promotion/:promotion_id/resume',
    tbValidator('param', Type.Object({ promotion_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
