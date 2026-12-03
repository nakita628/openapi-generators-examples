import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListGroupsResponseSchema, UserPoolIdTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceListGroupsRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceListGroups: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        UserPoolId: type(UserPoolIdTypeSchema).and(
          type('unknown').describe('The user pool ID for the user pool.'),
        ),
      }),
    )
    .output(ListGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
