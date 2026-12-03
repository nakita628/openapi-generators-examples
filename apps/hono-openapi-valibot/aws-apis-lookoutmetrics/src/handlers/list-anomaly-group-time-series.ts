import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerExceptionSchema,
  ListAnomalyGroupTimeSeriesResponseSchema,
} from '../components'

export const listAnomalyGroupTimeSeriesHandler = new Hono().post(
  '/ListAnomalyGroupTimeSeries',
  describeRoute({
    operationId: 'ListAnomalyGroupTimeSeries',
    description: 'Gets a list of anomalous metrics for a measure in an anomaly group.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListAnomalyGroupTimeSeriesResponseSchema) },
        },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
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
      AnomalyDetectorArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
      ),
      AnomalyGroupId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/),
          v.maxCodePoints(63),
        ),
        v.description('The ID of the anomaly group.'),
      ),
      MetricName: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/), v.maxCodePoints(256)),
        v.description('The name of the measure field.'),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.description('The maximum number of results to return.'),
        ),
      ),
      NextToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(3000)),
          v.description(
            "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
