import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v1Handler = new Hono().get(
  '/v1/nutrition',
  sValidator(
    'query',
    type({
      query: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
