import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BillableMetricBaseInputSchema,
  BillableMetricCreateInputSchema,
  BillableMetricEvaluateExpressionInputSchema,
  BillableMetricEvaluateExpressionResultSchema,
  BillableMetricSchema,
  BillableMetricsPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const billableMetricsRouter = t.router({
  getBillableMetrics: t.procedure
    .input(type({ 'page?': 'number.integer', 'per_page?': 'number.integer' }))
    .output(BillableMetricsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillableMetrics: t.procedure
    .input(BillableMetricCreateInputSchema)
    .output(BillableMetricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillableMetricsEvaluateExpression: t.procedure
    .input(BillableMetricEvaluateExpressionInputSchema)
    .output(BillableMetricEvaluateExpressionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillableMetricsCode: t.procedure
    .input(type({ code: 'string' }))
    .output(BillableMetricSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBillableMetricsCode: t.procedure
    .input(type({ code: 'string', billable_metric: BillableMetricBaseInputSchema }))
    .output(BillableMetricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBillableMetricsCode: t.procedure
    .input(type({ code: 'string' }))
    .output(BillableMetricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
