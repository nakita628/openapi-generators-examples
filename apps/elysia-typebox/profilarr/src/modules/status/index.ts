import { Elysia } from 'elysia'
import { StatusModel } from './model'

export const status = new Elysia().get('/status', () => { throw new Error('Not implemented') }, {
  response: {
    200: StatusModel.getStatusResponse200,
    401: StatusModel.getStatusResponse401,
    403: StatusModel.getStatusResponse403,
  },
  detail: {
    tags: ['System'],
    summary: 'System Status',
    description:
      'Single-call overview designed for dashboard integrations (e.g. Homepage).\nThe `drift` field on each arr is reserved for future use and always null.\n',
    operationId: 'getStatus',
  },
})
