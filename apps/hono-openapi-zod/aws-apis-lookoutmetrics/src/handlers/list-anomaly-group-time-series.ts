import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      AnomalyDetectorArn: z
        .string()
        .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .max(256)
        .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
      AnomalyGroupId: z
        .string()
        .regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
        .max(63)
        .meta({ description: 'The ID of the anomaly group.' }),
      MetricName: z
        .string()
        .regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
        .max(256)
        .meta({ description: 'The name of the measure field.' }),
      MaxResults: z
        .int()
        .min(1)
        .max(100)
        .meta({ description: 'The maximum number of results to return.' })
        .exactOptional(),
      NextToken: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(3000)
        .meta({
          description:
            "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
