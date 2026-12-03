import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const organizationPermissionsHandler = new Hono()
  .get(
    '/organization_permissions',
    sValidator(
      'query',
      type({
        'query?': 'string',
        'order_by?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization_permissions',
    sValidator(
      'json',
      type({
        name: type('string').describe('The name of the permission.'),
        key: type('string').describe(
          'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores, for example "org:billing:manage" or "org:team:read". Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
        ),
        'description?': type('string').describe('A description of the permission.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization_permissions/:permission_id',
    sValidator('param', type({ permission_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization_permissions/:permission_id',
    sValidator('param', type({ permission_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization_permissions/:permission_id',
    sValidator('param', type({ permission_id: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of the permission.'),
        'key?': type('string').describe(
          'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores. Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
        ),
        'description?': type('string').describe('A description of the permission.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
