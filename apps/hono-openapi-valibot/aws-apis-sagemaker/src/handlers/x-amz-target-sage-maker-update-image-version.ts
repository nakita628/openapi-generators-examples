import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  ResourceInUseSchema,
  UpdateImageVersionResponseSchema,
  UpdateImageVersionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerUpdateImageVersionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateImageVersion',
  describeRoute({
    operationId: 'UpdateImageVersion',
    description: 'Updates the properties of a SageMaker image version.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateImageVersionResponseSchema) } },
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
      'x-amz-target': v.literal('SageMaker.UpdateImageVersion'),
    }),
  ),
  validator('json', UpdateImageVersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
