import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const s3Handler = new Hono().get(
  '/s3/private/:rest',
  sValidator('param', v.object({ rest: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
