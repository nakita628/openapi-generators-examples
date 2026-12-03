import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sendsHandler = new Hono().get(
  '/sends/data_series',
  tbValidator(
    'query',
    Type.Object({
      campaign_id: Type.Optional(Type.String({ examples: ['{{campaign_identifier}}'] })),
      send_id: Type.Optional(Type.String({ examples: ['{{send_identifier}}'] })),
      length: Type.Optional(Type.String({ examples: ['30'] })),
      ending_at: Type.Optional(Type.String({ examples: ['2014-12-10T23:59:59-05:00'] })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
