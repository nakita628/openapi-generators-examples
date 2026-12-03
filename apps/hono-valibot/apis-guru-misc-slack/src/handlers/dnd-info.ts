import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const dndInfoHandler = new Hono().get(
  '/dnd.info',
  sValidator('query', v.partial(v.object({ token: v.string(), user: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
