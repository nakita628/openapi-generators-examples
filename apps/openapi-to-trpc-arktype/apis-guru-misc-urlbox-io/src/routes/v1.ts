import { initTRPC, TRPCError } from '@trpc/server'
import { RenderRequestSchema, RenderResponseSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1RenderSync: t.procedure
    .input(RenderRequestSchema)
    .output(RenderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
