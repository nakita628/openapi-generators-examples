import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SigninSchema } from '../components'

export const signinHandler = new Hono()
  .post('/signin', sValidator('json', SigninSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/signin/:signinId',
    sValidator(
      'param',
      type({
        signinId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/signin/:signinId',
    sValidator(
      'param',
      type({
        signinId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', SigninSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/signin/:signinId',
    sValidator(
      'param',
      type({
        signinId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
