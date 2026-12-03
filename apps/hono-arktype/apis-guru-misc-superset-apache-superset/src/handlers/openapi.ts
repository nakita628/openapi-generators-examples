import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const openapiHandler = new Hono().get(
  '/openapi/:version/_openapi',
  sValidator('param', type({ version: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
