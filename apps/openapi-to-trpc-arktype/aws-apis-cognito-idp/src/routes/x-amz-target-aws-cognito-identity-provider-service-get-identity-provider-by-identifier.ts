import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetIdentityProviderByIdentifierRequestSchema,
  GetIdentityProviderByIdentifierResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceGetIdentityProviderByIdentifierRouter =
  t.router({
    postXAmzTargetAWSCognitoIdentityProviderServiceGetIdentityProviderByIdentifier: t.procedure
      .input(GetIdentityProviderByIdentifierRequestSchema)
      .output(GetIdentityProviderByIdentifierResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
