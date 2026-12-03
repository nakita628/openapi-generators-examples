import { Elysia, t } from 'elysia'
import {
  ContactSchema,
  ContactAssignmentSchema,
  ContactGroupSchema,
  ContactRoleSchema,
  NestedContactSchema,
  NestedContactGroupSchema,
  NestedContactRoleSchema,
  NestedTagSchema,
  NestedTenantGroupSchema,
  TenantSchema,
  TenantGroupSchema,
  WritableContactSchema,
  WritableContactAssignmentSchema,
  WritableContactGroupSchema,
  WritableTenantSchema,
  WritableTenantGroupSchema,
} from '../../components/schemas'
import { TenancyModel } from './model'

export const tenancy = new Elysia()
  .model({
    Contact: ContactSchema,
    ContactAssignment: ContactAssignmentSchema,
    ContactGroup: ContactGroupSchema,
    ContactRole: ContactRoleSchema,
    NestedContact: NestedContactSchema,
    NestedContactGroup: NestedContactGroupSchema,
    NestedContactRole: NestedContactRoleSchema,
    NestedTag: NestedTagSchema,
    NestedTenantGroup: NestedTenantGroupSchema,
    Tenant: TenantSchema,
    TenantGroup: TenantGroupSchema,
    WritableContact: WritableContactSchema,
    WritableContactAssignment: WritableContactAssignmentSchema,
    WritableContactGroup: WritableContactGroupSchema,
    WritableTenant: WritableTenantSchema,
    WritableTenantGroup: WritableTenantGroupSchema,
  })
  .get('/tenancy/contact-assignments', ({ query }) => { throw new Error('Not implemented') }, {
    query: TenancyModel.tenancyContactAssignmentsListQuery,
    response: { 200: TenancyModel.tenancyContactAssignmentsListResponse200 },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-assignments_list' },
  })
  .put('/tenancy/contact-assignments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableContactAssignment',
    response: { 200: 'ContactAssignment' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-assignments_bulk_update' },
  })
  .post('/tenancy/contact-assignments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableContactAssignment',
    response: { 201: 'ContactAssignment' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-assignments_create' },
  })
  .delete('/tenancy/contact-assignments', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-assignments_bulk_delete' },
  })
  .patch('/tenancy/contact-assignments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableContactAssignment',
    response: { 200: 'ContactAssignment' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-assignments_bulk_partial_update' },
  })
  .get('/tenancy/contact-assignments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancyContactAssignmentsReadParams,
    response: { 200: 'ContactAssignment' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-assignments_read' },
  })
  .put('/tenancy/contact-assignments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancyContactAssignmentsUpdateParams,
    body: 'WritableContactAssignment',
    response: { 200: 'ContactAssignment' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-assignments_update' },
  })
  .delete('/tenancy/contact-assignments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancyContactAssignmentsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-assignments_delete' },
  })
  .patch('/tenancy/contact-assignments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancyContactAssignmentsPartialUpdateParams,
    body: 'WritableContactAssignment',
    response: { 200: 'ContactAssignment' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-assignments_partial_update' },
  })
  .get('/tenancy/contact-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: TenancyModel.tenancyContactGroupsListQuery,
    response: { 200: TenancyModel.tenancyContactGroupsListResponse200 },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-groups_list' },
  })
  .put('/tenancy/contact-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableContactGroup',
    response: { 200: 'ContactGroup' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-groups_bulk_update' },
  })
  .post('/tenancy/contact-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableContactGroup',
    response: { 201: 'ContactGroup' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-groups_create' },
  })
  .delete('/tenancy/contact-groups', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-groups_bulk_delete' },
  })
  .patch('/tenancy/contact-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableContactGroup',
    response: { 200: 'ContactGroup' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-groups_bulk_partial_update' },
  })
  .get('/tenancy/contact-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancyContactGroupsReadParams,
    response: { 200: 'ContactGroup' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-groups_read' },
  })
  .put('/tenancy/contact-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancyContactGroupsUpdateParams,
    body: 'WritableContactGroup',
    response: { 200: 'ContactGroup' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-groups_update' },
  })
  .delete('/tenancy/contact-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancyContactGroupsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-groups_delete' },
  })
  .patch('/tenancy/contact-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancyContactGroupsPartialUpdateParams,
    body: 'WritableContactGroup',
    response: { 200: 'ContactGroup' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-groups_partial_update' },
  })
  .get('/tenancy/contact-roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: TenancyModel.tenancyContactRolesListQuery,
    response: { 200: TenancyModel.tenancyContactRolesListResponse200 },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-roles_list' },
  })
  .put('/tenancy/contact-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContactRole',
    response: { 200: 'ContactRole' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-roles_bulk_update' },
  })
  .post('/tenancy/contact-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContactRole',
    response: { 201: 'ContactRole' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-roles_create' },
  })
  .delete('/tenancy/contact-roles', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-roles_bulk_delete' },
  })
  .patch('/tenancy/contact-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContactRole',
    response: { 200: 'ContactRole' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-roles_bulk_partial_update' },
  })
  .get('/tenancy/contact-roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancyContactRolesReadParams,
    response: { 200: 'ContactRole' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-roles_read' },
  })
  .put('/tenancy/contact-roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancyContactRolesUpdateParams,
    body: 'ContactRole',
    response: { 200: 'ContactRole' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-roles_update' },
  })
  .delete('/tenancy/contact-roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancyContactRolesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-roles_delete' },
  })
  .patch('/tenancy/contact-roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancyContactRolesPartialUpdateParams,
    body: 'ContactRole',
    response: { 200: 'ContactRole' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contact-roles_partial_update' },
  })
  .get('/tenancy/contacts', ({ query }) => { throw new Error('Not implemented') }, {
    query: TenancyModel.tenancy_contacts_listQuery,
    response: { 200: TenancyModel.tenancy_contacts_listResponse200 },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contacts_list' },
  })
  .put('/tenancy/contacts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableContact',
    response: { 200: 'Contact' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contacts_bulk_update' },
  })
  .post('/tenancy/contacts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableContact',
    response: { 201: 'Contact' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contacts_create' },
  })
  .delete('/tenancy/contacts', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contacts_bulk_delete' },
  })
  .patch('/tenancy/contacts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableContact',
    response: { 200: 'Contact' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contacts_bulk_partial_update' },
  })
  .get('/tenancy/contacts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancy_contacts_readParams,
    response: { 200: 'Contact' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contacts_read' },
  })
  .put('/tenancy/contacts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancy_contacts_updateParams,
    body: 'WritableContact',
    response: { 200: 'Contact' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contacts_update' },
  })
  .delete('/tenancy/contacts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancy_contacts_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contacts_delete' },
  })
  .patch('/tenancy/contacts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancy_contacts_partial_updateParams,
    body: 'WritableContact',
    response: { 200: 'Contact' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_contacts_partial_update' },
  })
  .get('/tenancy/tenant-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: TenancyModel.tenancyTenantGroupsListQuery,
    response: { 200: TenancyModel.tenancyTenantGroupsListResponse200 },
    detail: { tags: ['tenancy'], operationId: 'tenancy_tenant-groups_list' },
  })
  .put('/tenancy/tenant-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableTenantGroup',
    response: { 200: 'TenantGroup' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_tenant-groups_bulk_update' },
  })
  .post('/tenancy/tenant-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableTenantGroup',
    response: { 201: 'TenantGroup' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_tenant-groups_create' },
  })
  .delete('/tenancy/tenant-groups', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['tenancy'], operationId: 'tenancy_tenant-groups_bulk_delete' },
  })
  .patch('/tenancy/tenant-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableTenantGroup',
    response: { 200: 'TenantGroup' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_tenant-groups_bulk_partial_update' },
  })
  .get('/tenancy/tenant-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancyTenantGroupsReadParams,
    response: { 200: 'TenantGroup' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_tenant-groups_read' },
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
    detail: { tags: ['tenancy'], operationId: 'tenancy_tenants_list' },
  })
  .put('/tenancy/tenants', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableTenant',
    response: { 200: 'Tenant' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_tenants_bulk_update' },
  })
  .post('/tenancy/tenants', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableTenant',
    response: { 201: 'Tenant' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_tenants_create' },
  })
  .delete('/tenancy/tenants', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['tenancy'], operationId: 'tenancy_tenants_bulk_delete' },
  })
  .patch('/tenancy/tenants', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableTenant',
    response: { 200: 'Tenant' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_tenants_bulk_partial_update' },
  })
  .get('/tenancy/tenants/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TenancyModel.tenancy_tenants_readParams,
    response: { 200: 'Tenant' },
    detail: { tags: ['tenancy'], operationId: 'tenancy_tenants_read' },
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
