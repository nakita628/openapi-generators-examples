import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeploymentIdSchema,
  InstanceStatusListSchema,
  InstanceTypeListSchema,
  ListDeploymentInstancesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006ListDeploymentInstancesRouter = t.router({
  postXAmzTargetCodeDeploy20141006ListDeploymentInstances: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        deploymentId: type(DeploymentIdSchema).and(
          type('unknown').describe(' The unique ID of a deployment. '),
        ),
        'instanceStatusFilter?': type(InstanceStatusListSchema).and(
          type('unknown').describe(
            '<p>A subset of instances to list by status:</p> <ul> <li> <p> <code>Pending</code>: Include those instances with pending deployments.</p> </li> <li> <p> <code>InProgress</code>: Include those instances where deployments are still in progress.</p> </li> <li> <p> <code>Succeeded</code>: Include those instances with successful deployments.</p> </li> <li> <p> <code>Failed</code>: Include those instances with failed deployments.</p> </li> <li> <p> <code>Skipped</code>: Include those instances with skipped deployments.</p> </li> <li> <p> <code>Unknown</code>: Include those instances with deployments in an unknown state.</p> </li> </ul>',
          ),
        ),
        'instanceTypeFilter?': type(InstanceTypeListSchema).and(
          type('unknown').describe(
            'The set of instances in a blue/green deployment, either those in the original environment ("BLUE") or those in the replacement environment ("GREEN"), for which you want to view instance information.',
          ),
        ),
      }),
    )
    .output(ListDeploymentInstancesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
