import { Elysia } from 'elysia'
import { DateTimeJsonResponseSchema, ErrorJsonResponseSchema } from '../../components/schemas'
import { IpModel } from './model'

export const ip = new Elysia()
  .model({
    DateTimeJsonResponse: DateTimeJsonResponseSchema,
    ErrorJsonResponse: ErrorJsonResponseSchema,
  })
  .get('/ip', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DateTimeJsonResponse', default: 'ErrorJsonResponse' },
    detail: {
      tags: [],
      summary:
        'request the current time based on the ip of the request. note: this is a "best guess" obtained from open-source data.',
      operationId: 'getIp',
    },
  })
  .get('/ip/:ipv4', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpModel.getIpByIpv4Params,
    response: { 200: 'DateTimeJsonResponse', default: 'ErrorJsonResponse' },
    detail: {
      tags: [],
      summary:
        'request the current time based on the ip of the request. note: this is a "best guess" obtained from open-source data.',
      operationId: 'getIpByIpv4',
    },
  })
