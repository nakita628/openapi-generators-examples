import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const emojiListHandler = new Hono().get(
  '/emoji.list',
  sValidator('query', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
