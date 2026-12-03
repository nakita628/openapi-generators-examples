import { initTRPC, TRPCError } from '@trpc/server'
import {
  RequestUploadCredentialsInputSchema,
  RequestUploadCredentialsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftRequestUploadCredentialsRouter = t.router({
  postXAmzTargetGameLiftRequestUploadCredentials: t.procedure
    .input(RequestUploadCredentialsInputSchema)
    .output(RequestUploadCredentialsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
