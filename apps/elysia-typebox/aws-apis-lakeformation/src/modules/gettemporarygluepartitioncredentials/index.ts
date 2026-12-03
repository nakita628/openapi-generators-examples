import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccessKeyIdStringSchema,
  AuditContextStringSchema,
  EntityNotFoundExceptionSchema,
  ExpirationTimestampSchema,
  GetTemporaryGluePartitionCredentialsResponseSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
  PermissionSchema,
  PermissionTypeSchema,
  PermissionTypeMismatchExceptionSchema,
  SecretAccessKeyStringSchema,
  SessionTokenStringSchema,
  ValueStringSchema,
  ValueStringListSchema,
} from '../../components/schemas'
import { GettemporarygluepartitioncredentialsModel } from './model'

export const gettemporarygluepartitioncredentials = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccessKeyIdString: AccessKeyIdStringSchema,
    AuditContextString: AuditContextStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    ExpirationTimestamp: ExpirationTimestampSchema,
    GetTemporaryGluePartitionCredentialsResponse:
      GetTemporaryGluePartitionCredentialsResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    Permission: PermissionSchema,
    PermissionType: PermissionTypeSchema,
    PermissionTypeMismatchException: PermissionTypeMismatchExceptionSchema,
    SecretAccessKeyString: SecretAccessKeyStringSchema,
    SessionTokenString: SessionTokenStringSchema,
    ValueString: ValueStringSchema,
    ValueStringList: ValueStringListSchema,
  })
  .post('/GetTemporaryGluePartitionCredentials', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GettemporarygluepartitioncredentialsModel.GetTemporaryGluePartitionCredentialsHeaders,
    body: GettemporarygluepartitioncredentialsModel.GetTemporaryGluePartitionCredentialsBody,
    response: {
      200: 'GetTemporaryGluePartitionCredentialsResponse',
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
        'This API is identical to <code>GetTemporaryTableCredentials</code> except that this is used when the target Data Catalog resource is of type Partition. Lake Formation restricts the permission of the vended credentials with the same scope down policy which restricts access to a single Amazon S3 prefix.',
      operationId: 'GetTemporaryGluePartitionCredentials',
    },
  })
