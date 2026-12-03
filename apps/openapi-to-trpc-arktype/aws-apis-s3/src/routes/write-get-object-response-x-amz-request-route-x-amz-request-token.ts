import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const WriteGetObjectResponseXAmzRequestRouteXAmzRequestTokenRouter = t.router({
  postWriteGetObjectResponseXAmzRequestRouteXAmzRequestToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
