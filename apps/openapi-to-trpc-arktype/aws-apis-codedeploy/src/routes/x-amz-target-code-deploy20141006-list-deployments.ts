import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApplicationNameSchema,
  DeploymentGroupNameSchema,
  DeploymentStatusListSchema,
  ExternalIdSchema,
  ListDeploymentsOutputSchema,
  TimeRangeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006ListDeploymentsRouter = t.router({
  postXAmzTargetCodeDeploy20141006ListDeployments: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'applicationName?': type(ApplicationNameSchema).and(
          type('unknown').describe(
            '<p>The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.</p> <note> <p>If <code>applicationName</code> is specified, then <code>deploymentGroupName</code> must be specified. If it is not specified, then <code>deploymentGroupName</code> must not be specified. </p> </note>',
          ),
        ),
        'deploymentGroupName?': type(DeploymentGroupNameSchema).and(
          type('unknown').describe(
            '<p>The name of a deployment group for the specified application.</p> <note> <p>If <code>deploymentGroupName</code> is specified, then <code>applicationName</code> must be specified. If it is not specified, then <code>applicationName</code> must not be specified. </p> </note>',
          ),
        ),
        'externalId?': type(ExternalIdSchema).and(
          type('unknown').describe(
            'The unique ID of an external resource for returning deployments linked to the external resource.',
          ),
        ),
        'includeOnlyStatuses?': type(DeploymentStatusListSchema).and(
          type('unknown').describe(
            '<p>A subset of deployments to list by status:</p> <ul> <li> <p> <code>Created</code>: Include created deployments in the resulting list.</p> </li> <li> <p> <code>Queued</code>: Include queued deployments in the resulting list.</p> </li> <li> <p> <code>In Progress</code>: Include in-progress deployments in the resulting list.</p> </li> <li> <p> <code>Succeeded</code>: Include successful deployments in the resulting list.</p> </li> <li> <p> <code>Failed</code>: Include failed deployments in the resulting list.</p> </li> <li> <p> <code>Stopped</code>: Include stopped deployments in the resulting list.</p> </li> </ul>',
          ),
        ),
        'createTimeRange?': type(TimeRangeSchema).and(
          type('unknown').describe(
            'A time range (start and end) for returning a subset of the list of deployments.',
          ),
        ),
      }),
    )
    .output(ListDeploymentsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
