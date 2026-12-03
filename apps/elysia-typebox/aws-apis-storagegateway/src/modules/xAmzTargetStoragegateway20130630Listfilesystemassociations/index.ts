import { Elysia } from 'elysia'
import {
  FileSystemAssociationARNSchema,
  FileSystemAssociationIdSchema,
  FileSystemAssociationStatusSchema,
  FileSystemAssociationSummarySchema,
  FileSystemAssociationSummaryListSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  ListFileSystemAssociationsInputSchema,
  ListFileSystemAssociationsOutputSchema,
  MarkerSchema,
  PositiveIntObjectSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630ListfilesystemassociationsModel } from './model'

export const xAmzTargetStoragegateway20130630Listfilesystemassociations = new Elysia()
  .model({
    FileSystemAssociationARN: FileSystemAssociationARNSchema,
    FileSystemAssociationId: FileSystemAssociationIdSchema,
    FileSystemAssociationStatus: FileSystemAssociationStatusSchema,
    FileSystemAssociationSummary: FileSystemAssociationSummarySchema,
    FileSystemAssociationSummaryList: FileSystemAssociationSummaryListSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    ListFileSystemAssociationsInput: ListFileSystemAssociationsInputSchema,
    ListFileSystemAssociationsOutput: ListFileSystemAssociationsOutputSchema,
    Marker: MarkerSchema,
    PositiveIntObject: PositiveIntObjectSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.ListFileSystemAssociations',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStoragegateway20130630ListfilesystemassociationsModel.ListFileSystemAssociationsQuery,
      headers:
        XAmzTargetStoragegateway20130630ListfilesystemassociationsModel.ListFileSystemAssociationsHeaders,
      body: 'ListFileSystemAssociationsInput',
      response: {
        200: 'ListFileSystemAssociationsOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          'Gets a list of <code>FileSystemAssociationSummary</code> objects. Each object contains a summary of a file system association. This operation is only supported for FSx File Gateways.',
        operationId: 'ListFileSystemAssociations',
      },
    },
  )
