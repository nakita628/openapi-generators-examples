import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ApplicationPropertySchema,
  DeploymentEnvironmentSchema,
  DeploymentVariableSchema,
  ReportSchema,
  ReportAnnotationSchema,
  PipelinesConfigSchema,
  PipelineSchema,
  PipelineKnownHostSchema,
  PipelineSshKeyPairSchema,
  PipelineSchedulePostRequestBodySchema,
  PipelineSchedulePutRequestBodySchema,
  PipelineBuildNumberSchema,
  PipelineVariableSchema,
  BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema,
  PullrequestTaskCreateSchema,
  PullrequestTaskUpdateSchema,
  RepositorySchema,
  CommitstatusSchema,
  PullrequestMergeParametersSchema,
  PullrequestSchema,
  BranchrestrictionSchema,
  PullrequestCommentSchema,
  CommitCommentSchema,
  TagSchema,
} from '../components'

export const repositoriesHandler = new Hono()
  .get(
    '/repositories/:workspace',
    sValidator('param', v.object({ workspace: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          role: v.picklist(['admin', 'contributor', 'member', 'owner']),
          q: v.string(),
          sort: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    sValidator('json', RepositorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    sValidator('json', RepositorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    sValidator('query', v.partial(v.object({ redirect_to: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branch-restrictions',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    sValidator('query', v.partial(v.object({ kind: v.string(), pattern: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/branch-restrictions',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    sValidator('json', BranchrestrictionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branch-restrictions/:id',
    sValidator('param', v.object({ id: v.string(), repo_slug: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/branch-restrictions/:id',
    sValidator('param', v.object({ id: v.string(), repo_slug: v.string(), workspace: v.string() })),
    sValidator('json', BranchrestrictionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/branch-restrictions/:id',
    sValidator('param', v.object({ id: v.string(), repo_slug: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branching-model',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branching-model/settings',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/branching-model/settings',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit',
    sValidator(
      'param',
      v.object({ commit: v.string(), repo_slug: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/approve',
    sValidator(
      'param',
      v.object({ commit: v.string(), repo_slug: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/approve',
    sValidator(
      'param',
      v.object({ commit: v.string(), repo_slug: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments',
    sValidator(
      'param',
      v.object({ commit: v.string(), repo_slug: v.string(), workspace: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ q: v.string(), sort: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments',
    sValidator(
      'param',
      v.object({ commit: v.string(), repo_slug: v.string(), workspace: v.string() }),
    ),
    sValidator('json', CommitCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments/:comment_id',
    sValidator(
      'param',
      v.object({
        comment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        commit: v.string(),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments/:comment_id',
    sValidator(
      'param',
      v.object({
        comment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        commit: v.string(),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    sValidator('json', CommitCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments/:comment_id',
    sValidator(
      'param',
      v.object({
        comment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        commit: v.string(),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/properties/:app_key/:property_name',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        commit: v.string(),
        app_key: v.string(),
        property_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/properties/:app_key/:property_name',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        commit: v.string(),
        app_key: v.string(),
        property_name: v.string(),
      }),
    ),
    sValidator('json', ApplicationPropertySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/properties/:app_key/:property_name',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        commit: v.string(),
        app_key: v.string(),
        property_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/pullrequests',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), commit: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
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
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), commit: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        commit: v.string(),
        reportId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        commit: v.string(),
        reportId: v.string(),
      }),
    ),
    sValidator('json', ReportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        commit: v.string(),
        reportId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        commit: v.string(),
        reportId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        commit: v.string(),
        reportId: v.string(),
      }),
    ),
    sValidator('json', v.pipe(v.array(ReportAnnotationSchema), v.minLength(1), v.maxLength(100))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations/:annotationId',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        commit: v.string(),
        reportId: v.string(),
        annotationId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations/:annotationId',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        commit: v.string(),
        reportId: v.string(),
        annotationId: v.string(),
      }),
    ),
    sValidator('json', ReportAnnotationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations/:annotationId',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        commit: v.string(),
        reportId: v.string(),
        annotationId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses',
    sValidator(
      'param',
      v.object({ commit: v.string(), repo_slug: v.string(), workspace: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ refname: v.string(), q: v.string(), sort: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses/build',
    sValidator(
      'param',
      v.object({ commit: v.string(), repo_slug: v.string(), workspace: v.string() }),
    ),
    sValidator('json', CommitstatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses/build/:key',
    sValidator(
      'param',
      v.object({
        commit: v.string(),
        key: v.string(),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses/build/:key',
    sValidator(
      'param',
      v.object({
        commit: v.string(),
        key: v.string(),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    sValidator('json', CommitstatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commits',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commits',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commits/:revision',
    sValidator(
      'param',
      v.object({ repo_slug: v.string(), revision: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commits/:revision',
    sValidator(
      'param',
      v.object({ repo_slug: v.string(), revision: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/default-reviewers',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/default-reviewers/:target_username',
    sValidator(
      'param',
      v.object({ repo_slug: v.string(), target_username: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/default-reviewers/:target_username',
    sValidator(
      'param',
      v.object({ repo_slug: v.string(), target_username: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/default-reviewers/:target_username',
    sValidator(
      'param',
      v.object({ repo_slug: v.string(), target_username: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deploy-keys',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/deploy-keys',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deploy-keys/:key_id',
    sValidator(
      'param',
      v.object({ key_id: v.string(), repo_slug: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/deploy-keys/:key_id',
    sValidator(
      'param',
      v.object({ key_id: v.string(), repo_slug: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/deploy-keys/:key_id',
    sValidator(
      'param',
      v.object({ key_id: v.string(), repo_slug: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deployments',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deployments/:deployment_uuid',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), deployment_uuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), environment_uuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), environment_uuid: v.string() }),
    ),
    sValidator('json', DeploymentVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables/:variable_uuid',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        environment_uuid: v.string(),
        variable_uuid: v.string(),
      }),
    ),
    sValidator('json', DeploymentVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables/:variable_uuid',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        environment_uuid: v.string(),
        variable_uuid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/diff/:spec',
    sValidator(
      'param',
      v.object({ repo_slug: v.string(), spec: v.string(), workspace: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          context: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          path: v.string(),
          ignore_whitespace: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          binary: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          renames: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          merge: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          topic: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/diffstat/:spec',
    sValidator(
      'param',
      v.object({ repo_slug: v.string(), spec: v.string(), workspace: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          ignore_whitespace: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          merge: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          path: v.string(),
          renames: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          topic: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/downloads',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/downloads',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/downloads/:filename',
    sValidator(
      'param',
      v.object({ filename: v.string(), repo_slug: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/downloads/:filename',
    sValidator(
      'param',
      v.object({ filename: v.string(), repo_slug: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/effective-branching-model',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/effective-default-reviewers',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/environments',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/environments',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    sValidator('json', DeploymentEnvironmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/environments/:environment_uuid',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), environment_uuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/environments/:environment_uuid',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), environment_uuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/environments/:environment_uuid/changes',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), environment_uuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/file-conflicts/:spec',
    sValidator(
      'param',
      v.object({ repo_slug: v.string(), spec: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/filehistory/:commit/:path',
    sValidator(
      'param',
      v.object({
        commit: v.string(),
        path: v.string(),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ renames: v.string(), q: v.string(), sort: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/forks',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          role: v.picklist(['admin', 'contributor', 'member', 'owner']),
          q: v.string(),
          sort: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/forks',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    sValidator('json', RepositorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/hooks',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/hooks',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/hooks/:uid',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), uid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/hooks/:uid',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), uid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/hooks/:uid',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), uid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-base/:revspec',
    sValidator(
      'param',
      v.object({ repo_slug: v.string(), revspec: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    sValidator(
      'query',
      v.object({
        target_branch: v.optional(v.string()),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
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
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        merge_queue_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid/queue',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        merge_queue_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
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
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid/queue/:pullrequest_id',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        merge_queue_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        pullrequest_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid/queue/:pullrequest_id',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        merge_queue_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        pullrequest_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/override-settings',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/override-settings',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/patch/:spec',
    sValidator(
      'param',
      v.object({ repo_slug: v.string(), spec: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/groups',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/groups/:group_slug',
    sValidator(
      'param',
      v.object({ group_slug: v.string(), repo_slug: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/permissions-config/groups/:group_slug',
    sValidator(
      'param',
      v.object({ group_slug: v.string(), repo_slug: v.string(), workspace: v.string() }),
    ),
    sValidator('json', BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/permissions-config/groups/:group_slug',
    sValidator(
      'param',
      v.object({ group_slug: v.string(), repo_slug: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/users',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/users/:selected_user_id',
    sValidator(
      'param',
      v.object({ repo_slug: v.string(), selected_user_id: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/permissions-config/users/:selected_user_id',
    sValidator(
      'param',
      v.object({ repo_slug: v.string(), selected_user_id: v.string(), workspace: v.string() }),
    ),
    sValidator('json', BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/permissions-config/users/:selected_user_id',
    sValidator(
      'param',
      v.object({ repo_slug: v.string(), selected_user_id: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    sValidator(
      'query',
      v.object({
        'creator.uuid': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        'target.ref_type': v.optional(v.picklist(['BRANCH', 'TAG', 'ANNOTATED_TAG'])),
        'target.ref_name': v.optional(v.string()),
        'target.branch': v.optional(v.string()),
        'target.commit.hash': v.optional(v.string()),
        'target.selector.pattern': v.optional(v.string()),
        'target.selector.type': v.optional(
          v.picklist(['BRANCH', 'TAG', 'CUSTOM', 'PULLREQUESTS', 'DEFAULT']),
        ),
        created_on: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        trigger_type: v.optional(v.picklist(['PUSH', 'MANUAL', 'SCHEDULED', 'PARENT_STEP'])),
        status: v.optional(
          v.picklist([
            'PARSING',
            'PENDING',
            'PAUSED',
            'HALTED',
            'BUILDING',
            'ERROR',
            'PASSED',
            'FAILED',
            'STOPPED',
            'UNKNOWN',
          ]),
        ),
        sort: v.optional(v.picklist(['creator.uuid', 'created_on', 'run_creation_date'])),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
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
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    sValidator(
      'query',
      v.object({
        merge_defaults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        target_branch_to_create: v.optional(v.string()),
      }),
    ),
    sValidator('json', PipelineSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    sValidator('query', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches/:cache_uuid',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), cache_uuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches/:cache_uuid/content-uri',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), cache_uuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners/:runner_uuid',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), runner_uuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners/:runner_uuid',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), runner_uuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners/:runner_uuid',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), runner_uuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), pipeline_uuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), pipeline_uuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        pipeline_uuid: v.string(),
        step_uuid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/log',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        pipeline_uuid: v.string(),
        step_uuid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/logs/:log_uuid',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        pipeline_uuid: v.string(),
        step_uuid: v.string(),
        log_uuid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        pipeline_uuid: v.string(),
        step_uuid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports/test_cases',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        pipeline_uuid: v.string(),
        step_uuid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports/test_cases/:test_case_uuid/test_case_reasons',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        pipeline_uuid: v.string(),
        step_uuid: v.string(),
        test_case_uuid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/stopPipeline',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), pipeline_uuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    sValidator('json', PipelinesConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/build_number',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    sValidator('json', PipelineBuildNumberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    sValidator('json', PipelineSchedulePostRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), schedule_uuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), schedule_uuid: v.string() }),
    ),
    sValidator('json', PipelineSchedulePutRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), schedule_uuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid/executions',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), schedule_uuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/key_pair',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/key_pair',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    sValidator('json', PipelineSshKeyPairSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/key_pair',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    sValidator('json', PipelineKnownHostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/:known_host_uuid',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), known_host_uuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/:known_host_uuid',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), known_host_uuid: v.string() }),
    ),
    sValidator('json', PipelineKnownHostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/:known_host_uuid',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), known_host_uuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables',
    sValidator('param', v.object({ workspace: v.string(), repo_slug: v.string() })),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/:variable_uuid',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), variable_uuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/:variable_uuid',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), variable_uuid: v.string() }),
    ),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/:variable_uuid',
    sValidator(
      'param',
      v.object({ workspace: v.string(), repo_slug: v.string(), variable_uuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/properties/:app_key/:property_name',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        app_key: v.string(),
        property_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/properties/:app_key/:property_name',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        app_key: v.string(),
        property_name: v.string(),
      }),
    ),
    sValidator('json', ApplicationPropertySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/properties/:app_key/:property_name',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        app_key: v.string(),
        property_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ state: v.picklist(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    sValidator('json', PullrequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/activity',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    sValidator('json', PullrequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/activity',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/approve',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/approve',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    sValidator('json', PullrequestCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id',
    sValidator(
      'param',
      v.object({
        comment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id',
    sValidator(
      'param',
      v.object({
        comment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    sValidator('json', PullrequestCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id',
    sValidator(
      'param',
      v.object({
        comment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id/resolve',
    sValidator(
      'param',
      v.object({
        comment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id/resolve',
    sValidator(
      'param',
      v.object({
        comment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/commits',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/conflicts',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/decline',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/diff',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/diffstat',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/merge',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          async: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', PullrequestMergeParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/merge/task-status/:task_id',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        task_id: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/mergeability/checks',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    sValidator('query', v.partial(v.object({ q: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/patch',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/request-changes',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/request-changes',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/statuses',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    sValidator('query', v.partial(v.object({ q: v.string(), sort: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          q: v.string(),
          sort: v.string(),
          pagelen: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    sValidator('json', PullrequestTaskCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks/:task_id',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        task_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks/:task_id',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        task_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workspace: v.string(),
      }),
    ),
    sValidator('json', PullrequestTaskUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks/:task_id',
    sValidator(
      'param',
      v.object({
        pull_request_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        repo_slug: v.string(),
        task_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pullrequest_id/properties/:app_key/:property_name',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        pullrequest_id: v.string(),
        app_key: v.string(),
        property_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pullrequest_id/properties/:app_key/:property_name',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        pullrequest_id: v.string(),
        app_key: v.string(),
        property_name: v.string(),
      }),
    ),
    sValidator('json', ApplicationPropertySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pullrequest_id/properties/:app_key/:property_name',
    sValidator(
      'param',
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        pullrequest_id: v.string(),
        app_key: v.string(),
        property_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    sValidator('query', v.partial(v.object({ q: v.string(), sort: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/branches',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    sValidator('query', v.partial(v.object({ q: v.string(), sort: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/refs/branches',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/branches/:name',
    sValidator(
      'param',
      v.object({ name: v.string(), repo_slug: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/refs/branches/:name',
    sValidator(
      'param',
      v.object({ name: v.string(), repo_slug: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/tags',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    sValidator('query', v.partial(v.object({ q: v.string(), sort: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/refs/tags',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    sValidator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/tags/:name',
    sValidator(
      'param',
      v.object({ name: v.string(), repo_slug: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/refs/tags/:name',
    sValidator(
      'param',
      v.object({ name: v.string(), repo_slug: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/src',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    sValidator('query', v.partial(v.object({ format: v.literal('meta') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/src',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          message: v.string(),
          author: v.string(),
          parents: v.string(),
          files: v.string(),
          branch: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/src/:commit/:path',
    sValidator(
      'param',
      v.object({
        commit: v.string(),
        path: v.string(),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          format: v.picklist(['meta', 'rendered']),
          q: v.string(),
          sort: v.string(),
          max_depth: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/watchers',
    sValidator('param', v.object({ repo_slug: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
