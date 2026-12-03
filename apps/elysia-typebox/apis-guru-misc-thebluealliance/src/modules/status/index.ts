import { Elysia, t } from 'elysia'
import { APIStatusSchema, APIStatusAppVersionSchema } from '../../components/schemas'
import { StatusModel } from './model'

export const status = new Elysia()
  .model({ APIStatus: APIStatusSchema, APIStatusAppVersion: APIStatusAppVersionSchema })
  .get('/status', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: StatusModel.getStatusHeaders,
    response: { 200: 'APIStatus', 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['TBA'],
      description: 'Returns API status, and TBA status information.',
      operationId: 'getStatus',
      security: [{ apiKey: [] }],
    },
  })
