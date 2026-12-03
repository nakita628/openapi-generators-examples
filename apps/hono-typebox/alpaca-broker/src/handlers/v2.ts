import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { MarketSchema } from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/calendar/:market',
    tbValidator('param', Type.Object({ market: MarketSchema })),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(Type.String({ format: 'date' })),
        end: Type.Optional(Type.String({ format: 'date' })),
        timezone: Type.Optional(Type.Literal('UTC')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/clock',
    tbValidator(
      'query',
      Type.Object({
        markets: Type.Optional(Type.String()),
        time: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/events/admin-actions',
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
  .get(
    '/v2/events/funding/status',
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ format: 'date' })),
        until: Type.Optional(Type.String({ format: 'date' })),
        since_id: Type.Optional(Type.String()),
        until_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/events/ipos',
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
  .get(
    '/v2/events/journals/status',
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ format: 'date-time' })),
        until: Type.Optional(Type.String({ format: 'date-time' })),
        since_id: Type.Optional(Type.String()),
        until_id: Type.Optional(Type.String()),
        id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/events/rebalancer',
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ format: 'date-time' })),
        until: Type.Optional(Type.String({ format: 'date-time' })),
        since_id: Type.Optional(Type.String()),
        until_id: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'last-event-id': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/events/system',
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
  .get(
    '/v2/events/trades',
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ format: 'date' })),
        until: Type.Optional(Type.String({ format: 'date' })),
        since_id: Type.Optional(Type.String()),
        until_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
