import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Comprehend_20171127.StopPiiEntitiesDetectionJob'",
    }),
  ),
  validator('json', StopPiiEntitiesDetectionJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
