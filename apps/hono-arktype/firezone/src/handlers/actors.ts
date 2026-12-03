import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ClientTokenRequestSchema,
  ActorUpdateRequestSchema,
  ActorCreateRequestSchema,
} from '../components'

export const actorsHandler = new Hono()
  .get(
    '/actors/:actor_id/external_identities',
    sValidator('param', type({ actor_id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page_cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/actors/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/actors/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ActorUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/actors/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/actors/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ActorUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actors/:actor_id/client_tokens',
    sValidator('param', type({ actor_id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page_cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/actors/:actor_id/client_tokens',
    sValidator('param', type({ actor_id: 'string' })),
    sValidator('json', ClientTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actors/:actor_id/client_tokens',
    sValidator('param', type({ actor_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actors/:actor_id/client_tokens/:id',
    sValidator('param', type({ actor_id: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actors/:actor_id/client_tokens/:id',
    sValidator('param', type({ actor_id: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actors/:actor_id/external_identities/:id',
    sValidator('param', type({ actor_id: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actors/:actor_id/external_identities/:id',
    sValidator('param', type({ actor_id: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actors',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page_cursor?': 'string',
        'name?': 'string',
        'email?': 'string',
        'type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/actors', sValidator('json', ActorCreateRequestSchema), (c) => { throw new Error('Not implemented') })
