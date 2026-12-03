import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PayoutAccountHolderRequestSchema } from '../components'

export const payoutAccountHolderHandler = new Hono().post(
  '/payoutAccountHolder',
  sValidator('json', Schema.toStandardSchemaV1(PayoutAccountHolderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
