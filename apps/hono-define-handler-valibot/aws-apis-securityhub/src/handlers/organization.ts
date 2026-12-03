import { Hono } from 'hono'
import {
  getOrganizationConfigurationHandler,
  postOrganizationConfigurationHandler,
  postOrganizationAdminDisableHandler,
  postOrganizationAdminEnableHandler,
  getOrganizationAdminHandler,
} from '../routes'

export const organizationHandler = new Hono()
  .get(
    '/organization/configuration',
    getOrganizationConfigurationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/configuration',
    postOrganizationConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/admin/disable',
    postOrganizationAdminDisableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/admin/enable',
    postOrganizationAdminEnableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/admin',
    getOrganizationAdminHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
