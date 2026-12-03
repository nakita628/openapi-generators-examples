import { initTRPC, TRPCError } from '@trpc/server'
import {
  ResendConfirmationCodeRequestSchema,
  ResendConfirmationCodeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceResendConfirmationCodeRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceResendConfirmationCode: t.procedure
    .input(ResendConfirmationCodeRequestSchema)
    .output(ResendConfirmationCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
