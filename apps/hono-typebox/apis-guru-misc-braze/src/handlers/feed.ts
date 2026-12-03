import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const feedHandler = new Hono()
  .get(
    '/feed/data_series',
    tbValidator(
      'query',
      Type.Object({
        card_id: Type.Optional(Type.String({ examples: ['{{card_identifier}}'] })),
        length: Type.Optional(Type.String({ examples: ['14'] })),
        unit: Type.Optional(Type.String({ examples: ['day'] })),
        ending_at: Type.Optional(Type.String({ examples: ['2018-06-28T23:59:59-5:00'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feed/details',
    tbValidator(
      'query',
      Type.Object({ card_id: Type.Optional(Type.String({ examples: ['{{card_identifier}}'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feed/list',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(Type.String({ examples: ['1'] })),
        include_archived: Type.Optional(Type.String({ examples: ['true'] })),
        sort_direction: Type.Optional(Type.String({ examples: ['desc'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
