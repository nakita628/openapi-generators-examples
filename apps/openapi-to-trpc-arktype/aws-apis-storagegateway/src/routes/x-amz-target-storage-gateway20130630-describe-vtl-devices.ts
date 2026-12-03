import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeVTLDevicesOutputSchema,
  GatewayARNSchema,
  VTLDeviceARNsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeVTLDevicesRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeVTLDevices: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'Marker?': 'string',
        GatewayARN: GatewayARNSchema,
        'VTLDeviceARNs?': type(VTLDeviceARNsSchema).and(
          type('unknown').describe(
            '<p>An array of strings, where each string represents the Amazon Resource Name (ARN) of a VTL device.</p> <note> <p>All of the specified VTL devices must be from the same gateway. If no VTL devices are specified, the result will contain all devices on the specified gateway.</p> </note>',
          ),
        ),
      }),
    )
    .output(DescribeVTLDevicesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
