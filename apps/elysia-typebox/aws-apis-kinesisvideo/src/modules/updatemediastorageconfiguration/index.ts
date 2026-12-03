import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientLimitExceededExceptionSchema,
  InvalidArgumentExceptionSchema,
  MediaStorageConfigurationStatusSchema,
  NoDataRetentionExceptionSchema,
  ResourceARNSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateMediaStorageConfigurationOutputSchema,
} from '../../components/schemas'
import { UpdatemediastorageconfigurationModel } from './model'

export const updatemediastorageconfiguration = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    MediaStorageConfigurationStatus: MediaStorageConfigurationStatusSchema,
    NoDataRetentionException: NoDataRetentionExceptionSchema,
    ResourceARN: ResourceARNSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UpdateMediaStorageConfigurationOutput: UpdateMediaStorageConfigurationOutputSchema,
  })
  .post('/updateMediaStorageConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdatemediastorageconfigurationModel.UpdateMediaStorageConfigurationHeaders,
    body: UpdatemediastorageconfigurationModel.UpdateMediaStorageConfigurationBody,
    response: {
      200: 'UpdateMediaStorageConfigurationOutput',
      480: 'ResourceInUseException',
      481: 'InvalidArgumentException',
      482: 'ClientLimitExceededException',
      483: 'ResourceNotFoundException',
      484: 'AccessDeniedException',
      485: 'NoDataRetentionException',
    },
    detail: {
      tags: [],
      description:
        '<p>Associates a <code>SignalingChannel</code> to a stream to store the media. There are two signaling modes that can specified :</p> <ul> <li> <p>If the <code>StorageStatus</code> is disabled, no data will be stored, and the <code>StreamARN</code> parameter will not be needed. </p> </li> <li> <p>If the <code>StorageStatus</code> is enabled, the data will be stored in the <code>StreamARN</code> provided. </p> </li> </ul>',
      operationId: 'UpdateMediaStorageConfiguration',
    },
  })
