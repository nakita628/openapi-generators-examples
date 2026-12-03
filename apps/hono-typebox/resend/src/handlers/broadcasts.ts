import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateBroadcastOptionsSchema,
  UpdateBroadcastOptionsSchema,
  SendBroadcastOptionsSchema,
} from '../components'

export const broadcastsHandler = new Hono()
  .get(
    '/broadcasts',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/broadcasts', tbValidator('json', CreateBroadcastOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get('/broadcasts/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/broadcasts/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/broadcasts/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdateBroadcastOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/broadcasts/:id/send',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', SendBroadcastOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/broadcasts/:id/cancel',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/broadcasts/:id/duplicate',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/broadcasts/:id/recipients',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Union([
          Type.Literal('sent'),
          Type.Literal('delivered'),
          Type.Literal('opened'),
          Type.Literal('clicked'),
          Type.Literal('bounced'),
          Type.Literal('complained'),
          Type.Literal('unsubscribed'),
          Type.Literal('suppressed'),
        ]),
        email: Type.Optional(Type.String()),
        bounce_type: Type.Optional(
          Type.Union([
            Type.Literal('permanent'),
            Type.Literal('transient'),
            Type.Literal('undetermined'),
          ]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/broadcasts/:id/clicked-links',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
