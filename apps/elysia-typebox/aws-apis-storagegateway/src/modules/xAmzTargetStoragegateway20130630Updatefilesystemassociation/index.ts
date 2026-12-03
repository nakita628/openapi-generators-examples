import { Elysia } from 'elysia'
import {
  AuditDestinationARNSchema,
  CacheAttributesSchema,
  CacheStaleTimeoutInSecondsSchema,
  DomainUserNameSchema,
  DomainUserPasswordSchema,
  FileSystemAssociationARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  UpdateFileSystemAssociationInputSchema,
  UpdateFileSystemAssociationOutputSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630UpdatefilesystemassociationModel } from './model'

export const xAmzTargetStoragegateway20130630Updatefilesystemassociation = new Elysia()
  .model({
    AuditDestinationARN: AuditDestinationARNSchema,
    CacheAttributes: CacheAttributesSchema,
    CacheStaleTimeoutInSeconds: CacheStaleTimeoutInSecondsSchema,
    DomainUserName: DomainUserNameSchema,
    DomainUserPassword: DomainUserPasswordSchema,
    FileSystemAssociationARN: FileSystemAssociationARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    UpdateFileSystemAssociationInput: UpdateFileSystemAssociationInputSchema,
    UpdateFileSystemAssociationOutput: UpdateFileSystemAssociationOutputSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.UpdateFileSystemAssociation',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630UpdatefilesystemassociationModel.UpdateFileSystemAssociationHeaders,
      body: 'UpdateFileSystemAssociationInput',
      response: {
        200: 'UpdateFileSystemAssociationOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          'Updates a file system association. This operation is only supported in the FSx File Gateways.',
        operationId: 'UpdateFileSystemAssociation',
      },
    },
  )
