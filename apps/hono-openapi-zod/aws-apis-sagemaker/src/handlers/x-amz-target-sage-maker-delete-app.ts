import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ResourceNotFoundSchema, ResourceInUseSchema, DeleteAppRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteAppHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteApp',
  describeRoute({
    operationId: 'DeleteApp',
    description: 'Used to stop and delete an app.',
    responses: {
      '200': { description: 'Success' },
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
      'x-amz-target': z.literal('SageMaker.DeleteApp'),
    }),
  ),
  validator('json', DeleteAppRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
