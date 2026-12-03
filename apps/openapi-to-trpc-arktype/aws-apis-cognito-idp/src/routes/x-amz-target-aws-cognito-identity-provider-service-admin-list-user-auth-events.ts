import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdminListUserAuthEventsResponseSchema,
  UserPoolIdTypeSchema,
  UsernameTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEventsRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEvents: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
        Username: type(UsernameTypeSchema).and(
          type('unknown').describe('The user pool username or an alias.'),
        ),
      }),
    )
    .output(AdminListUserAuthEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
