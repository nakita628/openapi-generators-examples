import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ApiKeyParamSchema } from '../components'

export const emailsHandler = new Hono().get(
  '/emails',
  sValidator('query', type({ api_key: ApiKeyParamSchema, query: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
