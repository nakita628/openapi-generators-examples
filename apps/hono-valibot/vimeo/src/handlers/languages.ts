import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const languagesHandler = new Hono().get(
  '/languages',
  sValidator('query', v.partial(v.object({ filter: v.literal('texttracks') }))),
  (c) => { throw new Error('Not implemented') },
)
