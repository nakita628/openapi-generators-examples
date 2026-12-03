import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  ResourceLimitExceededSchema,
  ResourceInUseSchema,
  UpdateUserProfileResponseSchema,
  UpdateUserProfileRequestSchema,
} from '../components'

export const xAmzTargetSageMakerUpdateUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateUserProfile',
  describeRoute({
    operationId: 'UpdateUserProfile',
    description: 'Updates a user profile.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateUserProfileResponseSchema) } },
      },
      '480': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
      },
      '481': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
      },
      '482': {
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
      'x-amz-target': v.literal('SageMaker.UpdateUserProfile'),
    }),
  ),
  validator('json', UpdateUserProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
