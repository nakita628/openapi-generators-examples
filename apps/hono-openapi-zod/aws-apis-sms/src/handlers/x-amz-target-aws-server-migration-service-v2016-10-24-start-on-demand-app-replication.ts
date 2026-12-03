import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UnauthorizedOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  InternalErrorSchema,
  OperationNotPermittedExceptionSchema,
  StartOnDemandAppReplicationResponseSchema,
  StartOnDemandAppReplicationRequestSchema,
} from '../components'

export const xAmzTargetAwsServerMigrationServiceV20161024StartOnDemandAppReplicationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication',
    describeRoute({
      operationId: 'StartOnDemandAppReplication',
      description: 'Starts an on-demand replication run for the specified application.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(StartOnDemandAppReplicationResponseSchema) },
          },
        },
        '480': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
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
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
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
        'x-amz-target': z.literal(
          'AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication',
        ),
      }),
    ),
    validator('json', StartOnDemandAppReplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
