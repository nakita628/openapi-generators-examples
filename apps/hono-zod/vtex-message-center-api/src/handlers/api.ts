import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono().post(
  '/api/mail-service/pvt/providers/:EmailProvider/dkim',
  sValidator('param', z.object({ EmailProvider: z.string().default('help@valdie.co') })),
  (c) => { throw new Error('Not implemented') },
)
