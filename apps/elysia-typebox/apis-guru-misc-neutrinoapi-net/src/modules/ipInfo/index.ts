import { Elysia } from 'elysia'
import { APIErrorSchema, IPInfoResponseSchema, TimezoneSchema } from '../../components/schemas'
import { IpInfoModel } from './model'

export const ipInfo = new Elysia()
  .model({
    APIError: APIErrorSchema,
    IPInfoResponse: IPInfoResponseSchema,
    Timezone: TimezoneSchema,
  })
  .get('/ip-info', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpInfoModel.IPInfoQuery,
    response: {
      200: 'IPInfoResponse',
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['Geolocation'],
      summary: 'IP Info',
      description: 'Get location information about an IP address and do reverse DNS (PTR) lookups',
      operationId: 'IPInfo',
    },
  })
