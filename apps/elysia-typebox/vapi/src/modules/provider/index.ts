import { Elysia, t } from 'elysia'
import {
  PaginationMetaSchema,
  ProviderResourceSchema,
  ProviderResourcePaginatedResponseSchema,
} from '../../components/schemas'
import { ProviderModel } from './model'

export const provider = new Elysia()
  .model({
    PaginationMeta: PaginationMetaSchema,
    ProviderResource: ProviderResourceSchema,
    ProviderResourcePaginatedResponse: ProviderResourcePaginatedResponseSchema,
  })
  .get('/provider/:provider/:resourceName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProviderModel.ProviderResourceController_getProviderResourcesPaginatedParams,
    query: ProviderModel.ProviderResourceController_getProviderResourcesPaginatedQuery,
    response: { 200: 'ProviderResourcePaginatedResponse' },
    detail: {
      tags: ['Provider Resources'],
      summary: 'List Provider Resources',
      operationId: 'ProviderResourceController_getProviderResourcesPaginated',
      security: [{ bearer: [] }],
    },
  })
  .post('/provider/:provider/:resourceName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProviderModel.ProviderResourceController_createProviderResourceParams,
    headers: ProviderModel.ProviderResourceController_createProviderResourceHeaders,
    response: { 201: 'ProviderResource' },
    detail: {
      tags: ['Provider Resources'],
      summary: 'Create Provider Resource',
      operationId: 'ProviderResourceController_createProviderResource',
      security: [{ bearer: [] }],
    },
  })
  .get('/provider/:provider/:resourceName/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProviderModel.ProviderResourceController_getProviderResourceParams,
    response: { 200: 'ProviderResource', 404: t.Void() },
    detail: {
      tags: ['Provider Resources'],
      summary: 'Get Provider Resource',
      operationId: 'ProviderResourceController_getProviderResource',
      security: [{ bearer: [] }],
    },
  })
  .delete('/provider/:provider/:resourceName/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProviderModel.ProviderResourceController_deleteProviderResourceParams,
    response: { 200: 'ProviderResource', 404: t.Void() },
    detail: {
      tags: ['Provider Resources'],
      summary: 'Delete Provider Resource',
      operationId: 'ProviderResourceController_deleteProviderResource',
      security: [{ bearer: [] }],
    },
  })
  .patch('/provider/:provider/:resourceName/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProviderModel.ProviderResourceController_updateProviderResourceParams,
    response: { 200: 'ProviderResource', 404: t.Void() },
    detail: {
      tags: ['Provider Resources'],
      summary: 'Update Provider Resource',
      operationId: 'ProviderResourceController_updateProviderResource',
      security: [{ bearer: [] }],
    },
  })
