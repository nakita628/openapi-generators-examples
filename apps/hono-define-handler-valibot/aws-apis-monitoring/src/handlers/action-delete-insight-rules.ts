import { Hono } from 'hono'
import { getActionDeleteInsightRulesHandler, postActionDeleteInsightRulesHandler } from '../routes'

export const actionDeleteInsightRulesHandler = new Hono()
  .get(
    '/#Action=DeleteInsightRules',
    getActionDeleteInsightRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteInsightRules',
    postActionDeleteInsightRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
