import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { BalanceInquiryRequestSchema } from '../components'

export const balanceinquiryHandler = new Hono().post(
  '/balanceinquiry',
  tbValidator('json', BalanceInquiryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
