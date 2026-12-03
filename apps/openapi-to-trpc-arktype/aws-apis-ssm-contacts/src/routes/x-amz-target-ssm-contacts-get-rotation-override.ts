import { initTRPC, TRPCError } from '@trpc/server'
import { GetRotationOverrideRequestSchema, GetRotationOverrideResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsGetRotationOverrideRouter = t.router({
  postXAmzTargetSSMContactsGetRotationOverride: t.procedure
    .input(GetRotationOverrideRequestSchema)
    .output(GetRotationOverrideResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
