import { initTRPC, TRPCError } from '@trpc/server'
import {
  RespondToAuthChallengeRequestSchema,
  RespondToAuthChallengeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceRespondToAuthChallengeRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceRespondToAuthChallenge: t.procedure
    .input(RespondToAuthChallengeRequestSchema)
    .output(RespondToAuthChallengeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
