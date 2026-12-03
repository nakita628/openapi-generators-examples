import { Elysia } from 'elysia'
import {
  DisassociateFileSystemInputSchema,
  DisassociateFileSystemOutputSchema,
  FileSystemAssociationARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  BooleanSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DisassociatefilesystemModel } from './model'

export const xAmzTargetStoragegateway20130630Disassociatefilesystem = new Elysia()
  .model({
    DisassociateFileSystemInput: DisassociateFileSystemInputSchema,
    DisassociateFileSystemOutput: DisassociateFileSystemOutputSchema,
    FileSystemAssociationARN: FileSystemAssociationARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    Boolean: BooleanSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.DisassociateFileSystem',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630DisassociatefilesystemModel.DisassociateFileSystemHeaders,
      body: 'DisassociateFileSystemInput',
      response: {
        200: 'DisassociateFileSystemOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          'Disassociates an Amazon FSx file system from the specified gateway. After the disassociation process finishes, the gateway can no longer access the Amazon FSx file system. This operation is only supported in the FSx File Gateway type.',
        operationId: 'DisassociateFileSystem',
      },
    },
  )
