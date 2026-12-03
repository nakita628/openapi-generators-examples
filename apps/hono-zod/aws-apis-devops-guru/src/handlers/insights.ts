import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TimestampSchema,
  ServiceCollectionSchema,
  ResourceCollectionSchema,
  ListInsightsOngoingStatusFilterSchema,
  ListInsightsClosedStatusFilterSchema,
  ListInsightsAnyStatusFilterSchema,
  InsightSeveritiesSchema,
  InsightStatusesSchema,
} from '../components'

export const insightsHandler = new Hono()
  .get(
    '/insights/:Id',
    sValidator(
      'param',
      z.object({
        Id: z
          .string()
          .regex(/^[\w-]*$/)
          .min(1)
          .max(100),
      }),
    ),
    sValidator(
      'query',
      z.object({
        AccountId: z
          .string()
          .regex(/^\d{12}$/)
          .length(12)
          .exactOptional(),
      }),
    ),
    sValidator(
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
  .delete(
    '/insights/:Id',
    sValidator(
      'param',
      z.object({
        Id: z
          .string()
          .regex(/^[\w-]*$/)
          .min(1)
          .max(100),
      }),
    ),
    sValidator(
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
    '/insights',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        StatusFilter: z
          .object({
            Ongoing: z
              .intersection(
                ListInsightsOngoingStatusFilterSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' A <code>ListInsightsAnyStatusFilter</code> that specifies ongoing insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                  }),
              )
              .exactOptional(),
            Closed: z
              .intersection(
                ListInsightsClosedStatusFilterSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' A <code>ListInsightsClosedStatusFilter</code> that specifies closed insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                  }),
              )
              .exactOptional(),
            Any: z
              .intersection(
                ListInsightsAnyStatusFilterSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' A <code>ListInsightsAnyStatusFilter</code> that specifies insights of any status that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              ' A filter used by <code>ListInsights</code> to specify which insights to return. ',
          }),
        MaxResults: z
          .int()
          .min(1)
          .max(100)
          .meta({
            description:
              'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          })
          .exactOptional(),
        NextToken: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36)
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/insights/search',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        StartTimeRange: z
          .object({
            FromTime: z
              .intersection(
                TimestampSchema,
                z.any().meta({ description: ' The start time of the time range. ' }),
              )
              .exactOptional(),
            ToTime: z
              .intersection(
                TimestampSchema,
                z.any().meta({ description: ' The end time of the time range. ' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              ' A time range used to specify when the behavior of an insight or anomaly started. ',
          }),
        Filters: z
          .object({
            Severities: z
              .intersection(
                InsightSeveritiesSchema,
                z
                  .any()
                  .meta({
                    description: ' An array of severity values used to search for insights. ',
                  }),
              )
              .exactOptional(),
            Statuses: z
              .intersection(
                InsightStatusesSchema,
                z
                  .any()
                  .meta({
                    description: ' An array of status values used to search for insights. ',
                  }),
              )
              .exactOptional(),
            ResourceCollection: ResourceCollectionSchema.exactOptional(),
            ServiceCollection: z
              .intersection(
                ServiceCollectionSchema,
                z
                  .any()
                  .meta({
                    description: 'A collection of the names of Amazon Web Services services.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies values used to filter responses when searching for insights. You can use a <code>ResourceCollection</code>, <code>ServiceCollection</code>, array of severities, and an array of status values. Each filter type contains one or more values to search for. If you specify multiple filter types, the filter types are joined with an <code>AND</code>, and the request returns only results that match all of the specified filters.',
          })
          .exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .max(100)
          .meta({
            description:
              'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          })
          .exactOptional(),
        NextToken: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36)
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          })
          .exactOptional(),
        Type: z
          .enum(['REACTIVE', 'PROACTIVE'])
          .meta({
            description:
              ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
