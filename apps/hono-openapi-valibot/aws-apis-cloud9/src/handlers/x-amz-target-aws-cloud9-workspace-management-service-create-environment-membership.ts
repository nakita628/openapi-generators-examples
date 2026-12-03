import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  NotFoundExceptionSchema,
  ForbiddenExceptionSchema,
  TooManyRequestsExceptionSchema,
  LimitExceededExceptionSchema,
  InternalServerErrorExceptionSchema,
  CreateEnvironmentMembershipResultSchema,
  CreateEnvironmentMembershipRequestSchema,
} from '../components'

export const xAmzTargetAwsCloud9WorkspaceManagementServiceCreateEnvironmentMembershipHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership',
    describeRoute({
      operationId: 'CreateEnvironmentMembership',
      description: 'Adds an environment member to an Cloud9 development environment.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateEnvironmentMembershipResultSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '486': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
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
        'x-amz-target': v.literal(
          'AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership',
        ),
      }),
    ),
    validator('json', CreateEnvironmentMembershipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
