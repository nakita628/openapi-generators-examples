import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AccountsGetRequestSchema, AccountsBalanceGetRequestSchema } from '../components'

export const accountsHandler = new Hono()
  .post(
    '/accounts/get',
    sValidator('json', Schema.toStandardSchemaV1(AccountsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/balance/get',
    sValidator('json', Schema.toStandardSchemaV1(AccountsBalanceGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
