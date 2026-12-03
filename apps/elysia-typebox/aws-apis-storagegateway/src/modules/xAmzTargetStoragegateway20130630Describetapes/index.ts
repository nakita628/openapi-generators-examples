import { Elysia } from 'elysia'
import {
  DescribeTapesInputSchema,
  DescribeTapesOutputSchema,
  DoubleObjectSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  KMSKeySchema,
  MarkerSchema,
  PoolIdSchema,
  PositiveIntObjectSchema,
  TapeSchema,
  TapeARNSchema,
  TapeARNsSchema,
  TapeBarcodeSchema,
  TapeSizeSchema,
  TapeStatusSchema,
  TapeUsageSchema,
  TapesSchema,
  TimeSchema,
  VTLDeviceARNSchema,
  BooleanSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DescribetapesModel } from './model'

export const xAmzTargetStoragegateway20130630Describetapes = new Elysia()
  .model({
    DescribeTapesInput: DescribeTapesInputSchema,
    DescribeTapesOutput: DescribeTapesOutputSchema,
    DoubleObject: DoubleObjectSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    KMSKey: KMSKeySchema,
    Marker: MarkerSchema,
    PoolId: PoolIdSchema,
    PositiveIntObject: PositiveIntObjectSchema,
    Tape: TapeSchema,
    TapeARN: TapeARNSchema,
    TapeARNs: TapeARNsSchema,
    TapeBarcode: TapeBarcodeSchema,
    TapeSize: TapeSizeSchema,
    TapeStatus: TapeStatusSchema,
    TapeUsage: TapeUsageSchema,
    Tapes: TapesSchema,
    Time: TimeSchema,
    VTLDeviceARN: VTLDeviceARNSchema,
    Boolean: BooleanSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.DescribeTapes', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetStoragegateway20130630DescribetapesModel.DescribeTapesQuery,
    headers: XAmzTargetStoragegateway20130630DescribetapesModel.DescribeTapesHeaders,
    body: 'DescribeTapesInput',
    response: {
      200: 'DescribeTapesOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Returns a description of the specified Amazon Resource Name (ARN) of virtual tapes. If a <code>TapeARN</code> is not specified, returns a description of all virtual tapes associated with the specified gateway. This operation is only supported in the tape gateway type.',
      operationId: 'DescribeTapes',
    },
  })
