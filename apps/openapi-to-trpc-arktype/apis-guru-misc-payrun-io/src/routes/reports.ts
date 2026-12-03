import { initTRPC, TRPCError } from '@trpc/server'
import { LinkCollectionSchema, LinkSchema, ReportDefinitionSchema } from '../components'

const t = initTRPC.create()

export const ReportsRouter = t.router({
  getReports: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postReports: t.procedure
    .input(ReportDefinitionSchema)
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
