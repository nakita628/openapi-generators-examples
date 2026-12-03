import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.DeleteImageVersion'),
    }),
  ),
  validator('json', DeleteImageVersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
