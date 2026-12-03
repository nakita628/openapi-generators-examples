import { Elysia } from 'elysia'
import {
  InternalServiceErrorSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  KmsKeyIdTypeSchema,
  LastAccessedDateTypeSchema,
  RegionTypeSchema,
  RemoveRegionsFromReplicationRequestSchema,
  RemoveRegionsFromReplicationResponseSchema,
  RemoveReplicaRegionListTypeSchema,
  ReplicationStatusListTypeSchema,
  ReplicationStatusTypeSchema,
  ResourceNotFoundExceptionSchema,
  SecretARNTypeSchema,
  SecretIdTypeSchema,
  StatusMessageTypeSchema,
  StatusTypeSchema,
} from '../../components/schemas'
import { XAmzTargetSecretsmanagerRemoveregionsfromreplicationModel } from './model'

export const xAmzTargetSecretsmanagerRemoveregionsfromreplication = new Elysia()
  .model({
    InternalServiceError: InternalServiceErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    KmsKeyIdType: KmsKeyIdTypeSchema,
    LastAccessedDateType: LastAccessedDateTypeSchema,
    RegionType: RegionTypeSchema,
    RemoveRegionsFromReplicationRequest: RemoveRegionsFromReplicationRequestSchema,
    RemoveRegionsFromReplicationResponse: RemoveRegionsFromReplicationResponseSchema,
    RemoveReplicaRegionListType: RemoveReplicaRegionListTypeSchema,
    ReplicationStatusListType: ReplicationStatusListTypeSchema,
    ReplicationStatusType: ReplicationStatusTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecretARNType: SecretARNTypeSchema,
    SecretIdType: SecretIdTypeSchema,
    StatusMessageType: StatusMessageTypeSchema,
    StatusType: StatusTypeSchema,
  })
  .post('/#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetSecretsmanagerRemoveregionsfromreplicationModel.RemoveRegionsFromReplicationHeaders,
    body: 'RemoveRegionsFromReplicationRequest',
    response: {
      200: 'RemoveRegionsFromReplicationResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'InvalidParameterException',
      483: 'InternalServiceError',
    },
    detail: {
      tags: [],
      description:
        '<p>For a secret that is replicated to other Regions, deletes the secret replicas from the Regions you specify.</p> <p>Secrets Manager generates a CloudTrail log entry when you call this action. Do not include sensitive information in request parameters because it might be logged. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieve-ct-entries.html">Logging Secrets Manager events with CloudTrail</a>.</p> <p> <b>Required permissions: </b> <code>secretsmanager:RemoveRegionsFromReplication</code>. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/reference_iam-permissions.html#reference_iam-permissions_actions"> IAM policy actions for Secrets Manager</a> and <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access.html">Authentication and access control in Secrets Manager</a>. </p>',
      operationId: 'RemoveRegionsFromReplication',
    },
  })
