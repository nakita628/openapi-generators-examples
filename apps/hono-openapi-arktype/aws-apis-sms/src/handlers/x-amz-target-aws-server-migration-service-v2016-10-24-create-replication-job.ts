import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(CreateReplicationJobResponseSchema) } },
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
          description: 'ServerCannotBeReplicatedException',
          content: {
            'application/json': { schema: resolver(ServerCannotBeReplicatedExceptionSchema) },
          },
        },
        '485': {
          description: 'ReplicationJobAlreadyExistsException',
          content: {
            'application/json': { schema: resolver(ReplicationJobAlreadyExistsExceptionSchema) },
          },
        },
        '486': {
          description: 'NoConnectorsAvailableException',
          content: {
            'application/json': { schema: resolver(NoConnectorsAvailableExceptionSchema) },
          },
        },
        '487': {
          description: 'InternalError',
          content: { 'application/json': { schema: resolver(InternalErrorSchema) } },
        },
        '488': {
          description: 'TemporarilyUnavailableException',
          content: {
            'application/json': { schema: resolver(TemporarilyUnavailableExceptionSchema) },
          },
        },
      },
    }),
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
        'x-amz-target': "'AWSServerMigrationService_V2016_10_24.CreateReplicationJob'",
      }),
    ),
    validator('json', CreateReplicationJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
