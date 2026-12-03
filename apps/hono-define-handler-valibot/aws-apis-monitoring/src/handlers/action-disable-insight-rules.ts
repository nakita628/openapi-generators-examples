import { Hono } from 'hono'
import {
  getActionDisableInsightRulesHandler,
  postActionDisableInsightRulesHandler,
} from '../routes'

export const actionDisableInsightRulesHandler = new Hono()
  .get(
    '/#Action=DisableInsightRules',
    getActionDisableInsightRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisableInsightRules',
    postActionDisableInsightRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
