import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ResourceNotFoundSchema, ResourceInUseSchema, DeleteHubRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteHubHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteHub',
  describeRoute({
    operationId: 'DeleteHub',
    description:
      '<p>Delete a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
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
      'x-amz-target': z.literal('SageMaker.DeleteHub'),
    }),
  ),
  validator('json', DeleteHubRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
