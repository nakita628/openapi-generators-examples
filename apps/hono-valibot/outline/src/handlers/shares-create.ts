import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sharesCreateHandler = new Hono().post(
  '/shares.create',
  sValidator('json', v.union([v.any(), v.any()])),
  (c) => { throw new Error('Not implemented') },
)
