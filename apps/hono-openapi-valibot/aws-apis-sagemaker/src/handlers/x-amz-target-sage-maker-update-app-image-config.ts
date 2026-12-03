import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.UpdateAppImageConfig'),
    }),
  ),
  validator('json', UpdateAppImageConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
