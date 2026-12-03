import { Hono } from 'hono'
import { getActionDeleteRuleHandler, postActionDeleteRuleHandler } from '../routes'

export const actionDeleteRuleHandler = new Hono()
  .get(
    '/#Action=DeleteRule',
    getActionDeleteRuleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteRule',
    postActionDeleteRuleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
