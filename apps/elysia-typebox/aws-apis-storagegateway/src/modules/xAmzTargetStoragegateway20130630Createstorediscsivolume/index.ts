import { Elysia } from 'elysia'
import {
  Boolean2Schema,
  CreateStorediSCSIVolumeInputSchema,
  CreateStorediSCSIVolumeOutputSchema,
  DiskIdSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  KMSKeySchema,
  NetworkInterfaceIdSchema,
  SnapshotIdSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
  TargetARNSchema,
  TargetNameSchema,
  VolumeARNSchema,
  BooleanSchema,
  LongSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630CreatestorediscsivolumeModel } from './model'

export const xAmzTargetStoragegateway20130630Createstorediscsivolume = new Elysia()
  .model({
    Boolean2: Boolean2Schema,
    CreateStorediSCSIVolumeInput: CreateStorediSCSIVolumeInputSchema,
    CreateStorediSCSIVolumeOutput: CreateStorediSCSIVolumeOutputSchema,
    DiskId: DiskIdSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    KMSKey: KMSKeySchema,
    NetworkInterfaceId: NetworkInterfaceIdSchema,
    SnapshotId: SnapshotIdSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    TargetARN: TargetARNSchema,
    TargetName: TargetNameSchema,
    VolumeARN: VolumeARNSchema,
    Boolean: BooleanSchema,
    Long: LongSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.CreateStorediSCSIVolume',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630CreatestorediscsivolumeModel.CreateStorediSCSIVolumeHeaders,
      body: 'CreateStorediSCSIVolumeInput',
      response: {
        200: 'CreateStorediSCSIVolumeOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          '<p>Creates a volume on a specified gateway. This operation is only supported in the stored volume gateway type.</p> <p>The size of the volume to create is inferred from the disk size. You can choose to preserve existing data on the disk, create volume from an existing snapshot, or create an empty volume. If you choose to create an empty gateway volume, then any existing data on the disk is erased.</p> <p>In the request, you must specify the gateway and the disk information on which you are creating the volume. In response, the gateway creates the volume and returns volume information such as the volume Amazon Resource Name (ARN), its size, and the iSCSI target ARN that initiators can use to connect to the volume target.</p>',
        operationId: 'CreateStorediSCSIVolume',
      },
    },
  )
