import { Hono } from 'hono'
import { getActionModifyRuleHandler, postActionModifyRuleHandler } from '../routes'

export const actionModifyRuleHandler = new Hono()
  .get(
    '/#Action=ModifyRule',
    getActionModifyRuleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyRule',
    postActionModifyRuleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
