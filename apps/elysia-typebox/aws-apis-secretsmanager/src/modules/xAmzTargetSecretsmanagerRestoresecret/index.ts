import { Elysia } from 'elysia'
import {
  InternalServiceErrorSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RestoreSecretRequestSchema,
  RestoreSecretResponseSchema,
  SecretARNTypeSchema,
  SecretIdTypeSchema,
  SecretNameTypeSchema,
} from '../../components/schemas'
import { XAmzTargetSecretsmanagerRestoresecretModel } from './model'

export const xAmzTargetSecretsmanagerRestoresecret = new Elysia()
  .model({
    InternalServiceError: InternalServiceErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RestoreSecretRequest: RestoreSecretRequestSchema,
    RestoreSecretResponse: RestoreSecretResponseSchema,
    SecretARNType: SecretARNTypeSchema,
    SecretIdType: SecretIdTypeSchema,
    SecretNameType: SecretNameTypeSchema,
  })
  .post('/#X-Amz-Target=secretsmanager.RestoreSecret', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSecretsmanagerRestoresecretModel.RestoreSecretHeaders,
    body: 'RestoreSecretRequest',
    response: {
      200: 'RestoreSecretResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterException',
      482: 'InvalidRequestException',
      483: 'InternalServiceError',
    },
    detail: {
      tags: [],
      description:
        '<p>Cancels the scheduled deletion of a secret by removing the <code>DeletedDate</code> time stamp. You can access a secret again after it has been restored.</p> <p>Secrets Manager generates a CloudTrail log entry when you call this action. Do not include sensitive information in request parameters because it might be logged. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieve-ct-entries.html">Logging Secrets Manager events with CloudTrail</a>.</p> <p> <b>Required permissions: </b> <code>secretsmanager:RestoreSecret</code>. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/reference_iam-permissions.html#reference_iam-permissions_actions"> IAM policy actions for Secrets Manager</a> and <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access.html">Authentication and access control in Secrets Manager</a>. </p>',
      operationId: 'RestoreSecret',
    },
  })
