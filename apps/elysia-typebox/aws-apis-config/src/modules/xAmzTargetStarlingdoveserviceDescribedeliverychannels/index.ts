import { Elysia } from 'elysia'
import {
  ChannelNameSchema,
  ConfigSnapshotDeliveryPropertiesSchema,
  DeliveryChannelSchema,
  DeliveryChannelListSchema,
  DeliveryChannelNameListSchema,
  DescribeDeliveryChannelsRequestSchema,
  DescribeDeliveryChannelsResponseSchema,
  MaximumExecutionFrequencySchema,
  NoSuchDeliveryChannelExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDescribedeliverychannelsModel } from './model'

export const xAmzTargetStarlingdoveserviceDescribedeliverychannels = new Elysia()
  .model({
    ChannelName: ChannelNameSchema,
    ConfigSnapshotDeliveryProperties: ConfigSnapshotDeliveryPropertiesSchema,
    DeliveryChannel: DeliveryChannelSchema,
    DeliveryChannelList: DeliveryChannelListSchema,
    DeliveryChannelNameList: DeliveryChannelNameListSchema,
    DescribeDeliveryChannelsRequest: DescribeDeliveryChannelsRequestSchema,
    DescribeDeliveryChannelsResponse: DescribeDeliveryChannelsResponseSchema,
    MaximumExecutionFrequency: MaximumExecutionFrequencySchema,
    NoSuchDeliveryChannelException: NoSuchDeliveryChannelExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannels', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetStarlingdoveserviceDescribedeliverychannelsModel.DescribeDeliveryChannelsHeaders,
    body: 'DescribeDeliveryChannelsRequest',
    response: { 200: 'DescribeDeliveryChannelsResponse', 480: 'NoSuchDeliveryChannelException' },
    detail: {
      tags: [],
      description:
        '<p>Returns details about the specified delivery channel. If a delivery channel is not specified, this action returns the details of all delivery channels associated with the account.</p> <note> <p>Currently, you can specify only one delivery channel per region in your account.</p> </note>',
      operationId: 'DescribeDeliveryChannels',
    },
  })
