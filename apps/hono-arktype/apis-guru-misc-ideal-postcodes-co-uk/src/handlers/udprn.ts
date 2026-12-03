import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ApiKeyParamSchema, FilterParamSchema } from '../components'

export const udprnHandler = new Hono().get(
  '/udprn/:udprn',
  sValidator('param', type({ udprn: 'string' })),
  sValidator('query', type({ 'api_key?': ApiKeyParamSchema, 'filter?': FilterParamSchema })),
  (c) => { throw new Error('Not implemented') },
)
