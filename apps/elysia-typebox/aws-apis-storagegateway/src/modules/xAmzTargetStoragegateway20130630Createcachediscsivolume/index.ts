import { Elysia } from 'elysia'
import {
  Boolean2Schema,
  ClientTokenSchema,
  CreateCachediSCSIVolumeInputSchema,
  CreateCachediSCSIVolumeOutputSchema,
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
  LongSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630CreatecachediscsivolumeModel } from './model'

export const xAmzTargetStoragegateway20130630Createcachediscsivolume = new Elysia()
  .model({
    Boolean2: Boolean2Schema,
    ClientToken: ClientTokenSchema,
    CreateCachediSCSIVolumeInput: CreateCachediSCSIVolumeInputSchema,
    CreateCachediSCSIVolumeOutput: CreateCachediSCSIVolumeOutputSchema,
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
    Long: LongSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.CreateCachediSCSIVolume',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630CreatecachediscsivolumeModel.CreateCachediSCSIVolumeHeaders,
      body: 'CreateCachediSCSIVolumeInput',
      response: {
        200: 'CreateCachediSCSIVolumeOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          '<p>Creates a cached volume on a specified cached volume gateway. This operation is only supported in the cached volume gateway type.</p> <note> <p>Cache storage must be allocated to the gateway before you can create a cached volume. Use the <a>AddCache</a> operation to add cache storage to a gateway.</p> </note> <p>In the request, you must specify the gateway, size of the volume in bytes, the iSCSI target name, an IP address on which to expose the target, and a unique client token. In response, the gateway creates the volume and returns information about it. This information includes the volume Amazon Resource Name (ARN), its size, and the iSCSI target ARN that initiators can use to connect to the volume target.</p> <p>Optionally, you can provide the ARN for an existing volume as the <code>SourceVolumeARN</code> for this cached volume, which creates an exact copy of the existing volume’s latest recovery point. The <code>VolumeSizeInBytes</code> value must be equal to or larger than the size of the copied volume, in bytes.</p>',
        operationId: 'CreateCachediSCSIVolume',
      },
    },
  )
