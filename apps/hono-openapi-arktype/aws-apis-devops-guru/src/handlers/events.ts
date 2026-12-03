import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      Filters: type({
        'InsightId?': type(InsightIdSchema).and(
          type('unknown').describe(
            ' An ID of an insight that is related to the events you want to filter for. ',
          ),
        ),
        'EventTimeRange?': type(EventTimeRangeSchema).and(
          type('unknown').describe(
            ' A time range during which you want the filtered events to have occurred. ',
          ),
        ),
        'EventClass?': type(EventClassSchema).and(
          type('unknown').describe(
            ' The class of the events you want to filter for, such as an infrastructure change, a deployment, or a schema change. ',
          ),
        ),
        'EventSource?': type(EventSourceSchema).and(
          type('unknown').describe(
            ' The Amazon Web Services source that emitted the events you want to filter for. ',
          ),
        ),
        'DataSource?': type(EventDataSourceSchema).and(
          type('unknown').describe(
            ' The source, <code>AWS_CLOUD_TRAIL</code> or <code>AWS_CODE_DEPLOY</code>, of the events you want returned. ',
          ),
        ),
        'ResourceCollection?': ResourceCollectionSchema,
      }).describe(
        ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 200').describe(
        'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
      ),
      'NextToken?': type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe(
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
      'AccountId?': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
        .describe('The ID of the Amazon Web Services account. '),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
