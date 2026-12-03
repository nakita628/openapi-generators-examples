import { Hono } from 'hono'
import {
  getUserHandler,
  getUserActionsJobsHandler,
  getUserActionsRunnersHandler,
  postUserActionsRunnersRegistrationTokenHandler,
  getUserActionsRunnersRunnerIdHandler,
  deleteUserActionsRunnersRunnerIdHandler,
  patchUserActionsRunnersRunnerIdHandler,
  getUserActionsRunsHandler,
  putUserActionsSecretsSecretnameHandler,
  deleteUserActionsSecretsSecretnameHandler,
  getUserActionsVariablesHandler,
  getUserActionsVariablesVariablenameHandler,
  putUserActionsVariablesVariablenameHandler,
  postUserActionsVariablesVariablenameHandler,
  deleteUserActionsVariablesVariablenameHandler,
  getUserApplicationsOauth2Handler,
  postUserApplicationsOauth2Handler,
  getUserApplicationsOauth2IdHandler,
  deleteUserApplicationsOauth2IdHandler,
  patchUserApplicationsOauth2IdHandler,
  postUserAvatarHandler,
  deleteUserAvatarHandler,
  getUserBlocksHandler,
  getUserBlocksUsernameHandler,
  putUserBlocksUsernameHandler,
  deleteUserBlocksUsernameHandler,
  getUserEmailsHandler,
  postUserEmailsHandler,
  deleteUserEmailsHandler,
  getUserFollowersHandler,
  getUserFollowingHandler,
  getUserFollowingUsernameHandler,
  putUserFollowingUsernameHandler,
  deleteUserFollowingUsernameHandler,
  getUserGpgKeyTokenHandler,
  postUserGpgKeyVerifyHandler,
  getUserGpgKeysHandler,
  postUserGpgKeysHandler,
  getUserGpgKeysIdHandler,
  deleteUserGpgKeysIdHandler,
  getUserHooksHandler,
  postUserHooksHandler,
  getUserHooksIdHandler,
  deleteUserHooksIdHandler,
  patchUserHooksIdHandler,
  getUserKeysHandler,
  postUserKeysHandler,
  getUserKeysIdHandler,
  deleteUserKeysIdHandler,
  getUserOrgsHandler,
  getUserProjectsHandler,
  postUserProjectsHandler,
  getUserProjectsIdHandler,
  deleteUserProjectsIdHandler,
  patchUserProjectsIdHandler,
  getUserProjectsIdColumnsHandler,
  postUserProjectsIdColumnsHandler,
  postUserProjectsIdColumnsMoveHandler,
  getUserProjectsIdColumnsColumnIdHandler,
  deleteUserProjectsIdColumnsColumnIdHandler,
  patchUserProjectsIdColumnsColumnIdHandler,
  postUserProjectsIdColumnsColumnIdDefaultHandler,
  getUserProjectsIdColumnsColumnIdIssuesHandler,
  postUserProjectsIdColumnsColumnIdIssuesIssueIdHandler,
  deleteUserProjectsIdColumnsColumnIdIssuesIssueIdHandler,
  postUserProjectsIdIssuesIssueIdMoveHandler,
  getUserProjectsIdWorkflowsHandler,
  postUserProjectsIdWorkflowsHandler,
  getUserProjectsIdWorkflowsWorkflowIdHandler,
  deleteUserProjectsIdWorkflowsWorkflowIdHandler,
  patchUserProjectsIdWorkflowsWorkflowIdHandler,
  getUserReposHandler,
  postUserReposHandler,
  getUserSettingsHandler,
  patchUserSettingsHandler,
  getUserStarredHandler,
  getUserStarredOwnerRepoHandler,
  putUserStarredOwnerRepoHandler,
  deleteUserStarredOwnerRepoHandler,
  getUserStopwatchesHandler,
  getUserSubscriptionsHandler,
  getUserTeamsHandler,
  getUserTimesHandler,
} from '../routes'

