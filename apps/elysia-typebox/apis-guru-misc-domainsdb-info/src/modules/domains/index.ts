import { Elysia, t } from 'elysia'
import {
  DomainsSchema,
  MXRecordsSchema,
  ResponseParametersSchema,
  SearchResultsSchema,
  UpdateModelSchema,
} from '../../components/schemas'
import { DomainsModel } from './model'

export const domains = new Elysia()
  .model({
    Domains: DomainsSchema,
    MXRecords: MXRecordsSchema,
    ResponseParameters: ResponseParametersSchema,
    SearchResults: SearchResultsSchema,
    UpdateModel: UpdateModelSchema,
  })
  .get('/domains/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: DomainsModel.get_search_domain_itemQuery,
    response: { 200: 'SearchResults', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['domains/'],
      summary: 'Domains Database Search',
      operationId: 'get_search_domain_item',
    },
  })
  .get('/domains/tld/:zone_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.get_tld_domain_itemParams,
    query: DomainsModel.get_tld_domain_itemQuery,
    response: { 200: 'SearchResults', 403: t.Void(), 404: t.Void() },
    detail: { tags: ['domains/'], summary: 'Get TLD records', operationId: 'get_tld_domain_item' },
  })
  .get('/domains/tld/:zone_id/download', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.getDomainsTldByZone_idDownloadParams,
    query: DomainsModel.getDomainsTldByZone_idDownloadQuery,
    response: { 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['domains/'],
      summary: 'Download Whole Dataset for TLD',
      operationId: 'getDomainsTldByZone_idDownload',
    },
  })
  .get('/domains/tld/:zone_id/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.getDomainsTldByZone_idSearchParams,
    query: DomainsModel.getDomainsTldByZone_idSearchQuery,
    response: { 200: 'SearchResults', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['domains/'],
      summary: 'Domains Search for TLD',
      operationId: 'getDomainsTldByZone_idSearch',
    },
  })
  .get('/domains/updates/added', ({ query }) => { throw new Error('Not implemented') }, {
    query: DomainsModel.getDomainsUpdatesAddedQuery,
    response: { 200: 'SearchResults', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['domains/'],
      summary: 'Get added domains, latest if date not specified',
      operationId: 'getDomainsUpdatesAdded',
    },
  })
  .get('/domains/updates/added/download', ({ query }) => { throw new Error('Not implemented') }, {
    query: DomainsModel.getDomainsUpdatesAddedDownloadQuery,
    response: { 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['domains/'],
      summary: 'Download added domains, latest if date not specified',
      operationId: 'getDomainsUpdatesAddedDownload',
    },
  })
  .get('/domains/updates/deleted', ({ query }) => { throw new Error('Not implemented') }, {
    query: DomainsModel.getDomainsUpdatesDeletedQuery,
    response: { 200: 'SearchResults', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['domains/'],
      summary: 'Get deleted domains, latest if date not specified',
      operationId: 'getDomainsUpdatesDeleted',
    },
  })
  .get('/domains/updates/deleted/download', ({ query }) => { throw new Error('Not implemented') }, {
    query: DomainsModel.getDomainsUpdatesDeletedDownloadQuery,
    response: { 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['domains/'],
      summary: 'Download deleted domains, latest if date not specified',
      operationId: 'getDomainsUpdatesDeletedDownload',
    },
  })
  .get('/domains/updates/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: DomainsModel.getDomainsUpdatesListQuery,
    response: { 200: 'UpdateModel', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['domains/'],
      summary: 'List of updates',
      operationId: 'getDomainsUpdatesList',
    },
  })
