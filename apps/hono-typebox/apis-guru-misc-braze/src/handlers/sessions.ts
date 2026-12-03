import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sessionsHandler = new Hono().get(
  '/sessions/data_series',
  tbValidator(
    'query',
    Type.Object({
      length: Type.Optional(Type.String({ examples: ['14'] })),
      unit: Type.Optional(Type.String({ examples: ['day'] })),
      ending_at: Type.Optional(Type.String({ examples: ['2018-06-28T23:59:59-5:00'] })),
      app_id: Type.Optional(Type.String({ examples: ['{{app_identifier}}'] })),
      segment_id: Type.Optional(Type.String({ examples: ['{{segment_identifier}}'] })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
