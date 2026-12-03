import { Hono } from 'hono'
import {
  getActionListManagedInsightRulesHandler,
  postActionListManagedInsightRulesHandler,
} from '../routes'

export const actionListManagedInsightRulesHandler = new Hono()
  .get(
    '/#Action=ListManagedInsightRules',
    getActionListManagedInsightRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListManagedInsightRules',
    postActionListManagedInsightRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
