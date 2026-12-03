import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono().post(
  '/api/mail-service/pvt/providers/:EmailProvider/dkim',
  sValidator('param', v.object({ EmailProvider: v.optional(v.string(), 'help@valdie.co') })),
  (c) => { throw new Error('Not implemented') },
)
