import { Elysia } from 'elysia'
import {
  AlertSchema,
  ListAlertsResponseSchema,
  ListOfAlertSchema,
  ListOfStringSchema,
  StringSchema,
  TimestampUnixSchema,
} from '../../components/schemas'
import { AlertsResourcearnModel } from './model'

export const alertsResourcearn = new Elysia()
  .model({
    Alert: AlertSchema,
    ListAlertsResponse: ListAlertsResponseSchema,
    ListOfAlert: ListOfAlertSchema,
    ListOfString: ListOfStringSchema,
    String: StringSchema,
    TimestampUnix: TimestampUnixSchema,
  })
  .get('/alerts#resourceArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AlertsResourcearnModel.ListAlertsQuery,
    headers: AlertsResourcearnModel.ListAlertsHeaders,
    response: { 200: 'ListAlertsResponse' },
    detail: {
      tags: [],
      description:
        'Lists the alerts that are associated with a MediaTailor channel assembly resource.',
      operationId: 'ListAlerts',
    },
  })
