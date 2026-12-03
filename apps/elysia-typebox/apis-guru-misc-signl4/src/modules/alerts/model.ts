import { t, type UnwrapSchema } from 'elysia'
import {
  AlertAnnotationInfoSchema,
  AlertAttachmentInfoSchema,
  AlertNotificationInfoSchema,
} from '../../components/schemas'

export const AlertsModel = {
  postAlertsAcknowledgeAllQuery: t.Object({ userId: t.Optional(t.String()) }),
  postAlertsCloseAllQuery: t.Object({ userId: t.Optional(t.String()) }),
  postAlertsPagedQuery: t.Object({
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    userId: t.Optional(t.String()),
  }),
  getAlertsReportQuery: t.Object({ userId: t.Optional(t.String()) }),
  getAlertsByAlertIdParams: t.Object({ alertId: t.String() }),
  postAlertsByAlertIdAcknowledgeParams: t.Object({ alertId: t.String() }),
  postAlertsByAlertIdAnnotateParams: t.Object({ alertId: t.String() }),
  getAlertsByAlertIdAnnotationsParams: t.Object({ alertId: t.String() }),
  getAlertsByAlertIdAnnotationsResponse200: t.Array(AlertAnnotationInfoSchema),
  getAlertsByAlertIdAttachmentsParams: t.Object({ alertId: t.String() }),
  getAlertsByAlertIdAttachmentsResponse200: t.Array(AlertAttachmentInfoSchema),
  getAlertsByAlertIdAttachmentsByAttachmentIdParams: t.Object({
    alertId: t.String(),
    attachmentId: t.String(),
  }),
  getAlertsByAlertIdAttachmentsByAttachmentIdQuery: t.Object({
    width: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    height: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    scale: t.Optional(t.Boolean({ default: true })),
  }),
  getAlertsByAlertIdAttachmentsByAttachmentIdResponse200: t.File(),
  postAlertsByAlertIdCloseParams: t.Object({ alertId: t.String() }),
  getAlertsByAlertIdNotificationsParams: t.Object({ alertId: t.String() }),
  getAlertsByAlertIdNotificationsResponse200: t.Array(AlertNotificationInfoSchema),
  getAlertsByAlertIdOverviewParams: t.Object({ alertId: t.String() }),
  postAlertsByAlertIdUndoAcknowledgeParams: t.Object({ alertId: t.String() }),
  postAlertsByAlertIdUndoCloseParams: t.Object({ alertId: t.String() }),
} as const

export type AlertsModel = { [k in keyof typeof AlertsModel]: UnwrapSchema<(typeof AlertsModel)[k]> }
