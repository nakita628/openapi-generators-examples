import { Elysia, t } from 'elysia'
import {
  AlertAnnotationInfoSchema,
  AlertAttachmentSchema,
  AlertAttachmentInfoSchema,
  AlertCountsSchema,
  AlertDeliveryStatusCodesSchema,
  AlertDeliveryStatusInfoSchema,
  AlertFilterPublicSchema,
  AlertHistoryInfoDetailedSchema,
  AlertHistoryInfoEntrySchema,
  AlertHistoryInfoUserEntryTypeSchema,
  AlertInfoSchema,
  AlertNotificationInfoSchema,
  AlertNotificationInfoChannelTypeSchema,
  AlertNotificationInfoMessageStatusSchema,
  AlertNotificationInfoUserStatusSchema,
  AlertReportSchema,
  AlertSeveritiesSchema,
  AlertStatusCodesSchema,
  ChangeAlertStatusFilterInfoSchema,
  ChangeAlertStatusInfoSchema,
  ChangeAlertStatusMultipleInfoSchema,
  EncodingSchema,
  ErrorResponseContentSchema,
  ErrorResponseContentBaseSchema,
  EventParameterInfoSchema,
  EventParameterTypesSchema,
  EventSourceTypesSchema,
  OverviewAlertSchema,
  OverviewAlertPagedResultsPublicSchema,
  PagedResultsPublicContinuationTokenSchema,
  RaiseAlertInfoSchema,
  StatusChangeScopeSchema,
  UserDeliveryStatusInfoSchema,
  UserDeliveryStatusInfoCodesSchema,
} from '../../components/schemas'
import { AlertsModel } from './model'

