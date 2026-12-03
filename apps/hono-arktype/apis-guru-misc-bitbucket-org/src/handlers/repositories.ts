import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ApplicationPropertySchema,
  BranchrestrictionSchema,
  CommitCommentSchema,
  CommitstatusSchema,
  DeploymentEnvironmentSchema,
  DeploymentVariableSchema,
  ExportOptionsSchema,
  IssueSchema,
  IssueChangeSchema,
  IssueCommentSchema,
  PipelineSchema,
  PipelineBuildNumberSchema,
  PipelineKnownHostSchema,
  PipelineScheduleSchema,
  PipelineSshKeyPairSchema,
  PipelineVariableSchema,
  PipelinesConfigSchema,
  PullrequestSchema,
  PullrequestCommentSchema,
  PullrequestMergeParametersSchema,
  ReportSchema,
  ReportAnnotationSchema,
  RepositorySchema,
  TagSchema,
} from '../components'

export const repositoriesHandler = new Hono()
  .get(
    '/repositories',
    sValidator(
      'query',
      type({
        'after?': 'string',
        'role?': "'admin' | 'contributor' | 'member' | 'owner'",
        'q?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'role?': "'admin' | 'contributor' | 'member' | 'owner'",
        'q?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    sValidator('json', RepositorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    sValidator('json', RepositorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    sValidator('query', type({ 'redirect_to?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branch-restrictions',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    sValidator('query', type({ 'kind?': 'string', 'pattern?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/branch-restrictions',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    sValidator('json', BranchrestrictionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branch-restrictions/:id',
    sValidator('param', type({ id: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/branch-restrictions/:id',
    sValidator('param', type({ id: 'string', repo_slug: 'string', workspace: 'string' })),
    sValidator('json', BranchrestrictionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/branch-restrictions/:id',
    sValidator('param', type({ id: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branching-model',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branching-model/settings',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/branching-model/settings',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit',
    sValidator('param', type({ commit: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/approve',
    sValidator('param', type({ commit: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/approve',
    sValidator('param', type({ commit: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments',
    sValidator('param', type({ commit: 'string', repo_slug: 'string', workspace: 'string' })),
    sValidator('query', type({ 'q?': 'string', 'sort?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments',
    sValidator('param', type({ commit: 'string', repo_slug: 'string', workspace: 'string' })),
    sValidator('json', CommitCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments/:comment_id',
    sValidator(
      'param',
      type({
        comment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        commit: 'string',
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments/:comment_id',
    sValidator(
      'param',
      type({
        comment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        commit: 'string',
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    sValidator('json', CommitCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments/:comment_id',
    sValidator(
      'param',
      type({
        comment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        commit: 'string',
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/properties/:app_key/:property_name',
    sValidator(
      'param',
      type({
        workspace: 'string',
        repo_slug: 'string',
        commit: 'string',
        app_key: 'string',
        property_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/properties/:app_key/:property_name',
    sValidator(
      'param',
      type({
        workspace: 'string',
        repo_slug: 'string',
        commit: 'string',
        app_key: 'string',
        property_name: 'string',
      }),
    ),
    sValidator('json', ApplicationPropertySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/properties/:app_key/:property_name',
    sValidator(
      'param',
      type({
        workspace: 'string',
        repo_slug: 'string',
        commit: 'string',
        app_key: 'string',
        property_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/pullrequests',
    sValidator('param', type({ workspace: 'string', repo_slug: 'string', commit: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pagelen?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports',
    sValidator('param', type({ workspace: 'string', repo_slug: 'string', commit: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', commit: 'string', reportId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', commit: 'string', reportId: 'string' }),
    ),
    sValidator('json', ReportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', commit: 'string', reportId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', commit: 'string', reportId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', commit: 'string', reportId: 'string' }),
    ),
    sValidator(
      'json',
      type(type(ReportAnnotationSchema).array()).and(type('1 <= unknown[] <= 100')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations/:annotationId',
    sValidator(
      'param',
      type({
        workspace: 'string',
        repo_slug: 'string',
        commit: 'string',
        reportId: 'string',
        annotationId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations/:annotationId',
    sValidator(
      'param',
      type({
        workspace: 'string',
        repo_slug: 'string',
        commit: 'string',
        reportId: 'string',
        annotationId: 'string',
      }),
    ),
    sValidator('json', ReportAnnotationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations/:annotationId',
    sValidator(
      'param',
      type({
        workspace: 'string',
        repo_slug: 'string',
        commit: 'string',
        reportId: 'string',
        annotationId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses',
    sValidator('param', type({ commit: 'string', repo_slug: 'string', workspace: 'string' })),
    sValidator('query', type({ 'q?': 'string', 'sort?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses/build',
    sValidator('param', type({ commit: 'string', repo_slug: 'string', workspace: 'string' })),
    sValidator('json', CommitstatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses/build/:key',
    sValidator(
      'param',
      type({ commit: 'string', key: 'string', repo_slug: 'string', workspace: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses/build/:key',
    sValidator(
      'param',
      type({ commit: 'string', key: 'string', repo_slug: 'string', workspace: 'string' }),
    ),
    sValidator('json', CommitstatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commits',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commits',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commits/:revision',
    sValidator('param', type({ repo_slug: 'string', revision: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commits/:revision',
    sValidator('param', type({ repo_slug: 'string', revision: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/components',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/components/:component_id',
    sValidator(
      'param',
      type({
        component_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/default-reviewers',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/default-reviewers/:target_username',
    sValidator(
      'param',
      type({ repo_slug: 'string', target_username: 'string', workspace: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/default-reviewers/:target_username',
    sValidator(
      'param',
      type({ repo_slug: 'string', target_username: 'string', workspace: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/default-reviewers/:target_username',
    sValidator(
      'param',
      type({ repo_slug: 'string', target_username: 'string', workspace: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deploy-keys',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/deploy-keys',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deploy-keys/:key_id',
    sValidator('param', type({ key_id: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/deploy-keys/:key_id',
    sValidator('param', type({ key_id: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/deploy-keys/:key_id',
    sValidator('param', type({ key_id: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deployments/',
    sValidator('param', type({ workspace: 'string', repo_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deployments/:deployment_uuid',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', deployment_uuid: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', environment_uuid: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', environment_uuid: 'string' }),
    ),
    sValidator('json', DeploymentVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables/:variable_uuid',
    sValidator(
      'param',
      type({
        workspace: 'string',
        repo_slug: 'string',
        environment_uuid: 'string',
        variable_uuid: 'string',
      }),
    ),
    sValidator('json', DeploymentVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables/:variable_uuid',
    sValidator(
      'param',
      type({
        workspace: 'string',
        repo_slug: 'string',
        environment_uuid: 'string',
        variable_uuid: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/diff/:spec',
    sValidator('param', type({ repo_slug: 'string', spec: 'string', workspace: 'string' })),
    sValidator(
      'query',
      type({
        'context?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'ignore_whitespace?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'binary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'renames?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'merge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'topic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/diffstat/:spec',
    sValidator('param', type({ repo_slug: 'string', spec: 'string', workspace: 'string' })),
    sValidator(
      'query',
      type({
        'ignore_whitespace?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'merge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path?': 'string',
        'renames?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'topic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/downloads',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/downloads',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/downloads/:filename',
    sValidator('param', type({ filename: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/downloads/:filename',
    sValidator('param', type({ filename: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/effective-branching-model',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/effective-default-reviewers',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/environments/',
    sValidator('param', type({ workspace: 'string', repo_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/environments/',
    sValidator('param', type({ workspace: 'string', repo_slug: 'string' })),
    sValidator('json', DeploymentEnvironmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/environments/:environment_uuid',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', environment_uuid: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/environments/:environment_uuid',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', environment_uuid: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/environments/:environment_uuid/changes/',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', environment_uuid: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/filehistory/:commit/:path',
    sValidator(
      'param',
      type({ commit: 'string', path: 'string', repo_slug: 'string', workspace: 'string' }),
    ),
    sValidator('query', type({ 'renames?': 'string', 'q?': 'string', 'sort?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/forks',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    sValidator(
      'query',
      type({
        'role?': "'admin' | 'contributor' | 'member' | 'owner'",
        'q?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/forks',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    sValidator('json', RepositorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/hooks',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/hooks',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/hooks/:uid',
    sValidator('param', type({ repo_slug: 'string', uid: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/hooks/:uid',
    sValidator('param', type({ repo_slug: 'string', uid: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/hooks/:uid',
    sValidator('param', type({ repo_slug: 'string', uid: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/issues',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/issues',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    sValidator('json', IssueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/issues/export',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    sValidator('json', ExportOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/issues/export/:repo_name-issues-:task_id.zip',
    sValidator(
      'param',
      type({ repo_name: 'string', repo_slug: 'string', task_id: 'string', workspace: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/issues/import',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/issues/import',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/issues/:issue_id',
    sValidator('param', type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/issues/:issue_id',
    sValidator('param', type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/issues/:issue_id',
    sValidator('param', type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/issues/:issue_id/attachments',
    sValidator('param', type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/issues/:issue_id/attachments',
    sValidator('param', type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/issues/:issue_id/attachments/:path',
    sValidator(
      'param',
      type({ issue_id: 'string', path: 'string', repo_slug: 'string', workspace: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/issues/:issue_id/attachments/:path',
    sValidator(
      'param',
      type({ issue_id: 'string', path: 'string', repo_slug: 'string', workspace: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/issues/:issue_id/changes',
    sValidator('param', type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })),
    sValidator('query', type({ 'q?': 'string', 'sort?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/issues/:issue_id/changes',
    sValidator('param', type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })),
    sValidator('json', IssueChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/issues/:issue_id/changes/:change_id',
    sValidator(
      'param',
      type({ change_id: 'string', issue_id: 'string', repo_slug: 'string', workspace: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/issues/:issue_id/comments',
    sValidator('param', type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })),
    sValidator('query', type({ 'q?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/issues/:issue_id/comments',
    sValidator('param', type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })),
    sValidator('json', IssueCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/issues/:issue_id/comments/:comment_id',
    sValidator(
      'param',
      type({
        comment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        issue_id: 'string',
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/issues/:issue_id/comments/:comment_id',
    sValidator(
      'param',
      type({
        comment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        issue_id: 'string',
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    sValidator('json', IssueCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/issues/:issue_id/comments/:comment_id',
    sValidator(
      'param',
      type({
        comment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        issue_id: 'string',
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/issues/:issue_id/vote',
    sValidator('param', type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/issues/:issue_id/vote',
    sValidator('param', type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/issues/:issue_id/vote',
    sValidator('param', type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/issues/:issue_id/watch',
    sValidator('param', type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/issues/:issue_id/watch',
    sValidator('param', type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/issues/:issue_id/watch',
    sValidator('param', type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-base/:revspec',
    sValidator('param', type({ repo_slug: 'string', revspec: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/milestones',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/milestones/:milestone_id',
    sValidator(
      'param',
      type({
        milestone_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/override-settings',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/override-settings',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/patch/:spec',
    sValidator('param', type({ repo_slug: 'string', spec: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/groups',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/groups/:group_slug',
    sValidator('param', type({ group_slug: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/permissions-config/groups/:group_slug',
    sValidator('param', type({ group_slug: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/permissions-config/groups/:group_slug',
    sValidator('param', type({ group_slug: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/users',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/users/:selected_user_id',
    sValidator(
      'param',
      type({ repo_slug: 'string', selected_user_id: 'string', workspace: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/permissions-config/users/:selected_user_id',
    sValidator(
      'param',
      type({ repo_slug: 'string', selected_user_id: 'string', workspace: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/permissions-config/users/:selected_user_id',
    sValidator(
      'param',
      type({ repo_slug: 'string', selected_user_id: 'string', workspace: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches',
    sValidator('param', type({ workspace: 'string', repo_slug: 'string' })),
    sValidator('query', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches/',
    sValidator('param', type({ workspace: 'string', repo_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches/:cache_uuid',
    sValidator('param', type({ workspace: 'string', repo_slug: 'string', cache_uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches/:cache_uuid/content-uri',
    sValidator('param', type({ workspace: 'string', repo_slug: 'string', cache_uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/',
    sValidator('param', type({ workspace: 'string', repo_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines/',
    sValidator('param', type({ workspace: 'string', repo_slug: 'string' })),
    sValidator('json', PipelineSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', pipeline_uuid: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', pipeline_uuid: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid',
    sValidator(
      'param',
      type({
        workspace: 'string',
        repo_slug: 'string',
        pipeline_uuid: 'string',
        step_uuid: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/log',
    sValidator(
      'param',
      type({
        workspace: 'string',
        repo_slug: 'string',
        pipeline_uuid: 'string',
        step_uuid: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/logs/:log_uuid',
    sValidator(
      'param',
      type({
        workspace: 'string',
        repo_slug: 'string',
        pipeline_uuid: 'string',
        step_uuid: 'string',
        log_uuid: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports',
    sValidator(
      'param',
      type({
        workspace: 'string',
        repo_slug: 'string',
        pipeline_uuid: 'string',
        step_uuid: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports/test_cases',
    sValidator(
      'param',
      type({
        workspace: 'string',
        repo_slug: 'string',
        pipeline_uuid: 'string',
        step_uuid: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports/test_cases/:test_case_uuid/test_case_reasons',
    sValidator(
      'param',
      type({
        workspace: 'string',
        repo_slug: 'string',
        pipeline_uuid: 'string',
        step_uuid: 'string',
        test_case_uuid: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/stopPipeline',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', pipeline_uuid: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config',
    sValidator('param', type({ workspace: 'string', repo_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config',
    sValidator('param', type({ workspace: 'string', repo_slug: 'string' })),
    sValidator('json', PipelinesConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/build_number',
    sValidator('param', type({ workspace: 'string', repo_slug: 'string' })),
    sValidator('json', PipelineBuildNumberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/',
    sValidator('param', type({ workspace: 'string', repo_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/',
    sValidator('param', type({ workspace: 'string', repo_slug: 'string' })),
    sValidator('json', PipelineScheduleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', schedule_uuid: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', schedule_uuid: 'string' }),
    ),
    sValidator('json', PipelineScheduleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', schedule_uuid: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid/executions/',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', schedule_uuid: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/key_pair',
    sValidator('param', type({ workspace: 'string', repo_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/key_pair',
    sValidator('param', type({ workspace: 'string', repo_slug: 'string' })),
    sValidator('json', PipelineSshKeyPairSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/key_pair',
    sValidator('param', type({ workspace: 'string', repo_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/',
    sValidator('param', type({ workspace: 'string', repo_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/',
    sValidator('param', type({ workspace: 'string', repo_slug: 'string' })),
    sValidator('json', PipelineKnownHostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/:known_host_uuid',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', known_host_uuid: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/:known_host_uuid',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', known_host_uuid: 'string' }),
    ),
    sValidator('json', PipelineKnownHostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/:known_host_uuid',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', known_host_uuid: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/',
    sValidator('param', type({ workspace: 'string', repo_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/',
    sValidator('param', type({ workspace: 'string', repo_slug: 'string' })),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/:variable_uuid',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', variable_uuid: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/:variable_uuid',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', variable_uuid: 'string' }),
    ),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/:variable_uuid',
    sValidator(
      'param',
      type({ workspace: 'string', repo_slug: 'string', variable_uuid: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/properties/:app_key/:property_name',
    sValidator(
      'param',
      type({
        workspace: 'string',
        repo_slug: 'string',
        app_key: 'string',
        property_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/properties/:app_key/:property_name',
    sValidator(
      'param',
      type({
        workspace: 'string',
        repo_slug: 'string',
        app_key: 'string',
        property_name: 'string',
      }),
    ),
    sValidator('json', ApplicationPropertySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/properties/:app_key/:property_name',
    sValidator(
      'param',
      type({
        workspace: 'string',
        repo_slug: 'string',
        app_key: 'string',
        property_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    sValidator('query', type({ 'state?': "'OPEN' | 'MERGED' | 'DECLINED' | 'SUPERSEDED'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    sValidator('json', PullrequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/activity',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id',
    sValidator(
      'param',
      type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id',
    sValidator(
      'param',
      type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    sValidator('json', PullrequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/activity',
    sValidator(
      'param',
      type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/approve',
    sValidator(
      'param',
      type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/approve',
    sValidator(
      'param',
      type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments',
    sValidator(
      'param',
      type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments',
    sValidator(
      'param',
      type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    sValidator('json', PullrequestCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id',
    sValidator(
      'param',
      type({
        comment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id',
    sValidator(
      'param',
      type({
        comment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    sValidator('json', PullrequestCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id',
    sValidator(
      'param',
      type({
        comment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/commits',
    sValidator(
      'param',
      type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/decline',
    sValidator(
      'param',
      type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/diff',
    sValidator(
      'param',
      type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/diffstat',
    sValidator(
      'param',
      type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/merge',
    sValidator(
      'param',
      type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'async?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', PullrequestMergeParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/merge/task-status/:task_id',
    sValidator(
      'param',
      type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        task_id: 'string',
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/patch',
    sValidator(
      'param',
      type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/request-changes',
    sValidator(
      'param',
      type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/request-changes',
    sValidator(
      'param',
      type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/statuses',
    sValidator(
      'param',
      type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      }),
    ),
    sValidator('query', type({ 'q?': 'string', 'sort?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pullrequest_id/properties/:app_key/:property_name',
    sValidator(
      'param',
      type({
        workspace: 'string',
        repo_slug: 'string',
        pullrequest_id: 'string',
        app_key: 'string',
        property_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pullrequest_id/properties/:app_key/:property_name',
    sValidator(
      'param',
      type({
        workspace: 'string',
        repo_slug: 'string',
        pullrequest_id: 'string',
        app_key: 'string',
        property_name: 'string',
      }),
    ),
    sValidator('json', ApplicationPropertySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pullrequest_id/properties/:app_key/:property_name',
    sValidator(
      'param',
      type({
        workspace: 'string',
        repo_slug: 'string',
        pullrequest_id: 'string',
        app_key: 'string',
        property_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    sValidator('query', type({ 'q?': 'string', 'sort?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/branches',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    sValidator('query', type({ 'q?': 'string', 'sort?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/refs/branches',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/branches/:name',
    sValidator('param', type({ name: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/refs/branches/:name',
    sValidator('param', type({ name: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/tags',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    sValidator('query', type({ 'q?': 'string', 'sort?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/refs/tags',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    sValidator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/tags/:name',
    sValidator('param', type({ name: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/refs/tags/:name',
    sValidator('param', type({ name: 'string', repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/src',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    sValidator('query', type({ 'format?': "'meta'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/src',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    sValidator(
      'query',
      type({
        'message?': 'string',
        'author?': 'string',
        'parents?': 'string',
        'files?': 'string',
        'branch?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/src/:commit/:path',
    sValidator(
      'param',
      type({ commit: 'string', path: 'string', repo_slug: 'string', workspace: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'format?': "'meta' | 'rendered'",
        'q?': 'string',
        'sort?': 'string',
        'max_depth?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/versions',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/versions/:version_id',
    sValidator(
      'param',
      type({
        repo_slug: 'string',
        version_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/watchers',
    sValidator('param', type({ repo_slug: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
