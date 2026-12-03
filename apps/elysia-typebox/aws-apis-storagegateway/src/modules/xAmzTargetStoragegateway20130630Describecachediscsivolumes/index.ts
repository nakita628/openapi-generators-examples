import { Elysia } from 'elysia'
import {
  CachediSCSIVolumeSchema,
  CachediSCSIVolumesSchema,
  CreatedDateSchema,
  DescribeCachediSCSIVolumesInputSchema,
  DescribeCachediSCSIVolumesOutputSchema,
  DoubleObjectSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  KMSKeySchema,
  NetworkInterfaceIdSchema,
  PositiveIntObjectSchema,
  SnapshotIdSchema,
  TargetARNSchema,
  TargetNameSchema,
  VolumeARNSchema,
  VolumeARNsSchema,
  VolumeAttachmentStatusSchema,
  VolumeIdSchema,
  VolumeStatusSchema,
  VolumeTypeSchema,
  VolumeUsedInBytesSchema,
  VolumeiSCSIAttributesSchema,
  BooleanSchema,
  IntegerSchema,
  LongSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DescribecachediscsivolumesModel } from './model'

export const xAmzTargetStoragegateway20130630Describecachediscsivolumes = new Elysia()
  .model({
    CachediSCSIVolume: CachediSCSIVolumeSchema,
    CachediSCSIVolumes: CachediSCSIVolumesSchema,
    CreatedDate: CreatedDateSchema,
    DescribeCachediSCSIVolumesInput: DescribeCachediSCSIVolumesInputSchema,
    DescribeCachediSCSIVolumesOutput: DescribeCachediSCSIVolumesOutputSchema,
    DoubleObject: DoubleObjectSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    KMSKey: KMSKeySchema,
    NetworkInterfaceId: NetworkInterfaceIdSchema,
    PositiveIntObject: PositiveIntObjectSchema,
    SnapshotId: SnapshotIdSchema,
    TargetARN: TargetARNSchema,
    TargetName: TargetNameSchema,
    VolumeARN: VolumeARNSchema,
    VolumeARNs: VolumeARNsSchema,
    VolumeAttachmentStatus: VolumeAttachmentStatusSchema,
    VolumeId: VolumeIdSchema,
    VolumeStatus: VolumeStatusSchema,
    VolumeType: VolumeTypeSchema,
    VolumeUsedInBytes: VolumeUsedInBytesSchema,
    VolumeiSCSIAttributes: VolumeiSCSIAttributesSchema,
    Boolean: BooleanSchema,
    Integer: IntegerSchema,
    Long: LongSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.DescribeCachediSCSIVolumes',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630DescribecachediscsivolumesModel.DescribeCachediSCSIVolumesHeaders,
      body: 'DescribeCachediSCSIVolumesInput',
      response: {
        200: 'DescribeCachediSCSIVolumesOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns a description of the gateway volumes specified in the request. This operation is only supported in the cached volume gateway types.</p> <p>The list of gateway volumes in the request must be from one gateway. In the response, Storage Gateway returns volume information sorted by volume Amazon Resource Name (ARN).</p>',
        operationId: 'DescribeCachediSCSIVolumes',
      },
    },
  )
