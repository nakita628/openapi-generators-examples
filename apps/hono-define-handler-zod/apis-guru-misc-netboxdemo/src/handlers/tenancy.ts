import { Hono } from 'hono'
import {
  getTenancyTenantGroupsIndexHandler,
  postTenancyTenantGroupsIndexHandler,
  getTenancyTenantGroupsIdIndexHandler,
  putTenancyTenantGroupsIdIndexHandler,
  deleteTenancyTenantGroupsIdIndexHandler,
  patchTenancyTenantGroupsIdIndexHandler,
  getTenancyTenantsIndexHandler,
  postTenancyTenantsIndexHandler,
  getTenancyTenantsIdIndexHandler,
  putTenancyTenantsIdIndexHandler,
  deleteTenancyTenantsIdIndexHandler,
  patchTenancyTenantsIdIndexHandler,
} from '../routes'

export const tenancyHandler = new Hono()
  .get(
    '/tenancy/tenant-groups/',
    getTenancyTenantGroupsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tenancy/tenant-groups/',
    postTenancyTenantGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tenancy/tenant-groups/:id/',
    getTenancyTenantGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tenancy/tenant-groups/:id/',
    putTenancyTenantGroupsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tenancy/tenant-groups/:id/',
    deleteTenancyTenantGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tenancy/tenant-groups/:id/',
    patchTenancyTenantGroupsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tenancy/tenants/',
    getTenancyTenantsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tenancy/tenants/',
    postTenancyTenantsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tenancy/tenants/:id/',
    getTenancyTenantsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tenancy/tenants/:id/',
    putTenancyTenantsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tenancy/tenants/:id/',
    deleteTenancyTenantsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tenancy/tenants/:id/',
    patchTenancyTenantsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
