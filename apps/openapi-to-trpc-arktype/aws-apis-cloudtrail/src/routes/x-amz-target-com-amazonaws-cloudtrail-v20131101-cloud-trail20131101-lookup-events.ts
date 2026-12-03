import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DateSchema,
  EventCategorySchema,
  LookupAttributesListSchema,
  LookupEventsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101LookupEventsRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101LookupEvents: t.procedure
      .input(
        type({
          'MaxResults?': 'string',
          'NextToken?': 'string',
          'LookupAttributes?': type(LookupAttributesListSchema).and(
            type('unknown').describe(
              'Contains a list of lookup attributes. Currently the list can contain only one item.',
            ),
          ),
          'StartTime?': type(DateSchema).and(
            type('unknown').describe(
              'Specifies that only events that occur after or at the specified time are returned. If the specified start time is after the specified end time, an error is returned.',
            ),
          ),
          'EndTime?': type(DateSchema).and(
            type('unknown').describe(
              'Specifies that only events that occur before or at the specified time are returned. If the specified end time is before the specified start time, an error is returned.',
            ),
          ),
          'EventCategory?': type(EventCategorySchema).and(
            type('unknown').describe(
              'Specifies the event category. If you do not specify an event category, events of the category are not returned in the response. For example, if you do not specify <code>insight</code> as the value of <code>EventCategory</code>, no Insights events are returned.',
            ),
          ),
        }),
      )
      .output(LookupEventsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
