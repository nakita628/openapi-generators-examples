import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const eventsHandler = new Hono()
  .get(
    '/events/data_series',
    tbValidator(
      'query',
      Type.Object({
        event: Type.Optional(Type.String({ examples: ['event_name'] })),
        length: Type.Optional(Type.String({ examples: ['24'] })),
        unit: Type.Optional(Type.String({ examples: ['hour'] })),
        ending_at: Type.Optional(Type.String({ examples: ['2014-12-10T23:59:59-05:00'] })),
        app_id: Type.Optional(Type.String({ examples: ['{{app_identifier}}'] })),
        segment_id: Type.Optional(Type.String({ examples: ['{{segment_identifier}}'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/list',
    tbValidator('query', Type.Object({ page: Type.Optional(Type.String({ examples: ['3'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
