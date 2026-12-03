import { Hono } from 'hono'
import {
  getActionPutManagedInsightRulesHandler,
  postActionPutManagedInsightRulesHandler,
} from '../routes'

export const actionPutManagedInsightRulesHandler = new Hono()
  .get(
    '/#Action=PutManagedInsightRules',
    getActionPutManagedInsightRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PutManagedInsightRules',
    postActionPutManagedInsightRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
