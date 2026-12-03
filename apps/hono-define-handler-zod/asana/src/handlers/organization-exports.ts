import { Hono } from 'hono'
import {
  postOrganizationExportsHandler,
  getOrganizationExportsOrganizationExportGidHandler,
} from '../routes'

export const organizationExportsHandler = new Hono()
  .post(
    '/organization_exports',
    postOrganizationExportsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization_exports/:organization_export_gid',
    getOrganizationExportsOrganizationExportGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
