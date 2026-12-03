import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getglobalnumberinfoHandler = new Hono().get(
  '/getglobalnumberinfo',
  sValidator('query', v.object({ license: v.string(), intlnumber: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
