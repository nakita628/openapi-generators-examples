import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TimestampSchema, ServiceCollectionSchema } from '../components'

export const anomaliesHandler = new Hono()
  .get(
    '/anomalies/:Id',
    sValidator(
      'param',
      z.object({
        Id: z
          .string()
          .regex(/^[\w~.-]*$/)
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
  .post(
    '/anomalies/insight/:InsightId',
    sValidator(
      'param',
      z.object({
        InsightId: z
          .string()
          .regex(/^[\w-]*$/)
          .min(1)
          .max(100),
      }),
    ),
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
          })
          .exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .max(500)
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
        AccountId: z
          .string()
          .regex(/^\d{12}$/)
          .length(12)
          .meta({ description: 'The ID of the Amazon Web Services account. ' })
          .exactOptional(),
        Filters: z
          .object({ ServiceCollection: ServiceCollectionSchema.exactOptional() })
          .meta({
            description: ' Specifies one or more service names that are used to list anomalies. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
