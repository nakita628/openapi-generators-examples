import { Elysia } from 'elysia'
import {
  ChannelNameSchema,
  DeliverConfigSnapshotRequestSchema,
  DeliverConfigSnapshotResponseSchema,
  NoAvailableConfigurationRecorderExceptionSchema,
  NoRunningConfigurationRecorderExceptionSchema,
  NoSuchDeliveryChannelExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDeliverconfigsnapshotModel } from './model'

export const xAmzTargetStarlingdoveserviceDeliverconfigsnapshot = new Elysia()
  .model({
    ChannelName: ChannelNameSchema,
    DeliverConfigSnapshotRequest: DeliverConfigSnapshotRequestSchema,
    DeliverConfigSnapshotResponse: DeliverConfigSnapshotResponseSchema,
    NoAvailableConfigurationRecorderException: NoAvailableConfigurationRecorderExceptionSchema,
    NoRunningConfigurationRecorderException: NoRunningConfigurationRecorderExceptionSchema,
    NoSuchDeliveryChannelException: NoSuchDeliveryChannelExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.DeliverConfigSnapshot', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStarlingdoveserviceDeliverconfigsnapshotModel.DeliverConfigSnapshotHeaders,
    body: 'DeliverConfigSnapshotRequest',
    response: {
      200: 'DeliverConfigSnapshotResponse',
      480: 'NoSuchDeliveryChannelException',
      481: 'NoAvailableConfigurationRecorderException',
      482: 'NoRunningConfigurationRecorderException',
    },
    detail: {
      tags: [],
      description:
        '<p>Schedules delivery of a configuration snapshot to the Amazon S3 bucket in the specified delivery channel. After the delivery has started, Config sends the following notifications using an Amazon SNS topic that you have specified.</p> <ul> <li> <p>Notification of the start of the delivery.</p> </li> <li> <p>Notification of the completion of the delivery, if the delivery was successfully completed.</p> </li> <li> <p>Notification of delivery failure, if the delivery failed.</p> </li> </ul>',
      operationId: 'DeliverConfigSnapshot',
    },
  })
