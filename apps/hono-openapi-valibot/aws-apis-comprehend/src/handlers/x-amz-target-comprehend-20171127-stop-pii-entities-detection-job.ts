import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Comprehend_20171127.StopPiiEntitiesDetectionJob'),
    }),
  ),
  validator('json', StopPiiEntitiesDetectionJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
