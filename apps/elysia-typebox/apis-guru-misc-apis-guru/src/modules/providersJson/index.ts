import { Elysia } from 'elysia'
import { ProvidersJsonModel } from './model'

export const providersJson = new Elysia().get('/providers.json', () => { throw new Error('Not implemented') }, {
  response: { 200: ProvidersJsonModel.getProvidersResponse200 },
  detail: {
    tags: ['APIs'],
    summary: 'List all providers',
    description: 'List all the providers in the directory\n',
    operationId: 'getProviders',
  },
})
