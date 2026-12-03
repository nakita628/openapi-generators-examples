import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ValidationExceptionSchema,
  DescribeGroupMembershipResponseSchema,
  DescribeGroupMembershipRequestSchema,
} from '../components'

export const xAmzTargetAwsIdentityStoreDescribeGroupMembershipHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership',
  describeRoute({
    operationId: 'DescribeGroupMembership',
    description:
      'Retrieves membership metadata and attributes from <code>MembershipId</code> in an identity store.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeGroupMembershipResponseSchema) },
        },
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIdentityStore.DescribeGroupMembership'",
    }),
  ),
  validator('json', DescribeGroupMembershipRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
