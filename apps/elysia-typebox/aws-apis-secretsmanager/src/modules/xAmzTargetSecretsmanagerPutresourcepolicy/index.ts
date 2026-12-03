import { Elysia } from 'elysia'
import {
  BooleanTypeSchema,
  InternalServiceErrorSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  MalformedPolicyDocumentExceptionSchema,
  NameTypeSchema,
  NonEmptyResourcePolicyTypeSchema,
  PublicPolicyExceptionSchema,
  PutResourcePolicyRequestSchema,
  PutResourcePolicyResponseSchema,
  ResourceNotFoundExceptionSchema,
  SecretARNTypeSchema,
  SecretIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetSecretsmanagerPutresourcepolicyModel } from './model'

export const xAmzTargetSecretsmanagerPutresourcepolicy = new Elysia()
  .model({
    BooleanType: BooleanTypeSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    MalformedPolicyDocumentException: MalformedPolicyDocumentExceptionSchema,
    NameType: NameTypeSchema,
    NonEmptyResourcePolicyType: NonEmptyResourcePolicyTypeSchema,
    PublicPolicyException: PublicPolicyExceptionSchema,
    PutResourcePolicyRequest: PutResourcePolicyRequestSchema,
    PutResourcePolicyResponse: PutResourcePolicyResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecretARNType: SecretARNTypeSchema,
    SecretIdType: SecretIdTypeSchema,
  })
  .post('/#X-Amz-Target=secretsmanager.PutResourcePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSecretsmanagerPutresourcepolicyModel.PutResourcePolicyHeaders,
    body: 'PutResourcePolicyRequest',
    response: {
      200: 'PutResourcePolicyResponse',
      480: 'MalformedPolicyDocumentException',
      481: 'ResourceNotFoundException',
      482: 'InvalidParameterException',
      483: 'InternalServiceError',
      484: 'InvalidRequestException',
      485: 'PublicPolicyException',
    },
    detail: {
      tags: [],
      description:
        '<p>Attaches a resource-based permission policy to a secret. A resource-based policy is optional. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access.html">Authentication and access control for Secrets Manager</a> </p> <p>For information about attaching a policy in the console, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access_resource-based-policies.html">Attach a permissions policy to a secret</a>.</p> <p>Secrets Manager generates a CloudTrail log entry when you call this action. Do not include sensitive information in request parameters because it might be logged. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieve-ct-entries.html">Logging Secrets Manager events with CloudTrail</a>.</p> <p> <b>Required permissions: </b> <code>secretsmanager:PutResourcePolicy</code>. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/reference_iam-permissions.html#reference_iam-permissions_actions"> IAM policy actions for Secrets Manager</a> and <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access.html">Authentication and access control in Secrets Manager</a>. </p>',
      operationId: 'PutResourcePolicy',
    },
  })
