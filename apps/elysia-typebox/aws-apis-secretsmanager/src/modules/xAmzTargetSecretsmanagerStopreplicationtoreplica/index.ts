import { Elysia } from 'elysia'
import {
  InternalServiceErrorSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SecretARNTypeSchema,
  SecretIdTypeSchema,
  StopReplicationToReplicaRequestSchema,
  StopReplicationToReplicaResponseSchema,
} from '../../components/schemas'
import { XAmzTargetSecretsmanagerStopreplicationtoreplicaModel } from './model'

export const xAmzTargetSecretsmanagerStopreplicationtoreplica = new Elysia()
  .model({
    InternalServiceError: InternalServiceErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecretARNType: SecretARNTypeSchema,
    SecretIdType: SecretIdTypeSchema,
    StopReplicationToReplicaRequest: StopReplicationToReplicaRequestSchema,
    StopReplicationToReplicaResponse: StopReplicationToReplicaResponseSchema,
  })
  .post('/#X-Amz-Target=secretsmanager.StopReplicationToReplica', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSecretsmanagerStopreplicationtoreplicaModel.StopReplicationToReplicaHeaders,
    body: 'StopReplicationToReplicaRequest',
    response: {
      200: 'StopReplicationToReplicaResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'InvalidParameterException',
      483: 'InternalServiceError',
    },
    detail: {
      tags: [],
      description:
        '<p>Removes the link between the replica secret and the primary secret and promotes the replica to a primary secret in the replica Region.</p> <p>You must call this operation from the Region in which you want to promote the replica to a primary secret.</p> <p>Secrets Manager generates a CloudTrail log entry when you call this action. Do not include sensitive information in request parameters because it might be logged. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieve-ct-entries.html">Logging Secrets Manager events with CloudTrail</a>.</p> <p> <b>Required permissions: </b> <code>secretsmanager:StopReplicationToReplica</code>. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/reference_iam-permissions.html#reference_iam-permissions_actions"> IAM policy actions for Secrets Manager</a> and <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access.html">Authentication and access control in Secrets Manager</a>. </p>',
      operationId: 'StopReplicationToReplica',
    },
  })
