import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PacerCredentialRequestSchema } from '../components'

export const pacerCredentialHandler = new Hono()
  .get(
    '/pacerCredential',
    sValidator(
      'query',
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/pacerCredential', sValidator('json', PacerCredentialRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/pacerCredential/:pacerUserId',
    sValidator(
      'param',
      type({
        pacerUserId: type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pacerCredential/:pacerUserId',
    sValidator(
      'param',
      type({
        pacerUserId: type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
