import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const reportRouter = t.router({
  getReportReportStatusReportId: t.procedure.input(type({ reportId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getReportSubscriptionsByDate: t.procedure
    .input(
      type({
        requesterEmail: 'string',
        beginDate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        endDate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportSubscriptionsByStatus: t.procedure
    .input(
      type({
        requesterEmail: 'string',
        status: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportSubscriptionsOrderByDate: t.procedure
    .input(
      type({
        requesterEmail: 'string',
        beginDate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        endDate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportSubscriptionsScheduled: t.procedure
    .input(
      type({
        requesterEmail: 'string',
        beginDate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        endDate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportSubscriptionsUpdated: t.procedure
    .input(
      type({
        requesterEmail: 'string',
        beginDate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        endDate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
