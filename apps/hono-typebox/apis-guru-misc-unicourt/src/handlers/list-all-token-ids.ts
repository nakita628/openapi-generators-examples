import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AccessTokenRequestSchema } from '../components'

export const listAllTokenIdsHandler = new Hono().put(
  '/listAllTokenIds',
  tbValidator('json', AccessTokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
