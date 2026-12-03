import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UnauthorizedOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  OperationNotPermittedExceptionSchema,
  StartOnDemandReplicationRunResponseSchema,
  StartOnDemandReplicationRunRequestSchema,
  ReplicationRunLimitExceededExceptionSchema,
  DryRunOperationExceptionSchema,
} from '../components'

export const xAmzTargetAwsServerMigrationServiceV20161024StartOnDemandReplicationRunHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun',
    describeRoute({
      operationId: 'StartOnDemandReplicationRun',
      description:
        '<p>Starts an on-demand replication run for the specified replication job. This replication run starts immediately. This replication run is in addition to the ones already scheduled.</p> <p>There is a limit on the number of on-demand replications runs that you can request in a 24-hour period.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(StartOnDemandReplicationRunResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'MissingRequiredParameterException',
          content: {
            'application/json': { schema: resolver(MissingRequiredParameterExceptionSchema) },
          },
        },
        '482': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '483': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
        },
        '484': {
          description: 'ReplicationRunLimitExceededException',
          content: {
            'application/json': { schema: resolver(ReplicationRunLimitExceededExceptionSchema) },
          },
        },
        '485': {
          description: 'DryRunOperationException',
          content: { 'application/json': { schema: resolver(DryRunOperationExceptionSchema) } },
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
          'AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun',
        ),
      }),
    ),
    validator('json', StartOnDemandReplicationRunRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
