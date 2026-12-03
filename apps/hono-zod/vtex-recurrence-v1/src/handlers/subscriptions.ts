import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({
        email: z
          .string()
          .meta({ examples: ['{{email}}'] })
          .exactOptional(),
        cycleStatus: z
          .string()
          .meta({ examples: ['{{cycleStatus}}'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', UpdaterecurrenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/me',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/settings',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/settings',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', UpdaterecurrencesettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:recurrenceId',
    sValidator('param', z.object({ recurrenceId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:recurrenceId',
    sValidator('param', z.object({ recurrenceId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', UpdatepartialrecurrenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:recurrenceId/addresses',
    sValidator('param', z.object({ recurrenceId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:recurrenceId/items',
    sValidator('param', z.object({ recurrenceId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', z.array(AddrecurrenceitemRequestSchema).meta({ description: '' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:recurrenceId/reindex',
    sValidator('param', z.object({ recurrenceId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', z.array(ReindexrecurrenceRequestSchema).meta({ description: '' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:recurrenceid/accounts',
    sValidator('param', z.object({ recurrenceid: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