export const userHandler = new Hono()
  .get(
    '/user',
    getUserHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/actions/jobs',
    getUserActionsJobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/actions/runners',
    getUserActionsRunnersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/actions/runners/registration-token',
    postUserActionsRunnersRegistrationTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/actions/runners/:runner_id',
    getUserActionsRunnersRunnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/actions/runners/:runner_id',
    deleteUserActionsRunnersRunnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/user/actions/runners/:runner_id',
    patchUserActionsRunnersRunnerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/actions/runs',
    getUserActionsRunsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/actions/secrets/:secretname',
    putUserActionsSecretsSecretnameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/actions/secrets/:secretname',
    deleteUserActionsSecretsSecretnameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/actions/variables',
    getUserActionsVariablesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/actions/variables/:variablename',
    getUserActionsVariablesVariablenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/actions/variables/:variablename',
    putUserActionsVariablesVariablenameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/actions/variables/:variablename',
    postUserActionsVariablesVariablenameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/actions/variables/:variablename',
    deleteUserActionsVariablesVariablenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/applications/oauth2',
    getUserApplicationsOauth2Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/applications/oauth2',
    postUserApplicationsOauth2Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/applications/oauth2/:id',
    getUserApplicationsOauth2IdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/applications/oauth2/:id',
    deleteUserApplicationsOauth2IdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/user/applications/oauth2/:id',
    patchUserApplicationsOauth2IdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/avatar',
    postUserAvatarHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/avatar',
    deleteUserAvatarHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/blocks',
    getUserBlocksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/blocks/:username',
    getUserBlocksUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/blocks/:username',
    putUserBlocksUsernameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/blocks/:username',
    deleteUserBlocksUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/emails',
    getUserEmailsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/emails',
    postUserEmailsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/emails',
    deleteUserEmailsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/followers',
    getUserFollowersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/following',
    getUserFollowingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/following/:username',
    getUserFollowingUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/following/:username',
    putUserFollowingUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/following/:username',
    deleteUserFollowingUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/gpg_key_token',
    getUserGpgKeyTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/gpg_key_verify',
    postUserGpgKeyVerifyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/gpg_keys',
    getUserGpgKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/gpg_keys',
    postUserGpgKeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/gpg_keys/:id',
    getUserGpgKeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/gpg_keys/:id',
    deleteUserGpgKeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/hooks',
    getUserHooksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/hooks',
    postUserHooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/hooks/:id',
    getUserHooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/hooks/:id',
    deleteUserHooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/user/hooks/:id',
    patchUserHooksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/keys',
    getUserKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/keys',
    postUserKeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/keys/:id',
    getUserKeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/keys/:id',
    deleteUserKeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/orgs',
    getUserOrgsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/projects',
    getUserProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/projects',
    postUserProjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/projects/:id',
    getUserProjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/projects/:id',
    deleteUserProjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/user/projects/:id',
    patchUserProjectsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/projects/:id/columns',
    getUserProjectsIdColumnsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/projects/:id/columns',
    postUserProjectsIdColumnsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/projects/:id/columns/move',
    postUserProjectsIdColumnsMoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/projects/:id/columns/:column_id',
    getUserProjectsIdColumnsColumnIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/projects/:id/columns/:column_id',
    deleteUserProjectsIdColumnsColumnIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/user/projects/:id/columns/:column_id',
    patchUserProjectsIdColumnsColumnIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/projects/:id/columns/:column_id/default',
    postUserProjectsIdColumnsColumnIdDefaultHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/projects/:id/columns/:column_id/issues',
    getUserProjectsIdColumnsColumnIdIssuesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/projects/:id/columns/:column_id/issues/:issue_id',
    postUserProjectsIdColumnsColumnIdIssuesIssueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/projects/:id/columns/:column_id/issues/:issue_id',
    deleteUserProjectsIdColumnsColumnIdIssuesIssueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/projects/:id/issues/:issue_id/move',
    postUserProjectsIdIssuesIssueIdMoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/projects/:id/workflows',
    getUserProjectsIdWorkflowsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/projects/:id/workflows',
    postUserProjectsIdWorkflowsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/projects/:id/workflows/:workflow_id',
    getUserProjectsIdWorkflowsWorkflowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/projects/:id/workflows/:workflow_id',
    deleteUserProjectsIdWorkflowsWorkflowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/user/projects/:id/workflows/:workflow_id',
    patchUserProjectsIdWorkflowsWorkflowIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/repos',
    getUserReposHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/repos',
    postUserReposHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/settings',
    getUserSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/user/settings',
    patchUserSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/starred',
    getUserStarredHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/starred/:owner/:repo',
    getUserStarredOwnerRepoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/starred/:owner/:repo',
    putUserStarredOwnerRepoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/starred/:owner/:repo',
    deleteUserStarredOwnerRepoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/stopwatches',
    getUserStopwatchesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/subscriptions',
    getUserSubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/teams',
    getUserTeamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/times',
    getUserTimesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
