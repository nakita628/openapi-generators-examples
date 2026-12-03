import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdminListGroupsForUserResponseSchema,
  UserPoolIdTypeSchema,
  UsernameTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUserRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUser: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        Username: type(UsernameTypeSchema).and(
          type('unknown').describe('The username for the user.'),
        ),
        UserPoolId: type(UserPoolIdTypeSchema).and(
          type('unknown').describe('The user pool ID for the user pool.'),
        ),
      }),
    )
    .output(AdminListGroupsForUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
