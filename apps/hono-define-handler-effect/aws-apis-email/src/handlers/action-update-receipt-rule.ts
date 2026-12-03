import { Hono } from 'hono'
import { getActionUpdateReceiptRuleHandler, postActionUpdateReceiptRuleHandler } from '../routes'

export const actionUpdateReceiptRuleHandler = new Hono()
  .get(
    '/#Action=UpdateReceiptRule',
    getActionUpdateReceiptRuleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateReceiptRule',
    postActionUpdateReceiptRuleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
