import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  ResourceInUseSchema,
  DeleteImageResponseSchema,
  DeleteImageRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDeleteImageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteImage',
  describeRoute({
    operationId: 'DeleteImage',
    description:
      "Deletes a SageMaker image and all versions of the image. The container images aren't deleted.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteImageResponseSchema) } },
      },
      '480': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
      },
      '481': {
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
      'x-amz-target': v.literal('SageMaker.DeleteImage'),
    }),
  ),
  validator('json', DeleteImageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
