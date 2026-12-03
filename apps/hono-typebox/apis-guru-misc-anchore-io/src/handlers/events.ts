import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const eventsHandler = new Hono()
  .get(
    '/events',
    tbValidator(
      'query',
      Type.Object({
        source_servicename: Type.Optional(Type.String()),
        source_hostid: Type.Optional(Type.String()),
        event_type: Type.Optional(Type.String({ pattern: '^[a-z0-9-_.*]+$' })),
        resource_type: Type.Optional(Type.String()),
        resource_id: Type.Optional(Type.String()),
        level: Type.Optional(Type.String()),
        since: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events',
    tbValidator(
      'query',
      Type.Object({
        before: Type.Optional(Type.String()),
        since: Type.Optional(Type.String()),
        level: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:eventId',
    tbValidator('param', Type.Object({ eventId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/:eventId',
    tbValidator('param', Type.Object({ eventId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
