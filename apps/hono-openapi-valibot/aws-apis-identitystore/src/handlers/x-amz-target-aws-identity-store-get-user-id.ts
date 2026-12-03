import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ValidationExceptionSchema,
  GetUserIdResponseSchema,
  GetUserIdRequestSchema,
} from '../components'

export const xAmzTargetAwsIdentityStoreGetUserIdHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.GetUserId',
  describeRoute({
    operationId: 'GetUserId',
    description: 'Retrieves the <code>UserId</code> in an identity store.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetUserIdResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '484': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSIdentityStore.GetUserId'),
    }),
  ),
  validator('json', GetUserIdRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
