import { Hono } from 'hono'
import {
  postAdminUsersAddHandler,
  putAdminUsersEditUserIdHandler,
  deleteAdminUsersDeleteUserIdHandler,
  getAdminUsersHandler,
  getAdminUsersViewUserIdHandler,
  postAdminOrganisationsAddHandler,
  putAdminOrganisationsEditOrganisationIdHandler,
  deleteAdminOrganisationsDeleteOrganisationIdHandler,
  postAdminLogsHandler,
} from '../routes'

export const adminHandler = new Hono()
  .post(
    '/admin/users/add',
    postAdminUsersAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/users/edit/:userId',
    putAdminUsersEditUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/users/delete/:userId',
    deleteAdminUsersDeleteUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users',
    getAdminUsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users/view/:userId',
    getAdminUsersViewUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/organisations/add',
    postAdminOrganisationsAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/organisations/edit/:organisationId',
    putAdminOrganisationsEditOrganisationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/organisations/delete/:organisationId',
    deleteAdminOrganisationsDeleteOrganisationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/logs',
    postAdminLogsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
