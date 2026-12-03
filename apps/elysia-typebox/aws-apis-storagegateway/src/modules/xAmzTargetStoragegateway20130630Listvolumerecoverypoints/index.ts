import { Elysia } from 'elysia'
import {
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  ListVolumeRecoveryPointsInputSchema,
  ListVolumeRecoveryPointsOutputSchema,
  VolumeARNSchema,
  VolumeRecoveryPointInfoSchema,
  VolumeRecoveryPointInfosSchema,
  LongSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630ListvolumerecoverypointsModel } from './model'

export const xAmzTargetStoragegateway20130630Listvolumerecoverypoints = new Elysia()
  .model({
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    ListVolumeRecoveryPointsInput: ListVolumeRecoveryPointsInputSchema,
    ListVolumeRecoveryPointsOutput: ListVolumeRecoveryPointsOutputSchema,
    VolumeARN: VolumeARNSchema,
    VolumeRecoveryPointInfo: VolumeRecoveryPointInfoSchema,
    VolumeRecoveryPointInfos: VolumeRecoveryPointInfosSchema,
    Long: LongSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.ListVolumeRecoveryPoints',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630ListvolumerecoverypointsModel.ListVolumeRecoveryPointsHeaders,
      body: 'ListVolumeRecoveryPointsInput',
      response: {
        200: 'ListVolumeRecoveryPointsOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          '<p>Lists the recovery points for a specified gateway. This operation is only supported in the cached volume gateway type.</p> <p>Each cache volume has one recovery point. A volume recovery point is a point in time at which all data of the volume is consistent and from which you can create a snapshot or clone a new cached volume from a source volume. To create a snapshot from a volume recovery point use the <a>CreateSnapshotFromVolumeRecoveryPoint</a> operation.</p>',
        operationId: 'ListVolumeRecoveryPoints',
      },
    },
  )
