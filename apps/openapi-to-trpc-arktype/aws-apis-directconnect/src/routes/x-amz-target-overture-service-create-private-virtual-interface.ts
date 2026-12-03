import { initTRPC, TRPCError } from '@trpc/server'
import { CreatePrivateVirtualInterfaceRequestSchema, VirtualInterfaceSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceCreatePrivateVirtualInterfaceRouter = t.router({
  postXAmzTargetOvertureServiceCreatePrivateVirtualInterface: t.procedure
    .input(CreatePrivateVirtualInterfaceRequestSchema)
    .output(VirtualInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
