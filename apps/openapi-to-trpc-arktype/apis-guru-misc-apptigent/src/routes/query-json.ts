import { initTRPC, TRPCError } from '@trpc/server'
import { InputDataQuerySchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const QueryJSONRouter = t.router({
  postQueryJSON: t.procedure
    .input(InputDataQuerySchema)
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
