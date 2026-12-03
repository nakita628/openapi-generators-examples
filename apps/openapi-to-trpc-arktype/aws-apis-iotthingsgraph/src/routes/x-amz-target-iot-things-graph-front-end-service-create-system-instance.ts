import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateSystemInstanceRequestSchema,
  CreateSystemInstanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstanceRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstance: t.procedure
    .input(CreateSystemInstanceRequestSchema)
    .output(CreateSystemInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
