import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { QuerySchema } from '../components'

export const queryHandler = new Hono().post(
  '/Query',
  sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
  sValidator('json', QuerySchema),
  (c) => { throw new Error('Not implemented') },
)
