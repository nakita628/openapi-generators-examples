import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AccountCartAddSchema } from '../components'

export const accountCartAddJsonHandler = new Hono().post(
  '/account.cart.add.json',
  sValidator('json', Schema.toStandardSchemaV1(AccountCartAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
