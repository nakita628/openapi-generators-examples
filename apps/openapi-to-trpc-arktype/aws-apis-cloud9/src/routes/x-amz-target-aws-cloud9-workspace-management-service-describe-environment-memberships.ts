import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeEnvironmentMembershipsResultSchema,
  EnvironmentIdSchema,
  PermissionsListSchema,
  UserArnSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMembershipsRouter =
  t.router({
    postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMemberships: t.procedure
      .input(
        type({
          'maxResults?': 'string',
          'nextToken?': 'string',
          'userArn?': type(UserArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of an individual environment member to get information about. If no value is specified, information about all environment members are returned.',
            ),
          ),
          'environmentId?': type(EnvironmentIdSchema).and(
            type('unknown').describe(
              'The ID of the environment to get environment member information about.',
            ),
          ),
          'permissions?': type(PermissionsListSchema).and(
            type('unknown').describe(
              '<p>The type of environment member permissions to get information about. Available values include:</p> <ul> <li> <p> <code>owner</code>: Owns the environment.</p> </li> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul> <p>If no value is specified, information about all environment members are returned.</p>',
            ),
          ),
        }),
      )
      .output(DescribeEnvironmentMembershipsResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
