import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateUserRequestSchema,
  CreatenewappkeyRequestSchema,
  UpdateappkeyRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/license-manager/site/pvt/logins/list/paged',
    sValidator(
      'query',
      type({
        'numItems?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
        'sortType?': 'string',
      }),
    ),
    sValidator('header', type({ 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/license-manager/site/pvt/roles/list/paged',
    sValidator(
      'query',
      type({
        'numItems?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
        'sortType?': 'string',
      }),
    ),
    sValidator('header', type({ 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/license-manager/users', sValidator('json', CreateUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/license-manager/users/:userId',
    sValidator('param', type({ userId: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/license-manager/users/:userId/roles',
    sValidator('param', type({ userId: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/license-manager/users/:userId/roles',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'json',
      type('number.integer >= -2147483648 & number.integer <= 2147483647')
        .array()
        .describe('Array containing IDs of the roles'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/license-manager/users/:userId/roles/:roleId',
    sValidator('param', type({ userId: 'string', roleId: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/vlm/account', (c) => { throw new Error('Not implemented') })
  .get('/api/vlm/account/stores', (c) => { throw new Error('Not implemented') })
  .get('/api/vlm/appkeys', sValidator('header', type({ 'content-type': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/vlm/appkeys', sValidator('json', CreatenewappkeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/vlm/appkeys/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UpdateappkeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
