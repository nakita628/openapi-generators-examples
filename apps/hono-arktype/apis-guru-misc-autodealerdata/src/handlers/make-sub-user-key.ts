import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EndpointListSchema } from '../components'

export const makeSubUserKeyHandler = new Hono().post(
  '/makeSubUserKey',
  sValidator('query', type({ apiID: 'string', apiKey: 'string', 'siteName?': 'string' })),
  sValidator('json', EndpointListSchema),
  (c) => { throw new Error('Not implemented') },
)
