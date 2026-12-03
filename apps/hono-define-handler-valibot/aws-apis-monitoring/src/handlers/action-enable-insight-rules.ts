import { Hono } from 'hono'
import { getActionEnableInsightRulesHandler, postActionEnableInsightRulesHandler } from '../routes'

export const actionEnableInsightRulesHandler = new Hono()
  .get(
    '/#Action=EnableInsightRules',
    getActionEnableInsightRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=EnableInsightRules',
    postActionEnableInsightRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
