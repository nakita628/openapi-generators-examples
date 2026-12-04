import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AdminSchema } from '../components'

export const adminsHandler = new Hono()
  .get(
    '/admins',
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'order?': "'ASC' | 'DESC'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admins', sValidator('json', AdminSchema), (c) => { throw new Error('Not implemented') })
  .get('/admins/:username', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/admins/:username',
    sValidator('param', type({ username: 'string' })),
    sValidator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/admins/:username', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/admins/:username/2fa/disable',
    sValidator('param', type({ username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admins/:username/forgot-password',
    sValidator('param', type({ username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admins/:username/reset-password',
    sValidator('param', type({ username: 'string' })),
    sValidator('json', type({ 'code?': 'string', 'password?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
