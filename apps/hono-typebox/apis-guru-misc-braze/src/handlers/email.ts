import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const emailHandler = new Hono()
  .get(
    '/email/hard_bounces',
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.Optional(Type.String({ examples: ['2019-01-01'] })),
        end_date: Type.Optional(Type.String({ examples: ['2019-02-01'] })),
        limit: Type.Optional(Type.String({ examples: ['100'] })),
        offset: Type.Optional(Type.String({ examples: ['1'] })),
        email: Type.Optional(Type.String({ examples: ['example@braze.com'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/unsubscribes',
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.Optional(Type.String({ examples: ['2020-01-01'] })),
        end_date: Type.Optional(Type.String({ examples: ['2020-02-01'] })),
        limit: Type.Optional(Type.String({ examples: ['1'] })),
        offset: Type.Optional(Type.String({ examples: ['1'] })),
        sort_direction: Type.Optional(Type.String({ examples: ['desc'] })),
        email: Type.Optional(Type.String({ examples: ['example@braze.com'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
