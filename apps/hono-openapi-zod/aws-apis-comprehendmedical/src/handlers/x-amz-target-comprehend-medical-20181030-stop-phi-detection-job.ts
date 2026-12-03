import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  StopPHIDetectionJobResponseSchema,
  StopPHIDetectionJobRequestSchema,
} from '../components'

export const xAmzTargetComprehendMedical20181030StopPhiDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob',
  describeRoute({
    operationId: 'StopPHIDetectionJob',
    description: 'Stops a protected health information (PHI) detection job in progress.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StopPHIDetectionJobResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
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
      'x-amz-target': z.literal('ComprehendMedical_20181030.StopPHIDetectionJob'),
    }),
  ),
  validator('json', StopPHIDetectionJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
