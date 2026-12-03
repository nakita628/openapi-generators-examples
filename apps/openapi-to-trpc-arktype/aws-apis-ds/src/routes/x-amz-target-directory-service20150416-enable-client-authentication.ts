import { initTRPC, TRPCError } from '@trpc/server'
import {
  EnableClientAuthenticationRequestSchema,
  EnableClientAuthenticationResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416EnableClientAuthenticationRouter = t.router({
  postXAmzTargetDirectoryService20150416EnableClientAuthentication: t.procedure
    .input(EnableClientAuthenticationRequestSchema)
    .output(EnableClientAuthenticationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
