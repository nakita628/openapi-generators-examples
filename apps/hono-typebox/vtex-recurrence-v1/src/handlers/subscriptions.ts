import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AddrecurrenceitemRequestSchema,
  ReindexrecurrenceRequestSchema,
  UpdatepartialrecurrenceRequestSchema,
  UpdaterecurrenceRequestSchema,
  UpdaterecurrencesettingsRequestSchema,
} from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    tbValidator(
      'query',
      Type.Object({
        email: Type.Optional(Type.String({ examples: ['{{email}}'] })),
        cycleStatus: Type.Optional(Type.String({ examples: ['{{cycleStatus}}'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', UpdaterecurrenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/me',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/settings',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/settings',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', UpdaterecurrencesettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:recurrenceId',
    tbValidator('param', Type.Object({ recurrenceId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:recurrenceId',
    tbValidator('param', Type.Object({ recurrenceId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', UpdatepartialrecurrenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:recurrenceId/addresses',
    tbValidator('param', Type.Object({ recurrenceId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:recurrenceId/items',
    tbValidator('param', Type.Object({ recurrenceId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', Type.Array(AddrecurrenceitemRequestSchema, { description: '' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:recurrenceId/reindex',
    tbValidator('param', Type.Object({ recurrenceId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', Type.Array(ReindexrecurrenceRequestSchema, { description: '' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:recurrenceid/accounts',
    tbValidator('param', Type.Object({ recurrenceid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
