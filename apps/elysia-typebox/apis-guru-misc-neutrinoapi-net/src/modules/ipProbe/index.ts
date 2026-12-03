import { Elysia } from 'elysia'
import { APIErrorSchema, IPProbeResponseSchema } from '../../components/schemas'
import { IpProbeModel } from './model'

export const ipProbe = new Elysia()
  .model({ APIError: APIErrorSchema, IPProbeResponse: IPProbeResponseSchema })
  .get('/ip-probe', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpProbeModel.IPProbeQuery,
    response: {
      200: 'IPProbeResponse',
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['Security and Networking'],
      summary: 'IP Probe',
      description: 'Execute a realtime network probe against an IPv4 or IPv6 address',
      operationId: 'IPProbe',
    },
  })
