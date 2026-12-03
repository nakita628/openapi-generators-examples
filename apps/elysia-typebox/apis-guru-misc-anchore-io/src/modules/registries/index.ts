import { Elysia, t } from 'elysia'
import {
  ApiErrorResponseSchema,
  RegistryConfigurationSchema,
  RegistryConfigurationListSchema,
  RegistryConfigurationRequestSchema,
} from '../../components/schemas'
import { RegistriesModel } from './model'

export const registries = new Elysia()
  .model({
    ApiErrorResponse: ApiErrorResponseSchema,
    RegistryConfiguration: RegistryConfigurationSchema,
    RegistryConfigurationList: RegistryConfigurationListSchema,
    RegistryConfigurationRequest: RegistryConfigurationRequestSchema,
  })
  .get('/registries', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: RegistriesModel.list_registriesHeaders,
    response: { 200: 'RegistryConfigurationList' },
    detail: {
      tags: ['Registries'],
      summary: 'List configured registries',
      description: 'List all configured registries the system can/will watch',
      operationId: 'list_registries',
    },
  })
  .post('/registries', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: RegistriesModel.create_registryQuery,
    headers: RegistriesModel.create_registryHeaders,
    body: 'RegistryConfigurationRequest',
    response: { 200: 'RegistryConfigurationList', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Registries'],
      summary: 'Add a new registry',
      description: 'Adds a new registry to the system',
      operationId: 'create_registry',
    },
  })
  .get('/registries/:registry', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RegistriesModel.get_registryParams,
    headers: RegistriesModel.get_registryHeaders,
    response: { 200: 'RegistryConfigurationList' },
    detail: {
      tags: ['Registries'],
      summary: 'Get a specific registry configuration',
      description: 'Get information on a specific registry',
      operationId: 'get_registry',
    },
  })
  .put('/registries/:registry', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: RegistriesModel.update_registryParams,
    query: RegistriesModel.update_registryQuery,
    headers: RegistriesModel.update_registryHeaders,
    body: 'RegistryConfigurationRequest',
    response: { 200: 'RegistryConfigurationList', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Registries'],
      summary: 'Update/replace a registry configuration',
      description: 'Replaces an existing registry record with the given record',
      operationId: 'update_registry',
    },
  })
  .delete('/registries/:registry', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RegistriesModel.delete_registryParams,
    headers: RegistriesModel.delete_registryHeaders,
    response: { 200: t.Void(), 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Registries'],
      summary: 'Delete a registry configuration',
      description:
        'Delete a registry configuration record from the system. Does not remove any images.',
      operationId: 'delete_registry',
    },
  })
