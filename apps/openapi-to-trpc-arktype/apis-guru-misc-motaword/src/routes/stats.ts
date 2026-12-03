import { initTRPC, TRPCError } from '@trpc/server'
import {
  ClientProjectStatsSchema,
  ClientStringStatsSchema,
  CommissionStatsSchema,
  PopularLanguagePairsSchema,
  ReportFilterSchema,
  StatsSchema,
} from '../components'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStats: t.procedure.output(StatsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatsCommissions: t.procedure.output(CommissionStatsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postStatsCommissions: t.procedure
    .input(ReportFilterSchema)
    .output(CommissionStatsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsPopularPairs: t.procedure.output(PopularLanguagePairsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatsProjects: t.procedure.output(ClientProjectStatsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatsStrings: t.procedure.output(ClientStringStatsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
