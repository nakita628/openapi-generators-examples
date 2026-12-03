import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { BalanceInquiryRequestSchema } from '../components'

export const balanceinquiryHandler = new Hono().post(
  '/balanceinquiry',
  sValidator('json', Schema.toStandardSchemaV1(BalanceInquiryRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
