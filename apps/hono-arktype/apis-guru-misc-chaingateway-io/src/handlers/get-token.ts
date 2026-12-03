import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetTokenRequestSchema } from '../components'

export const getTokenHandler = new Hono().post(
  '/getToken',
  sValidator('header', type({ authorization: 'string' })),
  sValidator('json', GetTokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
