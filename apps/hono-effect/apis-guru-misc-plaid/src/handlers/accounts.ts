import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AccountsBalanceGetRequestSchema, AccountsGetRequestSchema } from '../components'

export const accountsHandler = new Hono()
  .post(
    '/accounts/balance/get',
    sValidator('json', Schema.toStandardSchemaV1(AccountsBalanceGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/get',
    sValidator('json', Schema.toStandardSchemaV1(AccountsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
