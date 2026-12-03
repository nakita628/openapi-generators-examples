import { Elysia, t } from 'elysia'
import {
  NestedTenantGroupSchema,
  TenantSchema,
  TenantGroupSchema,
  WritableTenantSchema,
  WritableTenantGroupSchema,
} from '../../components/schemas'
import { TenancyModel } from './model'

export const tenancy = new Elysia()
  .model({
    NestedTenantGroup: NestedTenantGroupSchema,
    Tenant: TenantSchema,
    TenantGroup: TenantGroupSchema,
    WritableTenant: WritableTenantSchema,
    WritableTenantGroup: WritableTenantGroupSchema,
  })
  .get('/tenancy/tenant-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: TenancyModel.tenancyTenantGroupsListQuery,
    response: { 200: TenancyModel.tenancyTenantGroupsListResponse200 },
    detail: {
      tags: ['tenancy'],
      description: 'Call to super to allow for caching',
      operationId: 'tenancy_tenant-groups_list',
    },
  })
  .post('/tenancy/tenant-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableTenantGroup',
    response: { 201: 'TenantGroup' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_tenant-groups_create' },
  })
  .get('/tenancy/tenant-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancyTenantGroupsReadParams,
    response: { 200: 'TenantGroup' },
    detail: {
      tags: ['tenancy'],
      description: 'Call to super to allow for caching',
      operationId: 'tenancy_tenant-groups_read',
    },
  })
  .put('/tenancy/tenant-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancyTenantGroupsUpdateParams,
    body: 'WritableTenantGroup',
    response: { 200: 'TenantGroup' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_tenant-groups_update' },
  })
  .delete('/tenancy/tenant-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancyTenantGroupsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['tenancy'], operationId: 'tenancy_tenant-groups_delete' },
  })
  .patch('/tenancy/tenant-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancyTenantGroupsPartialUpdateParams,
    body: 'WritableTenantGroup',
    response: { 200: 'TenantGroup' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_tenant-groups_partial_update' },
  })
  .get('/tenancy/tenants', ({ query }) => { throw new Error('Not implemented') }, {
    query: TenancyModel.tenancy_tenants_listQuery,
    response: { 200: TenancyModel.tenancy_tenants_listResponse200 },
    detail: {
      tags: ['tenancy'],
      description: 'Call to super to allow for caching',
      operationId: 'tenancy_tenants_list',
    },
  })
  .post('/tenancy/tenants', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableTenant',
    response: { 201: 'Tenant' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_tenants_create' },
  })
  .get('/tenancy/tenants/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancy_tenants_readParams,
    response: { 200: 'Tenant' },
    detail: {
      tags: ['tenancy'],
      description: 'Call to super to allow for caching',
      operationId: 'tenancy_tenants_read',
    },
  })
  .put('/tenancy/tenants/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancy_tenants_updateParams,
    body: 'WritableTenant',
    response: { 200: 'Tenant' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_tenants_update' },
  })
  .delete('/tenancy/tenants/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancy_tenants_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['tenancy'], operationId: 'tenancy_tenants_delete' },
  })
  .patch('/tenancy/tenants/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancy_tenants_partial_updateParams,
    body: 'WritableTenant',
    response: { 200: 'Tenant' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_tenants_partial_update' },
  })
