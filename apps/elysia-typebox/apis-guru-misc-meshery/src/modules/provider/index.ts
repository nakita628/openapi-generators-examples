import { Elysia, t } from 'elysia'
import { ProviderModel } from './model'

export const provider = new Elysia().get('/provider', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['ProvidersAPI'],
    summary: 'Handle GET request to provider UI',
    description: 'Servers providers UI',
    operationId: 'idProvider',
  },
})
