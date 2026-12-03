import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  DescribeProblemObservationsResponseSchema,
  DescribeProblemObservationsRequestSchema,
} from '../components'

export const xAmzTargetEc2WindowsBarleyServiceDescribeProblemObservationsHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations',
  describeRoute({
    operationId: 'DescribeProblemObservations',
    description: 'Describes the anomalies or errors associated with the problem.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeProblemObservationsResponseSchema) },
        },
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('EC2WindowsBarleyService.DescribeProblemObservations'),
    }),
  ),
  validator('json', DescribeProblemObservationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
