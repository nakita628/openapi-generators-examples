import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListIdentityProvidersResponseSchema, UserPoolIdTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceListIdentityProvidersRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceListIdentityProviders: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
      }),
    )
    .output(ListIdentityProvidersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
