import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const grantAccountsHandler = new Hono().get(
  '/grantAccounts/:id',
  sValidator('param', v.object({ id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
