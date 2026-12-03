import { Hono } from 'hono'
import {
  getActionDescribeReceiptRuleHandler,
  postActionDescribeReceiptRuleHandler,
} from '../routes'

export const actionDescribeReceiptRuleHandler = new Hono()
  .get(
    '/#Action=DescribeReceiptRule',
    getActionDescribeReceiptRuleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeReceiptRule',
    postActionDescribeReceiptRuleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
