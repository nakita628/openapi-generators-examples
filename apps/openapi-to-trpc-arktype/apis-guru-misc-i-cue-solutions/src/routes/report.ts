import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PortfolioModelSchema } from '../components'

const t = initTRPC.create()

export const reportRouter = t.router({
  getReportPerformanceSkuRationalizationPlanningLevelId: t.procedure
    .input(
      type({ planningLevelId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .output(type(PortfolioModelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPerformancePlanningLevelId: t.procedure
    .input(type({ planningLevelId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPlanningLevelOrganization: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getReportPlanningLevelUser: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getReportUser: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
