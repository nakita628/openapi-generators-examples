import { initTRPC, TRPCError } from '@trpc/server'
import { GetBlockRequestSchema, GetBlockSchema } from '../components'

const t = initTRPC.create()

export const getBlockRouter = t.router({
  postGetBlock: t.procedure
    .input(GetBlockRequestSchema)
    .output(GetBlockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
