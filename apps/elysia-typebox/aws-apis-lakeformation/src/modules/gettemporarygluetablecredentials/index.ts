import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccessKeyIdStringSchema,
  AuditContextStringSchema,
  EntityNotFoundExceptionSchema,
  ExpirationTimestampSchema,
  GetTemporaryGlueTableCredentialsResponseSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
  PermissionSchema,
  PermissionTypeSchema,
  PermissionTypeMismatchExceptionSchema,
  SecretAccessKeyStringSchema,
  SessionTokenStringSchema,
} from '../../components/schemas'
import { GettemporarygluetablecredentialsModel } from './model'

export const gettemporarygluetablecredentials = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccessKeyIdString: AccessKeyIdStringSchema,
    AuditContextString: AuditContextStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    ExpirationTimestamp: ExpirationTimestampSchema,
    GetTemporaryGlueTableCredentialsResponse: GetTemporaryGlueTableCredentialsResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    Permission: PermissionSchema,
    PermissionType: PermissionTypeSchema,
    PermissionTypeMismatchException: PermissionTypeMismatchExceptionSchema,
    SecretAccessKeyString: SecretAccessKeyStringSchema,
    SessionTokenString: SessionTokenStringSchema,
  })
  .post('/GetTemporaryGlueTableCredentials', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GettemporarygluetablecredentialsModel.GetTemporaryGlueTableCredentialsHeaders,
    body: GettemporarygluetablecredentialsModel.GetTemporaryGlueTableCredentialsBody,
    response: {
      200: 'GetTemporaryGlueTableCredentialsResponse',
      480: 'InvalidInputException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
      483: 'EntityNotFoundException',
      484: 'AccessDeniedException',
      485: 'PermissionTypeMismatchException',
    },
    detail: {
      tags: [],
      description:
        'Allows a caller in a secure environment to assume a role with permission to access Amazon S3. In order to vend such credentials, Lake Formation assumes the role associated with a registered location, for example an Amazon S3 bucket, with a scope down policy which restricts the access to a single prefix.',
      operationId: 'GetTemporaryGlueTableCredentials',
    },
  })
