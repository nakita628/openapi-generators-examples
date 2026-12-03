import { Hono } from 'hono'
import {
  getOrganizationsOrgIdGroupsHandler,
  postOrganizationsOrgIdGroupsHandler,
  getOrganizationsOrgIdGroupsGroupIdHandler,
  deleteOrganizationsOrgIdGroupsGroupIdHandler,
  postOrganizationsOrgIdUsageExportJobHandler,
  getOrganizationsOrgIdUsageExportJobUsageExportJobIdHandler,
} from '../routes'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/:org_id/groups',
    getOrganizationsOrgIdGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:org_id/groups',
    postOrganizationsOrgIdGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:org_id/groups/:group_id',
    getOrganizationsOrgIdGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:org_id/groups/:group_id',
    deleteOrganizationsOrgIdGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:org_id/usage_export_job',
    postOrganizationsOrgIdUsageExportJobHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:org_id/usage_export_job/:usage_export_job_id',
    getOrganizationsOrgIdUsageExportJobUsageExportJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
