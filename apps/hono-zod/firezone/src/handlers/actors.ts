import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ClientTokenRequestSchema,
  ActorUpdateRequestSchema,
  ActorCreateRequestSchema,
} from '../components'

export const actorsHandler = new Hono()
  .get(
    '/actors/:actor_id/external_identities',
    sValidator('param', z.object({ actor_id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/actors/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/actors/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ActorUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/actors/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/actors/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ActorUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actors/:actor_id/client_tokens',
    sValidator('param', z.object({ actor_id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/actors/:actor_id/client_tokens',
    sValidator('param', z.object({ actor_id: z.string() })),
    sValidator('json', ClientTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actors/:actor_id/client_tokens',
    sValidator('param', z.object({ actor_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actors/:actor_id/client_tokens/:id',
    sValidator('param', z.object({ actor_id: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actors/:actor_id/client_tokens/:id',
    sValidator('param', z.object({ actor_id: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actors/:actor_id/external_identities/:id',
    sValidator('param', z.object({ actor_id: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actors/:actor_id/external_identities/:id',
    sValidator('param', z.object({ actor_id: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actors',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        page_cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
        email: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/actors', sValidator('json', ActorCreateRequestSchema), (c) => { throw new Error('Not implemented') })
