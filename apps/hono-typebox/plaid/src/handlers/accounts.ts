import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AccountsGetRequestSchema, AccountsBalanceGetRequestSchema } from '../components'

export const accountsHandler = new Hono()
  .post('/accounts/get', tbValidator('json', AccountsGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/accounts/balance/get', tbValidator('json', AccountsBalanceGetRequestSchema), (c) => { throw new Error('Not implemented') })
