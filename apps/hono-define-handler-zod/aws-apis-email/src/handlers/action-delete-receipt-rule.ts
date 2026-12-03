import { Hono } from 'hono'
import { getActionDeleteReceiptRuleHandler, postActionDeleteReceiptRuleHandler } from '../routes'

export const actionDeleteReceiptRuleHandler = new Hono()
  .get(
    '/#Action=DeleteReceiptRule',
    getActionDeleteReceiptRuleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteReceiptRule',
    postActionDeleteReceiptRuleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
