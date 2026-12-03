import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  DeleteActionResponseSchema,
  DeleteActionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDeleteActionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteAction',
  describeRoute({
    operationId: 'DeleteAction',
    description: 'Deletes an action.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteActionResponseSchema) } },
      },
      '480': {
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
      'x-amz-target': v.literal('SageMaker.DeleteAction'),
    }),
  ),
  validator('json', DeleteActionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
