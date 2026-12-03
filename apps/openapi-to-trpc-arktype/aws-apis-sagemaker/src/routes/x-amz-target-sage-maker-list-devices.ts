import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EntityNameSchema, ListDevicesResponseSchema, TimestampSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListDevicesRouter = t.router({
  postXAmzTargetSageMakerListDevices: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'LatestHeartbeatAfter?': type(TimestampSchema).and(
          type('unknown').describe('Select fleets where the job was updated after X'),
        ),
        'ModelName?': type(EntityNameSchema).and(
          type('unknown').describe(
            'A filter that searches devices that contains this name in any of their models.',
          ),
        ),
        'DeviceFleetName?': type(EntityNameSchema).and(
          type('unknown').describe(
            'Filter for fleets containing this name in their device fleet name.',
          ),
        ),
      }),
    )
    .output(ListDevicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
