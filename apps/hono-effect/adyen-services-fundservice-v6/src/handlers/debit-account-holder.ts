import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DebitAccountHolderRequestSchema } from '../components'

export const debitAccountHolderHandler = new Hono().post(
  '/debitAccountHolder',
  sValidator('json', Schema.toStandardSchemaV1(DebitAccountHolderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
