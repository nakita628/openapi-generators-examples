import { Elysia } from 'elysia'
import {
  AlreadyExistsExceptionSchema,
  CloudWatchEncryptionSchema,
  CloudWatchEncryptionModeSchema,
  CreateSecurityConfigurationRequestSchema,
  CreateSecurityConfigurationResponseSchema,
  EncryptionConfigurationSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  JobBookmarksEncryptionSchema,
  JobBookmarksEncryptionModeSchema,
  KmsKeyArnSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  ResourceNumberLimitExceededExceptionSchema,
  S3EncryptionSchema,
  S3EncryptionListSchema,
  S3EncryptionModeSchema,
  TimestampValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueCreatesecurityconfigurationModel } from './model'

export const xAmzTargetAwsglueCreatesecurityconfiguration = new Elysia()
  .model({
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    CloudWatchEncryption: CloudWatchEncryptionSchema,
    CloudWatchEncryptionMode: CloudWatchEncryptionModeSchema,
    CreateSecurityConfigurationRequest: CreateSecurityConfigurationRequestSchema,
    CreateSecurityConfigurationResponse: CreateSecurityConfigurationResponseSchema,
    EncryptionConfiguration: EncryptionConfigurationSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    JobBookmarksEncryption: JobBookmarksEncryptionSchema,
    JobBookmarksEncryptionMode: JobBookmarksEncryptionModeSchema,
    KmsKeyArn: KmsKeyArnSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    ResourceNumberLimitExceededException: ResourceNumberLimitExceededExceptionSchema,
    S3Encryption: S3EncryptionSchema,
    S3EncryptionList: S3EncryptionListSchema,
    S3EncryptionMode: S3EncryptionModeSchema,
    TimestampValue: TimestampValueSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.CreateSecurityConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueCreatesecurityconfigurationModel.CreateSecurityConfigurationHeaders,
    body: 'CreateSecurityConfigurationRequest',
    response: {
      200: 'CreateSecurityConfigurationResponse',
      480: 'AlreadyExistsException',
      481: 'InvalidInputException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'ResourceNumberLimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Creates a new security configuration. A security configuration is a set of security properties that can be used by Glue. You can use a security configuration to encrypt data at rest. For information about using security configurations in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/encryption-security-configuration.html">Encrypting Data Written by Crawlers, Jobs, and Development Endpoints</a>.',
      operationId: 'CreateSecurityConfiguration',
    },
  })
