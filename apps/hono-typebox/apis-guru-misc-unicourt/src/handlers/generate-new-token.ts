import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AccessTokenRequestSchema } from '../components'

export const generateNewTokenHandler = new Hono().post(
  '/generateNewToken',
  tbValidator('json', AccessTokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
