import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  ListEventsResponseSchema,
  InsightIdSchema,
  EventTimeRangeSchema,
  EventClassSchema,
  EventSourceSchema,
  EventDataSourceSchema,
  ResourceCollectionSchema,
} from '../components'

export const eventsHandler = new Hono().post(
  '/events',
  describeRoute({
    operationId: 'ListEvents',
    description:
      ' Returns a list of the events emitted by the resources that are evaluated by DevOps Guru. You can use filters to specify which events are returned. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListEventsResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '484': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
    },
  }),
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
