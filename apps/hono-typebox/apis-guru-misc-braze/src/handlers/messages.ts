import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const messagesHandler = new Hono().get(
  '/messages/scheduled_broadcasts',
  tbValidator(
    'query',
    Type.Object({
      end_time: Type.Optional(Type.String({ examples: ['2018-09-01T00:00:00-04:00'] })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
