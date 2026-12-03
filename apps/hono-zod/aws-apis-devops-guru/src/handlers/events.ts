import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  InsightIdSchema,
  EventTimeRangeSchema,
  EventClassSchema,
  EventSourceSchema,
  EventDataSourceSchema,
  ResourceCollectionSchema,
} from '../components'

export const eventsHandler = new Hono().post(
  '/events',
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
      Filters: z
        .object({
          InsightId: z
            .intersection(
              InsightIdSchema,
              z
                .any()
                .meta({
                  description:
                    ' An ID of an insight that is related to the events you want to filter for. ',
                }),
            )
            .exactOptional(),
          EventTimeRange: z
            .intersection(
              EventTimeRangeSchema,
              z
                .any()
                .meta({
                  description:
                    ' A time range during which you want the filtered events to have occurred. ',
                }),
            )
            .exactOptional(),
          EventClass: z
            .intersection(
              EventClassSchema,
              z
                .any()
                .meta({
                  description:
                    ' The class of the events you want to filter for, such as an infrastructure change, a deployment, or a schema change. ',
                }),
            )
            .exactOptional(),
          EventSource: z
            .intersection(
              EventSourceSchema,
              z
                .any()
                .meta({
                  description:
                    ' The Amazon Web Services source that emitted the events you want to filter for. ',
                }),
            )
            .exactOptional(),
          DataSource: z
            .intersection(
              EventDataSourceSchema,
              z
                .any()
                .meta({
                  description:
                    ' The source, <code>AWS_CLOUD_TRAIL</code> or <code>AWS_CODE_DEPLOY</code>, of the events you want returned. ',
                }),
            )
            .exactOptional(),
          ResourceCollection: ResourceCollectionSchema.exactOptional(),
        })
        .meta({
          description:
            ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
        }),
      MaxResults: z
        .int()
        .min(1)
        .max(200)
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
