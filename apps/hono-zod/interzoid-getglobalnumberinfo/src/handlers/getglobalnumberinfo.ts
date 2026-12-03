import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getglobalnumberinfoHandler = new Hono().get(
  '/getglobalnumberinfo',
  sValidator('query', z.object({ license: z.string(), intlnumber: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
