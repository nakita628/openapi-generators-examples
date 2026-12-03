import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const campaignsHandler = new Hono()
  .get(
    '/campaigns/data_series',
    tbValidator(
      'query',
      Type.Object({
        campaign_id: Type.Optional(Type.String({ examples: ['{{campaign_identifier}}'] })),
        length: Type.Optional(Type.String({ examples: ['7'] })),
        ending_at: Type.Optional(Type.String({ examples: ['2020-06-28T23:59:59-5:00'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaigns/details',
    tbValidator(
      'query',
      Type.Object({
        campaign_id: Type.Optional(Type.String({ examples: ['{{campaign_identifier}}'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaigns/list',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(Type.String({ examples: ['0'] })),
        include_archived: Type.Optional(Type.String({ examples: ['false'] })),
        sort_direction: Type.Optional(Type.String({ examples: ['desc'] })),
        'last_edit.time[gt]': Type.Optional(
          Type.String({ examples: ['2020-06-28T23:59:59-5:00'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
