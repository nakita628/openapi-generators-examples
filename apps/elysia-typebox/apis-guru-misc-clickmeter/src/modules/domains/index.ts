import { Elysia, t } from 'elysia'
import {
  ApiCoreDtoDomainsDomainSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
} from '../../components/schemas'
import { DomainsModel } from './model'

export const domains = new Elysia()
  .model({
    ApiCoreDtoDomainsDomain: ApiCoreDtoDomainsDomainSchema,
    ApiCoreResponsesCountResponce: ApiCoreResponsesCountResponceSchema,
    ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64:
      ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
    ApiCoreResponsesEntityUriSystemInt64: ApiCoreResponsesEntityUriSystemInt64Schema,
  })
  .get('/domains', ({ query }) => { throw new Error('Not implemented') }, {
    query: DomainsModel.Domains_GetQuery,
    response: {
      200: 'ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Domains'],
      summary: 'Retrieve a list of domains',
      operationId: 'Domains_Get',
    },
  })
  .post('/domains', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiCoreDtoDomainsDomain',
    response: { 200: 'ApiCoreResponsesEntityUriSystemInt64', 401: t.Void(), 500: t.Void() },
    detail: { tags: ['Domains'], summary: 'Create a domain', operationId: 'Domains_Put' },
  })
  .get('/domains/count', ({ query }) => { throw new Error('Not implemented') }, {
    query: DomainsModel.Domains_CountQuery,
    response: { 200: 'ApiCoreResponsesCountResponce', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Domains'],
      summary: 'Retrieve count of domains',
      operationId: 'Domains_Count',
    },
  })
  .get('/domains/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.getDomainsByIdParams,
    response: { 200: 'ApiCoreDtoDomainsDomain', 401: t.Void(), 500: t.Void() },
    detail: { tags: ['Domains'], summary: 'Get a domain', operationId: 'getDomainsById' },
  })
  .post('/domains/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.Domains_UpdateParams,
    body: 'ApiCoreDtoDomainsDomain',
    response: { 200: 'ApiCoreResponsesEntityUriSystemInt64', 401: t.Void(), 500: t.Void() },
    detail: { tags: ['Domains'], summary: 'Update a domain', operationId: 'Domains_Update' },
  })
  .delete('/domains/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.Domains_DeleteParams,
    response: { 200: 'ApiCoreResponsesEntityUriSystemInt64', 401: t.Void(), 500: t.Void() },
    detail: { tags: ['Domains'], summary: 'Delete a domain', operationId: 'Domains_Delete' },
  })
