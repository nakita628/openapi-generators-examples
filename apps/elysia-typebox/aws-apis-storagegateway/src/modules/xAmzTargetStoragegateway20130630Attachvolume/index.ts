import { Elysia } from 'elysia'
import {
  AttachVolumeInputSchema,
  AttachVolumeOutputSchema,
  DiskIdSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  NetworkInterfaceIdSchema,
  TargetARNSchema,
  TargetNameSchema,
  VolumeARNSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630AttachvolumeModel } from './model'

export const xAmzTargetStoragegateway20130630Attachvolume = new Elysia()
  .model({
    AttachVolumeInput: AttachVolumeInputSchema,
    AttachVolumeOutput: AttachVolumeOutputSchema,
    DiskId: DiskIdSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    NetworkInterfaceId: NetworkInterfaceIdSchema,
    TargetARN: TargetARNSchema,
    TargetName: TargetNameSchema,
    VolumeARN: VolumeARNSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.AttachVolume', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630AttachvolumeModel.AttachVolumeHeaders,
    body: 'AttachVolumeInput',
    response: {
      200: 'AttachVolumeOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Connects a volume to an iSCSI connection and then attaches the volume to the specified gateway. Detaching and attaching a volume enables you to recover your data from one gateway to a different gateway without creating a snapshot. It also makes it easier to move your volumes from an on-premises gateway to a gateway hosted on an Amazon EC2 instance.',
      operationId: 'AttachVolume',
    },
  })
