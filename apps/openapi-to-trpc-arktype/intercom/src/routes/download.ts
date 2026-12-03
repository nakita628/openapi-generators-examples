import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const downloadRouter = t.router({
  getDownloadReportingDataJobIdentifier: t.procedure
    .input(type({ job_identifier: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDownloadContentDataJobIdentifier: t.procedure
    .input(type({ job_identifier: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
