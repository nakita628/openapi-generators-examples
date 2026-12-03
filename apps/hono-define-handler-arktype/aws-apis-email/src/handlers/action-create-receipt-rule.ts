import { Hono } from 'hono'
import { getActionCreateReceiptRuleHandler, postActionCreateReceiptRuleHandler } from '../routes'

export const actionCreateReceiptRuleHandler = new Hono()
  .get(
    '/#Action=CreateReceiptRule',
    getActionCreateReceiptRuleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateReceiptRule',
    postActionCreateReceiptRuleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
