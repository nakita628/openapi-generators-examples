import { Hono } from 'hono'
import {
  getWorkspaceSlugActivitiesHandler,
  postWorkspaceSlugActivitiesHandler,
  getWorkspaceSlugActivitiesIdHandler,
  getWorkspaceSlugActivityTypesHandler,
  getWorkspaceSlugMembersHandler,
  postWorkspaceSlugMembersHandler,
  getWorkspaceSlugMembersFindHandler,
  getWorkspaceSlugMembersMemberSlugHandler,
  putWorkspaceSlugMembersMemberSlugHandler,
  deleteWorkspaceSlugMembersMemberSlugHandler,
  getWorkspaceSlugMembersMemberSlugActivitiesHandler,
  postWorkspaceSlugMembersMemberSlugActivitiesHandler,
  putWorkspaceSlugMembersMemberSlugActivitiesIdHandler,
  deleteWorkspaceSlugMembersMemberSlugActivitiesIdHandler,
  postWorkspaceSlugMembersMemberSlugIdentitiesHandler,
  deleteWorkspaceSlugMembersMemberSlugIdentitiesHandler,
  getWorkspaceSlugMembersMemberSlugNotesHandler,
  postWorkspaceSlugMembersMemberSlugNotesHandler,
  putWorkspaceSlugMembersMemberSlugNotesIdHandler,
  getWorkspaceSlugOrganizationsHandler,
  getWorkspaceSlugOrganizationsOrganizationIdHandler,
  putWorkspaceSlugOrganizationsOrganizationIdHandler,
  getWorkspaceSlugOrganizationsOrganizationIdActivitiesHandler,
  getWorkspaceSlugOrganizationsOrganizationIdMembersHandler,
  getWorkspaceSlugReportsHandler,
  getWorkspaceSlugWebhooksHandler,
  postWorkspaceSlugWebhooksHandler,
  getWorkspaceSlugWebhooksIdHandler,
  putWorkspaceSlugWebhooksIdHandler,
  deleteWorkspaceSlugWebhooksIdHandler,
} from '../routes'

export const workspaceSlugHandler = new Hono()
  .get(
    '/:workspace_slug/activities',
    getWorkspaceSlugActivitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:workspace_slug/activities',
    postWorkspaceSlugActivitiesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:workspace_slug/activities/:id',
    getWorkspaceSlugActivitiesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:workspace_slug/activity_types',
    getWorkspaceSlugActivityTypesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:workspace_slug/members',
    getWorkspaceSlugMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:workspace_slug/members',
    postWorkspaceSlugMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:workspace_slug/members/find',
    getWorkspaceSlugMembersFindHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:workspace_slug/members/:member_slug',
    getWorkspaceSlugMembersMemberSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:workspace_slug/members/:member_slug',
    putWorkspaceSlugMembersMemberSlugHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:workspace_slug/members/:member_slug',
    deleteWorkspaceSlugMembersMemberSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:workspace_slug/members/:member_slug/activities',
    getWorkspaceSlugMembersMemberSlugActivitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:workspace_slug/members/:member_slug/activities',
    postWorkspaceSlugMembersMemberSlugActivitiesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:workspace_slug/members/:member_slug/activities/:id',
    putWorkspaceSlugMembersMemberSlugActivitiesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:workspace_slug/members/:member_slug/activities/:id',
    deleteWorkspaceSlugMembersMemberSlugActivitiesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:workspace_slug/members/:member_slug/identities',
    postWorkspaceSlugMembersMemberSlugIdentitiesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:workspace_slug/members/:member_slug/identities',
    deleteWorkspaceSlugMembersMemberSlugIdentitiesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:workspace_slug/members/:member_slug/notes',
    getWorkspaceSlugMembersMemberSlugNotesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:workspace_slug/members/:member_slug/notes',
    postWorkspaceSlugMembersMemberSlugNotesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:workspace_slug/members/:member_slug/notes/:id',
    putWorkspaceSlugMembersMemberSlugNotesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:workspace_slug/organizations',
    getWorkspaceSlugOrganizationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:workspace_slug/organizations/:organization_id',
    getWorkspaceSlugOrganizationsOrganizationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:workspace_slug/organizations/:organization_id',
    putWorkspaceSlugOrganizationsOrganizationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:workspace_slug/organizations/:organization_id/activities',
    getWorkspaceSlugOrganizationsOrganizationIdActivitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:workspace_slug/organizations/:organization_id/members',
    getWorkspaceSlugOrganizationsOrganizationIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:workspace_slug/reports',
    getWorkspaceSlugReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:workspace_slug/webhooks',
    getWorkspaceSlugWebhooksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:workspace_slug/webhooks',
    postWorkspaceSlugWebhooksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:workspace_slug/webhooks/:id',
    getWorkspaceSlugWebhooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:workspace_slug/webhooks/:id',
    putWorkspaceSlugWebhooksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:workspace_slug/webhooks/:id',
    deleteWorkspaceSlugWebhooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
