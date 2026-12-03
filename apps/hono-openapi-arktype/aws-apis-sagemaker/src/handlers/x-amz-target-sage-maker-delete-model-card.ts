import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  ConflictExceptionSchema,
  DeleteModelCardRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDeleteModelCardHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteModelCard',
  describeRoute({
    operationId: 'DeleteModelCard',
    description: 'Deletes an Amazon SageMaker Model Card.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
      },
      '481': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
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
      'x-amz-target': "'SageMaker.DeleteModelCard'",
    }),
  ),
  validator('json', DeleteModelCardRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
