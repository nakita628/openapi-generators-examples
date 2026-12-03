import { Hono } from 'hono'
import {
  getAdminBackupsJsonHandler,
  postAdminBackupsJsonHandler,
  getAdminBackupsFilenameHandler,
  putAdminBackupsFilenameHandler,
  getAdminBadgesJsonHandler,
  postAdminBadgesJsonHandler,
  putAdminBadgesIdJsonHandler,
  deleteAdminBadgesIdJsonHandler,
  postAdminGroupsJsonHandler,
  deleteAdminGroupsIdJsonHandler,
  getAdminUsersIdJsonHandler,
  deleteAdminUsersIdJsonHandler,
  putAdminUsersIdActivateJsonHandler,
  putAdminUsersIdDeactivateJsonHandler,
  putAdminUsersIdSuspendJsonHandler,
  putAdminUsersIdSilenceJsonHandler,
  putAdminUsersIdAnonymizeJsonHandler,
  postAdminUsersIdMergeJsonHandler,
  postAdminUsersIdLogOutJsonHandler,
  getAdminUsersJsonHandler,
  getAdminUsersListFlagJsonHandler,
} from '../routes'

export const adminHandler = new Hono()
  .get(
    '/admin/backups.json',
    getAdminBackupsJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/backups.json',
    postAdminBackupsJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/backups/:filename',
    getAdminBackupsFilenameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/backups/:filename',
    putAdminBackupsFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/badges.json',
    getAdminBadgesJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/badges.json',
    postAdminBadgesJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/badges/:id.json',
    putAdminBadgesIdJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/badges/:id.json',
    deleteAdminBadgesIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/groups.json',
    postAdminGroupsJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/groups/:id.json',
    deleteAdminGroupsIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users/:id.json',
    getAdminUsersIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/users/:id.json',
    deleteAdminUsersIdJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/users/:id/activate.json',
    putAdminUsersIdActivateJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/users/:id/deactivate.json',
    putAdminUsersIdDeactivateJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/users/:id/suspend.json',
    putAdminUsersIdSuspendJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/users/:id/silence.json',
    putAdminUsersIdSilenceJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/users/:id/anonymize.json',
    putAdminUsersIdAnonymizeJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/users/:id/merge.json',
    postAdminUsersIdMergeJsonHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/users/:id/log_out.json',
    postAdminUsersIdLogOutJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users.json',
    getAdminUsersJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users/list/:flag.json',
    getAdminUsersListFlagJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
