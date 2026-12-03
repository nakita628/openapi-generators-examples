import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateEventRequestSchema,
  UpdateEventRequestSchema,
  SendEventRequestSchema,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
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
  .post('/events', tbValidator('json', CreateEventRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/events/send', tbValidator('json', SendEventRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/events/:identifier',
    tbValidator('param', Type.Object({ identifier: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/:identifier',
    tbValidator('param', Type.Object({ identifier: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/:identifier',
    tbValidator('param', Type.Object({ identifier: Type.String() })),
    tbValidator('json', UpdateEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
