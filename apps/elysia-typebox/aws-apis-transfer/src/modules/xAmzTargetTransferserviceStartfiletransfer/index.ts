import { Elysia } from 'elysia'
import {
  ConnectorIdSchema,
  FilePathSchema,
  FilePathsSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StartFileTransferRequestSchema,
  StartFileTransferResponseSchema,
  ThrottlingExceptionSchema,
  TransferIdSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceStartfiletransferModel } from './model'

export const xAmzTargetTransferserviceStartfiletransfer = new Elysia()
  .model({
    ConnectorId: ConnectorIdSchema,
    FilePath: FilePathSchema,
    FilePaths: FilePathsSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    StartFileTransferRequest: StartFileTransferRequestSchema,
    StartFileTransferResponse: StartFileTransferResponseSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    TransferId: TransferIdSchema,
  })
  .post('/#X-Amz-Target=TransferService.StartFileTransfer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceStartfiletransferModel.StartFileTransferHeaders,
    body: 'StartFileTransferRequest',
    response: {
      200: 'StartFileTransferResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Begins an outbound file transfer to a remote AS2 server. You specify the <code>ConnectorId</code> and the file paths for where to send the files. ',
      operationId: 'StartFileTransfer',
    },
  })
