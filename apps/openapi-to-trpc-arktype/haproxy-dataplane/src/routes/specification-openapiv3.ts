import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const specificationOpenapiv3Router = t.router({
  getSpecificationOpenapiv3: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
