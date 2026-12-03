import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { VerifyAccountRequestSchema } from '../components'

export const verifyAccountHandler = new Hono().post(
  '/verifyAccount/:providerAccountId',
  tbValidator('param', Type.Object({ providerAccountId: Type.String() })),
  tbValidator('json', VerifyAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
