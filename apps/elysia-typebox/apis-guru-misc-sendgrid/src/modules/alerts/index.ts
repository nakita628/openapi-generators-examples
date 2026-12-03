import { Elysia } from 'elysia'
import { AlertsModel } from './model'

export const alerts = new Elysia()
  .get('/alerts', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AlertsModel.GET_alertsHeaders,
    response: { 200: AlertsModel.GET_alertsResponse200 },
    detail: {
      tags: ['Alerts'],
      summary: 'Retrieve all alerts',
      description:
        '**This endpoint allows you to retrieve all of your alerts.**\n\nAlerts allow you to specify an email address to receive notifications regarding your email usage or statistics. \n* Usage alerts allow you to set the threshold at which an alert will be sent.\n* Stats notifications allow you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".\n\nFor more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).',
      operationId: 'GET_alerts',
      security: [{ Authorization: [] }],
    },
  })
  .post('/alerts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AlertsModel.POST_alertsHeaders,
    body: AlertsModel.POST_alertsBody,
    response: { 201: AlertsModel.POST_alertsResponse201, 400: AlertsModel.POST_alertsResponse400 },
    detail: {
      tags: ['Alerts'],
      summary: 'Create a new Alert',
      description:
        '**This endpoint allows you to create a new alert.**\n\nAlerts allow you to specify an email address to receive notifications regarding your email usage or statistics. There are two types of alerts that can be created with this endpoint:\n\n* `usage_limit` allows you to set the threshold at which an alert will be sent.\n* `stats_notification` allows you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".\n\nFor more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).',
      operationId: 'POST_alerts',
      security: [{ Authorization: [] }],
    },
  })
  .get('/alerts/:alert_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AlertsModel.GETAlertsAlertIdParams,
    headers: AlertsModel.GETAlertsAlertIdHeaders,
    response: { 200: AlertsModel.GETAlertsAlertIdResponse200 },
    detail: {
      tags: ['Alerts'],
      summary: 'Retrieve a specific alert',
      description:
        '**This endpoint allows you to retrieve a specific alert.**\n\nAlerts allow you to specify an email address to receive notifications regarding your email usage or statistics. \n* Usage alerts allow you to set the threshold at which an alert will be sent.\n* Stats notifications allow you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".\n\nFor more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).',
      operationId: 'GET_alerts-alert_id',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/alerts/:alert_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AlertsModel.DELETEAlertsAlertIdParams,
    headers: AlertsModel.DELETEAlertsAlertIdHeaders,
    response: { 204: AlertsModel.DELETEAlertsAlertIdResponse204 },
    detail: {
      tags: ['Alerts'],
      summary: 'Delete an alert',
      description:
        '**This endpoint allows you to delete an alert.**\n\nAlerts allow you to specify an email address to receive notifications regarding your email usage or statistics. \n* Usage alerts allow you to set the threshold at which an alert will be sent.\n* Stats notifications allow you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".\n\nFor more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).',
      operationId: 'DELETE_alerts-alert_id',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/alerts/:alert_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AlertsModel.PATCHAlertsAlertIdParams,
    headers: AlertsModel.PATCHAlertsAlertIdHeaders,
    body: AlertsModel.PATCHAlertsAlertIdBody,
    response: { 200: AlertsModel.PATCHAlertsAlertIdResponse200 },
    detail: {
      tags: ['Alerts'],
      summary: 'Update an alert',
      description:
        '**This endpoint allows you to update an alert.**\n\nAlerts allow you to specify an email address to receive notifications regarding your email usage or statistics. \n* Usage alerts allow you to set the threshold at which an alert will be sent.\n* Stats notifications allow you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".\n\nFor more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).',
      operationId: 'PATCH_alerts-alert_id',
      security: [{ Authorization: [] }],
    },
  })
