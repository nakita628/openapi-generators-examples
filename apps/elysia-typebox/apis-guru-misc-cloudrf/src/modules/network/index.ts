import { Elysia, t } from 'elysia'
import { NetworkModel } from './model'

export const network = new Elysia().get('/network', ({ query }) => { throw new Error('Not implemented') }, {
  query: NetworkModel.networkQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['Analyse'],
    summary: 'Find the best server for somewhere',
    description:
      'Query your network to find the best server(s) for a given receiver/customer location. A previously generated network is required.',
    operationId: 'network',
    security: [{ ApiKeyAuth: [] }],
  },
})
