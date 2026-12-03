import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UnauthorizedOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  InternalErrorSchema,
  OperationNotPermittedExceptionSchema,
  LaunchAppResponseSchema,
  LaunchAppRequestSchema,
} from '../components'

export const xAmzTargetAwsServerMigrationServiceV20161024LaunchAppHandler = new Hono().post(
  '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp',
  describeRoute({
    operationId: 'LaunchApp',
    description: 'Launches the specified application as a stack in CloudFormation.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(LaunchAppResponseSchema) } },
      },
      '480': {
        description: 'UnauthorizedOperationException',
        content: { 'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'MissingRequiredParameterException',
        content: {
          'application/json': { schema: resolver(MissingRequiredParameterExceptionSchema) },
        },
      },
      '483': {
        description: 'InternalError',
        content: { 'application/json': { schema: resolver(InternalErrorSchema) } },
      },
      '484': {
        description: 'OperationNotPermittedException',
        content: { 'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSServerMigrationService_V2016_10_24.LaunchApp'),
    }),
  ),
  validator('json', LaunchAppRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
