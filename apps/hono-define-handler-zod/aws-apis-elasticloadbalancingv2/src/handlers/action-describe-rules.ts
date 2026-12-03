import { Hono } from 'hono'
import { getActionDescribeRulesHandler, postActionDescribeRulesHandler } from '../routes'

export const actionDescribeRulesHandler = new Hono()
  .get(
    '/#Action=DescribeRules',
    getActionDescribeRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeRules',
    postActionDescribeRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
