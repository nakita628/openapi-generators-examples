import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  TooManyRequestsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  DescribePHIDetectionJobResponseSchema,
  DescribePHIDetectionJobRequestSchema,
} from '../components'

export const xAmzTargetComprehendMedical20181030DescribePhiDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob',
  describeRoute({
    operationId: 'DescribePHIDetectionJob',
    description:
      'Gets the properties associated with a protected health information (PHI) detection job. Use this operation to get the status of a detection job.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribePHIDetectionJobResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'x-amz-target': v.literal('ComprehendMedical_20181030.DescribePHIDetectionJob'),
    }),
  ),
  validator('json', DescribePHIDetectionJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
