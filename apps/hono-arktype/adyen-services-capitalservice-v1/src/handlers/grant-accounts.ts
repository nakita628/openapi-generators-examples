import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const grantAccountsHandler = new Hono().get(
  '/grantAccounts/:id',
  sValidator('param', type({ id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
