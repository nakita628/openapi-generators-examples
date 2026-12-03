import { Elysia } from 'elysia'
import {
  GetResourcePolicyRequestSchema,
  GetResourcePolicyResponseSchema,
  InternalServiceErrorSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  NameTypeSchema,
  NonEmptyResourcePolicyTypeSchema,
  ResourceNotFoundExceptionSchema,
  SecretARNTypeSchema,
  SecretIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetSecretsmanagerGetresourcepolicyModel } from './model'

export const xAmzTargetSecretsmanagerGetresourcepolicy = new Elysia()
  .model({
    GetResourcePolicyRequest: GetResourcePolicyRequestSchema,
    GetResourcePolicyResponse: GetResourcePolicyResponseSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NameType: NameTypeSchema,
    NonEmptyResourcePolicyType: NonEmptyResourcePolicyTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecretARNType: SecretARNTypeSchema,
    SecretIdType: SecretIdTypeSchema,
  })
  .post('/#X-Amz-Target=secretsmanager.GetResourcePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSecretsmanagerGetresourcepolicyModel.GetResourcePolicyHeaders,
    body: 'GetResourcePolicyRequest',
    response: {
      200: 'GetResourcePolicyResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalServiceError',
      482: 'InvalidRequestException',
      483: 'InvalidParameterException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the JSON text of the resource-based policy document attached to the secret. For more information about permissions policies attached to a secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access_resource-policies.html">Permissions policies attached to a secret</a>.</p> <p>Secrets Manager generates a CloudTrail log entry when you call this action. Do not include sensitive information in request parameters because it might be logged. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieve-ct-entries.html">Logging Secrets Manager events with CloudTrail</a>.</p> <p> <b>Required permissions: </b> <code>secretsmanager:GetResourcePolicy</code>. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/reference_iam-permissions.html#reference_iam-permissions_actions"> IAM policy actions for Secrets Manager</a> and <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access.html">Authentication and access control in Secrets Manager</a>. </p>',
      operationId: 'GetResourcePolicy',
    },
  })
