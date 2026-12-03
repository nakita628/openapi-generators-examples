import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersHandler = new Hono()
  .get('/users/:username', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:userid/photo',
    sValidator(
      'param',
      type({
        userid: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
