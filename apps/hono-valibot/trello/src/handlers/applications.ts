import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const applicationsHandler = new Hono().get(
  '/applications/:key/compliance',
  sValidator('param', v.object({ key: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
