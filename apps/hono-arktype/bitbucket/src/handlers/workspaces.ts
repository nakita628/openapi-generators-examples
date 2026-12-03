import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  PipelineVariableSchema,
  BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema,
  ProjectSchema,
} from '../components'

export const workspacesHandler = new Hono()
  .get('/workspaces/:workspace', sValidator('param', type({ workspace: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/workspaces/:workspace/codesearch',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/hooks',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/hooks',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/hooks/:uid',
    sValidator('param', type({ workspace: 'string', uid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/hooks/:uid',
    sValidator('param', type({ workspace: 'string', uid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/hooks/:uid',
    sValidator('param', type({ workspace: 'string', uid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/members',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/members/:member',
    sValidator('param', type({ member: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/permissions',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ 'q?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/permissions/repositories',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ 'q?': 'string', 'sort?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/permissions/repositories/:repo_slug',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    sValidator('query', type({ 'q?': 'string', 'sort?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/identity/oidc/.well-known/openid-configuration',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/identity/oidc/keys.json',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/runners',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/pipelines-config/runners',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/runners/:runner_uuid',
    sValidator('param', type({ workspace: 'string', runner_uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/pipelines-config/runners/:runner_uuid',
    sValidator('param', type({ workspace: 'string', runner_uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/pipelines-config/runners/:runner_uuid',
    sValidator('param', type({ workspace: 'string', runner_uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/variables',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/pipelines-config/variables',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/variables/:variable_uuid',
    sValidator('param', type({ workspace: 'string', variable_uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/pipelines-config/variables/:variable_uuid',
    sValidator('param', type({ workspace: 'string', variable_uuid: 'string' })),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/pipelines-config/variables/:variable_uuid',
    sValidator('param', type({ workspace: 'string', variable_uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/projects',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', ProjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key',
    sValidator('param', type({ project_key: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key',
    sValidator('param', type({ project_key: 'string', workspace: 'string' })),
    sValidator('json', ProjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key',
    sValidator('param', type({ project_key: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/branching-model',
    sValidator('param', type({ project_key: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/branching-model/settings',
    sValidator('param', type({ project_key: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/branching-model/settings',
    sValidator('param', type({ project_key: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/default-reviewers',
    sValidator('param', type({ project_key: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/default-reviewers/:selected_user',
    sValidator(
      'param',
      type({ project_key: 'string', selected_user: 'string', workspace: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/default-reviewers/:selected_user',
    sValidator(
      'param',
      type({ project_key: 'string', selected_user: 'string', workspace: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key/default-reviewers/:selected_user',
    sValidator(
      'param',
      type({ project_key: 'string', selected_user: 'string', workspace: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/deploy-keys',
    sValidator('param', type({ project_key: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/projects/:project_key/deploy-keys',
    sValidator('param', type({ project_key: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/deploy-keys/:key_id',
    sValidator('param', type({ key_id: 'string', project_key: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key/deploy-keys/:key_id',
    sValidator('param', type({ key_id: 'string', project_key: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/permissions-config/groups',
    sValidator('param', type({ project_key: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/permissions-config/groups/:group_slug',
    sValidator('param', type({ group_slug: 'string', project_key: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/permissions-config/groups/:group_slug',
    sValidator('param', type({ group_slug: 'string', project_key: 'string', workspace: 'string' })),
    sValidator('json', BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key/permissions-config/groups/:group_slug',
    sValidator('param', type({ group_slug: 'string', project_key: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/permissions-config/users',
    sValidator('param', type({ project_key: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/permissions-config/users/:selected_user_id',
    sValidator(
      'param',
      type({ project_key: 'string', selected_user_id: 'string', workspace: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/permissions-config/users/:selected_user_id',
    sValidator(
      'param',
      type({ project_key: 'string', selected_user_id: 'string', workspace: 'string' }),
    ),
    sValidator('json', BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key/permissions-config/users/:selected_user_id',
    sValidator(
      'param',
      type({ project_key: 'string', selected_user_id: 'string', workspace: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pullrequests/:selected_user',
    sValidator('param', type({ selected_user: 'string', workspace: 'string' })),
    sValidator('query', type({ 'state?': "'OPEN' | 'MERGED' | 'DECLINED' | 'SUPERSEDED'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/settings/gpg/public-key',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
