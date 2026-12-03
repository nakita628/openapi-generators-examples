import { Elysia } from 'elysia'
import {
  GatewayARNSchema,
  GatewayIdSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  ListVolumesInputSchema,
  ListVolumesOutputSchema,
  MarkerSchema,
  PositiveIntObjectSchema,
  VolumeARNSchema,
  VolumeAttachmentStatusSchema,
  VolumeIdSchema,
  VolumeInfoSchema,
  VolumeInfosSchema,
  VolumeTypeSchema,
  LongSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630ListvolumesModel } from './model'

export const xAmzTargetStoragegateway20130630Listvolumes = new Elysia()
  .model({
    GatewayARN: GatewayARNSchema,
    GatewayId: GatewayIdSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    ListVolumesInput: ListVolumesInputSchema,
    ListVolumesOutput: ListVolumesOutputSchema,
    Marker: MarkerSchema,
    PositiveIntObject: PositiveIntObjectSchema,
    VolumeARN: VolumeARNSchema,
    VolumeAttachmentStatus: VolumeAttachmentStatusSchema,
    VolumeId: VolumeIdSchema,
    VolumeInfo: VolumeInfoSchema,
    VolumeInfos: VolumeInfosSchema,
    VolumeType: VolumeTypeSchema,
    Long: LongSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.ListVolumes', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetStoragegateway20130630ListvolumesModel.ListVolumesQuery,
    headers: XAmzTargetStoragegateway20130630ListvolumesModel.ListVolumesHeaders,
    body: 'ListVolumesInput',
    response: {
      200: 'ListVolumesOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the iSCSI stored volumes of a gateway. Results are sorted by volume ARN. The response includes only the volume ARNs. If you want additional volume information, use the <a>DescribeStorediSCSIVolumes</a> or the <a>DescribeCachediSCSIVolumes</a> API.</p> <p>The operation supports pagination. By default, the operation returns a maximum of up to 100 volumes. You can optionally specify the <code>Limit</code> field in the body to limit the number of volumes in the response. If the number of volumes returned in the response is truncated, the response includes a Marker field. You can use this Marker value in your subsequent request to retrieve the next set of volumes. This operation is only supported in the cached volume and stored volume gateway types.</p>',
      operationId: 'ListVolumes',
    },
  })
