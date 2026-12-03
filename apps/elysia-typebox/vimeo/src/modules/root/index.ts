import { Elysia, t } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia().get('/', ({ query }) => { throw new Error('Not implemented') }, {
  query: RootModel.get_endpointsQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['API Information'],
    summary: 'Get an API specification',
    description: 'This method returns a full specification for the Vimeo API.',
    operationId: 'get_endpoints',
  },
})
