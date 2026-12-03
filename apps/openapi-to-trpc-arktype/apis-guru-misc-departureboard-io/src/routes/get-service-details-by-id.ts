import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getServiceDetailsByIDRouter = t.router({
  getGetServiceDetailsByIDServiceID: t.procedure
    .input(type({ serviceID: 'string', apiKey: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
