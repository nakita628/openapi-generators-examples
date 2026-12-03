import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const organizationRolesHandler = new Hono()
  .get(
    '/organization_roles',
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
    '/organization_roles',
    sValidator(
      'json',
      type({
        name: type('string').describe('The name of the new organization role'),
        key: type('string').describe(
          "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
        ),
        'description?': type('string | null').describe('Optional description for the role'),
        'permissions?': type('string[] | null').describe(
          'Array of permission IDs to assign to the role',
        ),
        'include_in_initial_role_set?': type('boolean | null').describe(
          'Whether this role should be included in the initial role set',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization_roles/:organization_role_id',
    sValidator('param', type({ organization_role_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization_roles/:organization_role_id',
    sValidator('param', type({ organization_role_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization_roles/:organization_role_id',
    sValidator('param', type({ organization_role_id: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string | null').describe('The new name for the organization role'),
        'key?': type('string | null').describe(
          "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
        ),
        'description?': type('string | null').describe('Optional description for the role'),
        'permissions?': type('string[] | null').describe(
          'Array of permission IDs to assign to the role. If provided, this will replace the existing permissions.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization_roles/:organization_role_id/permissions/:permission_id',
    sValidator('param', type({ organization_role_id: 'string', permission_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization_roles/:organization_role_id/permissions/:permission_id',
    sValidator('param', type({ organization_role_id: 'string', permission_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
