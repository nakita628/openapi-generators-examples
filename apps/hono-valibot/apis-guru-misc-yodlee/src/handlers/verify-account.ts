import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { VerifyAccountRequestSchema } from '../components'

export const verifyAccountHandler = new Hono().post(
  '/verifyAccount/:providerAccountId',
  sValidator('param', v.object({ providerAccountId: v.string() })),
  sValidator('json', VerifyAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
