import { Hono } from 'hono'
import {
  getActionDescribeClientVpnAuthorizationRulesHandler,
  postActionDescribeClientVpnAuthorizationRulesHandler,
} from '../routes'

export const actionDescribeClientVpnAuthorizationRulesHandler = new Hono()
  .get(
    '/#Action=DescribeClientVpnAuthorizationRules',
    getActionDescribeClientVpnAuthorizationRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeClientVpnAuthorizationRules',
    postActionDescribeClientVpnAuthorizationRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
