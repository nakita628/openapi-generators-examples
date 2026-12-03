import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListResourceServersResponseSchema, UserPoolIdTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceListResourceServersRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceListResourceServers: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        UserPoolId: type(UserPoolIdTypeSchema).and(
          type('unknown').describe('The user pool ID for the user pool.'),
        ),
      }),
    )
    .output(ListResourceServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
