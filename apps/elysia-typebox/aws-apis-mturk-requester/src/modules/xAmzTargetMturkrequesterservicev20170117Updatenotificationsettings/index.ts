import { Elysia } from 'elysia'
import {
  BooleanSchema,
  EntityIdSchema,
  EventTypeSchema,
  EventTypeListSchema,
  NotificationSpecificationSchema,
  NotificationTransportSchema,
  RequestErrorSchema,
  ServiceFaultSchema,
  StringSchema,
  UpdateNotificationSettingsRequestSchema,
  UpdateNotificationSettingsResponseSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117UpdatenotificationsettingsModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Updatenotificationsettings = new Elysia()
  .model({
    Boolean: BooleanSchema,
    EntityId: EntityIdSchema,
    EventType: EventTypeSchema,
    EventTypeList: EventTypeListSchema,
    NotificationSpecification: NotificationSpecificationSchema,
    NotificationTransport: NotificationTransportSchema,
    RequestError: RequestErrorSchema,
    ServiceFault: ServiceFaultSchema,
    String: StringSchema,
    UpdateNotificationSettingsRequest: UpdateNotificationSettingsRequestSchema,
    UpdateNotificationSettingsResponse: UpdateNotificationSettingsResponseSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetMturkrequesterservicev20170117UpdatenotificationsettingsModel.UpdateNotificationSettingsHeaders,
      body: 'UpdateNotificationSettingsRequest',
      response: {
        200: 'UpdateNotificationSettingsResponse',
        480: 'ServiceFault',
        481: 'RequestError',
      },
      detail: {
        tags: [],
        description:
          " The <code>UpdateNotificationSettings</code> operation creates, updates, disables or re-enables notifications for a HIT type. If you call the UpdateNotificationSettings operation for a HIT type that already has a notification specification, the operation replaces the old specification with a new one. You can call the UpdateNotificationSettings operation to enable or disable notifications for the HIT type, without having to modify the notification specification itself by providing updates to the Active status without specifying a new notification specification. To change the Active status of a HIT type's notifications, the HIT type must already have a notification specification, or one must be provided in the same call to <code>UpdateNotificationSettings</code>. ",
        operationId: 'UpdateNotificationSettings',
      },
    },
  )
