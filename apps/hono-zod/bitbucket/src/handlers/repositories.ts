import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        role: z.enum(['admin', 'contributor', 'member', 'owner']).exactOptional(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    sValidator('json', RepositorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    sValidator('json', RepositorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    sValidator('query', z.object({ redirect_to: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branch-restrictions',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    sValidator(
      'query',
      z.object({ kind: z.string().exactOptional(), pattern: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/branch-restrictions',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    sValidator('json', BranchrestrictionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branch-restrictions/:id',
    sValidator('param', z.object({ id: z.string(), repo_slug: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/branch-restrictions/:id',
    sValidator('param', z.object({ id: z.string(), repo_slug: z.string(), workspace: z.string() })),
    sValidator('json', BranchrestrictionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/branch-restrictions/:id',
    sValidator('param', z.object({ id: z.string(), repo_slug: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branching-model',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branching-model/settings',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/branching-model/settings',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit',
    sValidator(
      'param',
      z.object({ commit: z.string(), repo_slug: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/approve',
    sValidator(
      'param',
      z.object({ commit: z.string(), repo_slug: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/approve',
    sValidator(
      'param',
      z.object({ commit: z.string(), repo_slug: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments',
    sValidator(
      'param',
      z.object({ commit: z.string(), repo_slug: z.string(), workspace: z.string() }),
    ),
    sValidator(
      'query',
      z.object({ q: z.string().exactOptional(), sort: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments',
    sValidator(
      'param',
      z.object({ commit: z.string(), repo_slug: z.string(), workspace: z.string() }),
    ),
    sValidator('json', CommitCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments/:comment_id',
    sValidator(
      'param',
      z.object({
        comment_id: z.coerce.bigint().pipe(z.int64()),
        commit: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments/:comment_id',
    sValidator(
      'param',
      z.object({
        comment_id: z.coerce.bigint().pipe(z.int64()),
        commit: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    sValidator('json', CommitCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments/:comment_id',
    sValidator(
      'param',
      z.object({
        comment_id: z.coerce.bigint().pipe(z.int64()),
        commit: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/properties/:app_key/:property_name',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        commit: z.string(),
        app_key: z.string(),
        property_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/properties/:app_key/:property_name',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        commit: z.string(),
        app_key: z.string(),
        property_name: z.string(),
      }),
    ),
    sValidator('json', ApplicationPropertySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/properties/:app_key/:property_name',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        commit: z.string(),
        app_key: z.string(),
        property_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/pullrequests',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), commit: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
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
          .default(30)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), commit: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        commit: z.string(),
        reportId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        commit: z.string(),
        reportId: z.string(),
      }),
    ),
    sValidator('json', ReportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        commit: z.string(),
        reportId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        commit: z.string(),
        reportId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        commit: z.string(),
        reportId: z.string(),
      }),
    ),
    sValidator('json', z.array(ReportAnnotationSchema).min(1).max(100)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations/:annotationId',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        commit: z.string(),
        reportId: z.string(),
        annotationId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations/:annotationId',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        commit: z.string(),
        reportId: z.string(),
        annotationId: z.string(),
      }),
    ),
    sValidator('json', ReportAnnotationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations/:annotationId',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        commit: z.string(),
        reportId: z.string(),
        annotationId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses',
    sValidator(
      'param',
      z.object({ commit: z.string(), repo_slug: z.string(), workspace: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        refname: z.string().exactOptional(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses/build',
    sValidator(
      'param',
      z.object({ commit: z.string(), repo_slug: z.string(), workspace: z.string() }),
    ),
    sValidator('json', CommitstatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses/build/:key',
    sValidator(
      'param',
      z.object({
        commit: z.string(),
        key: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses/build/:key',
    sValidator(
      'param',
      z.object({
        commit: z.string(),
        key: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    sValidator('json', CommitstatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commits',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commits',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commits/:revision',
    sValidator(
      'param',
      z.object({ repo_slug: z.string(), revision: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commits/:revision',
    sValidator(
      'param',
      z.object({ repo_slug: z.string(), revision: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/default-reviewers',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/default-reviewers/:target_username',
    sValidator(
      'param',
      z.object({ repo_slug: z.string(), target_username: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/default-reviewers/:target_username',
    sValidator(
      'param',
      z.object({ repo_slug: z.string(), target_username: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/default-reviewers/:target_username',
    sValidator(
      'param',
      z.object({ repo_slug: z.string(), target_username: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deploy-keys',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/deploy-keys',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deploy-keys/:key_id',
    sValidator(
      'param',
      z.object({ key_id: z.string(), repo_slug: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/deploy-keys/:key_id',
    sValidator(
      'param',
      z.object({ key_id: z.string(), repo_slug: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/deploy-keys/:key_id',
    sValidator(
      'param',
      z.object({ key_id: z.string(), repo_slug: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deployments',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deployments/:deployment_uuid',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), deployment_uuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), environment_uuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), environment_uuid: z.string() }),
    ),
    sValidator('json', DeploymentVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables/:variable_uuid',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        environment_uuid: z.string(),
        variable_uuid: z.string(),
      }),
    ),
    sValidator('json', DeploymentVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables/:variable_uuid',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        environment_uuid: z.string(),
        variable_uuid: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/diff/:spec',
    sValidator(
      'param',
      z.object({ repo_slug: z.string(), spec: z.string(), workspace: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        context: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        ignore_whitespace: z.stringbool().exactOptional(),
        binary: z.stringbool().exactOptional(),
        renames: z.stringbool().exactOptional(),
        merge: z.stringbool().exactOptional(),
        topic: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/diffstat/:spec',
    sValidator(
      'param',
      z.object({ repo_slug: z.string(), spec: z.string(), workspace: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        ignore_whitespace: z.stringbool().exactOptional(),
        merge: z.stringbool().exactOptional(),
        path: z.string().exactOptional(),
        renames: z.stringbool().exactOptional(),
        topic: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/downloads',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/downloads',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/downloads/:filename',
    sValidator(
      'param',
      z.object({ filename: z.string(), repo_slug: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/downloads/:filename',
    sValidator(
      'param',
      z.object({ filename: z.string(), repo_slug: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/effective-branching-model',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/effective-default-reviewers',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/environments',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/environments',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    sValidator('json', DeploymentEnvironmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/environments/:environment_uuid',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), environment_uuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/environments/:environment_uuid',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), environment_uuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/environments/:environment_uuid/changes',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), environment_uuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/file-conflicts/:spec',
    sValidator(
      'param',
      z.object({ repo_slug: z.string(), spec: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/filehistory/:commit/:path',
    sValidator(
      'param',
      z.object({
        commit: z.string(),
        path: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        renames: z.string().exactOptional(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/forks',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        role: z.enum(['admin', 'contributor', 'member', 'owner']).exactOptional(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/forks',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    sValidator('json', RepositorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/hooks',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/hooks',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/hooks/:uid',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), uid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/hooks/:uid',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), uid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/hooks/:uid',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), uid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-base/:revspec',
    sValidator(
      'param',
      z.object({ repo_slug: z.string(), revspec: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        target_branch: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        pagelen: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), merge_queue_uuid: z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid/queue',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), merge_queue_uuid: z.uuid() }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        pagelen: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid/queue/:pullrequest_id',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        merge_queue_uuid: z.uuid(),
        pullrequest_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid/queue/:pullrequest_id',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        merge_queue_uuid: z.uuid(),
        pullrequest_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/override-settings',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/override-settings',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/patch/:spec',
    sValidator(
      'param',
      z.object({ repo_slug: z.string(), spec: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/groups',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/groups/:group_slug',
    sValidator(
      'param',
      z.object({ group_slug: z.string(), repo_slug: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/permissions-config/groups/:group_slug',
    sValidator(
      'param',
      z.object({ group_slug: z.string(), repo_slug: z.string(), workspace: z.string() }),
    ),
    sValidator('json', BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/permissions-config/groups/:group_slug',
    sValidator(
      'param',
      z.object({ group_slug: z.string(), repo_slug: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/users',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/users/:selected_user_id',
    sValidator(
      'param',
      z.object({ repo_slug: z.string(), selected_user_id: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/permissions-config/users/:selected_user_id',
    sValidator(
      'param',
      z.object({ repo_slug: z.string(), selected_user_id: z.string(), workspace: z.string() }),
    ),
    sValidator('json', BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/permissions-config/users/:selected_user_id',
    sValidator(
      'param',
      z.object({ repo_slug: z.string(), selected_user_id: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        'creator.uuid': z.uuid().exactOptional(),
        'target.ref_type': z.enum(['BRANCH', 'TAG', 'ANNOTATED_TAG']).exactOptional(),
        'target.ref_name': z.string().exactOptional(),
        'target.branch': z.string().exactOptional(),
        'target.commit.hash': z.string().exactOptional(),
        'target.selector.pattern': z.string().exactOptional(),
        'target.selector.type': z
          .enum(['BRANCH', 'TAG', 'CUSTOM', 'PULLREQUESTS', 'DEFAULT'])
          .exactOptional(),
        created_on: z.iso.datetime({ offset: true }).exactOptional(),
        trigger_type: z.enum(['PUSH', 'MANUAL', 'SCHEDULED', 'PARENT_STEP']).exactOptional(),
        status: z
          .enum([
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
          ])
          .exactOptional(),
        sort: z.enum(['creator.uuid', 'created_on', 'run_creation_date']).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        pagelen: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        merge_defaults: z.stringbool().default(false).exactOptional(),
        target_branch_to_create: z.string().exactOptional(),
      }),
    ),
    sValidator('json', PipelineSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    sValidator('query', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches/:cache_uuid',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), cache_uuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches/:cache_uuid/content-uri',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), cache_uuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners/:runner_uuid',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), runner_uuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners/:runner_uuid',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), runner_uuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners/:runner_uuid',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), runner_uuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), pipeline_uuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), pipeline_uuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        pipeline_uuid: z.string(),
        step_uuid: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/log',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        pipeline_uuid: z.string(),
        step_uuid: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/logs/:log_uuid',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        pipeline_uuid: z.string(),
        step_uuid: z.string(),
        log_uuid: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        pipeline_uuid: z.string(),
        step_uuid: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports/test_cases',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        pipeline_uuid: z.string(),
        step_uuid: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports/test_cases/:test_case_uuid/test_case_reasons',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        pipeline_uuid: z.string(),
        step_uuid: z.string(),
        test_case_uuid: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/stopPipeline',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), pipeline_uuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    sValidator('json', PipelinesConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/build_number',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    sValidator('json', PipelineBuildNumberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    sValidator('json', PipelineSchedulePostRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), schedule_uuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), schedule_uuid: z.string() }),
    ),
    sValidator('json', PipelineSchedulePutRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), schedule_uuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid/executions',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), schedule_uuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/key_pair',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/key_pair',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    sValidator('json', PipelineSshKeyPairSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/key_pair',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    sValidator('json', PipelineKnownHostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/:known_host_uuid',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), known_host_uuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/:known_host_uuid',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), known_host_uuid: z.string() }),
    ),
    sValidator('json', PipelineKnownHostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/:known_host_uuid',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), known_host_uuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables',
    sValidator('param', z.object({ workspace: z.string(), repo_slug: z.string() })),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/:variable_uuid',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), variable_uuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/:variable_uuid',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), variable_uuid: z.string() }),
    ),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/:variable_uuid',
    sValidator(
      'param',
      z.object({ workspace: z.string(), repo_slug: z.string(), variable_uuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/properties/:app_key/:property_name',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        app_key: z.string(),
        property_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/properties/:app_key/:property_name',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        app_key: z.string(),
        property_name: z.string(),
      }),
    ),
    sValidator('json', ApplicationPropertySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/properties/:app_key/:property_name',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        app_key: z.string(),
        property_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    sValidator(
      'query',
      z.object({ state: z.enum(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    sValidator('json', PullrequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/activity',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    sValidator('json', PullrequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/activity',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/approve',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/approve',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    sValidator('json', PullrequestCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id',
    sValidator(
      'param',
      z.object({
        comment_id: z.coerce.bigint().pipe(z.int64()),
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id',
    sValidator(
      'param',
      z.object({
        comment_id: z.coerce.bigint().pipe(z.int64()),
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    sValidator('json', PullrequestCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id',
    sValidator(
      'param',
      z.object({
        comment_id: z.coerce.bigint().pipe(z.int64()),
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id/resolve',
    sValidator(
      'param',
      z.object({
        comment_id: z.coerce.bigint().pipe(z.int64()),
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id/resolve',
    sValidator(
      'param',
      z.object({
        comment_id: z.coerce.bigint().pipe(z.int64()),
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/commits',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/conflicts',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/decline',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/diff',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/diffstat',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/merge',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    sValidator('query', z.object({ async: z.stringbool().exactOptional() })),
    sValidator('json', PullrequestMergeParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/merge/task-status/:task_id',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        task_id: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/mergeability/checks',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    sValidator('query', z.object({ q: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/patch',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/request-changes',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/request-changes',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/statuses',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({ q: z.string().exactOptional(), sort: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pagelen: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    sValidator('json', PullrequestTaskCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks/:task_id',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        task_id: z.coerce.bigint().pipe(z.int64()),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks/:task_id',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        task_id: z.coerce.bigint().pipe(z.int64()),
        workspace: z.string(),
      }),
    ),
    sValidator('json', PullrequestTaskUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks/:task_id',
    sValidator(
      'param',
      z.object({
        pull_request_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        repo_slug: z.string(),
        task_id: z.coerce.bigint().pipe(z.int64()),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pullrequest_id/properties/:app_key/:property_name',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        pullrequest_id: z.string(),
        app_key: z.string(),
        property_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pullrequest_id/properties/:app_key/:property_name',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        pullrequest_id: z.string(),
        app_key: z.string(),
        property_name: z.string(),
      }),
    ),
    sValidator('json', ApplicationPropertySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pullrequest_id/properties/:app_key/:property_name',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        pullrequest_id: z.string(),
        app_key: z.string(),
        property_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    sValidator(
      'query',
      z.object({ q: z.string().exactOptional(), sort: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/branches',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    sValidator(
      'query',
      z.object({ q: z.string().exactOptional(), sort: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/refs/branches',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/branches/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), repo_slug: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/refs/branches/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), repo_slug: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/tags',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    sValidator(
      'query',
      z.object({ q: z.string().exactOptional(), sort: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/refs/tags',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    sValidator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/tags/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), repo_slug: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/refs/tags/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), repo_slug: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/src',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    sValidator('query', z.object({ format: z.literal('meta').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/src',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        message: z.string().exactOptional(),
        author: z.string().exactOptional(),
        parents: z.string().exactOptional(),
        files: z.string().exactOptional(),
        branch: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/src/:commit/:path',
    sValidator(
      'param',
      z.object({
        commit: z.string(),
        path: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        format: z.enum(['meta', 'rendered']).exactOptional(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        max_depth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/watchers',
    sValidator('param', z.object({ repo_slug: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
