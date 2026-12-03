import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ResourceCreateRequestSchema,
  PoolMemberPutRequestSchema,
  ResourceUpdateRequestSchema,
  PoolMemberPatchRequestSchema,
} from '../components'

export const resourcesHandler = new Hono()
  .get(
    '/resources',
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
        'type?': 'string',
        'site_id?': 'string',
        'address?': 'string',
        'ip_stack?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/resources', sValidator('json', ResourceCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/resources/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/resources/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ResourceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/resources/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/resources/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ResourceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/:resource_id/pool_members',
    sValidator('param', type({ resource_id: 'string' })),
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
  .put(
    '/resources/:resource_id/pool_members',
    sValidator('param', type({ resource_id: 'string' })),
    sValidator('json', PoolMemberPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/resources/:resource_id/pool_members',
    sValidator('param', type({ resource_id: 'string' })),
    sValidator('json', PoolMemberPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
