import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ApplicationRequestSchema, TierRequestSchema } from '../components'

export const groupsHandler = new Hono()
  .get(
    '/groups/applications',
    sValidator(
      'query',
      type({
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'cursor?': 'string',
        'start_time?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'end_time?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/groups/applications', sValidator('json', ApplicationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/groups/applications/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/groups/applications/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/groups/applications/:id/tiers', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/groups/applications/:id/tiers',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TierRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/applications/:id/tiers/:tier-id',
    sValidator('param', type({ id: 'string', 'tier-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/applications/:id/tiers/:tier-id',
    sValidator('param', type({ id: 'string', 'tier-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/tiers/:tier-id',
    sValidator('param', type({ 'tier-id': 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
