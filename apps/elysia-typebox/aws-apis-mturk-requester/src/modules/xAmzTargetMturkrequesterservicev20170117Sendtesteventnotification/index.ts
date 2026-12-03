import { Elysia } from 'elysia'
import {
  EventTypeSchema,
  EventTypeListSchema,
  NotificationSpecificationSchema,
  NotificationTransportSchema,
  RequestErrorSchema,
  SendTestEventNotificationRequestSchema,
  SendTestEventNotificationResponseSchema,
  ServiceFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117SendtesteventnotificationModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Sendtesteventnotification = new Elysia()
  .model({
    EventType: EventTypeSchema,
    EventTypeList: EventTypeListSchema,
    NotificationSpecification: NotificationSpecificationSchema,
    NotificationTransport: NotificationTransportSchema,
    RequestError: RequestErrorSchema,
    SendTestEventNotificationRequest: SendTestEventNotificationRequestSchema,
    SendTestEventNotificationResponse: SendTestEventNotificationResponseSchema,
    ServiceFault: ServiceFaultSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetMturkrequesterservicev20170117SendtesteventnotificationModel.SendTestEventNotificationHeaders,
      body: 'SendTestEventNotificationRequest',
      response: {
        200: 'SendTestEventNotificationResponse',
        480: 'ServiceFault',
        481: 'RequestError',
      },
      detail: {
        tags: [],
        description:
          ' The <code>SendTestEventNotification</code> operation causes Amazon Mechanical Turk to send a notification message as if a HIT event occurred, according to the provided notification specification. This allows you to test notifications without setting up notifications for a real HIT type and trying to trigger them using the website. When you call this operation, the service attempts to send the test notification immediately. ',
        operationId: 'SendTestEventNotification',
      },
    },
  )
