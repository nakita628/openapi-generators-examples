import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const segmentsHandler = new Hono()
  .get(
    '/segments/data_series',
    tbValidator(
      'query',
      Type.Object({
        segment_id: Type.Optional(Type.String({ examples: ['{{segment_identifier}}'] })),
        length: Type.Optional(Type.String({ examples: ['14'] })),
        ending_at: Type.Optional(Type.String({ examples: ['2018-06-27T23:59:59-5:00'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/segments/details',
    tbValidator(
      'query',
      Type.Object({
        segment_id: Type.Optional(Type.String({ examples: ['{{segment_identifier}}'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/segments/list',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(Type.String({ examples: ['1'] })),
        sort_direction: Type.Optional(Type.String({ examples: ['desc'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
