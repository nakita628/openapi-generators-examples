import { Elysia, t } from 'elysia'
import { ServiceStatusModel } from './model'

export const serviceStatus = new Elysia().get('/service-status', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['support'],
    summary: 'List all Service Status messages',
    operationId: 'getServiceStatus',
  },
})
