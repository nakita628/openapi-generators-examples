import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TransferFundsRequestSchema } from '../components'

export const transferFundsHandler = new Hono().post(
  '/transferFunds',
  sValidator('json', Schema.toStandardSchemaV1(TransferFundsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
