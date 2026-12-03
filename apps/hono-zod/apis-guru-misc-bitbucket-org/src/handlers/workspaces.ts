import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PipelineVariableSchema, ProjectSchema } from '../components'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces',
    sValidator(
      'query',
      z.object({
        role: z.enum(['owner', 'collaborator', 'member']).exactOptional(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/hooks',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/hooks',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/hooks/:uid',
    sValidator('param', z.object({ uid: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/hooks/:uid',
    sValidator('param', z.object({ uid: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/hooks/:uid',
    sValidator('param', z.object({ uid: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/members',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/members/:member',
    sValidator('param', z.object({ member: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/permissions',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ q: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/permissions/repositories',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({ q: z.string().exactOptional(), sort: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/permissions/repositories/:repo_slug',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    sValidator(
      'query',
      z.object({ q: z.string().exactOptional(), sort: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/identity/oidc/.well-known/openid-configuration',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/identity/oidc/keys.json',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/variables',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/pipelines-config/variables',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/variables/:variable_uuid',
    sValidator('param', z.object({ workspace: z.string(), variable_uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/pipelines-config/variables/:variable_uuid',
    sValidator('param', z.object({ workspace: z.string(), variable_uuid: z.string() })),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/pipelines-config/variables/:variable_uuid',
    sValidator('param', z.object({ workspace: z.string(), variable_uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/projects',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', ProjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key',
    sValidator('param', z.object({ project_key: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key',
    sValidator('param', z.object({ project_key: z.string(), workspace: z.string() })),
    sValidator('json', ProjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key',
    sValidator('param', z.object({ project_key: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/branching-model',
    sValidator('param', z.object({ project_key: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/branching-model/settings',
    sValidator('param', z.object({ project_key: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/branching-model/settings',
    sValidator('param', z.object({ project_key: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/default-reviewers',
    sValidator('param', z.object({ project_key: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/default-reviewers/:selected_user',
    sValidator(
      'param',
      z.object({ project_key: z.string(), selected_user: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/default-reviewers/:selected_user',
    sValidator(
      'param',
      z.object({ project_key: z.string(), selected_user: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key/default-reviewers/:selected_user',
    sValidator(
      'param',
      z.object({ project_key: z.string(), selected_user: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/deploy-keys',
    sValidator('param', z.object({ project_key: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/projects/:project_key/deploy-keys',
    sValidator('param', z.object({ project_key: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/deploy-keys/:key_id',
    sValidator(
      'param',
      z.object({ key_id: z.string(), project_key: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key/deploy-keys/:key_id',
    sValidator(
      'param',
      z.object({ key_id: z.string(), project_key: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/search/code',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        search_query: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pagelen: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
