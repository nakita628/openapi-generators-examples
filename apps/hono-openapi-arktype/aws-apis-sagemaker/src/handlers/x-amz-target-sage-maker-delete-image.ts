import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.DeleteImage'",
    }),
  ),
  validator('json', DeleteImageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
