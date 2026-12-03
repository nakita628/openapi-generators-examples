import { Elysia } from 'elysia'
import {
  ARNSchema,
  ConfigurationErrorDetailsSchema,
  ConfigurationStateSchema,
  ConfigurationStatusSchema,
  ConflictingOperationExceptionSchema,
  CustomerManagedS3StorageSchema,
  DescribeDefaultEncryptionConfigurationResponseSchema,
  DescribeStorageConfigurationResponseSchema,
  DisassociatedDataStorageStateSchema,
  EncryptionTypeSchema,
  ErrorCodeSchema,
  ErrorMessageSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  MultiLayerStorageSchema,
  NumberOfDaysSchema,
  PutDefaultEncryptionConfigurationResponseSchema,
  PutStorageConfigurationResponseSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RetentionPeriodSchema,
  StorageTypeSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UnlimitedSchema,
} from '../../components/schemas'
import { ConfigurationModel } from './model'

export const configuration = new Elysia()
  .model({
    ARN: ARNSchema,
    ConfigurationErrorDetails: ConfigurationErrorDetailsSchema,
    ConfigurationState: ConfigurationStateSchema,
    ConfigurationStatus: ConfigurationStatusSchema,
    ConflictingOperationException: ConflictingOperationExceptionSchema,
    CustomerManagedS3Storage: CustomerManagedS3StorageSchema,
    DescribeDefaultEncryptionConfigurationResponse:
      DescribeDefaultEncryptionConfigurationResponseSchema,
    DescribeStorageConfigurationResponse: DescribeStorageConfigurationResponseSchema,
    DisassociatedDataStorageState: DisassociatedDataStorageStateSchema,
    EncryptionType: EncryptionTypeSchema,
    ErrorCode: ErrorCodeSchema,
    ErrorMessage: ErrorMessageSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    MultiLayerStorage: MultiLayerStorageSchema,
    NumberOfDays: NumberOfDaysSchema,
    PutDefaultEncryptionConfigurationResponse: PutDefaultEncryptionConfigurationResponseSchema,
    PutStorageConfigurationResponse: PutStorageConfigurationResponseSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RetentionPeriod: RetentionPeriodSchema,
    StorageType: StorageTypeSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    Unlimited: UnlimitedSchema,
  })
  .get('/configuration/account/encryption', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ConfigurationModel.DescribeDefaultEncryptionConfigurationHeaders,
    response: {
      200: 'DescribeDefaultEncryptionConfigurationResponse',
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves information about the default encryption configuration for the Amazon Web Services account in the default or specified Region. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/key-management.html">Key management</a> in the <i>IoT SiteWise User Guide</i>.',
      operationId: 'DescribeDefaultEncryptionConfiguration',
    },
  })
  .post('/configuration/account/encryption', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ConfigurationModel.PutDefaultEncryptionConfigurationHeaders,
    body: ConfigurationModel.PutDefaultEncryptionConfigurationBody,
    response: {
      200: 'PutDefaultEncryptionConfigurationResponse',
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ThrottlingException',
      483: 'LimitExceededException',
      484: 'ConflictingOperationException',
    },
    detail: {
      tags: [],
      description:
        'Sets the default encryption configuration for the Amazon Web Services account. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/key-management.html">Key management</a> in the <i>IoT SiteWise User Guide</i>.',
      operationId: 'PutDefaultEncryptionConfiguration',
    },
  })
  .get('/configuration/account/storage', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ConfigurationModel.DescribeStorageConfigurationHeaders,
    response: {
      200: 'DescribeStorageConfigurationResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
      484: 'LimitExceededException',
      485: 'ConflictingOperationException',
    },
    detail: {
      tags: [],
      description: 'Retrieves information about the storage configuration for IoT SiteWise.',
      operationId: 'DescribeStorageConfiguration',
    },
  })
  .post('/configuration/account/storage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ConfigurationModel.PutStorageConfigurationHeaders,
    body: ConfigurationModel.PutStorageConfigurationBody,
    response: {
      200: 'PutStorageConfigurationResponse',
      480: 'InvalidRequestException',
      481: 'ResourceAlreadyExistsException',
      482: 'ResourceNotFoundException',
      483: 'InternalFailureException',
      484: 'ThrottlingException',
      485: 'LimitExceededException',
      486: 'ConflictingOperationException',
    },
    detail: {
      tags: [],
      description: 'Configures storage settings for IoT SiteWise.',
      operationId: 'PutStorageConfiguration',
    },
  })
