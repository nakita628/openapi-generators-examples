import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UsersSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'groupBy?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'export?': "'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'",
        'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'meta?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'total_count' | 'filter_count'").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users', sValidator('json', UsersSchema), (c) => { throw new Error('Not implemented') })
  .delete('/users', (c) => { throw new Error('Not implemented') })
  .patch(
    '/users',
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    sValidator('json', type({ 'data?': UsersSchema, 'keys?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', UsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/:id/tfa/disable', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/invite',
    sValidator(
      'json',
      type({
        'email?': type('string').describe(
          'Email address or array of email addresses of the to-be-invited user(s).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/invite/accept',
    sValidator(
      'json',
      type({
        'token?': type('string').describe('Accept invite token.'),
        'password?': type('string').describe('Password of the user.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me',
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/users/me', (c) => { throw new Error('Not implemented') })
  .post('/users/me/tfa/disable', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/me/tfa/enable',
    sValidator(
      'json',
      type({
        secret: type('string').describe('The secret from the tfa/generate endpoint.'),
        otp: type('string').describe("One-time-password from the user's authenticator app."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/tfa/generate',
    sValidator(
      'json',
      type({
        'password?': type('string').describe(
          "The user's current password. Required when using the default authentication provider.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/me/track/page',
    sValidator(
      'json',
      type({ 'last_page?': type('string').describe('Path of the page you used last.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/register',
    sValidator(
      'json',
      type({
        email: type('string.email').describe('Email address of the new user.'),
        password: type('string').describe('Password for the new user.'),
        'first_name?': type('string').describe('First name of the new user.'),
        'last_name?': type('string').describe('Last name of the new user.'),
        'verification_url?': type('string.url').describe(
          'Custom URL for the email verification link.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/register/verify-email', sValidator('query', type({ token: 'string' })), (c) => { throw new Error('Not implemented') })
