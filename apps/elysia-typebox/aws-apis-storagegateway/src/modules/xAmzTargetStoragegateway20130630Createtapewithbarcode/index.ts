import { Elysia } from 'elysia'
import {
  Boolean2Schema,
  CreateTapeWithBarcodeInputSchema,
  CreateTapeWithBarcodeOutputSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  KMSKeySchema,
  PoolIdSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
  TapeARNSchema,
  TapeBarcodeSchema,
  TapeSizeSchema,
  BooleanSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630CreatetapewithbarcodeModel } from './model'

export const xAmzTargetStoragegateway20130630Createtapewithbarcode = new Elysia()
  .model({
    Boolean2: Boolean2Schema,
    CreateTapeWithBarcodeInput: CreateTapeWithBarcodeInputSchema,
    CreateTapeWithBarcodeOutput: CreateTapeWithBarcodeOutputSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    KMSKey: KMSKeySchema,
    PoolId: PoolIdSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    TapeARN: TapeARNSchema,
    TapeBarcode: TapeBarcodeSchema,
    TapeSize: TapeSizeSchema,
    Boolean: BooleanSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.CreateTapeWithBarcode', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetStoragegateway20130630CreatetapewithbarcodeModel.CreateTapeWithBarcodeHeaders,
    body: 'CreateTapeWithBarcodeInput',
    response: {
      200: 'CreateTapeWithBarcodeOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a virtual tape by using your own barcode. You write data to the virtual tape and then archive the tape. A barcode is unique and cannot be reused if it has already been used on a tape. This applies to barcodes used on deleted tapes. This operation is only supported in the tape gateway type.</p> <note> <p>Cache storage must be allocated to the gateway before you can create a virtual tape. Use the <a>AddCache</a> operation to add cache storage to a gateway.</p> </note>',
      operationId: 'CreateTapeWithBarcode',
    },
  })
