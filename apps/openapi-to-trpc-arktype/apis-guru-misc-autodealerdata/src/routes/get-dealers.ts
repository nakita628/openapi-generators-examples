import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DealershipDataRespSchema } from '../components'

const t = initTRPC.create()

export const getDealersRouter = t.router({
  getGetDealers: t.procedure
    .input(type({ jwt: 'string', zipCode: 'number.integer' }))
    .output(DealershipDataRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
