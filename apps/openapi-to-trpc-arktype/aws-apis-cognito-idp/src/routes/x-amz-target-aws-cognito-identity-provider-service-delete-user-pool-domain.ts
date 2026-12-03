import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteUserPoolDomainRequestSchema,
  DeleteUserPoolDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolDomainRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolDomain: t.procedure
    .input(DeleteUserPoolDomainRequestSchema)
    .output(DeleteUserPoolDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
