import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ClientTokenRequestSchema,
  ActorUpdateRequestSchema,
  ActorCreateRequestSchema,
} from '../components'

export const actorsHandler = new Hono()
  .get(
    '/actors/:actor_id/external_identities',
    sValidator('param', v.object({ actor_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          page_cursor: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/actors/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/actors/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ActorUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/actors/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/actors/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ActorUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actors/:actor_id/client_tokens',
    sValidator('param', v.object({ actor_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          page_cursor: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/actors/:actor_id/client_tokens',
    sValidator('param', v.object({ actor_id: v.string() })),
    sValidator('json', ClientTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actors/:actor_id/client_tokens',
    sValidator('param', v.object({ actor_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actors/:actor_id/client_tokens/:id',
    sValidator('param', v.object({ actor_id: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actors/:actor_id/client_tokens/:id',
    sValidator('param', v.object({ actor_id: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actors/:actor_id/external_identities/:id',
    sValidator('param', v.object({ actor_id: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actors/:actor_id/external_identities/:id',
    sValidator('param', v.object({ actor_id: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actors',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          page_cursor: v.string(),
          name: v.string(),
          email: v.string(),
          type: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/actors', sValidator('json', ActorCreateRequestSchema), (c) => { throw new Error('Not implemented') })
