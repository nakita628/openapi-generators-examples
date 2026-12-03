import { Elysia } from 'elysia'
import {
  ChannelNameSchema,
  ConfigExportDeliveryInfoSchema,
  ConfigStreamDeliveryInfoSchema,
  DateSchema,
  DeliveryChannelNameListSchema,
  DeliveryChannelStatusSchema,
  DeliveryChannelStatusListSchema,
  DeliveryStatusSchema,
  DescribeDeliveryChannelStatusRequestSchema,
  DescribeDeliveryChannelStatusResponseSchema,
  NoSuchDeliveryChannelExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDescribedeliverychannelstatusModel } from './model'

export const xAmzTargetStarlingdoveserviceDescribedeliverychannelstatus = new Elysia()
  .model({
    ChannelName: ChannelNameSchema,
    ConfigExportDeliveryInfo: ConfigExportDeliveryInfoSchema,
    ConfigStreamDeliveryInfo: ConfigStreamDeliveryInfoSchema,
    Date: DateSchema,
    DeliveryChannelNameList: DeliveryChannelNameListSchema,
    DeliveryChannelStatus: DeliveryChannelStatusSchema,
    DeliveryChannelStatusList: DeliveryChannelStatusListSchema,
    DeliveryStatus: DeliveryStatusSchema,
    DescribeDeliveryChannelStatusRequest: DescribeDeliveryChannelStatusRequestSchema,
    DescribeDeliveryChannelStatusResponse: DescribeDeliveryChannelStatusResponseSchema,
    NoSuchDeliveryChannelException: NoSuchDeliveryChannelExceptionSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannelStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStarlingdoveserviceDescribedeliverychannelstatusModel.DescribeDeliveryChannelStatusHeaders,
      body: 'DescribeDeliveryChannelStatusRequest',
      response: {
        200: 'DescribeDeliveryChannelStatusResponse',
        480: 'NoSuchDeliveryChannelException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns the current status of the specified delivery channel. If a delivery channel is not specified, this action returns the current status of all delivery channels associated with the account.</p> <note> <p>Currently, you can specify only one delivery channel per region in your account.</p> </note>',
        operationId: 'DescribeDeliveryChannelStatus',
      },
    },
  )
