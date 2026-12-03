import { Elysia } from 'elysia'
import {
  CreateSnapshotInputSchema,
  CreateSnapshotOutputSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  ServiceUnavailableErrorSchema,
  SnapshotDescriptionSchema,
  SnapshotIdSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
  VolumeARNSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630CreatesnapshotModel } from './model'

export const xAmzTargetStoragegateway20130630Createsnapshot = new Elysia()
  .model({
    CreateSnapshotInput: CreateSnapshotInputSchema,
    CreateSnapshotOutput: CreateSnapshotOutputSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    ServiceUnavailableError: ServiceUnavailableErrorSchema,
    SnapshotDescription: SnapshotDescriptionSchema,
    SnapshotId: SnapshotIdSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    VolumeARN: VolumeARNSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.CreateSnapshot', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630CreatesnapshotModel.CreateSnapshotHeaders,
    body: 'CreateSnapshotInput',
    response: {
      200: 'CreateSnapshotOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
      482: 'ServiceUnavailableError',
    },
    detail: {
      tags: [],
      description:
        '<p>Initiates a snapshot of a volume.</p> <p>Storage Gateway provides the ability to back up point-in-time snapshots of your data to Amazon Simple Storage (Amazon S3) for durable off-site recovery, and also import the data to an Amazon Elastic Block Store (EBS) volume in Amazon Elastic Compute Cloud (EC2). You can take snapshots of your gateway volume on a scheduled or ad hoc basis. This API enables you to take an ad hoc snapshot. For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/managing-volumes.html#SchedulingSnapshot">Editing a snapshot schedule</a>.</p> <p>In the <code>CreateSnapshot</code> request, you identify the volume by providing its Amazon Resource Name (ARN). You must also provide description for the snapshot. When Storage Gateway takes the snapshot of specified volume, the snapshot and description appears in the Storage Gateway console. In response, Storage Gateway returns you a snapshot ID. You can use this snapshot ID to check the snapshot progress or later use it when you want to create a volume from a snapshot. This operation is only supported in stored and cached volume gateway type.</p> <note> <p>To list or delete a snapshot, you must use the Amazon EC2 API. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeSnapshots.html">DescribeSnapshots</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DeleteSnapshot.html">DeleteSnapshot</a> in the <i>Amazon Elastic Compute Cloud API Reference</i>.</p> </note> <important> <p>Volume and snapshot IDs are changing to a longer length ID format. For more information, see the important note on the <a href="https://docs.aws.amazon.com/storagegateway/latest/APIReference/Welcome.html">Welcome</a> page.</p> </important>',
      operationId: 'CreateSnapshot',
    },
  })
