import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiRegistryHandler = new Hono().get(
  '/api-registry/:uuid',
  sValidator('param', type({ uuid: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
