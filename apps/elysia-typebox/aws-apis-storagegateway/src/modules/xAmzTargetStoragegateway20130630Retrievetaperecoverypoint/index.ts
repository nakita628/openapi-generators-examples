import { Elysia } from 'elysia'
import {
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  RetrieveTapeRecoveryPointInputSchema,
  RetrieveTapeRecoveryPointOutputSchema,
  TapeARNSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630RetrievetaperecoverypointModel } from './model'

export const xAmzTargetStoragegateway20130630Retrievetaperecoverypoint = new Elysia()
  .model({
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    RetrieveTapeRecoveryPointInput: RetrieveTapeRecoveryPointInputSchema,
    RetrieveTapeRecoveryPointOutput: RetrieveTapeRecoveryPointOutputSchema,
    TapeARN: TapeARNSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.RetrieveTapeRecoveryPoint',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630RetrievetaperecoverypointModel.RetrieveTapeRecoveryPointHeaders,
      body: 'RetrieveTapeRecoveryPointInput',
      response: {
        200: 'RetrieveTapeRecoveryPointOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          '<p>Retrieves the recovery point for the specified virtual tape. This operation is only supported in the tape gateway type.</p> <p>A recovery point is a point in time view of a virtual tape at which all the data on the tape is consistent. If your gateway crashes, virtual tapes that have recovery points can be recovered to a new gateway.</p> <note> <p>The virtual tape can be retrieved to only one gateway. The retrieved tape is read-only. The virtual tape can be retrieved to only a tape gateway. There is no charge for retrieving recovery points.</p> </note>',
        operationId: 'RetrieveTapeRecoveryPoint',
      },
    },
  )
