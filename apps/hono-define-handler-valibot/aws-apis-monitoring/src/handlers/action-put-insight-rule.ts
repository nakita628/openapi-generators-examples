import { Hono } from 'hono'
import { getActionPutInsightRuleHandler, postActionPutInsightRuleHandler } from '../routes'

export const actionPutInsightRuleHandler = new Hono()
  .get(
    '/#Action=PutInsightRule',
    getActionPutInsightRuleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PutInsightRule',
    postActionPutInsightRuleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
