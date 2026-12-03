import { Elysia, t } from 'elysia'
import { RequestSchema, ResponseSchema } from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({ Request: RequestSchema, Response: ResponseSchema })
  .post('/', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Request',
    response: { 200: 'Response', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Main'],
      summary: 'Geolocate a given IP address',
      operationId: 'post',
      security: [{ ApiKeyAuth: [] }],
    },
  })
