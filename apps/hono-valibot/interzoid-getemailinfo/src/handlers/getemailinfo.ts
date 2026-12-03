import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getemailinfoHandler = new Hono().get(
  '/getemailinfo',
  sValidator('query', v.object({ license: v.string(), email: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
