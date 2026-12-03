import { Elysia } from 'elysia'
import {
  BooleanSchema,
  CatalogEncryptionModeSchema,
  CatalogIdStringSchema,
  ConnectionPasswordEncryptionSchema,
  DataCatalogEncryptionSettingsSchema,
  EncryptionAtRestSchema,
  GetDataCatalogEncryptionSettingsRequestSchema,
  GetDataCatalogEncryptionSettingsResponseSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetdatacatalogencryptionsettingsModel } from './model'

export const xAmzTargetAwsglueGetdatacatalogencryptionsettings = new Elysia()
  .model({
    Boolean: BooleanSchema,
    CatalogEncryptionMode: CatalogEncryptionModeSchema,
    CatalogIdString: CatalogIdStringSchema,
    ConnectionPasswordEncryption: ConnectionPasswordEncryptionSchema,
    DataCatalogEncryptionSettings: DataCatalogEncryptionSettingsSchema,
    EncryptionAtRest: EncryptionAtRestSchema,
    GetDataCatalogEncryptionSettingsRequest: GetDataCatalogEncryptionSettingsRequestSchema,
    GetDataCatalogEncryptionSettingsResponse: GetDataCatalogEncryptionSettingsResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsglueGetdatacatalogencryptionsettingsModel.GetDataCatalogEncryptionSettingsHeaders,
    body: 'GetDataCatalogEncryptionSettingsRequest',
    response: {
      200: 'GetDataCatalogEncryptionSettingsResponse',
      480: 'InternalServiceException',
      481: 'InvalidInputException',
      482: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the security configuration for a specified catalog.',
      operationId: 'GetDataCatalogEncryptionSettings',
    },
  })
