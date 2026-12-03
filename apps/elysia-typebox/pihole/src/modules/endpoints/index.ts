import { Elysia } from 'elysia'
import { EndpointsModel } from './model'

export const endpoints = new Elysia().get('/endpoints', () => { throw new Error('Not implemented') }, {
  response: {
    200: EndpointsModel.get_endpointsResponse200,
    401: EndpointsModel.get_endpointsResponse401,
  },
  detail: {
    tags: ['FTL information'],
    summary: 'Get list of available API endpoints',
    description: 'This API hook returns the list of all available API endpoints.\n',
    operationId: 'get_endpoints',
  },
})
