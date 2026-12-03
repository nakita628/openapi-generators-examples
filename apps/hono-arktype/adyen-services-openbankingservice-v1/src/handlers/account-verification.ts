import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AccountVerificationRoutesRequestSchema } from '../components'

export const accountVerificationHandler = new Hono()
  .get(
    '/accountVerification/reports/:code',
    sValidator(
      'param',
      type({
        code: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accountVerification/routes',
    sValidator('json', AccountVerificationRoutesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
