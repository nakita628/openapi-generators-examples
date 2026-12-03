import { Hono } from 'hono'
import {
  postMetastoreV1TenantServiceDeleteTenantHandler,
  postMetastoreV1TenantServiceGetTenantHandler,
  postMetastoreV1TenantServiceGetTenantsHandler,
} from '../routes'

export const metastoreV1TenantServiceHandler = new Hono()
  .post(
    '/metastore.v1.TenantService/DeleteTenant',
    postMetastoreV1TenantServiceDeleteTenantHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metastore.v1.TenantService/GetTenant',
    postMetastoreV1TenantServiceGetTenantHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metastore.v1.TenantService/GetTenants',
    postMetastoreV1TenantServiceGetTenantsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
