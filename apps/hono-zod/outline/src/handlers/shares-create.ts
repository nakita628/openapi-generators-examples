import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sharesCreateHandler = new Hono().post(
  '/shares.create',
  sValidator('json', z.xor([z.any(), z.any()])),
  (c) => { throw new Error('Not implemented') },
)
