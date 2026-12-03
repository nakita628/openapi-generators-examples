import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const judgeHandler = new Hono().get(
  '/judge/:judgeId',
  sValidator(
    'param',
    type({
      judgeId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
