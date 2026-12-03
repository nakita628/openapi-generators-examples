import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeEventsResponseSchema,
  EventCategoriesListSchema,
  FilterListSchema,
  IntegerOptionalSchema,
  SourceTypeSchema,
  StringSchema,
  TStampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeEventsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeEvents: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        'SourceIdentifier?': type(StringSchema).and(
          type('unknown').describe(' The identifier of an event source.'),
        ),
        'SourceType?': type(SourceTypeSchema).and(
          type('unknown').describe(
            '<p>The type of DMS resource that generates events.</p> <p>Valid values: replication-instance | replication-task</p>',
          ),
        ),
        'StartTime?': type(TStampSchema).and(
          type('unknown').describe('The start time for the events to be listed.'),
        ),
        'EndTime?': type(TStampSchema).and(
          type('unknown').describe('The end time for the events to be listed.'),
        ),
        'Duration?': type(IntegerOptionalSchema).and(
          type('unknown').describe('The duration of the events to be listed.'),
        ),
        'EventCategories?': type(EventCategoriesListSchema).and(
          type('unknown').describe(
            "A list of event categories for the source type that you've chosen.",
          ),
        ),
        'Filters?': type(FilterListSchema).and(
          type('unknown').describe(
            'Filters applied to events. The only valid filter is <code>replication-instance-id</code>.',
          ),
        ),
      }),
    )
    .output(DescribeEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
