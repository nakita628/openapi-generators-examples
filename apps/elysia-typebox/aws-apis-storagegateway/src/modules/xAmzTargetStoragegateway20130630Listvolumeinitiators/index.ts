import { Elysia } from 'elysia'
import {
  InitiatorSchema,
  InitiatorsSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  ListVolumeInitiatorsInputSchema,
  ListVolumeInitiatorsOutputSchema,
  VolumeARNSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630ListvolumeinitiatorsModel } from './model'

export const xAmzTargetStoragegateway20130630Listvolumeinitiators = new Elysia()
  .model({
    Initiator: InitiatorSchema,
    Initiators: InitiatorsSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    ListVolumeInitiatorsInput: ListVolumeInitiatorsInputSchema,
    ListVolumeInitiatorsOutput: ListVolumeInitiatorsOutputSchema,
    VolumeARN: VolumeARNSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.ListVolumeInitiators', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630ListvolumeinitiatorsModel.ListVolumeInitiatorsHeaders,
    body: 'ListVolumeInitiatorsInput',
    response: {
      200: 'ListVolumeInitiatorsOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Lists iSCSI initiators that are connected to a volume. You can use this operation to determine whether a volume is being used or not. This operation is only supported in the cached volume and stored volume gateway types.',
      operationId: 'ListVolumeInitiators',
    },
  })
