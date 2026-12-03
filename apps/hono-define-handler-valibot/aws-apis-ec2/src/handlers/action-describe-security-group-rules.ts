import { Hono } from 'hono'
import {
  getActionDescribeSecurityGroupRulesHandler,
  postActionDescribeSecurityGroupRulesHandler,
} from '../routes'

export const actionDescribeSecurityGroupRulesHandler = new Hono()
  .get(
    '/#Action=DescribeSecurityGroupRules',
    getActionDescribeSecurityGroupRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeSecurityGroupRules',
    postActionDescribeSecurityGroupRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
