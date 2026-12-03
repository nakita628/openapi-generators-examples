import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AccountsGetRequestSchema, AccountsBalanceGetRequestSchema } from '../components'

export const accountsHandler = new Hono()
  .post('/accounts/get', sValidator('json', AccountsGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/accounts/balance/get', sValidator('json', AccountsBalanceGetRequestSchema), (c) => { throw new Error('Not implemented') })
