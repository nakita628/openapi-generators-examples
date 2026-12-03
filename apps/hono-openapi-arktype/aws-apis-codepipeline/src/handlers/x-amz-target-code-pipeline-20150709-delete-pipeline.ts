import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DeletePipelineInputSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709DeletePipelineHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.DeletePipeline',
  describeRoute({
    operationId: 'DeletePipeline',
    description: 'Deletes the specified pipeline.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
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
      'x-amz-target': "'CodePipeline_20150709.DeletePipeline'",
    }),
  ),
  validator('json', DeletePipelineInputSchema),
  (c) => { throw new Error('Not implemented') },
)
