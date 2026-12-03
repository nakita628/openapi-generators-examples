import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const emojiListHandler = new Hono().get(
  '/emoji.list',
  sValidator('query', v.object({ token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
