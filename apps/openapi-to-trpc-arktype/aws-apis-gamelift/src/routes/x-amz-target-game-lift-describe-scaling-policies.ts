import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeScalingPoliciesOutputSchema,
  FleetIdOrArnSchema,
  LocationStringModelSchema,
  ScalingStatusTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeScalingPoliciesRouter = t.router({
  postXAmzTargetGameLiftDescribeScalingPolicies: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        FleetId: type(FleetIdOrArnSchema).and(
          type('unknown').describe(
            'A unique identifier for the fleet for which to retrieve scaling policies. You can use either the fleet ID or ARN value.',
          ),
        ),
        'StatusFilter?': type(ScalingStatusTypeSchema).and(
          type('unknown').describe(
            '<p>Scaling policy status to filter results on. A scaling policy is only in force when in an <code>ACTIVE</code> status.</p> <ul> <li> <p> <b>ACTIVE</b> -- The scaling policy is currently in force.</p> </li> <li> <p> <b>UPDATEREQUESTED</b> -- A request to update the scaling policy has been received.</p> </li> <li> <p> <b>UPDATING</b> -- A change is being made to the scaling policy.</p> </li> <li> <p> <b>DELETEREQUESTED</b> -- A request to delete the scaling policy has been received.</p> </li> <li> <p> <b>DELETING</b> -- The scaling policy is being deleted.</p> </li> <li> <p> <b>DELETED</b> -- The scaling policy has been deleted.</p> </li> <li> <p> <b>ERROR</b> -- An error occurred in creating the policy. It should be removed and recreated.</p> </li> </ul>',
          ),
        ),
        'Location?': type(LocationStringModelSchema).and(
          type('unknown').describe(
            " The fleet location. If you don't specify this value, the response contains the scaling policies of every location in the fleet. ",
          ),
        ),
      }),
    )
    .output(DescribeScalingPoliciesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
