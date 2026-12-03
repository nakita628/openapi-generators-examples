import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerExceptionSchema,
  DescribeAnomalyDetectionExecutionsResponseSchema,
} from '../components'

export const describeAnomalyDetectionExecutionsHandler = new Hono().post(
  '/DescribeAnomalyDetectionExecutions',
  describeRoute({
    operationId: 'DescribeAnomalyDetectionExecutions',
    description: 'Returns information about the status of the specified anomaly detection jobs.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(DescribeAnomalyDetectionExecutionsResponseSchema),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '484': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      Timestamp: z
        .string()
        .regex(
          /^([12]\d{3})-(1[0-2]|0[1-9])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)(Z|(\+|\-)(0\d|1[0-2]):([0-5]\d)(\[[[:alnum:]\/\_]+\])?)$/,
        )
        .max(60)
        .meta({ description: 'The timestamp of the anomaly detection job.' })
        .exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .max(100)
        .meta({ description: 'The number of items to return in the response.' })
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
