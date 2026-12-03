import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.UpdateFeatureGroup'),
    }),
  ),
  validator('json', UpdateFeatureGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
