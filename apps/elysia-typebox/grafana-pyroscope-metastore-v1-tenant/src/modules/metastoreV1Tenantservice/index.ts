import { Elysia } from 'elysia'
import {
  ConnectErrorSchema,
  ConnectErrorDetailsAnySchema,
  MetastoreV1DeleteTenantRequestSchema,
  MetastoreV1DeleteTenantResponseSchema,
  MetastoreV1GetTenantRequestSchema,
  MetastoreV1GetTenantResponseSchema,
  MetastoreV1GetTenantsRequestSchema,
  MetastoreV1GetTenantsResponseSchema,
  MetastoreV1TenantStatsSchema,
} from '../../components/schemas'
import { MetastoreV1TenantserviceModel } from './model'

export const metastoreV1Tenantservice = new Elysia()
  .model({
    ConnectError: ConnectErrorSchema,
    ConnectErrorDetailsAny: ConnectErrorDetailsAnySchema,
    MetastoreV1DeleteTenantRequest: MetastoreV1DeleteTenantRequestSchema,
    MetastoreV1DeleteTenantResponse: MetastoreV1DeleteTenantResponseSchema,
    MetastoreV1GetTenantRequest: MetastoreV1GetTenantRequestSchema,
    MetastoreV1GetTenantResponse: MetastoreV1GetTenantResponseSchema,
    MetastoreV1GetTenantsRequest: MetastoreV1GetTenantsRequestSchema,
    MetastoreV1GetTenantsResponse: MetastoreV1GetTenantsResponseSchema,
    MetastoreV1TenantStats: MetastoreV1TenantStatsSchema,
  })
  .post('/metastore.v1.TenantService/DeleteTenant', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MetastoreV1TenantserviceModel.metastoreV1TenantServiceDeleteTenantHeaders,
    body: 'MetastoreV1DeleteTenantRequest',
    response: { 200: 'MetastoreV1DeleteTenantResponse', default: 'ConnectError' },
    detail: {
      tags: ['metastore.v1.TenantService'],
      summary: 'DeleteTenant',
      operationId: 'metastore.v1.TenantService.DeleteTenant',
    },
  })
  .post('/metastore.v1.TenantService/GetTenant', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MetastoreV1TenantserviceModel.metastoreV1TenantServiceGetTenantHeaders,
    body: 'MetastoreV1GetTenantRequest',
    response: { 200: 'MetastoreV1GetTenantResponse', default: 'ConnectError' },
    detail: {
      tags: ['metastore.v1.TenantService'],
      summary: 'GetTenant',
      operationId: 'metastore.v1.TenantService.GetTenant',
    },
  })
  .post('/metastore.v1.TenantService/GetTenants', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MetastoreV1TenantserviceModel.metastoreV1TenantServiceGetTenantsHeaders,
    body: 'MetastoreV1GetTenantsRequest',
    response: { 200: 'MetastoreV1GetTenantsResponse', default: 'ConnectError' },
    detail: {
      tags: ['metastore.v1.TenantService'],
      summary: 'GetTenants',
      operationId: 'metastore.v1.TenantService.GetTenants',
    },
  })
