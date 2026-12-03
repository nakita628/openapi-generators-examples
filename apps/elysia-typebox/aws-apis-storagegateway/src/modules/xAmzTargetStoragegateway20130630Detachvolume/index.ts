import { Elysia } from 'elysia'
import {
  Boolean2Schema,
  DetachVolumeInputSchema,
  DetachVolumeOutputSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  VolumeARNSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DetachvolumeModel } from './model'

export const xAmzTargetStoragegateway20130630Detachvolume = new Elysia()
  .model({
    Boolean2: Boolean2Schema,
    DetachVolumeInput: DetachVolumeInputSchema,
    DetachVolumeOutput: DetachVolumeOutputSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    VolumeARN: VolumeARNSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.DetachVolume', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630DetachvolumeModel.DetachVolumeHeaders,
    body: 'DetachVolumeInput',
    response: {
      200: 'DetachVolumeOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Disconnects a volume from an iSCSI connection and then detaches the volume from the specified gateway. Detaching and attaching a volume enables you to recover your data from one gateway to a different gateway without creating a snapshot. It also makes it easier to move your volumes from an on-premises gateway to a gateway hosted on an Amazon EC2 instance. This operation is only supported in the volume gateway type.',
      operationId: 'DetachVolume',
    },
  })
