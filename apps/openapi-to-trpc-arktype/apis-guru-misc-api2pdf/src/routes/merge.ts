import { initTRPC, TRPCError } from '@trpc/server'
import { ApiResponseSuccessSchema, MergeRequestSchema } from '../components'

const t = initTRPC.create()

export const mergeRouter = t.router({
  postMerge: t.procedure
    .input(MergeRequestSchema)
    .output(ApiResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
