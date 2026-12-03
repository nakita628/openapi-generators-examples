import { Elysia, t } from 'elysia'
import { NetworksModel } from './model'

export const networks = new Elysia().get('/networks', ({ headers }) => { throw new Error('Not implemented') }, {
  headers: NetworksModel.GetNetworksHeaders,
  response: { 200: t.Void() },
  detail: {
    tags: ['Networks'],
    summary: 'Get networks',
    description: 'Get a list of all TV networks, including the name.',
    operationId: 'Get networks',
  },
})
