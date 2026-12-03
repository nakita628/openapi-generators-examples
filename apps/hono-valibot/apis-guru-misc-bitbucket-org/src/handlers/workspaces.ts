import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PipelineVariableSchema, ProjectSchema } from '../components'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces',
    sValidator(
      'query',
      v.partial(
        v.object({
          role: v.picklist(['owner', 'collaborator', 'member']),
          q: v.string(),
          sort: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace',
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
    sValidator('param', v.object({ uid: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/hooks/:uid',
    sValidator('param', v.object({ uid: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/hooks/:uid',
    sValidator('param', v.object({ uid: v.string(), workspace: v.string() })),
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
    '/workspaces/:workspace/search/code',
    sValidator('param', v.object({ workspace: v.string() })),
    sValidator(
      'query',
      v.object({
        search_query: v.string(),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pagelen: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
