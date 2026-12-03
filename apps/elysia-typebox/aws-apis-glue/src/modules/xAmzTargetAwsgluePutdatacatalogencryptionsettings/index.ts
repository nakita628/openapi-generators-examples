import { Elysia } from 'elysia'
import {
  BooleanSchema,
  CatalogEncryptionModeSchema,
  CatalogIdStringSchema,
  ConnectionPasswordEncryptionSchema,
  DataCatalogEncryptionSettingsSchema,
  EncryptionAtRestSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  PutDataCatalogEncryptionSettingsRequestSchema,
  PutDataCatalogEncryptionSettingsResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsgluePutdatacatalogencryptionsettingsModel } from './model'

export const xAmzTargetAwsgluePutdatacatalogencryptionsettings = new Elysia()
  .model({
    Boolean: BooleanSchema,
    CatalogEncryptionMode: CatalogEncryptionModeSchema,
    CatalogIdString: CatalogIdStringSchema,
    ConnectionPasswordEncryption: ConnectionPasswordEncryptionSchema,
    DataCatalogEncryptionSettings: DataCatalogEncryptionSettingsSchema,
    EncryptionAtRest: EncryptionAtRestSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PutDataCatalogEncryptionSettingsRequest: PutDataCatalogEncryptionSettingsRequestSchema,
    PutDataCatalogEncryptionSettingsResponse: PutDataCatalogEncryptionSettingsResponseSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsgluePutdatacatalogencryptionsettingsModel.PutDataCatalogEncryptionSettingsHeaders,
    body: 'PutDataCatalogEncryptionSettingsRequest',
    response: {
      200: 'PutDataCatalogEncryptionSettingsResponse',
      480: 'InternalServiceException',
      481: 'InvalidInputException',
      482: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description:
        'Sets the security configuration for a specified catalog. After the configuration has been set, the specified encryption is applied to every catalog write thereafter.',
      operationId: 'PutDataCatalogEncryptionSettings',
    },
  })
