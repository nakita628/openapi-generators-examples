import { Elysia } from 'elysia'
import {
  ErrorObjectSchema,
  ErrorResponseSchema,
  PingResponseSchema,
} from '../../components/schemas'
import { UtilModel } from './model'

export const util = new Elysia()
  .model({
    ErrorObject: ErrorObjectSchema,
    ErrorResponse: ErrorResponseSchema,
    PingResponse: PingResponseSchema,
  })
  .get('/util/ping', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PingResponse', 401: 'ErrorResponse' },
    detail: {
      tags: ['Utility endpoints'],
      summary: 'Ping',
      description:
        'Make a basic ping request to the API. This is useful to verify that\nauthentication is functioning correctly. On authentication success an\nHTTP `200` status is returned. On failure an HTTP `401` error response\nis returned.\n',
      operationId: 'getUtilPing',
    },
  })
