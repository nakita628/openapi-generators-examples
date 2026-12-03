import { Elysia } from 'elysia'
import {
  BooleanTypeSchema,
  CreatedDateTypeSchema,
  InternalServiceErrorSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  KmsKeyIdListTypeSchema,
  KmsKeyIdTypeSchema,
  LastAccessedDateTypeSchema,
  ListSecretVersionIdsRequestSchema,
  ListSecretVersionIdsResponseSchema,
  MaxResultsTypeSchema,
  NextTokenTypeSchema,
  ResourceNotFoundExceptionSchema,
  SecretARNTypeSchema,
  SecretIdTypeSchema,
  SecretNameTypeSchema,
  SecretVersionIdTypeSchema,
  SecretVersionStageTypeSchema,
  SecretVersionStagesTypeSchema,
  SecretVersionsListEntrySchema,
  SecretVersionsListTypeSchema,
} from '../../components/schemas'
import { XAmzTargetSecretsmanagerListsecretversionidsModel } from './model'

export const xAmzTargetSecretsmanagerListsecretversionids = new Elysia()
  .model({
    BooleanType: BooleanTypeSchema,
    CreatedDateType: CreatedDateTypeSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    KmsKeyIdListType: KmsKeyIdListTypeSchema,
    KmsKeyIdType: KmsKeyIdTypeSchema,
    LastAccessedDateType: LastAccessedDateTypeSchema,
    ListSecretVersionIdsRequest: ListSecretVersionIdsRequestSchema,
    ListSecretVersionIdsResponse: ListSecretVersionIdsResponseSchema,
    MaxResultsType: MaxResultsTypeSchema,
    NextTokenType: NextTokenTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecretARNType: SecretARNTypeSchema,
    SecretIdType: SecretIdTypeSchema,
    SecretNameType: SecretNameTypeSchema,
    SecretVersionIdType: SecretVersionIdTypeSchema,
    SecretVersionStageType: SecretVersionStageTypeSchema,
    SecretVersionStagesType: SecretVersionStagesTypeSchema,
    SecretVersionsListEntry: SecretVersionsListEntrySchema,
    SecretVersionsListType: SecretVersionsListTypeSchema,
  })
  .post('/#X-Amz-Target=secretsmanager.ListSecretVersionIds', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSecretsmanagerListsecretversionidsModel.ListSecretVersionIdsQuery,
    headers: XAmzTargetSecretsmanagerListsecretversionidsModel.ListSecretVersionIdsHeaders,
    body: 'ListSecretVersionIdsRequest',
    response: {
      200: 'ListSecretVersionIdsResponse',
      480: 'InvalidNextTokenException',
      481: 'ResourceNotFoundException',
      482: 'InternalServiceError',
      483: 'InvalidParameterException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the versions of a secret. Secrets Manager uses staging labels to indicate the different versions of a secret. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/getting-started.html#term_version"> Secrets Manager concepts: Versions</a>.</p> <p>To list the secrets in the account, use <a>ListSecrets</a>.</p> <p>Secrets Manager generates a CloudTrail log entry when you call this action. Do not include sensitive information in request parameters because it might be logged. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieve-ct-entries.html">Logging Secrets Manager events with CloudTrail</a>.</p> <p> <b>Required permissions: </b> <code>secretsmanager:ListSecretVersionIds</code>. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/reference_iam-permissions.html#reference_iam-permissions_actions"> IAM policy actions for Secrets Manager</a> and <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access.html">Authentication and access control in Secrets Manager</a>. </p>',
      operationId: 'ListSecretVersionIds',
    },
  })
