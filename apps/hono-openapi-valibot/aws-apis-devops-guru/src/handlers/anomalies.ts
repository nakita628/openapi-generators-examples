import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  DescribeAnomalyResponseSchema,
  ListAnomaliesForInsightResponseSchema,
  TimestampSchema,
  ServiceCollectionSchema,
} from '../components'

export const anomaliesHandler = new Hono()
  .get(
    '/anomalies/:Id',
    describeRoute({
      operationId: 'DescribeAnomaly',
      description: ' Returns details about an anomaly that you specify using its ID. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeAnomalyResponseSchema) } },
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
      'param',
      v.object({
        Id: v.pipe(v.string(), v.regex(/^[\w~.-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    ),
    validator(
      'query',
      v.partial(v.object({ AccountId: v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12)) })),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anomalies/insight/:InsightId',
    describeRoute({
      operationId: 'ListAnomaliesForInsight',
      description:
        ' Returns a list of the anomalies that belong to an insight that you specify using its ID. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListAnomaliesForInsightResponseSchema) },
          },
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
      'param',
      v.object({
        InsightId: v.pipe(
          v.string(),
          v.regex(/^[\w-]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
      }),
    ),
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
      v.partial(
        v.object({
          StartTimeRange: v.pipe(
            v.partial(
              v.object({
                FromTime: v.intersect([
                  TimestampSchema,
                  v.pipe(v.any(), v.description(' The start time of the time range. ')),
                ]),
                ToTime: v.intersect([
                  TimestampSchema,
                  v.pipe(v.any(), v.description(' The end time of the time range. ')),
                ]),
              }),
            ),
            v.description(
              ' A time range used to specify when the behavior of an insight or anomaly started. ',
            ),
          ),
          MaxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
            v.description(
              'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
            ),
          ),
          NextToken: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
              v.codePoints(36),
            ),
            v.description(
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
            ),
          ),
          AccountId: v.pipe(
            v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12)),
            v.description('The ID of the Amazon Web Services account. '),
          ),
          Filters: v.pipe(
            v.partial(v.object({ ServiceCollection: ServiceCollectionSchema })),
            v.description(' Specifies one or more service names that are used to list anomalies. '),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
