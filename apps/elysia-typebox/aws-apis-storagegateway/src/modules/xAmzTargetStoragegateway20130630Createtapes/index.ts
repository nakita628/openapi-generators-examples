import { Elysia } from 'elysia'
import {
  Boolean2Schema,
  ClientTokenSchema,
  CreateTapesInputSchema,
  CreateTapesOutputSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  KMSKeySchema,
  NumTapesToCreateSchema,
  PoolIdSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
  TapeARNSchema,
  TapeARNsSchema,
  TapeBarcodePrefixSchema,
  TapeSizeSchema,
  BooleanSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630CreatetapesModel } from './model'

export const xAmzTargetStoragegateway20130630Createtapes = new Elysia()
  .model({
    Boolean2: Boolean2Schema,
    ClientToken: ClientTokenSchema,
    CreateTapesInput: CreateTapesInputSchema,
    CreateTapesOutput: CreateTapesOutputSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    KMSKey: KMSKeySchema,
    NumTapesToCreate: NumTapesToCreateSchema,
    PoolId: PoolIdSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    TapeARN: TapeARNSchema,
    TapeARNs: TapeARNsSchema,
    TapeBarcodePrefix: TapeBarcodePrefixSchema,
    TapeSize: TapeSizeSchema,
    Boolean: BooleanSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.CreateTapes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630CreatetapesModel.CreateTapesHeaders,
    body: 'CreateTapesInput',
    response: {
      200: 'CreateTapesOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates one or more virtual tapes. You write data to the virtual tapes and then archive the tapes. This operation is only supported in the tape gateway type.</p> <note> <p>Cache storage must be allocated to the gateway before you can create virtual tapes. Use the <a>AddCache</a> operation to add cache storage to a gateway.</p> </note>',
      operationId: 'CreateTapes',
    },
  })
