import { Elysia, t } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia().get('/', ({ query }) => { throw new Error('Not implemented') }, {
  query: RootModel.getQuery,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    description: 'Get geolocation information via IP address',
    operationId: 'get',
  },
})
