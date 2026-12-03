import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const kpiHandler = new Hono()
  .get(
    '/kpi/dau/data_series',
    tbValidator(
      'query',
      Type.Object({
        length: Type.Optional(Type.String({ examples: ['10'] })),
        ending_at: Type.Optional(Type.String({ examples: ['2018-06-28T23:59:59-5:00'] })),
        app_id: Type.Optional(Type.String({ examples: ['{{app_identifier}}'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kpi/mau/data_series',
    tbValidator(
      'query',
      Type.Object({
        length: Type.Optional(Type.String({ examples: ['7'] })),
        ending_at: Type.Optional(Type.String({ examples: ['2018-06-28T23:59:59-05:00'] })),
        app_id: Type.Optional(Type.String({ examples: ['{{app_identifier}}'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kpi/new_users/data_series',
    tbValidator(
      'query',
      Type.Object({
        length: Type.Optional(Type.String({ examples: ['14'] })),
        ending_at: Type.Optional(Type.String({ examples: ['2018-06-28T23:59:59-5:00'] })),
        app_id: Type.Optional(Type.String({ examples: ['{{app_identifier}}'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kpi/uninstalls/data_series',
    tbValidator(
      'query',
      Type.Object({
        length: Type.Optional(Type.String({ examples: ['14'] })),
        ending_at: Type.Optional(Type.String({ examples: ['2018-06-28T23:59:59-5:00'] })),
        app_id: Type.Optional(Type.String({ examples: ['{{app_identifier}}'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
