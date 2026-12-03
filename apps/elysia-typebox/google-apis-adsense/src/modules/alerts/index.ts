import { Elysia, t } from 'elysia'
import { AlertSchema, AlertsSchema } from '../../components/schemas'
import { AlertsModel } from './model'

export const alerts = new Elysia()
  .model({ Alert: AlertSchema, Alerts: AlertsSchema })
  .get('/alerts', ({ query }) => { throw new Error('Not implemented') }, {
    query: AlertsModel.adsenseAlertsListQuery,
    response: { 200: 'Alerts' },
    detail: {
      tags: ['alerts'],
      description: 'List the alerts for this AdSense account.',
      operationId: 'adsense.alerts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .delete('/alerts/:alertId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AlertsModel.adsenseAlertsDeleteParams,
    query: AlertsModel.adsenseAlertsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['alerts'],
      description: "Dismiss (delete) the specified alert from the publisher's AdSense account.",
      operationId: 'adsense.alerts.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
      ],
    },
  })
