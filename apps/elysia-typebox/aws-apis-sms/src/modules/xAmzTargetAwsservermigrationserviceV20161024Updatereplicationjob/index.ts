import { Elysia } from 'elysia'
import {
  DescriptionSchema,
  EncryptedSchema,
  FrequencySchema,
  InternalErrorSchema,
  InvalidParameterExceptionSchema,
  KmsKeyIdSchema,
  LicenseTypeSchema,
  MissingRequiredParameterExceptionSchema,
  NumberOfRecentAmisToKeepSchema,
  OperationNotPermittedExceptionSchema,
  ReplicationJobIdSchema,
  ReplicationJobNotFoundExceptionSchema,
  RoleNameSchema,
  ServerCannotBeReplicatedExceptionSchema,
  TemporarilyUnavailableExceptionSchema,
  TimestampSchema,
  UnauthorizedOperationExceptionSchema,
  UpdateReplicationJobRequestSchema,
  UpdateReplicationJobResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsservermigrationserviceV20161024UpdatereplicationjobModel } from './model'

export const xAmzTargetAwsservermigrationserviceV20161024Updatereplicationjob = new Elysia()
  .model({
    Description: DescriptionSchema,
    Encrypted: EncryptedSchema,
    Frequency: FrequencySchema,
    InternalError: InternalErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    KmsKeyId: KmsKeyIdSchema,
    LicenseType: LicenseTypeSchema,
    MissingRequiredParameterException: MissingRequiredParameterExceptionSchema,
    NumberOfRecentAmisToKeep: NumberOfRecentAmisToKeepSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ReplicationJobId: ReplicationJobIdSchema,
    ReplicationJobNotFoundException: ReplicationJobNotFoundExceptionSchema,
    RoleName: RoleNameSchema,
    ServerCannotBeReplicatedException: ServerCannotBeReplicatedExceptionSchema,
    TemporarilyUnavailableException: TemporarilyUnavailableExceptionSchema,
    Timestamp: TimestampSchema,
    UnauthorizedOperationException: UnauthorizedOperationExceptionSchema,
    UpdateReplicationJobRequest: UpdateReplicationJobRequestSchema,
    UpdateReplicationJobResponse: UpdateReplicationJobResponseSchema,
  })
  .post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsservermigrationserviceV20161024UpdatereplicationjobModel.UpdateReplicationJobHeaders,
      body: 'UpdateReplicationJobRequest',
      response: {
        200: 'UpdateReplicationJobResponse',
        480: 'InvalidParameterException',
        481: 'MissingRequiredParameterException',
        482: 'OperationNotPermittedException',
        483: 'UnauthorizedOperationException',
        484: 'ServerCannotBeReplicatedException',
        485: 'ReplicationJobNotFoundException',
        486: 'InternalError',
        487: 'TemporarilyUnavailableException',
      },
      detail: {
        tags: [],
        description: 'Updates the specified settings for the specified replication job.',
        operationId: 'UpdateReplicationJob',
      },
    },
  )
