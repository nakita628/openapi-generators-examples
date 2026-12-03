import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CredentialsRequestSchema, PasswordChangeRequestSchema } from '../components'

export const authHandler = new Hono()
  .get(
    '/auth/grants',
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
          .to('number.integer >= 1 & number.integer <= 2000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/grants/:id',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/logout', (c) => { throw new Error('Not implemented') })
  .post('/auth/login', sValidator('json', CredentialsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/setup', sValidator('json', CredentialsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/password', sValidator('json', PasswordChangeRequestSchema), (c) => { throw new Error('Not implemented') })
