import { Elysia } from 'elysia'
import {
  FileShareARNSchema,
  FileShareIdSchema,
  FileShareInfoSchema,
  FileShareInfoListSchema,
  FileShareStatusSchema,
  FileShareTypeSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  ListFileSharesInputSchema,
  ListFileSharesOutputSchema,
  MarkerSchema,
  PositiveIntObjectSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630ListfilesharesModel } from './model'

export const xAmzTargetStoragegateway20130630Listfileshares = new Elysia()
  .model({
    FileShareARN: FileShareARNSchema,
    FileShareId: FileShareIdSchema,
    FileShareInfo: FileShareInfoSchema,
    FileShareInfoList: FileShareInfoListSchema,
    FileShareStatus: FileShareStatusSchema,
    FileShareType: FileShareTypeSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    ListFileSharesInput: ListFileSharesInputSchema,
    ListFileSharesOutput: ListFileSharesOutputSchema,
    Marker: MarkerSchema,
    PositiveIntObject: PositiveIntObjectSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.ListFileShares', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetStoragegateway20130630ListfilesharesModel.ListFileSharesQuery,
    headers: XAmzTargetStoragegateway20130630ListfilesharesModel.ListFileSharesHeaders,
    body: 'ListFileSharesInput',
    response: {
      200: 'ListFileSharesOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Gets a list of the file shares for a specific S3 File Gateway, or the list of file shares that belong to the calling user account. This operation is only supported for S3 File Gateways.',
      operationId: 'ListFileShares',
    },
  })
