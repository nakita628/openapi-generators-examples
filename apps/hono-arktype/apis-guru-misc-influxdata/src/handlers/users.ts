import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PasswordResetBodySchema, UserSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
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
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'name?': 'string',
        'id?': 'string',
      }),
    ),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userID',
    sValidator('param', type({ userID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userID',
    sValidator('param', type({ userID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userID',
    sValidator('param', type({ userID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userID/password',
    sValidator('param', type({ userID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', PasswordResetBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
