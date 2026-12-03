import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DealershipDataRespSchema } from '../components'

const t = initTRPC.create()

export const getDealersByIDRouter = t.router({
  getGetDealersByID: t.procedure
    .input(type({ jwt: 'string', dealerID: 'number.integer' }))
    .output(DealershipDataRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
