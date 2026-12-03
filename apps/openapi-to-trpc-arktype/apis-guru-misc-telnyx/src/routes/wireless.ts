import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WdrReportRequestSchema, WdrReportSchema } from '../components'

const t = initTRPC.create()

export const wirelessRouter = t.router({
  getWirelessDetailRecordsReports: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'data?': type(WdrReportSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWirelessDetailRecordsReports: t.procedure
    .input(WdrReportRequestSchema)
    .output(type({ 'data?': WdrReportSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessDetailRecordsReportsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': WdrReportSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessDetailRecordsReportsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': WdrReportSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
