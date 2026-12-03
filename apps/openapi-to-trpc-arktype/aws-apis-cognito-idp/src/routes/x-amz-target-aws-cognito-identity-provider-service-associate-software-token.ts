import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateSoftwareTokenRequestSchema,
  AssociateSoftwareTokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAssociateSoftwareTokenRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAssociateSoftwareToken: t.procedure
    .input(AssociateSoftwareTokenRequestSchema)
    .output(AssociateSoftwareTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
