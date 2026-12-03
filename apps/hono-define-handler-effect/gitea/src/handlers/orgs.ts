import { Hono } from 'hono'
import {
  getOrgsHandler,
  postOrgsHandler,
  getOrgsOrgHandler,
  deleteOrgsOrgHandler,
  patchOrgsOrgHandler,
  getOrgsOrgActionsJobsHandler,
  getOrgsOrgActionsRunnersHandler,
  postOrgsOrgActionsRunnersRegistrationTokenHandler,
  getOrgsOrgActionsRunnersRunnerIdHandler,
  deleteOrgsOrgActionsRunnersRunnerIdHandler,
  patchOrgsOrgActionsRunnersRunnerIdHandler,
  getOrgsOrgActionsRunsHandler,
  getOrgsOrgActionsSecretsHandler,
  putOrgsOrgActionsSecretsSecretnameHandler,
  deleteOrgsOrgActionsSecretsSecretnameHandler,
  getOrgsOrgActionsVariablesHandler,
  getOrgsOrgActionsVariablesVariablenameHandler,
  putOrgsOrgActionsVariablesVariablenameHandler,
  postOrgsOrgActionsVariablesVariablenameHandler,
  deleteOrgsOrgActionsVariablesVariablenameHandler,
  getOrgsOrgActivitiesFeedsHandler,
  postOrgsOrgAvatarHandler,
  deleteOrgsOrgAvatarHandler,
  getOrgsOrgBlocksHandler,
  getOrgsOrgBlocksUsernameHandler,
  putOrgsOrgBlocksUsernameHandler,
  deleteOrgsOrgBlocksUsernameHandler,
  getOrgsOrgHooksHandler,
  postOrgsOrgHooksHandler,
  getOrgsOrgHooksIdHandler,
  deleteOrgsOrgHooksIdHandler,
  patchOrgsOrgHooksIdHandler,
  getOrgsOrgLabelsHandler,
  postOrgsOrgLabelsHandler,
  getOrgsOrgLabelsIdHandler,
  deleteOrgsOrgLabelsIdHandler,
  patchOrgsOrgLabelsIdHandler,
  getOrgsOrgMembersHandler,
  getOrgsOrgMembersUsernameHandler,
  deleteOrgsOrgMembersUsernameHandler,
  getOrgsOrgProjectsHandler,
  postOrgsOrgProjectsHandler,
  getOrgsOrgProjectsIdHandler,
  deleteOrgsOrgProjectsIdHandler,
  patchOrgsOrgProjectsIdHandler,
  getOrgsOrgProjectsIdColumnsHandler,
  postOrgsOrgProjectsIdColumnsHandler,
  postOrgsOrgProjectsIdColumnsMoveHandler,
  getOrgsOrgProjectsIdColumnsColumnIdHandler,
  deleteOrgsOrgProjectsIdColumnsColumnIdHandler,
  patchOrgsOrgProjectsIdColumnsColumnIdHandler,
  postOrgsOrgProjectsIdColumnsColumnIdDefaultHandler,
  getOrgsOrgProjectsIdColumnsColumnIdIssuesHandler,
  postOrgsOrgProjectsIdColumnsColumnIdIssuesIssueIdHandler,
  deleteOrgsOrgProjectsIdColumnsColumnIdIssuesIssueIdHandler,
  postOrgsOrgProjectsIdIssuesIssueIdMoveHandler,
  getOrgsOrgProjectsIdWorkflowsHandler,
  postOrgsOrgProjectsIdWorkflowsHandler,
  getOrgsOrgProjectsIdWorkflowsWorkflowIdHandler,
  deleteOrgsOrgProjectsIdWorkflowsWorkflowIdHandler,
  patchOrgsOrgProjectsIdWorkflowsWorkflowIdHandler,
  getOrgsOrgPublicMembersHandler,
  getOrgsOrgPublicMembersUsernameHandler,
  putOrgsOrgPublicMembersUsernameHandler,
  deleteOrgsOrgPublicMembersUsernameHandler,
  postOrgsOrgRenameHandler,
  getOrgsOrgReposHandler,
  postOrgsOrgReposHandler,
  deleteOrgsOrgReposHandler,
  getOrgsOrgTeamsHandler,
  postOrgsOrgTeamsHandler,
  getOrgsOrgTeamsSearchHandler,
} from '../routes'

