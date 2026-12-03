import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ApiKeyParamSchema, FilterParamSchema } from '../components'

export const umprnHandler = new Hono().get(
  '/umprn/:umprn',
  sValidator('param', type({ umprn: 'string' })),
  sValidator('query', type({ 'api_key?': ApiKeyParamSchema, 'filter?': FilterParamSchema })),
  (c) => { throw new Error('Not implemented') },
)
