import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArnSchema, DeviceEventTypeSchema, ListDeviceEventsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListDeviceEventsRouter = t.router({
  postXAmzTargetAlexaForBusinessListDeviceEvents: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        DeviceArn: type(ArnSchema).and(type('unknown').describe('The ARN of a device.')),
        'EventType?': type(DeviceEventTypeSchema).and(
          type('unknown').describe(
            "The event type to filter device events. If EventType isn't specified, this returns a list of all device events in reverse chronological order. If EventType is specified, this returns a list of device events for that EventType in reverse chronological order. ",
          ),
        ),
      }),
    )
    .output(ListDeviceEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
