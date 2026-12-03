import { Elysia } from 'elysia'
import {
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  RetrieveTapeArchiveInputSchema,
  RetrieveTapeArchiveOutputSchema,
  TapeARNSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630RetrievetapearchiveModel } from './model'

export const xAmzTargetStoragegateway20130630Retrievetapearchive = new Elysia()
  .model({
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    RetrieveTapeArchiveInput: RetrieveTapeArchiveInputSchema,
    RetrieveTapeArchiveOutput: RetrieveTapeArchiveOutputSchema,
    TapeARN: TapeARNSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.RetrieveTapeArchive', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630RetrievetapearchiveModel.RetrieveTapeArchiveHeaders,
    body: 'RetrieveTapeArchiveInput',
    response: {
      200: 'RetrieveTapeArchiveOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves an archived virtual tape from the virtual tape shelf (VTS) to a tape gateway. Virtual tapes archived in the VTS are not associated with any gateway. However after a tape is retrieved, it is associated with a gateway, even though it is also listed in the VTS, that is, archive. This operation is only supported in the tape gateway type.</p> <p>Once a tape is successfully retrieved to a gateway, it cannot be retrieved again to another gateway. You must archive the tape again before you can retrieve it to another gateway. This operation is only supported in the tape gateway type.</p>',
      operationId: 'RetrieveTapeArchive',
    },
  })
