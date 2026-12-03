import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { VerifyAccountRequestSchema } from '../components'

export const verifyAccountHandler = new Hono().post(
  '/verifyAccount/:providerAccountId',
  sValidator('param', type({ providerAccountId: 'string' })),
  sValidator('json', VerifyAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
