import { Hono } from 'hono'
import {
  postAlertsHandler,
  postAlertsAcknowledgeAllHandler,
  postAlertsAcknowledgeMultipleHandler,
  postAlertsCloseAllHandler,
  postAlertsCloseMultipleHandler,
  postAlertsPagedHandler,
  getAlertsReportHandler,
  postAlertsUndoAcknowledgeMultipleHandler,
  postAlertsUndoCloseMultipleHandler,
  getAlertsAlertIdHandler,
  postAlertsAlertIdAcknowledgeHandler,
  postAlertsAlertIdAnnotateHandler,
  getAlertsAlertIdAnnotationsHandler,
  getAlertsAlertIdAttachmentsHandler,
  getAlertsAlertIdAttachmentsAttachmentIdHandler,
  postAlertsAlertIdCloseHandler,
  getAlertsAlertIdNotificationsHandler,
  getAlertsAlertIdOverviewHandler,
  postAlertsAlertIdUndoAcknowledgeHandler,
  postAlertsAlertIdUndoCloseHandler,
} from '../routes'

export const alertsHandler = new Hono()
  .post(
    '/alerts',
    postAlertsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/alerts/acknowledgeAll',
    postAlertsAcknowledgeAllHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/alerts/acknowledgeMultiple',
    postAlertsAcknowledgeMultipleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/alerts/closeAll',
    postAlertsCloseAllHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/alerts/closeMultiple',
    postAlertsCloseMultipleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/alerts/paged',
    postAlertsPagedHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alerts/report',
    getAlertsReportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/alerts/undoAcknowledgeMultiple',
    postAlertsUndoAcknowledgeMultipleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/alerts/undoCloseMultiple',
    postAlertsUndoCloseMultipleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alerts/:alertId',
    getAlertsAlertIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/alerts/:alertId/acknowledge',
    postAlertsAlertIdAcknowledgeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/alerts/:alertId/annotate',
    postAlertsAlertIdAnnotateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alerts/:alertId/annotations',
    getAlertsAlertIdAnnotationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alerts/:alertId/attachments',
    getAlertsAlertIdAttachmentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alerts/:alertId/attachments/:attachmentId',
    getAlertsAlertIdAttachmentsAttachmentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/alerts/:alertId/close',
    postAlertsAlertIdCloseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alerts/:alertId/notifications',
    getAlertsAlertIdNotificationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alerts/:alertId/overview',
    getAlertsAlertIdOverviewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/alerts/:alertId/undoAcknowledge',
    postAlertsAlertIdUndoAcknowledgeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/alerts/:alertId/undoClose',
    postAlertsAlertIdUndoCloseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
