import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  DescribeObservationResponseSchema,
  DescribeObservationRequestSchema,
} from '../components'

export const xAmzTargetEc2WindowsBarleyServiceDescribeObservationHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation',
  describeRoute({
    operationId: 'DescribeObservation',
    description: 'Describes an anomaly or error with the application.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeObservationResponseSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': "'EC2WindowsBarleyService.DescribeObservation'",
    }),
  ),
  validator('json', DescribeObservationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
