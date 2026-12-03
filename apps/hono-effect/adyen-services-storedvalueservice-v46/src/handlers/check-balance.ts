import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StoredValueBalanceCheckRequestSchema } from '../components'

export const checkBalanceHandler = new Hono().post(
  '/checkBalance',
  sValidator('json', Schema.toStandardSchemaV1(StoredValueBalanceCheckRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
