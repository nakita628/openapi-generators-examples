import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DataExtractsEventResponseSchema, DataExtractsUserDataResponseSchema } from '../components'

const t = initTRPC.create()

export const dataExtractsRouter = t.router({
  getDataExtractsEvents: t.procedure
    .input(type({ eventName: 'string', fromDate: 'string', toDate: 'string' }))
    .output(DataExtractsEventResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataExtractsUserData: t.procedure
    .input(type({ fromDate: 'string', loginName: 'string', toDate: 'string' }))
    .output(DataExtractsUserDataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
