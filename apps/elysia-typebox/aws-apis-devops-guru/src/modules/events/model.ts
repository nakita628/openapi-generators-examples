import { t, type UnwrapSchema } from 'elysia'
import {
  EventClassSchema,
  EventDataSourceSchema,
  EventSourceSchema,
  EventTimeRangeSchema,
  InsightIdSchema,
  ResourceCollectionSchema,
} from '../../components/schemas'

export const EventsModel = {
  ListEventsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListEventsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListEventsBody: t.Object({
    Filters: t.Object(
      {
        InsightId: t.Optional(t.Intersect([InsightIdSchema, t.Unknown()])),
        EventTimeRange: t.Optional(t.Intersect([EventTimeRangeSchema, t.Unknown()])),
        EventClass: t.Optional(t.Intersect([EventClassSchema, t.Unknown()])),
        EventSource: t.Optional(t.Intersect([EventSourceSchema, t.Unknown()])),
        DataSource: t.Optional(t.Intersect([EventDataSourceSchema, t.Unknown()])),
        ResourceCollection: t.Optional(ResourceCollectionSchema),
      },
      {
        description:
          ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
      },
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 200,
        description:
          'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
        minLength: 36,
        maxLength: 36,
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      }),
    ),
    AccountId: t.Optional(
      t.String({
        pattern: '^\\d{12}$',
        minLength: 12,
        maxLength: 12,
        description: 'The ID of the Amazon Web Services account. ',
      }),
    ),
  }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
