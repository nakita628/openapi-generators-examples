import { t, type UnwrapSchema } from 'elysia'
import {
  ListOfAvailMatchingCriteriaSchema,
  MapOfStringSchema,
  TimestampUnixSchema,
} from '../../components/schemas'

export const PrefetchscheduleModel = {
  GetPrefetchScheduleParams: t.Object({ Name: t.String(), PlaybackConfigurationName: t.String() }),
  GetPrefetchScheduleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePrefetchScheduleParams: t.Object({
    Name: t.String(),
    PlaybackConfigurationName: t.String(),
  }),
  CreatePrefetchScheduleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePrefetchScheduleBody: t.Object({
    Consumption: t.Object(
      {
        AvailMatchingCriteria: t.Optional(
          t.Intersect([ListOfAvailMatchingCriteriaSchema, t.Unknown()]),
        ),
        EndTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
        StartTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
      },
      {
        description:
          'A complex type that contains settings that determine how and when that MediaTailor places prefetched ads into upcoming ad breaks.',
      },
    ),
    Retrieval: t.Object(
      {
        DynamicVariables: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
        EndTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
        StartTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
      },
      {
        description:
          'A complex type that contains settings governing when MediaTailor prefetches ads, and which dynamic variables that MediaTailor includes in the request to the ad decision server.',
      },
    ),
    StreamId: t.Optional(
      t.String({
        description:
          'An optional stream identifier that MediaTailor uses to prefetch ads for multiple streams that use the same playback configuration. If <code>StreamId</code> is specified, MediaTailor returns all of the prefetch schedules with an exact match on <code>StreamId</code>. If not specified, MediaTailor returns all of the prefetch schedules for the playback configuration, regardless of <code>StreamId</code>.',
      }),
    ),
  }),
  DeletePrefetchScheduleParams: t.Object({
    Name: t.String(),
    PlaybackConfigurationName: t.String(),
  }),
  DeletePrefetchScheduleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListPrefetchSchedulesParams: t.Object({ PlaybackConfigurationName: t.String() }),
  ListPrefetchSchedulesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListPrefetchSchedulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListPrefetchSchedulesBody: t.Object({
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'The maximum number of prefetch schedules that you want MediaTailor to return in response to the current request. If there are more than <code>MaxResults</code> prefetch schedules, use the value of <code>NextToken</code> in the response to get the next page of results.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        description:
          "<p>(Optional) If the playback configuration has more than <code>MaxResults</code> prefetch schedules, use <code>NextToken</code> to get the second and subsequent pages of results.</p> <p> For the first <code>ListPrefetchSchedulesRequest</code> request, omit this value.</p> <p> For the second and subsequent requests, get the value of <code>NextToken</code> from the previous response and specify that value for <code>NextToken</code> in the request.</p> <p> If the previous response didn't include a <code>NextToken</code> element, there are no more prefetch schedules to get.</p>",
      }),
    ),
    StreamId: t.Optional(
      t.String({
        description:
          'An optional filtering parameter whereby MediaTailor filters the prefetch schedules to include only specific streams.',
      }),
    ),
  }),
} as const

export type PrefetchscheduleModel = {
  [k in keyof typeof PrefetchscheduleModel]: UnwrapSchema<(typeof PrefetchscheduleModel)[k]>
}
