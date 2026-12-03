import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.DeleteAction'),
    }),
  ),
  validator('json', DeleteActionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
