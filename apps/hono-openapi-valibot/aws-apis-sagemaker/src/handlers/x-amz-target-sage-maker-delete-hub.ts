import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.DeleteHub'),
    }),
  ),
  validator('json', DeleteHubRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
