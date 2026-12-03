import { Hono } from 'hono'
import {
  getActionSetReceiptRulePositionHandler,
  postActionSetReceiptRulePositionHandler,
} from '../routes'

export const actionSetReceiptRulePositionHandler = new Hono()
  .get(
    '/#Action=SetReceiptRulePosition',
    getActionSetReceiptRulePositionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetReceiptRulePosition',
    postActionSetReceiptRulePositionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
