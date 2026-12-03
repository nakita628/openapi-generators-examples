import { initTRPC, TRPCError } from '@trpc/server'
import { GetContactRequestSchema, GetContactResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsGetContactRouter = t.router({
  postXAmzTargetSSMContactsGetContact: t.procedure
    .input(GetContactRequestSchema)
    .output(GetContactResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
