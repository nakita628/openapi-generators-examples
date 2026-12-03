import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreatePrefetchScheduleResponseSchema,
  ListOfAvailMatchingCriteriaSchema,
  TimestampUnixSchema,
  MapOfStringSchema,
  DeletePrefetchScheduleResponseSchema,
  GetPrefetchScheduleResponseSchema,
  ListPrefetchSchedulesResponseSchema,
} from '../components'

export const prefetchScheduleHandler = new Hono()
  .get(
    '/prefetchSchedule/:PlaybackConfigurationName/:Name',
    describeRoute({
      operationId: 'GetPrefetchSchedule',
      description:
        'Retrieves a prefetch schedule for a playback configuration. A prefetch schedule allows you to tell MediaTailor to fetch and prepare certain ads before an ad break happens. For more information about ad prefetching, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/prefetching-ads.html">Using ad prefetching</a> in the <i>MediaTailor User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetPrefetchScheduleResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ Name: z.string(), PlaybackConfigurationName: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prefetchSchedule/:PlaybackConfigurationName/:Name',
    describeRoute({
      operationId: 'CreatePrefetchSchedule',
      description:
        'Creates a prefetch schedule for a playback configuration. A prefetch schedule allows you to tell MediaTailor to fetch and prepare certain ads before an ad break happens. For more information about ad prefetching, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/prefetching-ads.html">Using ad prefetching</a> in the <i>MediaTailor User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreatePrefetchScheduleResponseSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ Name: z.string(), PlaybackConfigurationName: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Consumption: z
          .object({
            AvailMatchingCriteria: z
              .intersection(
                ListOfAvailMatchingCriteriaSchema,
                z
                  .any()
                  .meta({
                    description:
                      'If you only want MediaTailor to insert prefetched ads into avails (ad breaks) that match specific dynamic variables, such as <code>scte.event_id</code>, set the avail matching criteria.',
                  }),
              )
              .exactOptional(),
            EndTime: z
              .intersection(
                TimestampUnixSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The time when MediaTailor no longer considers the prefetched ads for use in an ad break. MediaTailor automatically deletes prefetch schedules no less than seven days after the end time. If you'd like to manually delete the prefetch schedule, you can call <code>DeletePrefetchSchedule</code>.",
                  }),
              )
              .exactOptional(),
            StartTime: z
              .intersection(
                TimestampUnixSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The time when prefetched ads are considered for use in an ad break. If you don't specify <code>StartTime</code>, the prefetched ads are available after MediaTailor retrives them from the ad decision server.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A complex type that contains settings that determine how and when that MediaTailor places prefetched ads into upcoming ad breaks.',
          }),
        Retrieval: z
          .object({
            DynamicVariables: z
              .intersection(
                MapOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The dynamic variables to use for substitution during prefetch requests to the ad decision server (ADS).</p> <p>You initially configure <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables.html">dynamic variables</a> for the ADS URL when you set up your playback configuration. When you specify <code>DynamicVariables</code> for prefetch retrieval, MediaTailor includes the dynamic variables in the request to the ADS.</p>',
                  }),
              )
              .exactOptional(),
            EndTime: z
              .intersection(
                TimestampUnixSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The time when prefetch retrieval ends for the ad break. Prefetching will be attempted for manifest requests that occur at or before this time.',
                  }),
              )
              .exactOptional(),
            StartTime: z
              .intersection(
                TimestampUnixSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The time when prefetch retrievals can start for this break. Ad prefetching will be attempted for manifest requests that occur at or after this time. Defaults to the current time. If not specified, the prefetch retrieval starts as soon as possible.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A complex type that contains settings governing when MediaTailor prefetches ads, and which dynamic variables that MediaTailor includes in the request to the ad decision server.',
          }),
        StreamId: z
          .string()
          .meta({
            description:
              'An optional stream identifier that MediaTailor uses to prefetch ads for multiple streams that use the same playback configuration. If <code>StreamId</code> is specified, MediaTailor returns all of the prefetch schedules with an exact match on <code>StreamId</code>. If not specified, MediaTailor returns all of the prefetch schedules for the playback configuration, regardless of <code>StreamId</code>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prefetchSchedule/:PlaybackConfigurationName/:Name',
    describeRoute({
      operationId: 'DeletePrefetchSchedule',
      description:
        'Deletes a prefetch schedule for a specific playback configuration. If you call <code>DeletePrefetchSchedule</code> on an expired prefetch schedule, MediaTailor returns an HTTP 404 status code. For more information about ad prefetching, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/prefetching-ads.html">Using ad prefetching</a> in the <i>MediaTailor User Guide</i>.',
      responses: {
        '204': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeletePrefetchScheduleResponseSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ Name: z.string(), PlaybackConfigurationName: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prefetchSchedule/:PlaybackConfigurationName',
    describeRoute({
      operationId: 'ListPrefetchSchedules',
      description: 'Lists the prefetch schedules for a playback configuration.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListPrefetchSchedulesResponseSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ PlaybackConfigurationName: z.string() })),
    validator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        MaxResults: z
          .int()
          .min(1)
          .max(100)
          .meta({
            description:
              'The maximum number of prefetch schedules that you want MediaTailor to return in response to the current request. If there are more than <code>MaxResults</code> prefetch schedules, use the value of <code>NextToken</code> in the response to get the next page of results.',
          })
          .exactOptional(),
        NextToken: z
          .string()
          .meta({
            description:
              "<p>(Optional) If the playback configuration has more than <code>MaxResults</code> prefetch schedules, use <code>NextToken</code> to get the second and subsequent pages of results.</p> <p> For the first <code>ListPrefetchSchedulesRequest</code> request, omit this value.</p> <p> For the second and subsequent requests, get the value of <code>NextToken</code> from the previous response and specify that value for <code>NextToken</code> in the request.</p> <p> If the previous response didn't include a <code>NextToken</code> element, there are no more prefetch schedules to get.</p>",
          })
          .exactOptional(),
        StreamId: z
          .string()
          .meta({
            description:
              'An optional filtering parameter whereby MediaTailor filters the prefetch schedules to include only specific streams.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
