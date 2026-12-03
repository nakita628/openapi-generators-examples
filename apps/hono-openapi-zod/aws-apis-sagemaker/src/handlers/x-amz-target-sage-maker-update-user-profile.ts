import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.UpdateUserProfile'),
    }),
  ),
  validator('json', UpdateUserProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
