import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const contentHandler = new Hono().get(
  '/content/:path',
  sValidator('param', type({ path: type('string').and(/^(?!\/*api\/).*/) })),
  (c) => { throw new Error('Not implemented') },
)
