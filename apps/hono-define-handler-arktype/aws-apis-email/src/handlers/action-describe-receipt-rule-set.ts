import { Hono } from 'hono'
import {
  getActionDescribeReceiptRuleSetHandler,
  postActionDescribeReceiptRuleSetHandler,
} from '../routes'

export const actionDescribeReceiptRuleSetHandler = new Hono()
  .get(
    '/#Action=DescribeReceiptRuleSet',
    getActionDescribeReceiptRuleSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeReceiptRuleSet',
    postActionDescribeReceiptRuleSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
