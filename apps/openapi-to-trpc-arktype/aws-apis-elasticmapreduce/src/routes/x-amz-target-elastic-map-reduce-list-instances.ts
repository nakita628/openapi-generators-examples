import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ClusterIdSchema,
  InstanceFleetIdSchema,
  InstanceFleetTypeSchema,
  InstanceGroupIdSchema,
  InstanceGroupTypeListSchema,
  InstanceStateListSchema,
  ListInstancesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListInstancesRouter = t.router({
  postXAmzTargetElasticMapReduceListInstances: t.procedure
    .input(
      type({
        'Marker?': 'string',
        ClusterId: type(ClusterIdSchema).and(
          type('unknown').describe(
            'The identifier of the cluster for which to list the instances.',
          ),
        ),
        'InstanceGroupId?': type(InstanceGroupIdSchema).and(
          type('unknown').describe(
            'The identifier of the instance group for which to list the instances.',
          ),
        ),
        'InstanceGroupTypes?': type(InstanceGroupTypeListSchema).and(
          type('unknown').describe('The type of instance group for which to list the instances.'),
        ),
        'InstanceFleetId?': type(InstanceFleetIdSchema).and(
          type('unknown').describe('The unique identifier of the instance fleet.'),
        ),
        'InstanceFleetType?': type(InstanceFleetTypeSchema).and(
          type('unknown').describe(
            'The node type of the instance fleet. For example MASTER, CORE, or TASK.',
          ),
        ),
        'InstanceStates?': type(InstanceStateListSchema).and(
          type('unknown').describe(
            'A list of instance states that will filter the instances returned with this request.',
          ),
        ),
      }),
    )
    .output(ListInstancesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
