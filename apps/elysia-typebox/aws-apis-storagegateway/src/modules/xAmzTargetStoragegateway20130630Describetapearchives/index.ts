import { Elysia } from 'elysia'
import {
  DescribeTapeArchivesInputSchema,
  DescribeTapeArchivesOutputSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  KMSKeySchema,
  MarkerSchema,
  PoolIdSchema,
  PositiveIntObjectSchema,
  TapeARNSchema,
  TapeARNsSchema,
  TapeArchiveSchema,
  TapeArchiveStatusSchema,
  TapeArchivesSchema,
  TapeBarcodeSchema,
  TapeSizeSchema,
  TapeUsageSchema,
  TimeSchema,
  BooleanSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DescribetapearchivesModel } from './model'

export const xAmzTargetStoragegateway20130630Describetapearchives = new Elysia()
  .model({
    DescribeTapeArchivesInput: DescribeTapeArchivesInputSchema,
    DescribeTapeArchivesOutput: DescribeTapeArchivesOutputSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    KMSKey: KMSKeySchema,
    Marker: MarkerSchema,
    PoolId: PoolIdSchema,
    PositiveIntObject: PositiveIntObjectSchema,
    TapeARN: TapeARNSchema,
    TapeARNs: TapeARNsSchema,
    TapeArchive: TapeArchiveSchema,
    TapeArchiveStatus: TapeArchiveStatusSchema,
    TapeArchives: TapeArchivesSchema,
    TapeBarcode: TapeBarcodeSchema,
    TapeSize: TapeSizeSchema,
    TapeUsage: TapeUsageSchema,
    Time: TimeSchema,
    Boolean: BooleanSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.DescribeTapeArchives',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetStoragegateway20130630DescribetapearchivesModel.DescribeTapeArchivesQuery,
      headers:
        XAmzTargetStoragegateway20130630DescribetapearchivesModel.DescribeTapeArchivesHeaders,
      body: 'DescribeTapeArchivesInput',
      response: {
        200: 'DescribeTapeArchivesOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns a description of specified virtual tapes in the virtual tape shelf (VTS). This operation is only supported in the tape gateway type.</p> <p>If a specific <code>TapeARN</code> is not specified, Storage Gateway returns a description of all virtual tapes found in the VTS associated with your account.</p>',
        operationId: 'DescribeTapeArchives',
      },
    },
  )
