import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteRotationOverrideRequestSchema,
  DeleteRotationOverrideResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsDeleteRotationOverrideRouter = t.router({
  postXAmzTargetSSMContactsDeleteRotationOverride: t.procedure
    .input(DeleteRotationOverrideRequestSchema)
    .output(DeleteRotationOverrideResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
