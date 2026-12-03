import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AccessTokenRequestSchema } from '../components'

export const generateNewTokenHandler = new Hono().post(
  '/generateNewToken',
  sValidator('json', AccessTokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
