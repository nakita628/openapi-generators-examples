import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateCustomEntityTypeRequestSchema,
  CreateCustomEntityTypeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateCustomEntityTypeRouter = t.router({
  postXAmzTargetAWSGlueCreateCustomEntityType: t.procedure
    .input(CreateCustomEntityTypeRequestSchema)
    .output(CreateCustomEntityTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
