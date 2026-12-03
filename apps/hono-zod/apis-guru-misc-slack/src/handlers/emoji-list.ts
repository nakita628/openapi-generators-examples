import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const emojiListHandler = new Hono().get(
  '/emoji.list',
  sValidator('query', z.object({ token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
