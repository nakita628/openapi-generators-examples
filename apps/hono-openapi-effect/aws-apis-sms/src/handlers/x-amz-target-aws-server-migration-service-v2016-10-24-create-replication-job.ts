import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  UnauthorizedOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  InternalErrorSchema,
  OperationNotPermittedExceptionSchema,
  CreateReplicationJobResponseSchema,
  CreateReplicationJobRequestSchema,
  ServerCannotBeReplicatedExceptionSchema,
  ReplicationJobAlreadyExistsExceptionSchema,
  NoConnectorsAvailableExceptionSchema,
  TemporarilyUnavailableExceptionSchema,
} from '../components'

export const xAmzTargetAwsServerMigrationServiceV20161024CreateReplicationJobHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob',
    describeRoute({
      operationId: 'CreateReplicationJob',
      description:
        'Creates a replication job. The replication job schedules periodic replication runs to replicate your server to Amazon Web Services. Each replication run creates an Amazon Machine Image (AMI).',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateReplicationJobResponseSchema)),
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
          description: 'ServerCannotBeReplicatedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServerCannotBeReplicatedExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ReplicationJobAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ReplicationJobAlreadyExistsExceptionSchema),
              ),
            },
          },
        },
        '486': {
          description: 'NoConnectorsAvailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NoConnectorsAvailableExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InternalError',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalErrorSchema)),
            },
          },
        },
        '488': {
          description: 'TemporarilyUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemporarilyUnavailableExceptionSchema)),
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
            'AWSServerMigrationService_V2016_10_24.CreateReplicationJob',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateReplicationJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
