import { initTRPC, TRPCError } from '@trpc/server'
import { CreateGrantRequestSchema, CreateGrantResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceCreateGrantRouter = t.router({
  postXAmzTargetTrentServiceCreateGrant: t.procedure
    .input(CreateGrantRequestSchema)
    .output(CreateGrantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
