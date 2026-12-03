import { Elysia } from 'elysia'
import {
  CmkTypeSchema,
  DatastoreArnSchema,
  DatastoreIdSchema,
  DatastoreNameSchema,
  DatastorePropertiesSchema,
  DatastoreStatusSchema,
  DescribeFHIRDatastoreRequestSchema,
  DescribeFHIRDatastoreResponseSchema,
  EncryptionKeyIDSchema,
  FHIRVersionSchema,
  InternalServerExceptionSchema,
  KmsEncryptionConfigSchema,
  PreloadDataConfigSchema,
  PreloadDataTypeSchema,
  ResourceNotFoundExceptionSchema,
  SseConfigurationSchema,
  StringSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetHealthlakeDescribefhirdatastoreModel } from './model'

export const xAmzTargetHealthlakeDescribefhirdatastore = new Elysia()
  .model({
    CmkType: CmkTypeSchema,
    DatastoreArn: DatastoreArnSchema,
    DatastoreId: DatastoreIdSchema,
    DatastoreName: DatastoreNameSchema,
    DatastoreProperties: DatastorePropertiesSchema,
    DatastoreStatus: DatastoreStatusSchema,
    DescribeFHIRDatastoreRequest: DescribeFHIRDatastoreRequestSchema,
    DescribeFHIRDatastoreResponse: DescribeFHIRDatastoreResponseSchema,
    EncryptionKeyID: EncryptionKeyIDSchema,
    FHIRVersion: FHIRVersionSchema,
    InternalServerException: InternalServerExceptionSchema,
    KmsEncryptionConfig: KmsEncryptionConfigSchema,
    PreloadDataConfig: PreloadDataConfigSchema,
    PreloadDataType: PreloadDataTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SseConfiguration: SseConfigurationSchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=HealthLake.DescribeFHIRDatastore', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetHealthlakeDescribefhirdatastoreModel.DescribeFHIRDatastoreHeaders,
    body: 'DescribeFHIRDatastoreRequest',
    response: {
      200: 'DescribeFHIRDatastoreResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Gets the properties associated with the FHIR Data Store, including the Data Store ID, Data Store ARN, Data Store name, Data Store status, created at, Data Store type version, and Data Store endpoint.',
      operationId: 'DescribeFHIRDatastore',
    },
  })
