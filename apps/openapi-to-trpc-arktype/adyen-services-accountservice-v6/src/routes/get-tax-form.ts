import { initTRPC, TRPCError } from '@trpc/server'
import { GetTaxFormRequestSchema, GetTaxFormResponseSchema } from '../components'

const t = initTRPC.create()

export const getTaxFormRouter = t.router({
  postGetTaxForm: t.procedure
    .input(GetTaxFormRequestSchema)
    .output(GetTaxFormResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
