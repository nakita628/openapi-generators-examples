import { Hono } from 'hono'
import {
  getActionModifySecurityGroupRulesHandler,
  postActionModifySecurityGroupRulesHandler,
} from '../routes'

export const actionModifySecurityGroupRulesHandler = new Hono()
  .get(
    '/#Action=ModifySecurityGroupRules',
    getActionModifySecurityGroupRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifySecurityGroupRules',
    postActionModifySecurityGroupRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
