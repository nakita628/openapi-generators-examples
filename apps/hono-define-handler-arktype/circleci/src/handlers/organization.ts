import { Hono } from 'hono'
import {
  postOrganizationHandler,
  getOrganizationOrgSlugOrIdHandler,
  deleteOrganizationOrgSlugOrIdHandler,
  postOrganizationOrgSlugOrIdProjectHandler,
  getOrganizationOrgSlugOrIdUrlOrbAllowListHandler,
  postOrganizationOrgSlugOrIdUrlOrbAllowListHandler,
  deleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryIdHandler,
} from '../routes'

export const organizationHandler = new Hono()
  .post(
    '/organization',
    postOrganizationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:org-slug-or-id',
    getOrganizationOrgSlugOrIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organization/:org-slug-or-id',
    deleteOrganizationOrgSlugOrIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:org-slug-or-id/project',
    postOrganizationOrgSlugOrIdProjectHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:org-slug-or-id/url-orb-allow-list',
    getOrganizationOrgSlugOrIdUrlOrbAllowListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:org-slug-or-id/url-orb-allow-list',
    postOrganizationOrgSlugOrIdUrlOrbAllowListHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organization/:org-slug-or-id/url-orb-allow-list/:allow-list-entry-id',
    deleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
