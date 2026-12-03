import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { EventTypeNameSchema } from '../components'

export const eventsHandler = new Hono().get(
  '/events',
  tbValidator(
    'query',
    Type.Object({
      after: Type.Optional(Type.String()),
      per_page: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) <= 200,
            () => 'must be <= 200',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
      event_type: Type.Optional(Type.Array(EventTypeNameSchema)),
      filter: Type.Optional(Type.String()),
      to: Type.Optional(Type.String()),
      from: Type.Optional(Type.String()),
    }),
  ),
  tbValidator('header', Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
