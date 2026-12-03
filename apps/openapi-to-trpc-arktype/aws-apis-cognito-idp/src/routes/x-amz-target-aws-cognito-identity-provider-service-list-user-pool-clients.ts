import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListUserPoolClientsResponseSchema, UserPoolIdTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClientsRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClients: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        UserPoolId: type(UserPoolIdTypeSchema).and(
          type('unknown').describe(
            'The user pool ID for the user pool where you want to list user pool clients.',
          ),
        ),
      }),
    )
    .output(ListUserPoolClientsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
