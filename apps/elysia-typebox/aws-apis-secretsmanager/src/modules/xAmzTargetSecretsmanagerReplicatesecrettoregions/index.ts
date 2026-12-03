import { Elysia } from 'elysia'
import {
  AddReplicaRegionListTypeSchema,
  BooleanTypeSchema,
  InternalServiceErrorSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  KmsKeyIdTypeSchema,
  LastAccessedDateTypeSchema,
  RegionTypeSchema,
  ReplicaRegionTypeSchema,
  ReplicateSecretToRegionsRequestSchema,
  ReplicateSecretToRegionsResponseSchema,
  ReplicationStatusListTypeSchema,
  ReplicationStatusTypeSchema,
  ResourceNotFoundExceptionSchema,
  SecretARNTypeSchema,
  SecretIdTypeSchema,
  StatusMessageTypeSchema,
  StatusTypeSchema,
} from '../../components/schemas'
import { XAmzTargetSecretsmanagerReplicatesecrettoregionsModel } from './model'

export const xAmzTargetSecretsmanagerReplicatesecrettoregions = new Elysia()
  .model({
    AddReplicaRegionListType: AddReplicaRegionListTypeSchema,
    BooleanType: BooleanTypeSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    KmsKeyIdType: KmsKeyIdTypeSchema,
    LastAccessedDateType: LastAccessedDateTypeSchema,
    RegionType: RegionTypeSchema,
    ReplicaRegionType: ReplicaRegionTypeSchema,
    ReplicateSecretToRegionsRequest: ReplicateSecretToRegionsRequestSchema,
    ReplicateSecretToRegionsResponse: ReplicateSecretToRegionsResponseSchema,
    ReplicationStatusListType: ReplicationStatusListTypeSchema,
    ReplicationStatusType: ReplicationStatusTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecretARNType: SecretARNTypeSchema,
    SecretIdType: SecretIdTypeSchema,
    StatusMessageType: StatusMessageTypeSchema,
    StatusType: StatusTypeSchema,
  })
  .post('/#X-Amz-Target=secretsmanager.ReplicateSecretToRegions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSecretsmanagerReplicatesecrettoregionsModel.ReplicateSecretToRegionsHeaders,
    body: 'ReplicateSecretToRegionsRequest',
    response: {
      200: 'ReplicateSecretToRegionsResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'InvalidParameterException',
      483: 'InternalServiceError',
    },
    detail: {
      tags: [],
      description:
        '<p>Replicates the secret to a new Regions. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create-manage-multi-region-secrets.html">Multi-Region secrets</a>.</p> <p>Secrets Manager generates a CloudTrail log entry when you call this action. Do not include sensitive information in request parameters because it might be logged. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieve-ct-entries.html">Logging Secrets Manager events with CloudTrail</a>.</p> <p> <b>Required permissions: </b> <code>secretsmanager:ReplicateSecretToRegions</code>. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/reference_iam-permissions.html#reference_iam-permissions_actions"> IAM policy actions for Secrets Manager</a> and <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access.html">Authentication and access control in Secrets Manager</a>. </p>',
      operationId: 'ReplicateSecretToRegions',
    },
  })
