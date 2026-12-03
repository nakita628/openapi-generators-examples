import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSIdentityStore.IsMemberInGroups'),
    }),
  ),
  validator('json', IsMemberInGroupsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
