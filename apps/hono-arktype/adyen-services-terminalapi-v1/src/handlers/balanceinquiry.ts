import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { BalanceInquiryRequestSchema } from '../components'

export const balanceinquiryHandler = new Hono().post(
  '/balanceinquiry',
  sValidator('json', BalanceInquiryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
