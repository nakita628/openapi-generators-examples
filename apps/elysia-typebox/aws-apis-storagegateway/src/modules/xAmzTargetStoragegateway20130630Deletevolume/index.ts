import { Elysia } from 'elysia'
import {
  DeleteVolumeInputSchema,
  DeleteVolumeOutputSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  VolumeARNSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DeletevolumeModel } from './model'

export const xAmzTargetStoragegateway20130630Deletevolume = new Elysia()
  .model({
    DeleteVolumeInput: DeleteVolumeInputSchema,
    DeleteVolumeOutput: DeleteVolumeOutputSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    VolumeARN: VolumeARNSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.DeleteVolume', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630DeletevolumeModel.DeleteVolumeHeaders,
    body: 'DeleteVolumeInput',
    response: {
      200: 'DeleteVolumeOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified storage volume that you previously created using the <a>CreateCachediSCSIVolume</a> or <a>CreateStorediSCSIVolume</a> API. This operation is only supported in the cached volume and stored volume types. For stored volume gateways, the local disk that was configured as the storage volume is not deleted. You can reuse the local disk to create another storage volume.</p> <p>Before you delete a volume, make sure there are no iSCSI connections to the volume you are deleting. You should also make sure there is no snapshot in progress. You can use the Amazon Elastic Compute Cloud (Amazon EC2) API to query snapshots on the volume you are deleting and check the snapshot status. For more information, go to <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/ApiReference-query-DescribeSnapshots.html">DescribeSnapshots</a> in the <i>Amazon Elastic Compute Cloud API Reference</i>.</p> <p>In the request, you must provide the Amazon Resource Name (ARN) of the storage volume you want to delete.</p>',
      operationId: 'DeleteVolume',
    },
  })
