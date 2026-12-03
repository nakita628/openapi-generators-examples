import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ComprehendMedical_20181030.DescribePHIDetectionJob'),
    }),
  ),
  validator('json', DescribePHIDetectionJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