export const orgsHandler = new Hono()
  .get(
    '/orgs',
    getOrgsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs',
    postOrgsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org',
    getOrgsOrgHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/orgs/:org',
    deleteOrgsOrgHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/orgs/:org',
    patchOrgsOrgHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/actions/jobs',
    getOrgsOrgActionsJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/actions/runners',
    getOrgsOrgActionsRunnersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/:org/actions/runners/registration-token',
    postOrgsOrgActionsRunnersRegistrationTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/actions/runners/:runner_id',
    getOrgsOrgActionsRunnersRunnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/orgs/:org/actions/runners/:runner_id',
    deleteOrgsOrgActionsRunnersRunnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/orgs/:org/actions/runners/:runner_id',
    patchOrgsOrgActionsRunnersRunnerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/actions/runs',
    getOrgsOrgActionsRunsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/actions/secrets',
    getOrgsOrgActionsSecretsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/orgs/:org/actions/secrets/:secretname',
    putOrgsOrgActionsSecretsSecretnameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/orgs/:org/actions/secrets/:secretname',
    deleteOrgsOrgActionsSecretsSecretnameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/actions/variables',
    getOrgsOrgActionsVariablesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/actions/variables/:variablename',
    getOrgsOrgActionsVariablesVariablenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/orgs/:org/actions/variables/:variablename',
    putOrgsOrgActionsVariablesVariablenameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/:org/actions/variables/:variablename',
    postOrgsOrgActionsVariablesVariablenameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/orgs/:org/actions/variables/:variablename',
    deleteOrgsOrgActionsVariablesVariablenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/activities/feeds',
    getOrgsOrgActivitiesFeedsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/:org/avatar',
    postOrgsOrgAvatarHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/orgs/:org/avatar',
    deleteOrgsOrgAvatarHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/blocks',
    getOrgsOrgBlocksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/blocks/:username',
    getOrgsOrgBlocksUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/orgs/:org/blocks/:username',
    putOrgsOrgBlocksUsernameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/orgs/:org/blocks/:username',
    deleteOrgsOrgBlocksUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/hooks',
    getOrgsOrgHooksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/:org/hooks',
    postOrgsOrgHooksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/hooks/:id',
    getOrgsOrgHooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/orgs/:org/hooks/:id',
    deleteOrgsOrgHooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/orgs/:org/hooks/:id',
    patchOrgsOrgHooksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/labels',
    getOrgsOrgLabelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/:org/labels',
    postOrgsOrgLabelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/labels/:id',
    getOrgsOrgLabelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/orgs/:org/labels/:id',
    deleteOrgsOrgLabelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/orgs/:org/labels/:id',
    patchOrgsOrgLabelsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/members',
    getOrgsOrgMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/members/:username',
    getOrgsOrgMembersUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/orgs/:org/members/:username',
    deleteOrgsOrgMembersUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/projects',
    getOrgsOrgProjectsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/:org/projects',
    postOrgsOrgProjectsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/projects/:id',
    getOrgsOrgProjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/orgs/:org/projects/:id',
    deleteOrgsOrgProjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/orgs/:org/projects/:id',
    patchOrgsOrgProjectsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/projects/:id/columns',
    getOrgsOrgProjectsIdColumnsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/:org/projects/:id/columns',
    postOrgsOrgProjectsIdColumnsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/:org/projects/:id/columns/move',
    postOrgsOrgProjectsIdColumnsMoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/projects/:id/columns/:column_id',
    getOrgsOrgProjectsIdColumnsColumnIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/orgs/:org/projects/:id/columns/:column_id',
    deleteOrgsOrgProjectsIdColumnsColumnIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/orgs/:org/projects/:id/columns/:column_id',
    patchOrgsOrgProjectsIdColumnsColumnIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/:org/projects/:id/columns/:column_id/default',
    postOrgsOrgProjectsIdColumnsColumnIdDefaultHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/projects/:id/columns/:column_id/issues',
    getOrgsOrgProjectsIdColumnsColumnIdIssuesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/:org/projects/:id/columns/:column_id/issues/:issue_id',
    postOrgsOrgProjectsIdColumnsColumnIdIssuesIssueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/orgs/:org/projects/:id/columns/:column_id/issues/:issue_id',
    deleteOrgsOrgProjectsIdColumnsColumnIdIssuesIssueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/:org/projects/:id/issues/:issue_id/move',
    postOrgsOrgProjectsIdIssuesIssueIdMoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/projects/:id/workflows',
    getOrgsOrgProjectsIdWorkflowsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/:org/projects/:id/workflows',
    postOrgsOrgProjectsIdWorkflowsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/projects/:id/workflows/:workflow_id',
    getOrgsOrgProjectsIdWorkflowsWorkflowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/orgs/:org/projects/:id/workflows/:workflow_id',
    deleteOrgsOrgProjectsIdWorkflowsWorkflowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/orgs/:org/projects/:id/workflows/:workflow_id',
    patchOrgsOrgProjectsIdWorkflowsWorkflowIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/public_members',
    getOrgsOrgPublicMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/public_members/:username',
    getOrgsOrgPublicMembersUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/orgs/:org/public_members/:username',
    putOrgsOrgPublicMembersUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/orgs/:org/public_members/:username',
    deleteOrgsOrgPublicMembersUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/:org/rename',
    postOrgsOrgRenameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/repos',
    getOrgsOrgReposHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/:org/repos',
    postOrgsOrgReposHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/orgs/:org/repos',
    deleteOrgsOrgReposHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/teams',
    getOrgsOrgTeamsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/:org/teams',
    postOrgsOrgTeamsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:org/teams/search',
    getOrgsOrgTeamsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
