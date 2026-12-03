import { Hono } from 'hono'
import { getActionCreateRuleHandler, postActionCreateRuleHandler } from '../routes'

export const actionCreateRuleHandler = new Hono()
  .get(
    '/#Action=CreateRule',
    getActionCreateRuleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateRule',
    postActionCreateRuleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
