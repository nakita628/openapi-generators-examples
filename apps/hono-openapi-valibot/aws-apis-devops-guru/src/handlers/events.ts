import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      Filters: v.pipe(
        v.partial(
          v.object({
            InsightId: v.intersect([
              InsightIdSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' An ID of an insight that is related to the events you want to filter for. ',
                ),
              ),
            ]),
            EventTimeRange: v.intersect([
              EventTimeRangeSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' A time range during which you want the filtered events to have occurred. ',
                ),
              ),
            ]),
            EventClass: v.intersect([
              EventClassSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' The class of the events you want to filter for, such as an infrastructure change, a deployment, or a schema change. ',
                ),
              ),
            ]),
            EventSource: v.intersect([
              EventSourceSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' The Amazon Web Services source that emitted the events you want to filter for. ',
                ),
              ),
            ]),
            DataSource: v.intersect([
              EventDataSourceSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' The source, <code>AWS_CLOUD_TRAIL</code> or <code>AWS_CODE_DEPLOY</code>, of the events you want returned. ',
                ),
              ),
            ]),
            ResourceCollection: ResourceCollectionSchema,
          }),
        ),
        v.description(
          ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
        ),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)),
          v.description(
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          ),
        ),
      ),
      NextToken: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            v.codePoints(36),
          ),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ),
      AccountId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12)),
          v.description('The ID of the Amazon Web Services account. '),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
