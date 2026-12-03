import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerErrorSchema,
  ServiceUnavailableExceptionSchema,
  DryRunOperationSchema,
  UnauthorizedOperationSchema,
  InvalidInputExceptionSchema,
  HomeRegionNotSetExceptionSchema,
  CreateProgressUpdateStreamResultSchema,
  CreateProgressUpdateStreamRequestSchema,
} from '../components'

export const xAmzTargetAwsMigrationHubCreateProgressUpdateStreamHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream',
  describeRoute({
    operationId: 'CreateProgressUpdateStream',
    description:
      'Creates a progress update stream which is an AWS resource used for access control as well as a namespace for migration task names that is implicitly linked to your AWS account. It must uniquely identify the migration tool as it is used for all updates made by the tool; however, it does not need to be unique for each AWS account because it is scoped to the AWS account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateProgressUpdateStreamResultSchema) },
        },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '483': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '484': {
        description: 'DryRunOperation',
        content: { 'application/json': { schema: resolver(DryRunOperationSchema) } },
      },
      '485': {
        description: 'UnauthorizedOperation',
        content: { 'application/json': { schema: resolver(UnauthorizedOperationSchema) } },
      },
      '486': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '487': {
        description: 'HomeRegionNotSetException',
        content: { 'application/json': { schema: resolver(HomeRegionNotSetExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSMigrationHub.CreateProgressUpdateStream'),
    }),
  ),
  validator('json', CreateProgressUpdateStreamRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
