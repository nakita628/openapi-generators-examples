import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  UpdateFeatureGroupResponseSchema,
  UpdateFeatureGroupRequestSchema,
} from '../components'

export const xAmzTargetSageMakerUpdateFeatureGroupHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateFeatureGroup',
  describeRoute({
    operationId: 'UpdateFeatureGroup',
    description: 'Updates the feature group.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateFeatureGroupResponseSchema) } },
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
      'x-amz-target': "'SageMaker.UpdateFeatureGroup'",
    }),
  ),
  validator('json', UpdateFeatureGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
