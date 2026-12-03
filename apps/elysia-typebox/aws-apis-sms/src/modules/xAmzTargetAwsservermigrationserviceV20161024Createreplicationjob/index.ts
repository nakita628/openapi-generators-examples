import { Elysia } from 'elysia'
import {
  CreateReplicationJobRequestSchema,
  CreateReplicationJobResponseSchema,
  DescriptionSchema,
  EncryptedSchema,
  FrequencySchema,
  InternalErrorSchema,
  InvalidParameterExceptionSchema,
  KmsKeyIdSchema,
  LicenseTypeSchema,
  MissingRequiredParameterExceptionSchema,
  NoConnectorsAvailableExceptionSchema,
  NumberOfRecentAmisToKeepSchema,
  OperationNotPermittedExceptionSchema,
  ReplicationJobAlreadyExistsExceptionSchema,
  ReplicationJobIdSchema,
  RoleNameSchema,
  RunOnceSchema,
  ServerCannotBeReplicatedExceptionSchema,
  ServerIdSchema,
  TemporarilyUnavailableExceptionSchema,
  TimestampSchema,
  UnauthorizedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsservermigrationserviceV20161024CreatereplicationjobModel } from './model'

export const xAmzTargetAwsservermigrationserviceV20161024Createreplicationjob = new Elysia()
  .model({
    CreateReplicationJobRequest: CreateReplicationJobRequestSchema,
    CreateReplicationJobResponse: CreateReplicationJobResponseSchema,
    Description: DescriptionSchema,
    Encrypted: EncryptedSchema,
    Frequency: FrequencySchema,
    InternalError: InternalErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    KmsKeyId: KmsKeyIdSchema,
    LicenseType: LicenseTypeSchema,
    MissingRequiredParameterException: MissingRequiredParameterExceptionSchema,
    NoConnectorsAvailableException: NoConnectorsAvailableExceptionSchema,
    NumberOfRecentAmisToKeep: NumberOfRecentAmisToKeepSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ReplicationJobAlreadyExistsException: ReplicationJobAlreadyExistsExceptionSchema,
    ReplicationJobId: ReplicationJobIdSchema,
    RoleName: RoleNameSchema,
    RunOnce: RunOnceSchema,
    ServerCannotBeReplicatedException: ServerCannotBeReplicatedExceptionSchema,
    ServerId: ServerIdSchema,
    TemporarilyUnavailableException: TemporarilyUnavailableExceptionSchema,
    Timestamp: TimestampSchema,
    UnauthorizedOperationException: UnauthorizedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsservermigrationserviceV20161024CreatereplicationjobModel.CreateReplicationJobHeaders,
      body: 'CreateReplicationJobRequest',
      response: {
        200: 'CreateReplicationJobResponse',
        480: 'InvalidParameterException',
        481: 'MissingRequiredParameterException',
        482: 'UnauthorizedOperationException',
        483: 'OperationNotPermittedException',
        484: 'ServerCannotBeReplicatedException',
        485: 'ReplicationJobAlreadyExistsException',
        486: 'NoConnectorsAvailableException',
        487: 'InternalError',
        488: 'TemporarilyUnavailableException',
      },
      detail: {
        tags: [],
        description:
          'Creates a replication job. The replication job schedules periodic replication runs to replicate your server to Amazon Web Services. Each replication run creates an Amazon Machine Image (AMI).',
        operationId: 'CreateReplicationJob',
      },
    },
  )
