import { Elysia } from 'elysia'
import {
  CollectionInfoSchema,
  ErrorSchema,
  ProviderSchema,
  ProviderCollectionSchema,
} from '../../components/schemas'
import { ProvidersModel } from './model'

export const providers = new Elysia()
  .model({
    CollectionInfo: CollectionInfoSchema,
    Error: ErrorSchema,
    Provider: ProviderSchema,
    ProviderCollection: ProviderCollectionSchema,
  })
  .get('/providers', () => { throw new Error('Not implemented') }, {
    response: { 200: ProvidersModel.get_providersResponse200, 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Provider'],
      summary: 'List providers',
      description: 'Get a list of providers.\n\n*New in version 2.1.0*\n',
      operationId: 'get_providers',
    },
  })
