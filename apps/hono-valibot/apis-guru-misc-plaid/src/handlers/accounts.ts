import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AccountsBalanceGetRequestSchema, AccountsGetRequestSchema } from '../components'

export const accountsHandler = new Hono()
  .post('/accounts/balance/get', sValidator('json', AccountsBalanceGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/accounts/get', sValidator('json', AccountsGetRequestSchema), (c) => { throw new Error('Not implemented') })
