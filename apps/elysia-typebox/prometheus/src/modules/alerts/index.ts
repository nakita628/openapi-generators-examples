import { Elysia } from 'elysia'
import {
  AlertSchema,
  AlertDiscoverySchema,
  AlertsOutputBodySchema,
  ErrorSchema,
  LabelsSchema,
} from '../../components/schemas'
import { AlertsModel } from './model'

export const alerts = new Elysia()
  .model({
    Alert: AlertSchema,
    AlertDiscovery: AlertDiscoverySchema,
    AlertsOutputBody: AlertsOutputBodySchema,
    Error: ErrorSchema,
    Labels: LabelsSchema,
  })
  .get('/alerts', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AlertsOutputBody', default: 'Error' },
    detail: { tags: ['alerts'], summary: 'Get active alerts', operationId: 'alerts' },
  })
