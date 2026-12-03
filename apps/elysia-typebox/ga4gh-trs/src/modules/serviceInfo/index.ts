import { Elysia } from 'elysia'
import { ServiceInfoModel } from './model'

export const serviceInfo = new Elysia().get('/service-info', () => { throw new Error('Not implemented') }, {
  response: { 200: ServiceInfoModel.getServiceInfoResponse200 },
  detail: {
    tags: ['service-info'],
    summary:
      'Show information about this service. It is assumed that removing this endpoint from a URL will result in a valid URL to query against',
    operationId: 'getServiceInfo',
  },
})
