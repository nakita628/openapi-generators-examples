import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RoleSchema } from '../components'

export const rolesHandler = new Hono()
  .get(
    '/roles',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'order_by?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/roles', sValidator('json', RoleSchema), (c) => { throw new Error('Not implemented') })
  .get('/roles/:role_name', sValidator('param', type({ role_name: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/roles/:role_name', sValidator('param', type({ role_name: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/roles/:role_name',
    sValidator('param', type({ role_name: 'string' })),
    sValidator(
      'query',
      type({
        'update_mask?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', RoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
