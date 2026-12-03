import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AccountNameSchema, KindSchema, ResourceIDSchema, RoleTypeSchema } from '../components'

export const rolesHandler = new Hono()
  .get(
    '/roles/:account/:kind/:identifier',
    sValidator(
      'param',
      type({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
    ),
    sValidator(
      'query',
      type({
        'all?': 'string',
        'memberships?': 'string',
        'members?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Skips this many items before returning the rest'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Return no more than this number of results'),
        'count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Return only the count of results'),
        'search?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'graph?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/roles/:account/:kind/:identifier',
    sValidator(
      'param',
      type({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
    ),
    sValidator('query', type({ members: 'string', member: RoleTypeSchema })),
    sValidator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles/:account/:kind/:identifier',
    sValidator(
      'param',
      type({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
    ),
    sValidator('query', type({ members: 'string', member: RoleTypeSchema })),
    sValidator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
