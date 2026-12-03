import { Elysia, t } from 'elysia'
import {
  CompaniesSchema,
  CompanySchema,
  ConnectionSchema,
  ConnectionsSchema,
  CreateCompanySchema,
  DateRangeSchema,
  HalRefSchema,
  LinksSchema,
  PagingInfoSchema,
  SyncSummarySchema,
  UpdateConnectionSchema,
} from '../../components/schemas'
import { MetaModel } from './model'

export const meta = new Elysia()
  .model({
    Companies: CompaniesSchema,
    Company: CompanySchema,
    Connection: ConnectionSchema,
    Connections: ConnectionsSchema,
    CreateCompany: CreateCompanySchema,
    DateRange: DateRangeSchema,
    HalRef: HalRefSchema,
    Links: LinksSchema,
    PagingInfo: PagingInfoSchema,
    SyncSummary: SyncSummarySchema,
    UpdateConnection: UpdateConnectionSchema,
  })
  .get('/meta/companies', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetaModel.listCompaniesQuery,
    response: { 200: 'Companies' },
    detail: {
      tags: ['Company management'],
      summary: 'List companies',
      description: 'Retrieve a list of all companies the client has created.',
      operationId: 'list-companies',
    },
  })
  .post('/meta/companies/sync', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateCompany',
    response: { 200: 'Company' },
    detail: {
      tags: ['Company management'],
      summary: 'Create a sync for commerce company',
      description: 'Creates a Codat company with a commerce partner data connection.',
      operationId: 'create-company',
    },
  })
  .get('/meta/companies/:companyId/connections', ({ params }) => { throw new Error('Not implemented') }, {
    params: MetaModel.listConnectionsParams,
    response: { 200: 'Connections' },
    detail: {
      tags: ['Company management'],
      summary: 'List data connections',
      description: 'Retrieve previously created data connections.',
      operationId: 'list-connections',
    },
  })
  .post('/meta/companies/:companyId/connections', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MetaModel.createConnectionParams,
    body: MetaModel.createConnectionBody,
    response: { 200: 'Connection' },
    detail: {
      tags: ['Company management'],
      summary: 'Create a data connection',
      description: 'Create a data connection for company.',
      operationId: 'create-connection',
    },
  })
  .patch('/meta/companies/:companyId/connections/:connectionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MetaModel.updateConnectionParams,
    body: 'UpdateConnection',
    response: { 200: 'Connection' },
    detail: {
      tags: ['Company management'],
      summary: 'Update data connection',
      description: 'Update a data connection',
      operationId: 'update-connection',
    },
  })
  .post('/meta/companies/:companyId/sync/commerce/historic', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DateRange',
    response: { 200: 'SyncSummary' },
    detail: {
      tags: ['Sync'],
      summary: 'Run a Commerce sync from a given date range',
      description:
        'Run a Commerce sync from the specified start date to the specified finish date in the request payload.',
      operationId: 'request-sync-for-date-range',
    },
  })
  .get('/meta/companies/:companyId/sync/commerce/status', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Configuration'],
      summary: "Get status for a company's syncs",
      description: 'Check the sync history and sync status for a company.',
      operationId: 'get-sync-status',
    },
  })
