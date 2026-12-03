import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { VerifyAccountRequestSchema } from '../components'

export const verifyAccountHandler = new Hono().post(
  '/verifyAccount/:providerAccountId',
  sValidator('param', z.object({ providerAccountId: z.string() })),
  sValidator('json', VerifyAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
