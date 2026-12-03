import { Hono } from 'hono'
import {
  getWorkspacesHandler,
  getWorkspacesWorkspaceHandler,
  getWorkspacesWorkspaceHooksHandler,
  postWorkspacesWorkspaceHooksHandler,
  getWorkspacesWorkspaceHooksUidHandler,
  putWorkspacesWorkspaceHooksUidHandler,
  deleteWorkspacesWorkspaceHooksUidHandler,
  getWorkspacesWorkspaceMembersHandler,
  getWorkspacesWorkspaceMembersMemberHandler,
  getWorkspacesWorkspacePermissionsHandler,
  getWorkspacesWorkspacePermissionsRepositoriesHandler,
  getWorkspacesWorkspacePermissionsRepositoriesRepoSlugHandler,
  getWorkspacesWorkspacePipelinesConfigIdentityOidcWellKnownOpenidConfigurationHandler,
  getWorkspacesWorkspacePipelinesConfigIdentityOidcKeysJsonHandler,
  getWorkspacesWorkspacePipelinesConfigVariablesHandler,
  postWorkspacesWorkspacePipelinesConfigVariablesHandler,
  getWorkspacesWorkspacePipelinesConfigVariablesVariableUuidHandler,
  putWorkspacesWorkspacePipelinesConfigVariablesVariableUuidHandler,
  deleteWorkspacesWorkspacePipelinesConfigVariablesVariableUuidHandler,
  getWorkspacesWorkspaceProjectsHandler,
  postWorkspacesWorkspaceProjectsHandler,
  getWorkspacesWorkspaceProjectsProjectKeyHandler,
  putWorkspacesWorkspaceProjectsProjectKeyHandler,
  deleteWorkspacesWorkspaceProjectsProjectKeyHandler,
  getWorkspacesWorkspaceProjectsProjectKeyBranchingModelHandler,
  getWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettingsHandler,
  putWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettingsHandler,
  getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersHandler,
  getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserHandler,
  putWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserHandler,
  deleteWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserHandler,
  getWorkspacesWorkspaceProjectsProjectKeyDeployKeysHandler,
  postWorkspacesWorkspaceProjectsProjectKeyDeployKeysHandler,
  getWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyIdHandler,
  deleteWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyIdHandler,
  getWorkspacesWorkspaceSearchCodeHandler,
} from '../routes'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces',
    getWorkspacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace',
    getWorkspacesWorkspaceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace/hooks',
    getWorkspacesWorkspaceHooksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces/:workspace/hooks',
    postWorkspacesWorkspaceHooksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace/hooks/:uid',
    getWorkspacesWorkspaceHooksUidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/workspaces/:workspace/hooks/:uid',
    putWorkspacesWorkspaceHooksUidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/workspaces/:workspace/hooks/:uid',
    deleteWorkspacesWorkspaceHooksUidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace/members',
    getWorkspacesWorkspaceMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace/members/:member',
    getWorkspacesWorkspaceMembersMemberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace/permissions',
    getWorkspacesWorkspacePermissionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace/permissions/repositories',
    getWorkspacesWorkspacePermissionsRepositoriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace/permissions/repositories/:repo_slug',
    getWorkspacesWorkspacePermissionsRepositoriesRepoSlugHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace/pipelines-config/identity/oidc/.well-known/openid-configuration',
    getWorkspacesWorkspacePipelinesConfigIdentityOidcWellKnownOpenidConfigurationHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/workspaces/:workspace/pipelines-config/identity/oidc/keys.json',
    getWorkspacesWorkspacePipelinesConfigIdentityOidcKeysJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace/pipelines-config/variables',
    getWorkspacesWorkspacePipelinesConfigVariablesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces/:workspace/pipelines-config/variables',
    postWorkspacesWorkspacePipelinesConfigVariablesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace/pipelines-config/variables/:variable_uuid',
    getWorkspacesWorkspacePipelinesConfigVariablesVariableUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/workspaces/:workspace/pipelines-config/variables/:variable_uuid',
    putWorkspacesWorkspacePipelinesConfigVariablesVariableUuidHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/workspaces/:workspace/pipelines-config/variables/:variable_uuid',
    deleteWorkspacesWorkspacePipelinesConfigVariablesVariableUuidHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/workspaces/:workspace/projects',
    getWorkspacesWorkspaceProjectsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces/:workspace/projects',
    postWorkspacesWorkspaceProjectsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace/projects/:project_key',
    getWorkspacesWorkspaceProjectsProjectKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/workspaces/:workspace/projects/:project_key',
    putWorkspacesWorkspaceProjectsProjectKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key',
    deleteWorkspacesWorkspaceProjectsProjectKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/branching-model',
    getWorkspacesWorkspaceProjectsProjectKeyBranchingModelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/branching-model/settings',
    getWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettingsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/branching-model/settings',
    putWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettingsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/default-reviewers',
    getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/default-reviewers/:selected_user',
    getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/default-reviewers/:selected_user',
    putWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key/default-reviewers/:selected_user',
    deleteWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/deploy-keys',
    getWorkspacesWorkspaceProjectsProjectKeyDeployKeysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces/:workspace/projects/:project_key/deploy-keys',
    postWorkspacesWorkspaceProjectsProjectKeyDeployKeysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/deploy-keys/:key_id',
    getWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key/deploy-keys/:key_id',
    deleteWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace/search/code',
    getWorkspacesWorkspaceSearchCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
