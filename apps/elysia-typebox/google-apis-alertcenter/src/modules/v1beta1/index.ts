import { Elysia } from 'elysia'
import {
  AlertSchema,
  AlertFeedbackSchema,
  AlertMetadataSchema,
  BatchDeleteAlertsRequestSchema,
  BatchDeleteAlertsResponseSchema,
  BatchUndeleteAlertsRequestSchema,
  BatchUndeleteAlertsResponseSchema,
  CloudPubsubTopicSchema,
  EmptySchema,
  ListAlertFeedbackResponseSchema,
  ListAlertsResponseSchema,
  NotificationSchema,
  SettingsSchema,
  StatusSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    Alert: AlertSchema,
    AlertFeedback: AlertFeedbackSchema,
    AlertMetadata: AlertMetadataSchema,
    BatchDeleteAlertsRequest: BatchDeleteAlertsRequestSchema,
    BatchDeleteAlertsResponse: BatchDeleteAlertsResponseSchema,
    BatchUndeleteAlertsRequest: BatchUndeleteAlertsRequestSchema,
    BatchUndeleteAlertsResponse: BatchUndeleteAlertsResponseSchema,
    CloudPubsubTopic: CloudPubsubTopicSchema,
    Empty: EmptySchema,
    ListAlertFeedbackResponse: ListAlertFeedbackResponseSchema,
    ListAlertsResponse: ListAlertsResponseSchema,
    Notification: NotificationSchema,
    Settings: SettingsSchema,
    Status: StatusSchema,
  })
  .get('/v1beta1/alerts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.alertcenterAlertsListQuery,
    response: { 200: 'ListAlertsResponse' },
    detail: {
      tags: ['alerts'],
      description: 'Lists the alerts.',
      operationId: 'alertcenter.alerts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.alerts'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.alerts'],
        },
      ],
    },
  })
  .get('/v1beta1/alerts/:alertId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.alertcenterAlertsGetParams,
    query: V1beta1Model.alertcenterAlertsGetQuery,
    response: { 200: 'Alert' },
    detail: {
      tags: ['alerts'],
      description:
        'Gets the specified alert. Attempting to get a nonexistent alert returns `NOT_FOUND` error.',
      operationId: 'alertcenter.alerts.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.alerts'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.alerts'],
        },
      ],
    },
  })
  .delete('/v1beta1/alerts/:alertId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.alertcenterAlertsDeleteParams,
    query: V1beta1Model.alertcenterAlertsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['alerts'],
      description:
        'Marks the specified alert for deletion. An alert that has been marked for deletion is removed from Alert Center after 30 days. Marking an alert for deletion has no effect on an alert which has already been marked for deletion. Attempting to mark a nonexistent alert for deletion results in a `NOT_FOUND` error.',
      operationId: 'alertcenter.alerts.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.alerts'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.alerts'],
        },
      ],
    },
  })
  .get('/v1beta1/alerts/:alertId/feedback', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.alertcenterAlertsFeedbackListParams,
    query: V1beta1Model.alertcenterAlertsFeedbackListQuery,
    response: { 200: 'ListAlertFeedbackResponse' },
    detail: {
      tags: ['alerts'],
      description:
        'Lists all the feedback for an alert. Attempting to list feedbacks for a non-existent alert returns `NOT_FOUND` error.',
      operationId: 'alertcenter.alerts.feedback.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.alerts'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.alerts'],
        },
      ],
    },
  })
  .post('/v1beta1/alerts/:alertId/feedback', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.alertcenterAlertsFeedbackCreateParams,
    query: V1beta1Model.alertcenterAlertsFeedbackCreateQuery,
    body: 'AlertFeedback',
    response: { 200: 'AlertFeedback' },
    detail: {
      tags: ['alerts'],
      description:
        "Creates new feedback for an alert. Attempting to create a feedback for a non-existent alert returns `NOT_FOUND` error. Attempting to create a feedback for an alert that is marked for deletion returns `FAILED_PRECONDITION' error.",
      operationId: 'alertcenter.alerts.feedback.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.alerts'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.alerts'],
        },
      ],
    },
  })
  .get('/v1beta1/alerts/:alertId/metadata', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.alertcenterAlertsGetMetadataParams,
    query: V1beta1Model.alertcenterAlertsGetMetadataQuery,
    response: { 200: 'AlertMetadata' },
    detail: {
      tags: ['alerts'],
      description:
        'Returns the metadata of an alert. Attempting to get metadata for a non-existent alert returns `NOT_FOUND` error.',
      operationId: 'alertcenter.alerts.getMetadata',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.alerts'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.alerts'],
        },
      ],
    },
  })
  .post('/v1beta1/alerts:batchDelete', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.alertcenterAlertsBatchDeleteQuery,
    body: 'BatchDeleteAlertsRequest',
    response: { 200: 'BatchDeleteAlertsResponse' },
    detail: {
      tags: ['alerts'],
      description: 'Performs batch delete operation on alerts.',
      operationId: 'alertcenter.alerts.batchDelete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.alerts'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.alerts'],
        },
      ],
    },
  })
  .post('/v1beta1/alerts:batchUndelete', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.alertcenterAlertsBatchUndeleteQuery,
    body: 'BatchUndeleteAlertsRequest',
    response: { 200: 'BatchUndeleteAlertsResponse' },
    detail: {
      tags: ['alerts'],
      description: 'Performs batch undelete operation on alerts.',
      operationId: 'alertcenter.alerts.batchUndelete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.alerts'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.alerts'],
        },
      ],
    },
  })
  .get('/v1beta1/settings', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.alertcenterGetSettingsQuery,
    response: { 200: 'Settings' },
    detail: {
      tags: ['v1beta1'],
      description: 'Returns customer-level settings.',
      operationId: 'alertcenter.getSettings',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.alerts'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.alerts'],
        },
      ],
    },
  })
  .patch('/v1beta1/settings', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.alertcenterUpdateSettingsQuery,
    body: 'Settings',
    response: { 200: 'Settings' },
    detail: {
      tags: ['v1beta1'],
      description: 'Updates the customer-level settings.',
      operationId: 'alertcenter.updateSettings',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.alerts'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.alerts'],
        },
      ],
    },
  })
