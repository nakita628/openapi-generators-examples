import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ListtimelineeventsModel = {
  ListTimelineEventsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListTimelineEventsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTimelineEventsBody: t.Object({
    filters: t.Optional(
      t.Array(FilterSchema, {
        minItems: 0,
        maxItems: 5,
        description:
          "<p>Filters the timeline events based on the provided conditional values. You can filter timeline events with the following keys:</p> <ul> <li> <p> <code>eventTime</code> </p> </li> <li> <p> <code>eventType</code> </p> </li> </ul> <p>Note the following when deciding how to use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all timeline events.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns timeline events that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns timeline events that match any of the values provided.</p> </li> </ul>",
      }),
    ),
    incidentRecordArn: t.String({
      pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
      minLength: 0,
      maxLength: 1000,
      description:
        'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
    }),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The maximum number of results per page.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 2000,
        description: 'The pagination token to continue to the next page of results.',
      }),
    ),
    sortBy: t.Optional(
      t.Literal('EVENT_TIME', {
        description: 'Sort timeline events by the specified key value pair.',
      }),
    ),
    sortOrder: t.Optional(
      t.UnionEnum(['ASCENDING', 'DESCENDING'], {
        description:
          'Sorts the order of timeline events by the value specified in the <code>sortBy</code> field.',
        default: undefined,
      }),
    ),
  }),
} as const

export type ListtimelineeventsModel = {
  [k in keyof typeof ListtimelineeventsModel]: UnwrapSchema<(typeof ListtimelineeventsModel)[k]>
}
