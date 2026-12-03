import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ValidationExceptionSchema,
  IsMemberInGroupsResponseSchema,
  IsMemberInGroupsRequestSchema,
} from '../components'

export const xAmzTargetAwsIdentityStoreIsMemberInGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.IsMemberInGroups',
  describeRoute({
    operationId: 'IsMemberInGroups',
    description:
      "Checks the user's membership in all requested groups and returns if the member exists in all queried groups.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(IsMemberInGroupsResponseSchema) } },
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
      'x-amz-target': z.literal('AWSIdentityStore.IsMemberInGroups'),
    }),
  ),
  validator('json', IsMemberInGroupsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
