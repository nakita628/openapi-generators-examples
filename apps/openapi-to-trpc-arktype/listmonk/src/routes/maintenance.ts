import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const maintenanceRouter = t.router({
  deleteMaintenanceSubscribersType: t.procedure
    .input(type({ type: 'string' }))
    .output(type({ 'data?': type({ 'count?': 'number.integer' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMaintenanceAnalyticsType: t.procedure
    .input(type({ type: 'string' }))
    .output(type({ 'data?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMaintenanceSubscriptionsUnconfirmed: t.procedure
    .output(type({ 'data?': type({ 'count?': 'number.integer' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
