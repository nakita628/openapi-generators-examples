import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pathHandler = new Hono().get(
  '/:path',
  sValidator('param', type({ path: type('string').and(/^(?!(api|feed)\/).*/) })),
  (c) => { throw new Error('Not implemented') },
)
