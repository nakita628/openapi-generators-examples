import { Hono } from 'hono'
import {
  postGroupGroupIdAuditHandler,
  getGroupGroupIdMembersHandler,
  postGroupGroupIdOrgOrgIdMembersHandler,
  getGroupGroupIdOrgsHandler,
  getGroupGroupIdRolesHandler,
  getGroupGroupIdSettingsHandler,
  putGroupGroupIdSettingsHandler,
  getGroupGroupIdTagsHandler,
  postGroupGroupIdTagsDeleteHandler,
} from '../routes'

export const groupHandler = new Hono()
  .post(
    '/group/:groupId/audit',
    postGroupGroupIdAuditHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/group/:groupId/members',
    getGroupGroupIdMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/group/:groupId/org/:orgId/members',
    postGroupGroupIdOrgOrgIdMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/group/:groupId/orgs',
    getGroupGroupIdOrgsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/group/:groupId/roles',
    getGroupGroupIdRolesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/group/:groupId/settings',
    getGroupGroupIdSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/group/:groupId/settings',
    putGroupGroupIdSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/group/:groupId/tags',
    getGroupGroupIdTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/group/:groupId/tags/delete',
    postGroupGroupIdTagsDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
