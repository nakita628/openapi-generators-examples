import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TrelloIDSchema } from '../components'

export const webhooksHandler = new Hono()
  .post(
    '/webhooks/',
    sValidator(
      'query',
      z.object({
        description: z.string().min(0).max(16384).exactOptional(),
        callbackURL: z.url(),
        idModel: TrelloIDSchema,
        active: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/webhooks/:id', sValidator('param', z.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/webhooks/:id',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        description: z.string().min(0).max(16384).exactOptional(),
        callbackURL: z.url().exactOptional(),
        idModel: TrelloIDSchema.exactOptional(),
        active: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/webhooks/:id', sValidator('param', z.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/webhooks/:id/:field',
    sValidator(
      'param',
      z.object({
        id: TrelloIDSchema,
        field: z.enum([
          'active',
          'callbackURL',
          'description',
          'idModel',
          'consecutiveFailures',
          'firstConsecutiveFailDate',
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
