import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalServerExceptionSchema,
  JobNotFoundExceptionSchema,
  StopPiiEntitiesDetectionJobResponseSchema,
  StopPiiEntitiesDetectionJobRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127StopPiiEntitiesDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.StopPiiEntitiesDetectionJob',
  describeRoute({
    operationId: 'StopPiiEntitiesDetectionJob',
    description: 'Stops a PII entities detection job in progress.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(StopPiiEntitiesDetectionJobResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'JobNotFoundException',
        content: { 'application/json': { schema: resolver(JobNotFoundExceptionSchema) } },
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
      'x-amz-target': z.literal('Comprehend_20171127.StopPiiEntitiesDetectionJob'),
    }),
  ),
  validator('json', StopPiiEntitiesDetectionJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
