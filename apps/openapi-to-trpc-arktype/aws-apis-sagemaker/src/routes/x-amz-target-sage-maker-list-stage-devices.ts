import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BooleanSchema, EntityNameSchema, ListStageDevicesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListStageDevicesRouter = t.router({
  postXAmzTargetSageMakerListStageDevices: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        EdgeDeploymentPlanName: type(EntityNameSchema).and(
          type('unknown').describe('The name of the edge deployment plan.'),
        ),
        'ExcludeDevicesDeployedInOtherStage?': type(BooleanSchema).and(
          type('unknown').describe('Toggle for excluding devices deployed in other stages.'),
        ),
        StageName: type(EntityNameSchema).and(
          type('unknown').describe('The name of the stage in the deployment.'),
        ),
      }),
    )
    .output(ListStageDevicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
