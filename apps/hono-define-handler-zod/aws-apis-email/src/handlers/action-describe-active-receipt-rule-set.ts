import { Hono } from 'hono'
import {
  getActionDescribeActiveReceiptRuleSetHandler,
  postActionDescribeActiveReceiptRuleSetHandler,
} from '../routes'

export const actionDescribeActiveReceiptRuleSetHandler = new Hono()
  .get(
    '/#Action=DescribeActiveReceiptRuleSet',
    getActionDescribeActiveReceiptRuleSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeActiveReceiptRuleSet',
    postActionDescribeActiveReceiptRuleSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
