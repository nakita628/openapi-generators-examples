import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  LineProtocolErrorSchema,
  LineProtocolLengthErrorSchema,
} from '../../components/schemas'
import { WriteModel } from './model'

export const write = new Elysia()
  .model({
    Error: ErrorSchema,
    LineProtocolError: LineProtocolErrorSchema,
    LineProtocolLengthError: LineProtocolLengthErrorSchema,
  })
  .post('/write', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: WriteModel.PostWriteQuery,
    headers: WriteModel.PostWriteHeaders,
    response: {
      204: t.Void(),
      400: 'LineProtocolError',
      401: 'Error',
      403: 'Error',
      413: 'LineProtocolLengthError',
      429: t.Void(),
      503: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Write'],
      summary: 'Write time series data into InfluxDB',
      operationId: 'PostWrite',
    },
  })