export const alerts = new Elysia()
  .model({
    AlertAnnotationInfo: AlertAnnotationInfoSchema,
    AlertAttachment: AlertAttachmentSchema,
    AlertAttachmentInfo: AlertAttachmentInfoSchema,
    AlertCounts: AlertCountsSchema,
    AlertDeliveryStatusCodes: AlertDeliveryStatusCodesSchema,
    AlertDeliveryStatusInfo: AlertDeliveryStatusInfoSchema,
    AlertFilterPublic: AlertFilterPublicSchema,
    AlertHistoryInfoDetailed: AlertHistoryInfoDetailedSchema,
    AlertHistoryInfoEntry: AlertHistoryInfoEntrySchema,
    AlertHistoryInfoUserEntryType: AlertHistoryInfoUserEntryTypeSchema,
    AlertInfo: AlertInfoSchema,
    AlertNotificationInfo: AlertNotificationInfoSchema,
    AlertNotificationInfoChannelType: AlertNotificationInfoChannelTypeSchema,
    AlertNotificationInfoMessageStatus: AlertNotificationInfoMessageStatusSchema,
    AlertNotificationInfoUserStatus: AlertNotificationInfoUserStatusSchema,
    AlertReport: AlertReportSchema,
    AlertSeverities: AlertSeveritiesSchema,
    AlertStatusCodes: AlertStatusCodesSchema,
    ChangeAlertStatusFilterInfo: ChangeAlertStatusFilterInfoSchema,
    ChangeAlertStatusInfo: ChangeAlertStatusInfoSchema,
    ChangeAlertStatusMultipleInfo: ChangeAlertStatusMultipleInfoSchema,
    Encoding: EncodingSchema,
    ErrorResponseContent: ErrorResponseContentSchema,
    ErrorResponseContentBase: ErrorResponseContentBaseSchema,
    EventParameterInfo: EventParameterInfoSchema,
    EventParameterTypes: EventParameterTypesSchema,
    EventSourceTypes: EventSourceTypesSchema,
    OverviewAlert: OverviewAlertSchema,
    OverviewAlertPagedResultsPublic: OverviewAlertPagedResultsPublicSchema,
    PagedResultsPublicContinuationToken: PagedResultsPublicContinuationTokenSchema,
    RaiseAlertInfo: RaiseAlertInfoSchema,
    StatusChangeScope: StatusChangeScopeSchema,
    UserDeliveryStatusInfo: UserDeliveryStatusInfoSchema,
    UserDeliveryStatusInfoCodes: UserDeliveryStatusInfoCodesSchema,
  })
  .post('/alerts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RaiseAlertInfo',
    response: {
      201: 'AlertInfo',
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Alerts'],
      summary: 'Trigger Alert',
      description:
        'Triggers a new alert for your team. All team members on duty will receive alert notifications.',
      operationId: 'postAlerts',
    },
  })
  .post('/alerts/acknowledgeAll', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AlertsModel.postAlertsAcknowledgeAllQuery,
    body: 'ChangeAlertStatusFilterInfo',
    response: {
      204: t.Void(),
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: t.Void(),
    },
    detail: {
      tags: ['Alerts'],
      summary: 'Confirms all visible alerts',
      description:
        'This method confirms all unhandled alerts your team currently has by a specific user.',
      operationId: 'postAlertsAcknowledgeAll',
    },
  })
  .post('/alerts/acknowledgeMultiple', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChangeAlertStatusMultipleInfo',
    response: {
      204: t.Void(),
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Alerts'],
      summary: 'Acknowlegde multiple alerts',
      description: 'This method confirms all alerts provided.',
      operationId: 'postAlertsAcknowledgeMultiple',
    },
  })
  .post('/alerts/closeAll', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AlertsModel.postAlertsCloseAllQuery,
    body: 'ChangeAlertStatusFilterInfo',
    response: {
      204: t.Void(),
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Alerts'],
      summary: 'Close all acknowledged alerts.',
      description: 'This method closes all acknowledged alerts your team currently has.',
      operationId: 'postAlertsCloseAll',
    },
  })
  .post('/alerts/closeMultiple', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChangeAlertStatusMultipleInfo',
    response: {
      204: t.Void(),
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Alerts'],
      summary: 'Close multiple alerts',
      description: 'This method closes all alerts provided.',
      operationId: 'postAlertsCloseMultiple',
    },
  })
  .post('/alerts/paged', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AlertsModel.postAlertsPagedQuery,
    body: 'AlertFilterPublic',
    response: {
      200: 'OverviewAlertPagedResultsPublic',
      204: t.Void(),
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: { tags: ['Alerts'], summary: 'Gets alerts paged', operationId: 'postAlertsPaged' },
  })
  .get('/alerts/report', ({ query }) => { throw new Error('Not implemented') }, {
    query: AlertsModel.getAlertsReportQuery,
    response: {
      200: 'AlertReport',
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Alerts'],
      summary: 'Get Alert Report',
      description:
        'Returns information about the occurred alert volume in different time periods as well as information about the\r\nresponse behaviour (amount of confirmed and unhandled alerts) of your team members.',
      operationId: 'getAlertsReport',
    },
  })
  .post('/alerts/undoAcknowledgeMultiple', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChangeAlertStatusMultipleInfo',
    response: {
      204: t.Void(),
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Alerts'],
      summary: 'Queue undo of multiple acknowledgments.',
      description:
        'This method tries to undo the acknowledgement of multiple alerts via a queue. The operation is handled in the background.',
      operationId: 'postAlertsUndoAcknowledgeMultiple',
    },
  })
  .post('/alerts/undoCloseMultiple', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChangeAlertStatusMultipleInfo',
    response: {
      204: t.Void(),
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Alerts'],
      summary: 'Withdraw closure of multiple alerts',
      description:
        'This method tries to undo multiple alert closes. The operation is handled in the background.',
      operationId: 'postAlertsUndoCloseMultiple',
    },
  })
  .get('/alerts/:alertId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AlertsModel.getAlertsByAlertIdParams,
    response: {
      200: 'AlertInfo',
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Alerts'],
      summary: 'Get Alert',
      description: 'Gets an alert by id.',
      operationId: 'getAlertsByAlertId',
    },
  })
  .post('/alerts/:alertId/acknowledge', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AlertsModel.postAlertsByAlertIdAcknowledgeParams,
    body: 'ChangeAlertStatusInfo',
    response: {
      200: 'AlertInfo',
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      409: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Alerts'],
      summary: 'Acknowledge an alert',
      operationId: 'postAlertsByAlertIdAcknowledge',
    },
  })
  .post('/alerts/:alertId/annotate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AlertsModel.postAlertsByAlertIdAnnotateParams,
    body: 'AlertAnnotationInfo',
    response: {
      200: 'AlertAnnotationInfo',
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Alerts'],
      summary: 'Annotate Alert',
      description: 'Annotates an alert by given Annotation Info.',
      operationId: 'postAlertsByAlertIdAnnotate',
    },
  })
  .get('/alerts/:alertId/annotations', ({ params }) => { throw new Error('Not implemented') }, {
    params: AlertsModel.getAlertsByAlertIdAnnotationsParams,
    response: {
      200: AlertsModel.getAlertsByAlertIdAnnotationsResponse200,
      204: t.Void(),
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Alerts'],
      summary: 'Get annotations of an alert',
      description: 'Get annotations of an alert by id.',
      operationId: 'getAlertsByAlertIdAnnotations',
    },
  })
  .get('/alerts/:alertId/attachments', ({ params }) => { throw new Error('Not implemented') }, {
    params: AlertsModel.getAlertsByAlertIdAttachmentsParams,
    response: {
      200: AlertsModel.getAlertsByAlertIdAttachmentsResponse200,
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Alerts'],
      summary: 'Get attachments of an alert',
      description: 'Get attachments of an alert by id.',
      operationId: 'getAlertsByAlertIdAttachments',
    },
  })
  .get('/alerts/:alertId/attachments/:attachmentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AlertsModel.getAlertsByAlertIdAttachmentsByAttachmentIdParams,
    query: AlertsModel.getAlertsByAlertIdAttachmentsByAttachmentIdQuery,
    response: {
      200: AlertsModel.getAlertsByAlertIdAttachmentsByAttachmentIdResponse200,
      204: t.Void(),
      400: 'ErrorResponseContent',
      403: t.Void(),
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Alerts'],
      summary: 'Gets a specified attachment of a specified alert.',
      operationId: 'getAlertsByAlertIdAttachmentsByAttachmentId',
    },
  })
  .post('/alerts/:alertId/close', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AlertsModel.postAlertsByAlertIdCloseParams,
    body: 'ChangeAlertStatusInfo',
    response: {
      200: 'AlertInfo',
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      409: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Alerts'],
      summary: 'Close an alert',
      operationId: 'postAlertsByAlertIdClose',
    },
  })
  .get('/alerts/:alertId/notifications', ({ params }) => { throw new Error('Not implemented') }, {
    params: AlertsModel.getAlertsByAlertIdNotificationsParams,
    response: {
      200: AlertsModel.getAlertsByAlertIdNotificationsResponse200,
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Alerts'],
      summary: 'Get alert notifications',
      description: 'Get notifications of all users by alert id.',
      operationId: 'getAlertsByAlertIdNotifications',
    },
  })
  .get('/alerts/:alertId/overview', ({ params }) => { throw new Error('Not implemented') }, {
    params: AlertsModel.getAlertsByAlertIdOverviewParams,
    response: {
      200: 'OverviewAlert',
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Alerts'],
      summary: 'Get an overview alert.',
      description: 'Get overview alert by id.',
      operationId: 'getAlertsByAlertIdOverview',
    },
  })
  .post('/alerts/:alertId/undoAcknowledge', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AlertsModel.postAlertsByAlertIdUndoAcknowledgeParams,
    body: 'ChangeAlertStatusInfo',
    response: {
      200: 'OverviewAlert',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Alerts'],
      summary: 'Undo the acknowledgement of an alert.',
      description: 'This method tries to undo an alert acknowledgement.',
      operationId: 'postAlertsByAlertIdUndoAcknowledge',
    },
  })
  .post('/alerts/:alertId/undoClose', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AlertsModel.postAlertsByAlertIdUndoCloseParams,
    body: 'ChangeAlertStatusInfo',
    response: {
      200: 'OverviewAlert',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Alerts'],
      summary: 'Undo the closure of an alert.',
      description: 'This method tries to undo an alert close.',
      operationId: 'postAlertsByAlertIdUndoClose',
    },
  })
