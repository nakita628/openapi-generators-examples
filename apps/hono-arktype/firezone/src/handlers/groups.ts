import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  MembershipPutRequestSchema,
  GroupCreateRequestSchema,
  MembershipPatchRequestSchema,
  GroupUpdateRequestSchema,
} from '../components'

export const groupsHandler = new Hono()
  .get(
    '/groups',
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
        'directory_id?': 'string',
        'entity_type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/groups', sValidator('json', GroupCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/groups/:group_id/memberships',
    sValidator('param', type({ group_id: 'string' })),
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
    '/groups/:group_id/memberships',
    sValidator('param', type({ group_id: 'string' })),
    sValidator('json', MembershipPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/groups/:group_id/memberships',
    sValidator('param', type({ group_id: 'string' })),
    sValidator('json', MembershipPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/groups/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', GroupUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/groups/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/groups/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', GroupUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
