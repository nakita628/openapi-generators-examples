import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GroupNameTypeSchema,
  ListUsersInGroupResponseSchema,
  UserPoolIdTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroupRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroup: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        UserPoolId: type(UserPoolIdTypeSchema).and(
          type('unknown').describe('The user pool ID for the user pool.'),
        ),
        GroupName: type(GroupNameTypeSchema).and(
          type('unknown').describe('The name of the group.'),
        ),
      }),
    )
    .output(ListUsersInGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
