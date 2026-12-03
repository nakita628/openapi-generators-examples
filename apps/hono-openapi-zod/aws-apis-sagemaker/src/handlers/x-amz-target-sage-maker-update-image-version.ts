import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.UpdateImageVersion'),
    }),
  ),
  validator('json', UpdateImageVersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
