import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GlobalHealthReportIndicatorHealthStatusSchema,
  GlobalHealthReportIndicatorsSchema,
  TypesDurationSchema,
} from '../components'

const t = initTRPC.create()

export const healthReportRouter = t.router({
  getHealthReport: t.procedure
    .input(type({ 'timeout?': TypesDurationSchema, 'verbose?': 'boolean', 'size?': 'number' }))
    .output(
      type({
        cluster_name: 'string',
        indicators: GlobalHealthReportIndicatorsSchema,
        'status?': GlobalHealthReportIndicatorHealthStatusSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthReportFeature: t.procedure
    .input(
      type({
        feature: 'string | string[]',
        'timeout?': TypesDurationSchema,
        'verbose?': 'boolean',
        'size?': 'number',
      }),
    )
    .output(
      type({
        cluster_name: 'string',
        indicators: GlobalHealthReportIndicatorsSchema,
        'status?': GlobalHealthReportIndicatorHealthStatusSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
