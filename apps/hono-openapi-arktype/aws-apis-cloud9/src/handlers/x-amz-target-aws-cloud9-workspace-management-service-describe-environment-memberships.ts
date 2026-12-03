import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  NotFoundExceptionSchema,
  ForbiddenExceptionSchema,
  TooManyRequestsExceptionSchema,
  LimitExceededExceptionSchema,
  InternalServerErrorExceptionSchema,
  DescribeEnvironmentMembershipsResultSchema,
  DescribeEnvironmentMembershipsRequestSchema,
} from '../components'

export const xAmzTargetAwsCloud9WorkspaceManagementServiceDescribeEnvironmentMembershipsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships',
    describeRoute({
      operationId: 'DescribeEnvironmentMemberships',
      description:
        'Gets information about environment members for an Cloud9 development environment.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeEnvironmentMembershipsResultSchema) },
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
    validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
        'x-amz-target': "'AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships'",
      }),
    ),
    validator('json', DescribeEnvironmentMembershipsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
