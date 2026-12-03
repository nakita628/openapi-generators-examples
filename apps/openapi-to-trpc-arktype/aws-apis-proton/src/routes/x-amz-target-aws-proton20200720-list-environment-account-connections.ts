import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EnvironmentAccountConnectionRequesterAccountTypeSchema,
  EnvironmentAccountConnectionStatusListSchema,
  ListEnvironmentAccountConnectionsOutputSchema,
  ResourceNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListEnvironmentAccountConnectionsRouter = t.router({
  postXAmzTargetAwsProton20200720ListEnvironmentAccountConnections: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'environmentName?': type(ResourceNameSchema).and(
          type('unknown').describe(
            "The environment name that's associated with each listed environment account connection.",
          ),
        ),
        requestedBy: type(EnvironmentAccountConnectionRequesterAccountTypeSchema).and(
          type('unknown').describe(
            'The type of account making the <code>ListEnvironmentAccountConnections</code> request.',
          ),
        ),
        'statuses?': type(EnvironmentAccountConnectionStatusListSchema).and(
          type('unknown').describe(
            'The status details for each listed environment account connection.',
          ),
        ),
      }),
    )
    .output(ListEnvironmentAccountConnectionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
