import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  UpdateAppImageConfigResponseSchema,
  UpdateAppImageConfigRequestSchema,
} from '../components'

export const xAmzTargetSageMakerUpdateAppImageConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateAppImageConfig',
  describeRoute({
    operationId: 'UpdateAppImageConfig',
    description: 'Updates the properties of an AppImageConfig.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateAppImageConfigResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': "'SageMaker.UpdateAppImageConfig'",
    }),
  ),
  validator('json', UpdateAppImageConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
