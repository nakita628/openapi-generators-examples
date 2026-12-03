import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  PipelineVariableSchema,
  BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema,
  ProjectSchema,
} from '../components'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces/:workspace',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/codesearch',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/hooks',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/hooks',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/hooks/:uid',
    tbValidator('param', Type.Object({ workspace: Type.String(), uid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/hooks/:uid',
    tbValidator('param', Type.Object({ workspace: Type.String(), uid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/hooks/:uid',
    tbValidator('param', Type.Object({ workspace: Type.String(), uid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/members',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/members/:member',
    tbValidator('param', Type.Object({ member: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/permissions',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ q: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/permissions/repositories',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ q: Type.Optional(Type.String()), sort: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/permissions/repositories/:repo_slug',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ q: Type.Optional(Type.String()), sort: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/identity/oidc/.well-known/openid-configuration',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/identity/oidc/keys.json',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/runners',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/pipelines-config/runners',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/runners/:runner_uuid',
    tbValidator('param', Type.Object({ workspace: Type.String(), runner_uuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/pipelines-config/runners/:runner_uuid',
    tbValidator('param', Type.Object({ workspace: Type.String(), runner_uuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/pipelines-config/runners/:runner_uuid',
    tbValidator('param', Type.Object({ workspace: Type.String(), runner_uuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/variables',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/pipelines-config/variables',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/variables/:variable_uuid',
    tbValidator('param', Type.Object({ workspace: Type.String(), variable_uuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/pipelines-config/variables/:variable_uuid',
    tbValidator('param', Type.Object({ workspace: Type.String(), variable_uuid: Type.String() })),
    tbValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/pipelines-config/variables/:variable_uuid',
    tbValidator('param', Type.Object({ workspace: Type.String(), variable_uuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/projects',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', ProjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key',
    tbValidator('param', Type.Object({ project_key: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key',
    tbValidator('param', Type.Object({ project_key: Type.String(), workspace: Type.String() })),
    tbValidator('json', ProjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key',
    tbValidator('param', Type.Object({ project_key: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/branching-model',
    tbValidator('param', Type.Object({ project_key: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/branching-model/settings',
    tbValidator('param', Type.Object({ project_key: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/branching-model/settings',
    tbValidator('param', Type.Object({ project_key: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/default-reviewers',
    tbValidator('param', Type.Object({ project_key: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/default-reviewers/:selected_user',
    tbValidator(
      'param',
      Type.Object({
        project_key: Type.String(),
        selected_user: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/default-reviewers/:selected_user',
    tbValidator(
      'param',
      Type.Object({
        project_key: Type.String(),
        selected_user: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key/default-reviewers/:selected_user',
    tbValidator(
      'param',
      Type.Object({
        project_key: Type.String(),
        selected_user: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/deploy-keys',
    tbValidator('param', Type.Object({ project_key: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/projects/:project_key/deploy-keys',
    tbValidator('param', Type.Object({ project_key: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/deploy-keys/:key_id',
    tbValidator(
      'param',
      Type.Object({ key_id: Type.String(), project_key: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key/deploy-keys/:key_id',
    tbValidator(
      'param',
      Type.Object({ key_id: Type.String(), project_key: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/permissions-config/groups',
    tbValidator('param', Type.Object({ project_key: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/permissions-config/groups/:group_slug',
    tbValidator(
      'param',
      Type.Object({
        group_slug: Type.String(),
        project_key: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/permissions-config/groups/:group_slug',
    tbValidator(
      'param',
      Type.Object({
        group_slug: Type.String(),
        project_key: Type.String(),
        workspace: Type.String(),
      }),
    ),
    tbValidator('json', BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key/permissions-config/groups/:group_slug',
    tbValidator(
      'param',
      Type.Object({
        group_slug: Type.String(),
        project_key: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/permissions-config/users',
    tbValidator('param', Type.Object({ project_key: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/permissions-config/users/:selected_user_id',
    tbValidator(
      'param',
      Type.Object({
        project_key: Type.String(),
        selected_user_id: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/permissions-config/users/:selected_user_id',
    tbValidator(
      'param',
      Type.Object({
        project_key: Type.String(),
        selected_user_id: Type.String(),
        workspace: Type.String(),
      }),
    ),
    tbValidator('json', BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key/permissions-config/users/:selected_user_id',
    tbValidator(
      'param',
      Type.Object({
        project_key: Type.String(),
        selected_user_id: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pullrequests/:selected_user',
    tbValidator('param', Type.Object({ selected_user: Type.String(), workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        state: Type.Optional(
          Type.Union([
            Type.Literal('OPEN'),
            Type.Literal('MERGED'),
            Type.Literal('DECLINED'),
            Type.Literal('SUPERSEDED'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/settings/gpg/public-key',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
