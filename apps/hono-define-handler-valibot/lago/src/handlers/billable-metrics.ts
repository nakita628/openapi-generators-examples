import { Hono } from 'hono'
import {
  getBillableMetricsHandler,
  postBillableMetricsHandler,
  postBillableMetricsEvaluateExpressionHandler,
  getBillableMetricsCodeHandler,
  putBillableMetricsCodeHandler,
  deleteBillableMetricsCodeHandler,
} from '../routes'

export const billableMetricsHandler = new Hono()
  .get(
    '/billable_metrics',
    getBillableMetricsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/billable_metrics',
    postBillableMetricsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/billable_metrics/evaluate_expression',
    postBillableMetricsEvaluateExpressionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billable_metrics/:code',
    getBillableMetricsCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/billable_metrics/:code',
    putBillableMetricsCodeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/billable_metrics/:code',
    deleteBillableMetricsCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
