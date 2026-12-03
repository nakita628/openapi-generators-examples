import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const botsInfoHandler = new Hono().get(
  '/bots.info',
  sValidator('query', type({ token: 'string', 'bot?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
