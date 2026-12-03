import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const plusRouter = t.router({
  getPlusModels: t.procedure
    .input(type({ 'filterByCurrentModelDetector?': 'boolean' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlusValidate: t.procedure.output(type('unknown')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
