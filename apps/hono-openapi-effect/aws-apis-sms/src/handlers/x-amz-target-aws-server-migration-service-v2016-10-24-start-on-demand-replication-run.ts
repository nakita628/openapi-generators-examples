import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(StartOnDemandReplicationRunResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'MissingRequiredParameterException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ReplicationRunLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ReplicationRunLimitExceededExceptionSchema),
              ),
            },
          },
        },
        '485': {
          description: 'DryRunOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DryRunOperationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal(
            'AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StartOnDemandReplicationRunRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
