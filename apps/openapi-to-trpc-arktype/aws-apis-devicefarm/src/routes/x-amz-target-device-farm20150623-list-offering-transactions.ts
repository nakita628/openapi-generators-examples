import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListOfferingTransactionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListOfferingTransactionsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListOfferingTransactions: t.procedure
    .input(type({ 'nextToken?': 'string' }))
    .output(ListOfferingTransactionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
