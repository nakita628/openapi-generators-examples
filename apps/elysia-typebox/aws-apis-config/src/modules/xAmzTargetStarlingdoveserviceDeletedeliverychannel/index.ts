import { Elysia, t } from 'elysia'
import {
  ChannelNameSchema,
  DeleteDeliveryChannelRequestSchema,
  LastDeliveryChannelDeleteFailedExceptionSchema,
  NoSuchDeliveryChannelExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDeletedeliverychannelModel } from './model'

export const xAmzTargetStarlingdoveserviceDeletedeliverychannel = new Elysia()
  .model({
    ChannelName: ChannelNameSchema,
    DeleteDeliveryChannelRequest: DeleteDeliveryChannelRequestSchema,
    LastDeliveryChannelDeleteFailedException: LastDeliveryChannelDeleteFailedExceptionSchema,
    NoSuchDeliveryChannelException: NoSuchDeliveryChannelExceptionSchema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.DeleteDeliveryChannel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStarlingdoveserviceDeletedeliverychannelModel.DeleteDeliveryChannelHeaders,
    body: 'DeleteDeliveryChannelRequest',
    response: {
      200: t.Void(),
      480: 'NoSuchDeliveryChannelException',
      481: 'LastDeliveryChannelDeleteFailedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the delivery channel.</p> <p>Before you can delete the delivery channel, you must stop the configuration recorder by using the <a>StopConfigurationRecorder</a> action.</p>',
      operationId: 'DeleteDeliveryChannel',
    },
  })
