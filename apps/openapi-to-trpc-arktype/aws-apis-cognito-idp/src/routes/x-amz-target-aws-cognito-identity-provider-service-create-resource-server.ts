import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateResourceServerRequestSchema,
  CreateResourceServerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceCreateResourceServerRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceCreateResourceServer: t.procedure
    .input(CreateResourceServerRequestSchema)
    .output(CreateResourceServerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
