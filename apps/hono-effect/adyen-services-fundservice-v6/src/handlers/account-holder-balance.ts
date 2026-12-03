import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AccountHolderBalanceRequestSchema } from '../components'

export const accountHolderBalanceHandler = new Hono().post(
  '/accountHolderBalance',
  sValidator('json', Schema.toStandardSchemaV1(AccountHolderBalanceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
