import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v2beta1Handler = new Hono()
  .get(
    '/v2beta1/accounts/:account_id/events/activities/:event_id',
    tbValidator(
      'param',
      Type.Object({ account_id: Type.String({ format: 'uuid' }), event_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2beta1/events/activities',
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ format: 'date-time' })),
        until: Type.Optional(Type.String({ format: 'date-time' })),
        since_id: Type.Optional(Type.String()),
        until_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
