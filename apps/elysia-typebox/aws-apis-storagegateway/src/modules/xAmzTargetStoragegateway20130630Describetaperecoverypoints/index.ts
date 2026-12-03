import { Elysia } from 'elysia'
import {
  DescribeTapeRecoveryPointsInputSchema,
  DescribeTapeRecoveryPointsOutputSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  MarkerSchema,
  PositiveIntObjectSchema,
  TapeARNSchema,
  TapeRecoveryPointInfoSchema,
  TapeRecoveryPointInfosSchema,
  TapeRecoveryPointStatusSchema,
  TapeSizeSchema,
  TimeSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DescribetaperecoverypointsModel } from './model'

export const xAmzTargetStoragegateway20130630Describetaperecoverypoints = new Elysia()
  .model({
    DescribeTapeRecoveryPointsInput: DescribeTapeRecoveryPointsInputSchema,
    DescribeTapeRecoveryPointsOutput: DescribeTapeRecoveryPointsOutputSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    Marker: MarkerSchema,
    PositiveIntObject: PositiveIntObjectSchema,
    TapeARN: TapeARNSchema,
    TapeRecoveryPointInfo: TapeRecoveryPointInfoSchema,
    TapeRecoveryPointInfos: TapeRecoveryPointInfosSchema,
    TapeRecoveryPointStatus: TapeRecoveryPointStatusSchema,
    TapeSize: TapeSizeSchema,
    Time: TimeSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.DescribeTapeRecoveryPoints',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStoragegateway20130630DescribetaperecoverypointsModel.DescribeTapeRecoveryPointsQuery,
      headers:
        XAmzTargetStoragegateway20130630DescribetaperecoverypointsModel.DescribeTapeRecoveryPointsHeaders,
      body: 'DescribeTapeRecoveryPointsInput',
      response: {
        200: 'DescribeTapeRecoveryPointsOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns a list of virtual tape recovery points that are available for the specified tape gateway.</p> <p>A recovery point is a point-in-time view of a virtual tape at which all the data on the virtual tape is consistent. If your gateway crashes, virtual tapes that have recovery points can be recovered to a new gateway. This operation is only supported in the tape gateway type.</p>',
        operationId: 'DescribeTapeRecoveryPoints',
      },
    },
  )
