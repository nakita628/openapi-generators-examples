import { Elysia } from 'elysia'
import {
  CloudWatchEncryptionSchema,
  CloudWatchEncryptionModeSchema,
  EncryptionConfigurationSchema,
  EntityNotFoundExceptionSchema,
  GetSecurityConfigurationRequestSchema,
  GetSecurityConfigurationResponseSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  JobBookmarksEncryptionSchema,
  JobBookmarksEncryptionModeSchema,
  KmsKeyArnSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  S3EncryptionSchema,
  S3EncryptionListSchema,
  S3EncryptionModeSchema,
  SecurityConfigurationSchema,
  TimestampValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetsecurityconfigurationModel } from './model'

export const xAmzTargetAwsglueGetsecurityconfiguration = new Elysia()
  .model({
    CloudWatchEncryption: CloudWatchEncryptionSchema,
    CloudWatchEncryptionMode: CloudWatchEncryptionModeSchema,
    EncryptionConfiguration: EncryptionConfigurationSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GetSecurityConfigurationRequest: GetSecurityConfigurationRequestSchema,
    GetSecurityConfigurationResponse: GetSecurityConfigurationResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    JobBookmarksEncryption: JobBookmarksEncryptionSchema,
    JobBookmarksEncryptionMode: JobBookmarksEncryptionModeSchema,
    KmsKeyArn: KmsKeyArnSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    S3Encryption: S3EncryptionSchema,
    S3EncryptionList: S3EncryptionListSchema,
    S3EncryptionMode: S3EncryptionModeSchema,
    SecurityConfiguration: SecurityConfigurationSchema,
    TimestampValue: TimestampValueSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetSecurityConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueGetsecurityconfigurationModel.GetSecurityConfigurationHeaders,
    body: 'GetSecurityConfigurationRequest',
    response: {
      200: 'GetSecurityConfigurationResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a specified security configuration.',
      operationId: 'GetSecurityConfiguration',
    },
  })
