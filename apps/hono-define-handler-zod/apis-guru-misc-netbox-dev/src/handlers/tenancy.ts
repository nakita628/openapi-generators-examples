import { Hono } from 'hono'
import {
  getTenancyContactAssignmentsIndexHandler,
  putTenancyContactAssignmentsIndexHandler,
  postTenancyContactAssignmentsIndexHandler,
  deleteTenancyContactAssignmentsIndexHandler,
  patchTenancyContactAssignmentsIndexHandler,
  getTenancyContactAssignmentsIdIndexHandler,
  putTenancyContactAssignmentsIdIndexHandler,
  deleteTenancyContactAssignmentsIdIndexHandler,
  patchTenancyContactAssignmentsIdIndexHandler,
  getTenancyContactGroupsIndexHandler,
  putTenancyContactGroupsIndexHandler,
  postTenancyContactGroupsIndexHandler,
  deleteTenancyContactGroupsIndexHandler,
  patchTenancyContactGroupsIndexHandler,
  getTenancyContactGroupsIdIndexHandler,
  putTenancyContactGroupsIdIndexHandler,
  deleteTenancyContactGroupsIdIndexHandler,
  patchTenancyContactGroupsIdIndexHandler,
  getTenancyContactRolesIndexHandler,
  putTenancyContactRolesIndexHandler,
  postTenancyContactRolesIndexHandler,
  deleteTenancyContactRolesIndexHandler,
  patchTenancyContactRolesIndexHandler,
  getTenancyContactRolesIdIndexHandler,
  putTenancyContactRolesIdIndexHandler,
  deleteTenancyContactRolesIdIndexHandler,
  patchTenancyContactRolesIdIndexHandler,
  getTenancyContactsIndexHandler,
  putTenancyContactsIndexHandler,
  postTenancyContactsIndexHandler,
  deleteTenancyContactsIndexHandler,
  patchTenancyContactsIndexHandler,
  getTenancyContactsIdIndexHandler,
  putTenancyContactsIdIndexHandler,
  deleteTenancyContactsIdIndexHandler,
  patchTenancyContactsIdIndexHandler,
  getTenancyTenantGroupsIndexHandler,
  putTenancyTenantGroupsIndexHandler,
  postTenancyTenantGroupsIndexHandler,
  deleteTenancyTenantGroupsIndexHandler,
  patchTenancyTenantGroupsIndexHandler,
  getTenancyTenantGroupsIdIndexHandler,
  putTenancyTenantGroupsIdIndexHandler,
  deleteTenancyTenantGroupsIdIndexHandler,
  patchTenancyTenantGroupsIdIndexHandler,
  getTenancyTenantsIndexHandler,
  putTenancyTenantsIndexHandler,
  postTenancyTenantsIndexHandler,
  deleteTenancyTenantsIndexHandler,
  patchTenancyTenantsIndexHandler,
  getTenancyTenantsIdIndexHandler,
  putTenancyTenantsIdIndexHandler,
  deleteTenancyTenantsIdIndexHandler,
  patchTenancyTenantsIdIndexHandler,
} from '../routes'

export const tenancyHandler = new Hono()
  .get(
    '/tenancy/contact-assignments/',
    getTenancyContactAssignmentsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tenancy/contact-assignments/',
    putTenancyContactAssignmentsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tenancy/contact-assignments/',
    postTenancyContactAssignmentsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tenancy/contact-assignments/',
    deleteTenancyContactAssignmentsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tenancy/contact-assignments/',
    patchTenancyContactAssignmentsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tenancy/contact-assignments/:id/',
    getTenancyContactAssignmentsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tenancy/contact-assignments/:id/',
    putTenancyContactAssignmentsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tenancy/contact-assignments/:id/',
    deleteTenancyContactAssignmentsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tenancy/contact-assignments/:id/',
    patchTenancyContactAssignmentsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tenancy/contact-groups/',
    getTenancyContactGroupsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tenancy/contact-groups/',
    putTenancyContactGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tenancy/contact-groups/',
    postTenancyContactGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tenancy/contact-groups/',
    deleteTenancyContactGroupsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tenancy/contact-groups/',
    patchTenancyContactGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tenancy/contact-groups/:id/',
    getTenancyContactGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tenancy/contact-groups/:id/',
    putTenancyContactGroupsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tenancy/contact-groups/:id/',
    deleteTenancyContactGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tenancy/contact-groups/:id/',
    patchTenancyContactGroupsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tenancy/contact-roles/',
    getTenancyContactRolesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tenancy/contact-roles/',
    putTenancyContactRolesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tenancy/contact-roles/',
    postTenancyContactRolesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tenancy/contact-roles/',
    deleteTenancyContactRolesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tenancy/contact-roles/',
    patchTenancyContactRolesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tenancy/contact-roles/:id/',
    getTenancyContactRolesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tenancy/contact-roles/:id/',
    putTenancyContactRolesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tenancy/contact-roles/:id/',
    deleteTenancyContactRolesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tenancy/contact-roles/:id/',
    patchTenancyContactRolesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tenancy/contacts/',
    getTenancyContactsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tenancy/contacts/',
    putTenancyContactsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tenancy/contacts/',
    postTenancyContactsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tenancy/contacts/',
    deleteTenancyContactsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tenancy/contacts/',
    patchTenancyContactsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tenancy/contacts/:id/',
    getTenancyContactsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tenancy/contacts/:id/',
    putTenancyContactsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tenancy/contacts/:id/',
    deleteTenancyContactsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tenancy/contacts/:id/',
    patchTenancyContactsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tenancy/tenant-groups/',
    getTenancyTenantGroupsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tenancy/tenant-groups/',
    putTenancyTenantGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tenancy/tenant-groups/',
    postTenancyTenantGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tenancy/tenant-groups/',
    deleteTenancyTenantGroupsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tenancy/tenant-groups/',
    patchTenancyTenantGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/tenancy/tenants/',
    putTenancyTenantsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tenancy/tenants/',
    postTenancyTenantsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tenancy/tenants/',
    deleteTenancyTenantsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tenancy/tenants/',
    patchTenancyTenantsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
