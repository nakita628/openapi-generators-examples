import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.DeleteImage'),
    }),
  ),
  validator('json', DeleteImageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
