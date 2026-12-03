import { Hono } from 'hono'
import {
  getActionGetInsightRuleReportHandler,
  postActionGetInsightRuleReportHandler,
} from '../routes'

export const actionGetInsightRuleReportHandler = new Hono()
  .get(
    '/#Action=GetInsightRuleReport',
    getActionGetInsightRuleReportHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetInsightRuleReport',
    postActionGetInsightRuleReportHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
