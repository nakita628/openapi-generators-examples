import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ValidationExceptionSchema,
  ListGroupMembershipsForMemberResponseSchema,
  ListGroupMembershipsForMemberRequestSchema,
} from '../components'

export const xAmzTargetAwsIdentityStoreListGroupMembershipsForMemberHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember',
  describeRoute({
    operationId: 'ListGroupMembershipsForMember',
    description:
      'For the specified member in the specified identity store, returns the list of all <code>GroupMembership</code> objects and returns results in paginated form.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListGroupMembershipsForMemberResponseSchema) },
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AWSIdentityStore.ListGroupMembershipsForMember'",
    }),
  ),
  validator('json', ListGroupMembershipsForMemberRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
