import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ValidationExceptionSchema,
  GetGroupMembershipIdResponseSchema,
  GetGroupMembershipIdRequestSchema,
} from '../components'

export const xAmzTargetAwsIdentityStoreGetGroupMembershipIdHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId',
  describeRoute({
    operationId: 'GetGroupMembershipId',
    description: 'Retrieves the <code>MembershipId</code> in an identity store.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetGroupMembershipIdResponseSchema) } },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSIdentityStore.GetGroupMembershipId'),
    }),
  ),
  validator('json', GetGroupMembershipIdRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
