import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  NotFoundExceptionSchema,
  ForbiddenExceptionSchema,
  TooManyRequestsExceptionSchema,
  LimitExceededExceptionSchema,
  InternalServerErrorExceptionSchema,
  DescribeEnvironmentsResultSchema,
  DescribeEnvironmentsRequestSchema,
} from '../components'

export const xAmzTargetAwsCloud9WorkspaceManagementServiceDescribeEnvironmentsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments',
    describeRoute({
      operationId: 'DescribeEnvironments',
      description: 'Gets information about Cloud9 development environments.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeEnvironmentsResultSchema) } },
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('AWSCloud9WorkspaceManagementService.DescribeEnvironments'),
      }),
    ),
    validator('json', DescribeEnvironmentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
