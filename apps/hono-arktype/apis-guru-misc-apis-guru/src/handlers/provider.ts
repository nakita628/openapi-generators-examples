import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const providerHandler = new Hono().get(
  '/:provider/services.json',
  sValidator(
    'param',
    type({
      provider: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
