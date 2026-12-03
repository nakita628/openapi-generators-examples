import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateVirtualInterfaceAttributesRequestSchema,
  VirtualInterfaceSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceUpdateVirtualInterfaceAttributesRouter = t.router({
  postXAmzTargetOvertureServiceUpdateVirtualInterfaceAttributes: t.procedure
    .input(UpdateVirtualInterfaceAttributesRequestSchema)
    .output(VirtualInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
