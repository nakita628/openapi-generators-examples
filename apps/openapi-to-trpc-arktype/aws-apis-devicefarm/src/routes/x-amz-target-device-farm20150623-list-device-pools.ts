import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AmazonResourceNameSchema,
  DevicePoolTypeSchema,
  ListDevicePoolsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListDevicePoolsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListDevicePools: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        arn: type(AmazonResourceNameSchema).and(type('unknown').describe('The project ARN.')),
        'type?': type(DevicePoolTypeSchema).and(
          type('unknown').describe(
            "<p>The device pools' type.</p> <p>Allowed values include:</p> <ul> <li> <p>CURATED: A device pool that is created and managed by AWS Device Farm.</p> </li> <li> <p>PRIVATE: A device pool that is created and managed by the device pool developer.</p> </li> </ul>",
          ),
        ),
      }),
    )
    .output(ListDevicePoolsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
