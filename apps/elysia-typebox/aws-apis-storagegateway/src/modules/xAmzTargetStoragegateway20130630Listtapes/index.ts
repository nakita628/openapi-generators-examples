import { Elysia } from 'elysia'
import {
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  ListTapesInputSchema,
  ListTapesOutputSchema,
  MarkerSchema,
  PoolIdSchema,
  PositiveIntObjectSchema,
  TapeARNSchema,
  TapeARNsSchema,
  TapeBarcodeSchema,
  TapeInfoSchema,
  TapeInfosSchema,
  TapeSizeSchema,
  TapeStatusSchema,
  TimeSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630ListtapesModel } from './model'

export const xAmzTargetStoragegateway20130630Listtapes = new Elysia()
  .model({
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    ListTapesInput: ListTapesInputSchema,
    ListTapesOutput: ListTapesOutputSchema,
    Marker: MarkerSchema,
    PoolId: PoolIdSchema,
    PositiveIntObject: PositiveIntObjectSchema,
    TapeARN: TapeARNSchema,
    TapeARNs: TapeARNsSchema,
    TapeBarcode: TapeBarcodeSchema,
    TapeInfo: TapeInfoSchema,
    TapeInfos: TapeInfosSchema,
    TapeSize: TapeSizeSchema,
    TapeStatus: TapeStatusSchema,
    Time: TimeSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.ListTapes', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetStoragegateway20130630ListtapesModel.ListTapesQuery,
    headers: XAmzTargetStoragegateway20130630ListtapesModel.ListTapesHeaders,
    body: 'ListTapesInput',
    response: {
      200: 'ListTapesOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        "<p>Lists virtual tapes in your virtual tape library (VTL) and your virtual tape shelf (VTS). You specify the tapes to list by specifying one or more tape Amazon Resource Names (ARNs). If you don't specify a tape ARN, the operation lists all virtual tapes in both your VTL and VTS.</p> <p>This operation supports pagination. By default, the operation returns a maximum of up to 100 tapes. You can optionally specify the <code>Limit</code> parameter in the body to limit the number of tapes in the response. If the number of tapes returned in the response is truncated, the response includes a <code>Marker</code> element that you can use in your subsequent request to retrieve the next set of tapes. This operation is only supported in the tape gateway type.</p>",
      operationId: 'ListTapes',
    },
  })
