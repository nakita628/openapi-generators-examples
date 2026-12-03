import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const teammatesHandler = new Hono()
  .get(
    '/teammates',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teammates',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        email: type('string')
          .and(/^.*@.*\..*/)
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe("New teammate's email"),
        is_admin: type('boolean').describe('Set to true if teammate should be an admin user'),
        scopes: type('string[]').describe(
          'Set to specify list of scopes that teammate should have. Should be empty if teammate is an admin.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/teammates/pending', sValidator('header', type({ 'on-behalf-of?': 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/teammates/pending/:token',
    sValidator('param', type({ token: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teammates/pending/:token/resend',
    sValidator('param', type({ token: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teammates/:username',
    sValidator('param', type({ username: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teammates/:username',
    sValidator('param', type({ username: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/teammates/:username',
    sValidator('param', type({ username: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        is_admin: type('boolean').describe(
          'Set to True if this teammate should be promoted to an admin user. If True, scopes should be an empty array.',
        ),
        scopes: type('string[]').describe(
          'Provide list of scopes that should be given to teammate. If specifying list of scopes, is_admin should be set to False.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
