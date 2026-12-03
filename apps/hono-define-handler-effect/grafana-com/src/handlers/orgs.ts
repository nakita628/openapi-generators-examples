import { Hono } from 'hono'
import {
  getOrgsOrgSlugOrIdBilledUsageHandler,
  getOrgsOrgSlugOrIdBilledUsageHistoryHandler,
  getOrgsOrgSlugInstancesHandler,
  getOrgsSlugOrIdHandler,
  getOrgsSlugOrIdCheckVisibilityHandler,
  getOrgsSlugOrIdMembersHandler,
  postOrgsSlugOrIdMembersHandler,
  getOrgsSlugOrIdMembersUsernameOrIdHandler,
  postOrgsSlugOrIdMembersUsernameOrIdHandler,
  deleteOrgsSlugOrIdMembersUsernameOrIdHandler,
  getOrgsSlugOrIdSettingsHandler,
  postOrgsSlugOrIdSettingsHandler,
} from '../routes'

export const orgsHandler = new Hono()
  .get(
    '/orgs/:orgSlugOrId/billed-usage',
    getOrgsOrgSlugOrIdBilledUsageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:orgSlugOrId/billed-usage-history',
    getOrgsOrgSlugOrIdBilledUsageHistoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:orgSlug/instances',
    getOrgsOrgSlugInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:slugOrId',
    getOrgsSlugOrIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:slugOrId/check-visibility',
    getOrgsSlugOrIdCheckVisibilityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:slugOrId/members',
    getOrgsSlugOrIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/:slugOrId/members',
    postOrgsSlugOrIdMembersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:slugOrId/members/:usernameOrId',
    getOrgsSlugOrIdMembersUsernameOrIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/:slugOrId/members/:usernameOrId',
    postOrgsSlugOrIdMembersUsernameOrIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/orgs/:slugOrId/members/:usernameOrId',
    deleteOrgsSlugOrIdMembersUsernameOrIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:slugOrId/settings',
    getOrgsSlugOrIdSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/:slugOrId/settings',
    postOrgsSlugOrIdSettingsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
