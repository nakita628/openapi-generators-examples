import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeregisterFromWorkMailRequestSchema,
  DeregisterFromWorkMailResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeregisterFromWorkMailRouter = t.router({
  postXAmzTargetWorkMailServiceDeregisterFromWorkMail: t.procedure
    .input(DeregisterFromWorkMailRequestSchema)
    .output(DeregisterFromWorkMailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
