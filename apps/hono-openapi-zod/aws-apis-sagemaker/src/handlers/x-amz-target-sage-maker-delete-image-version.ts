import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  ResourceInUseSchema,
  DeleteImageVersionResponseSchema,
  DeleteImageVersionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDeleteImageVersionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteImageVersion',
  describeRoute({
    operationId: 'DeleteImageVersion',
    description:
      "Deletes a version of a SageMaker image. The container image the version represents isn't deleted.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteImageVersionResponseSchema) } },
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
      'x-amz-target': z.literal('SageMaker.DeleteImageVersion'),
    }),
  ),
  validator('json', DeleteImageVersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
