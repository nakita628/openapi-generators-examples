import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AccessTokenRequestSchema } from '../components'

export const listAllTokenIdsHandler = new Hono().put(
  '/listAllTokenIds',
  sValidator('json', AccessTokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
