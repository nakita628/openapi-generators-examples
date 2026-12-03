import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  TooManyRequestsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  StartPHIDetectionJobResponseSchema,
  StartPHIDetectionJobRequestSchema,
} from '../components'

export const xAmzTargetComprehendMedical20181030StartPhiDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob',
  describeRoute({
    operationId: 'StartPHIDetectionJob',
    description:
      'Starts an asynchronous job to detect protected health information (PHI). Use the <code>DescribePHIDetectionJob</code> operation to track the status of a job.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartPHIDetectionJobResponseSchema) } },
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
      'x-amz-target': z.literal('ComprehendMedical_20181030.StartPHIDetectionJob'),
    }),
  ),
  validator('json', StartPHIDetectionJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
