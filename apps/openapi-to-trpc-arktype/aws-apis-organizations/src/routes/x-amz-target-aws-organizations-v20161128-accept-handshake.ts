import { initTRPC, TRPCError } from '@trpc/server'
import { AcceptHandshakeRequestSchema, AcceptHandshakeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128AcceptHandshakeRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128AcceptHandshake: t.procedure
    .input(AcceptHandshakeRequestSchema)
    .output(AcceptHandshakeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
