import { Elysia, t } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia().get('/', ({ query }) => { throw new Error('Not implemented') }, {
  query: RootModel.get_endpointsQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['API Information'],
    summary: 'Get an API specification',
    operationId: 'get_endpoints',
  },
})
