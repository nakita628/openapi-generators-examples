import { Hono } from 'hono'
import {
  getActionDescribeInsightRulesHandler,
  postActionDescribeInsightRulesHandler,
} from '../routes'

export const actionDescribeInsightRulesHandler = new Hono()
  .get(
    '/#Action=DescribeInsightRules',
    getActionDescribeInsightRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeInsightRules',
    postActionDescribeInsightRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
