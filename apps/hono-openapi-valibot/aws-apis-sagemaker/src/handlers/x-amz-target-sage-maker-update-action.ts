import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  ConflictExceptionSchema,
  UpdateActionResponseSchema,
  UpdateActionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerUpdateActionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateAction',
  describeRoute({
    operationId: 'UpdateAction',
    description: 'Updates an action.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateActionResponseSchema) } },
      },
      '480': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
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
      'x-amz-target': v.literal('SageMaker.UpdateAction'),
    }),
  ),
  validator('json', UpdateActionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
