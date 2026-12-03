import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  ListOfAvailMatchingCriteriaSchema,
  TimestampUnixSchema,
  MapOfStringSchema,
} from '../components'

export const prefetchScheduleHandler = new Hono()
  .get(
    '/prefetchSchedule/:PlaybackConfigurationName/:Name',
    tbValidator(
      'param',
      Type.Object({ Name: Type.String(), PlaybackConfigurationName: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prefetchSchedule/:PlaybackConfigurationName/:Name',
    tbValidator(
      'param',
      Type.Object({ Name: Type.String(), PlaybackConfigurationName: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Consumption: Type.Object(
          {
            AvailMatchingCriteria: Type.Optional(
              Type.Intersect([
                ListOfAvailMatchingCriteriaSchema,
                Type.Any({
                  description:
                    'If you only want MediaTailor to insert prefetched ads into avails (ad breaks) that match specific dynamic variables, such as <code>scte.event_id</code>, set the avail matching criteria.',
                }),
              ]),
            ),
            EndTime: Type.Optional(
              Type.Intersect([
                TimestampUnixSchema,
                Type.Any({
                  description:
                    "The time when MediaTailor no longer considers the prefetched ads for use in an ad break. MediaTailor automatically deletes prefetch schedules no less than seven days after the end time. If you'd like to manually delete the prefetch schedule, you can call <code>DeletePrefetchSchedule</code>.",
                }),
              ]),
            ),
            StartTime: Type.Optional(
              Type.Intersect([
                TimestampUnixSchema,
                Type.Any({
                  description:
                    "The time when prefetched ads are considered for use in an ad break. If you don't specify <code>StartTime</code>, the prefetched ads are available after MediaTailor retrives them from the ad decision server.",
                }),
              ]),
            ),
          },
          {
            description:
              'A complex type that contains settings that determine how and when that MediaTailor places prefetched ads into upcoming ad breaks.',
          },
        ),
        Retrieval: Type.Object(
          {
            DynamicVariables: Type.Optional(
              Type.Intersect([
                MapOfStringSchema,
                Type.Any({
                  description:
                    '<p>The dynamic variables to use for substitution during prefetch requests to the ad decision server (ADS).</p> <p>You initially configure <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables.html">dynamic variables</a> for the ADS URL when you set up your playback configuration. When you specify <code>DynamicVariables</code> for prefetch retrieval, MediaTailor includes the dynamic variables in the request to the ADS.</p>',
                }),
              ]),
            ),
            EndTime: Type.Optional(
              Type.Intersect([
                TimestampUnixSchema,
                Type.Any({
                  description:
                    'The time when prefetch retrieval ends for the ad break. Prefetching will be attempted for manifest requests that occur at or before this time.',
                }),
              ]),
            ),
            StartTime: Type.Optional(
              Type.Intersect([
                TimestampUnixSchema,
                Type.Any({
                  description:
                    'The time when prefetch retrievals can start for this break. Ad prefetching will be attempted for manifest requests that occur at or after this time. Defaults to the current time. If not specified, the prefetch retrieval starts as soon as possible.',
                }),
              ]),
            ),
          },
          {
            description:
              'A complex type that contains settings governing when MediaTailor prefetches ads, and which dynamic variables that MediaTailor includes in the request to the ad decision server.',
          },
        ),
        StreamId: Type.Optional(
          Type.String({
            description:
              'An optional stream identifier that MediaTailor uses to prefetch ads for multiple streams that use the same playback configuration. If <code>StreamId</code> is specified, MediaTailor returns all of the prefetch schedules with an exact match on <code>StreamId</code>. If not specified, MediaTailor returns all of the prefetch schedules for the playback configuration, regardless of <code>StreamId</code>.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prefetchSchedule/:PlaybackConfigurationName/:Name',
    tbValidator(
      'param',
      Type.Object({ Name: Type.String(), PlaybackConfigurationName: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prefetchSchedule/:PlaybackConfigurationName',
    tbValidator('param', Type.Object({ PlaybackConfigurationName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 100,
            description:
              'The maximum number of prefetch schedules that you want MediaTailor to return in response to the current request. If there are more than <code>MaxResults</code> prefetch schedules, use the value of <code>NextToken</code> in the response to get the next page of results.',
          }),
        ),
        NextToken: Type.Optional(
          Type.String({
            description:
              "<p>(Optional) If the playback configuration has more than <code>MaxResults</code> prefetch schedules, use <code>NextToken</code> to get the second and subsequent pages of results.</p> <p> For the first <code>ListPrefetchSchedulesRequest</code> request, omit this value.</p> <p> For the second and subsequent requests, get the value of <code>NextToken</code> from the previous response and specify that value for <code>NextToken</code> in the request.</p> <p> If the previous response didn't include a <code>NextToken</code> element, there are no more prefetch schedules to get.</p>",
          }),
        ),
        StreamId: Type.Optional(
          Type.String({
            description:
              'An optional filtering parameter whereby MediaTailor filters the prefetch schedules to include only specific streams.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
