import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const eventsHandler = new Hono().get(
  '/events/:eventId',
  tbValidator(
    'param',
    Type.Object({
      eventId: Type.String({
        pattern: '^evt-[0-9a-z]{20}$',
        examples: ['evt-cph1rs3idesc73a2b2mg'],
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
