import { Hono } from 'hono'
import {
  getAdminActionsJobsHandler,
  getAdminActionsRunnersHandler,
  postAdminActionsRunnersRegistrationTokenHandler,
  getAdminActionsRunnersRunnerIdHandler,
  deleteAdminActionsRunnersRunnerIdHandler,
  patchAdminActionsRunnersRunnerIdHandler,
  getAdminActionsRunsHandler,
  getAdminActionsVariablesHandler,
  getAdminActionsVariablesVariablenameHandler,
  putAdminActionsVariablesVariablenameHandler,
  postAdminActionsVariablesVariablenameHandler,
  deleteAdminActionsVariablesVariablenameHandler,
  getAdminCronHandler,
  postAdminCronTaskHandler,
  getAdminEmailsHandler,
  getAdminEmailsSearchHandler,
  getAdminHooksHandler,
  postAdminHooksHandler,
  getAdminHooksIdHandler,
  deleteAdminHooksIdHandler,
  patchAdminHooksIdHandler,
  getAdminOrgsHandler,
  getAdminPackagesHandler,
  getAdminUsersHandler,
  postAdminUsersHandler,
  deleteAdminUsersUsernameHandler,
  patchAdminUsersUsernameHandler,
  getAdminUsersUsernameBadgesHandler,
  postAdminUsersUsernameBadgesHandler,
  deleteAdminUsersUsernameBadgesHandler,
  postAdminUsersUsernameKeysHandler,
  deleteAdminUsersUsernameKeysIdHandler,
  postAdminUsersUsernameOrgsHandler,
  postAdminUsersUsernameRenameHandler,
  postAdminUsersUsernameReposHandler,
} from '../routes'

export const adminHandler = new Hono()
  .get(
    '/admin/actions/jobs',
    getAdminActionsJobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/actions/runners',
    getAdminActionsRunnersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/actions/runners/registration-token',
    postAdminActionsRunnersRegistrationTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/actions/runners/:runner_id',
    getAdminActionsRunnersRunnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/actions/runners/:runner_id',
    deleteAdminActionsRunnersRunnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/admin/actions/runners/:runner_id',
    patchAdminActionsRunnersRunnerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/actions/runs',
    getAdminActionsRunsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/actions/variables',
    getAdminActionsVariablesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/actions/variables/:variablename',
    getAdminActionsVariablesVariablenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/actions/variables/:variablename',
    putAdminActionsVariablesVariablenameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/actions/variables/:variablename',
    postAdminActionsVariablesVariablenameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/actions/variables/:variablename',
    deleteAdminActionsVariablesVariablenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/cron',
    getAdminCronHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/cron/:task',
    postAdminCronTaskHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/emails',
    getAdminEmailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/emails/search',
    getAdminEmailsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/hooks',
    getAdminHooksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/hooks',
    postAdminHooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/hooks/:id',
    getAdminHooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/hooks/:id',
    deleteAdminHooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/admin/hooks/:id',
    patchAdminHooksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/orgs',
    getAdminOrgsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/packages',
    getAdminPackagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users',
    getAdminUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/users',
    postAdminUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/users/:username',
    deleteAdminUsersUsernameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/admin/users/:username',
    patchAdminUsersUsernameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users/:username/badges',
    getAdminUsersUsernameBadgesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/users/:username/badges',
    postAdminUsersUsernameBadgesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/users/:username/badges',
    deleteAdminUsersUsernameBadgesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/users/:username/keys',
    postAdminUsersUsernameKeysHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/users/:username/keys/:id',
    deleteAdminUsersUsernameKeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/users/:username/orgs',
    postAdminUsersUsernameOrgsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/users/:username/rename',
    postAdminUsersUsernameRenameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/users/:username/repos',
    postAdminUsersUsernameReposHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
