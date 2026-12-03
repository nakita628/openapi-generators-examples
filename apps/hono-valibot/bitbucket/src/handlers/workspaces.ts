import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  PipelineVariableSchema,
  BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema,
  ProjectSchema,
} from '../components'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces/:workspace',
    sValidator('param', v.object({ workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/codesearch',
    sValidator('param', v.object({ workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/hooks',
    sValidator('param', v.object({ workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/hooks',
    sValidator('param', v.object({ workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/hooks/:uid',
    sValidator('param', v.object({ workspace: v.string(), uid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/hooks/:uid',
    sValidator('param', v.object({ workspace: v.string(), uid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/hooks/:uid',
    sValidator('param', v.object({ workspace: v.string(), uid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/members',
    sValidator('param', v.object({ workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/members/:member',
    sValidator('param', v.object({ member: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/permissions',
    sValidator('param', v.object({ workspace: v.string() })),
    sValidator('query', v.partial(v.object({ q: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/permissions/repositories',
    sValidator('param', v.object({ workspace: v.string() })),
    sValidator('query', v.partial(v.object({ q: v.string(), sort: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/permissions/repositories/:repo_slug',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    sValidator('query', v.partial(v.object({ q: v.string(), sort: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/identity/oidc/.well-known/openid-configuration',
    sValidator('param', v.object({ workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/identity/oidc/keys.json',
    sValidator('param', v.object({ workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/runners',
    sValidator('param', v.object({ workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/pipelines-config/runners',
    sValidator('param', v.object({ workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/runners/:runner_uuid',
    sValidator('param', v.object({ workspace: v.string(), runner_uuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/pipelines-config/runners/:runner_uuid',
    sValidator('param', v.object({ workspace: v.string(), runner_uuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/pipelines-config/runners/:runner_uuid',
    sValidator('param', v.object({ workspace: v.string(), runner_uuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/variables',
    sValidator('param', v.object({ workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/pipelines-config/variables',
    sValidator('param', v.object({ workspace: v.string() })),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/variables/:variable_uuid',
    sValidator('param', v.object({ workspace: v.string(), variable_uuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/pipelines-config/variables/:variable_uuid',
    sValidator('param', v.object({ workspace: v.string(), variable_uuid: v.string() })),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/pipelines-config/variables/:variable_uuid',
    sValidator('param', v.object({ workspace: v.string(), variable_uuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects',
    sValidator('param', v.object({ workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/projects',
    sValidator('param', v.object({ workspace: v.string() })),
    sValidator('json', ProjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key',
    sValidator('param', v.object({ project_key: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key',
    sValidator('param', v.object({ project_key: v.string(), workspace: v.string() })),
    sValidator('json', ProjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key',
    sValidator('param', v.object({ project_key: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/branching-model',
    sValidator('param', v.object({ project_key: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/branching-model/settings',
    sValidator('param', v.object({ project_key: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/branching-model/settings',
    sValidator('param', v.object({ project_key: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/default-reviewers',
    sValidator('param', v.object({ project_key: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/default-reviewers/:selected_user',
    sValidator(
      'param',
      v.object({ project_key: v.string(), selected_user: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/default-reviewers/:selected_user',
    sValidator(
      'param',
      v.object({ project_key: v.string(), selected_user: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key/default-reviewers/:selected_user',
    sValidator(
      'param',
      v.object({ project_key: v.string(), selected_user: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/deploy-keys',
    sValidator('param', v.object({ project_key: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/projects/:project_key/deploy-keys',
    sValidator('param', v.object({ project_key: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/deploy-keys/:key_id',
    sValidator(
      'param',
      v.object({ key_id: v.string(), project_key: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key/deploy-keys/:key_id',
    sValidator(
      'param',
      v.object({ key_id: v.string(), project_key: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/permissions-config/groups',
    sValidator('param', v.object({ project_key: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/permissions-config/groups/:group_slug',
    sValidator(
      'param',
      v.object({ group_slug: v.string(), project_key: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/permissions-config/groups/:group_slug',
    sValidator(
      'param',
      v.object({ group_slug: v.string(), project_key: v.string(), workspace: v.string() }),
    ),
    sValidator('json', BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key/permissions-config/groups/:group_slug',
    sValidator(
      'param',
      v.object({ group_slug: v.string(), project_key: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/permissions-config/users',
    sValidator('param', v.object({ project_key: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/permissions-config/users/:selected_user_id',
    sValidator(
      'param',
      v.object({ project_key: v.string(), selected_user_id: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/permissions-config/users/:selected_user_id',
    sValidator(
      'param',
      v.object({ project_key: v.string(), selected_user_id: v.string(), workspace: v.string() }),
    ),
    sValidator('json', BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key/permissions-config/users/:selected_user_id',
    sValidator(
      'param',
      v.object({ project_key: v.string(), selected_user_id: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pullrequests/:selected_user',
    sValidator('param', v.object({ selected_user: v.string(), workspace: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ state: v.picklist(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/settings/gpg/public-key',
    sValidator('param', v.object({ workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
