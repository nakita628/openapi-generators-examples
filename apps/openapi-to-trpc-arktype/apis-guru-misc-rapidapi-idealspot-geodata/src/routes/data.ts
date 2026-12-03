import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeOccupationInsightSchema,
  Homevalueswithin1miRadiusofLocationSchema,
  ListAllLocalInsightsSchema,
} from '../components'

const t = initTRPC.create()

export const dataRouter = t.router({
  getDataInsights: t.procedure.output(ListAllLocalInsightsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDataInsightsInsightId: t.procedure
    .input(type({ 'insight_id:': 'string' }))
    .output(DescribeOccupationInsightSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataInsightsInsightIdQuery: t.procedure
    .input(type({ version: 'string', 'location[]': 'string', 'insight_id:': 'string' }))
    .output(Homevalueswithin1miRadiusofLocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
