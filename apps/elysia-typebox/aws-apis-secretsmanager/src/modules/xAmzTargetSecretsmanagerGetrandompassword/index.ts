import { Elysia } from 'elysia'
import {
  ExcludeCharactersTypeSchema,
  ExcludeLowercaseTypeSchema,
  ExcludeNumbersTypeSchema,
  ExcludePunctuationTypeSchema,
  ExcludeUppercaseTypeSchema,
  GetRandomPasswordRequestSchema,
  GetRandomPasswordResponseSchema,
  IncludeSpaceTypeSchema,
  InternalServiceErrorSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  PasswordLengthTypeSchema,
  RandomPasswordTypeSchema,
  RequireEachIncludedTypeTypeSchema,
} from '../../components/schemas'
import { XAmzTargetSecretsmanagerGetrandompasswordModel } from './model'

export const xAmzTargetSecretsmanagerGetrandompassword = new Elysia()
  .model({
    ExcludeCharactersType: ExcludeCharactersTypeSchema,
    ExcludeLowercaseType: ExcludeLowercaseTypeSchema,
    ExcludeNumbersType: ExcludeNumbersTypeSchema,
    ExcludePunctuationType: ExcludePunctuationTypeSchema,
    ExcludeUppercaseType: ExcludeUppercaseTypeSchema,
    GetRandomPasswordRequest: GetRandomPasswordRequestSchema,
    GetRandomPasswordResponse: GetRandomPasswordResponseSchema,
    IncludeSpaceType: IncludeSpaceTypeSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    PasswordLengthType: PasswordLengthTypeSchema,
    RandomPasswordType: RandomPasswordTypeSchema,
    RequireEachIncludedTypeType: RequireEachIncludedTypeTypeSchema,
  })
  .post('/#X-Amz-Target=secretsmanager.GetRandomPassword', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSecretsmanagerGetrandompasswordModel.GetRandomPasswordHeaders,
    body: 'GetRandomPasswordRequest',
    response: {
      200: 'GetRandomPasswordResponse',
      480: 'InvalidParameterException',
      481: 'InvalidRequestException',
      482: 'InternalServiceError',
    },
    detail: {
      tags: [],
      description:
        '<p>Generates a random password. We recommend that you specify the maximum length and include every character type that the system you are generating a password for can support.</p> <p>Secrets Manager generates a CloudTrail log entry when you call this action. Do not include sensitive information in request parameters because it might be logged. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieve-ct-entries.html">Logging Secrets Manager events with CloudTrail</a>.</p> <p> <b>Required permissions: </b> <code>secretsmanager:GetRandomPassword</code>. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/reference_iam-permissions.html#reference_iam-permissions_actions"> IAM policy actions for Secrets Manager</a> and <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access.html">Authentication and access control in Secrets Manager</a>. </p>',
      operationId: 'GetRandomPassword',
    },
  })
