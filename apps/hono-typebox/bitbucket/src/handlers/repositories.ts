import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        role: Type.Optional(
          Type.Union([
            Type.Literal('admin'),
            Type.Literal('contributor'),
            Type.Literal('member'),
            Type.Literal('owner'),
          ]),
        ),
        q: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    tbValidator('json', RepositorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    tbValidator('json', RepositorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    tbValidator('query', Type.Object({ redirect_to: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branch-restrictions',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ kind: Type.Optional(Type.String()), pattern: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/branch-restrictions',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    tbValidator('json', BranchrestrictionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branch-restrictions/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), repo_slug: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/branch-restrictions/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), repo_slug: Type.String(), workspace: Type.String() }),
    ),
    tbValidator('json', BranchrestrictionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/branch-restrictions/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), repo_slug: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branching-model',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branching-model/settings',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/branching-model/settings',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit',
    tbValidator(
      'param',
      Type.Object({ commit: Type.String(), repo_slug: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/approve',
    tbValidator(
      'param',
      Type.Object({ commit: Type.String(), repo_slug: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/approve',
    tbValidator(
      'param',
      Type.Object({ commit: Type.String(), repo_slug: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments',
    tbValidator(
      'param',
      Type.Object({ commit: Type.String(), repo_slug: Type.String(), workspace: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({ q: Type.Optional(Type.String()), sort: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments',
    tbValidator(
      'param',
      Type.Object({ commit: Type.String(), repo_slug: Type.String(), workspace: Type.String() }),
    ),
    tbValidator('json', CommitCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments/:comment_id',
    tbValidator(
      'param',
      Type.Object({
        comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        commit: Type.String(),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments/:comment_id',
    tbValidator(
      'param',
      Type.Object({
        comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        commit: Type.String(),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    tbValidator('json', CommitCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments/:comment_id',
    tbValidator(
      'param',
      Type.Object({
        comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        commit: Type.String(),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/properties/:app_key/:property_name',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        commit: Type.String(),
        app_key: Type.String(),
        property_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/properties/:app_key/:property_name',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        commit: Type.String(),
        app_key: Type.String(),
        property_name: Type.String(),
      }),
    ),
    tbValidator('json', ApplicationPropertySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/properties/:app_key/:property_name',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        commit: Type.String(),
        app_key: Type.String(),
        property_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/pullrequests',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), repo_slug: Type.String(), commit: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagelen: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), repo_slug: Type.String(), commit: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        commit: Type.String(),
        reportId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        commit: Type.String(),
        reportId: Type.String(),
      }),
    ),
    tbValidator('json', ReportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        commit: Type.String(),
        reportId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        commit: Type.String(),
        reportId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        commit: Type.String(),
        reportId: Type.String(),
      }),
    ),
    tbValidator('json', Type.Array(ReportAnnotationSchema, { minItems: 1, maxItems: 100 })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations/:annotationId',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        commit: Type.String(),
        reportId: Type.String(),
        annotationId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations/:annotationId',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        commit: Type.String(),
        reportId: Type.String(),
        annotationId: Type.String(),
      }),
    ),
    tbValidator('json', ReportAnnotationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations/:annotationId',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        commit: Type.String(),
        reportId: Type.String(),
        annotationId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses',
    tbValidator(
      'param',
      Type.Object({ commit: Type.String(), repo_slug: Type.String(), workspace: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        refname: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses/build',
    tbValidator(
      'param',
      Type.Object({ commit: Type.String(), repo_slug: Type.String(), workspace: Type.String() }),
    ),
    tbValidator('json', CommitstatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses/build/:key',
    tbValidator(
      'param',
      Type.Object({
        commit: Type.String(),
        key: Type.String(),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses/build/:key',
    tbValidator(
      'param',
      Type.Object({
        commit: Type.String(),
        key: Type.String(),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    tbValidator('json', CommitstatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commits',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commits',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commits/:revision',
    tbValidator(
      'param',
      Type.Object({ repo_slug: Type.String(), revision: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commits/:revision',
    tbValidator(
      'param',
      Type.Object({ repo_slug: Type.String(), revision: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/default-reviewers',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/default-reviewers/:target_username',
    tbValidator(
      'param',
      Type.Object({
        repo_slug: Type.String(),
        target_username: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/default-reviewers/:target_username',
    tbValidator(
      'param',
      Type.Object({
        repo_slug: Type.String(),
        target_username: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/default-reviewers/:target_username',
    tbValidator(
      'param',
      Type.Object({
        repo_slug: Type.String(),
        target_username: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deploy-keys',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/deploy-keys',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deploy-keys/:key_id',
    tbValidator(
      'param',
      Type.Object({ key_id: Type.String(), repo_slug: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/deploy-keys/:key_id',
    tbValidator(
      'param',
      Type.Object({ key_id: Type.String(), repo_slug: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/deploy-keys/:key_id',
    tbValidator(
      'param',
      Type.Object({ key_id: Type.String(), repo_slug: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deployments',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deployments/:deployment_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        deployment_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        environment_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        environment_uuid: Type.String(),
      }),
    ),
    tbValidator('json', DeploymentVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables/:variable_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        environment_uuid: Type.String(),
        variable_uuid: Type.String(),
      }),
    ),
    tbValidator('json', DeploymentVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables/:variable_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        environment_uuid: Type.String(),
        variable_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/diff/:spec',
    tbValidator(
      'param',
      Type.Object({ repo_slug: Type.String(), spec: Type.String(), workspace: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        context: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        path: Type.Optional(Type.String()),
        ignore_whitespace: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        binary: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        renames: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        merge: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        topic: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/diffstat/:spec',
    tbValidator(
      'param',
      Type.Object({ repo_slug: Type.String(), spec: Type.String(), workspace: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ignore_whitespace: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        merge: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        path: Type.Optional(Type.String()),
        renames: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        topic: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/downloads',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/downloads',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/downloads/:filename',
    tbValidator(
      'param',
      Type.Object({ filename: Type.String(), repo_slug: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/downloads/:filename',
    tbValidator(
      'param',
      Type.Object({ filename: Type.String(), repo_slug: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/effective-branching-model',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/effective-default-reviewers',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/environments',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/environments',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    tbValidator('json', DeploymentEnvironmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/environments/:environment_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        environment_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/environments/:environment_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        environment_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/environments/:environment_uuid/changes',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        environment_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/file-conflicts/:spec',
    tbValidator(
      'param',
      Type.Object({ repo_slug: Type.String(), spec: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/filehistory/:commit/:path',
    tbValidator(
      'param',
      Type.Object({
        commit: Type.String(),
        path: Type.String(),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        renames: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/forks',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        role: Type.Optional(
          Type.Union([
            Type.Literal('admin'),
            Type.Literal('contributor'),
            Type.Literal('member'),
            Type.Literal('owner'),
          ]),
        ),
        q: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/forks',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    tbValidator('json', RepositorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/hooks',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/hooks',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/hooks/:uid',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), repo_slug: Type.String(), uid: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/hooks/:uid',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), repo_slug: Type.String(), uid: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/hooks/:uid',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), repo_slug: Type.String(), uid: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-base/:revspec',
    tbValidator(
      'param',
      Type.Object({ repo_slug: Type.String(), revspec: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        target_branch: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagelen: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        merge_queue_uuid: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid/queue',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        merge_queue_uuid: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagelen: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid/queue/:pullrequest_id',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        merge_queue_uuid: Type.String({ format: 'uuid' }),
        pullrequest_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid/queue/:pullrequest_id',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        merge_queue_uuid: Type.String({ format: 'uuid' }),
        pullrequest_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/override-settings',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/override-settings',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/patch/:spec',
    tbValidator(
      'param',
      Type.Object({ repo_slug: Type.String(), spec: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/groups',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/groups/:group_slug',
    tbValidator(
      'param',
      Type.Object({
        group_slug: Type.String(),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/permissions-config/groups/:group_slug',
    tbValidator(
      'param',
      Type.Object({
        group_slug: Type.String(),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    tbValidator('json', BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/permissions-config/groups/:group_slug',
    tbValidator(
      'param',
      Type.Object({
        group_slug: Type.String(),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/users',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/users/:selected_user_id',
    tbValidator(
      'param',
      Type.Object({
        repo_slug: Type.String(),
        selected_user_id: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/permissions-config/users/:selected_user_id',
    tbValidator(
      'param',
      Type.Object({
        repo_slug: Type.String(),
        selected_user_id: Type.String(),
        workspace: Type.String(),
      }),
    ),
    tbValidator('json', BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/permissions-config/users/:selected_user_id',
    tbValidator(
      'param',
      Type.Object({
        repo_slug: Type.String(),
        selected_user_id: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'creator.uuid': Type.Optional(Type.String({ format: 'uuid' })),
        'target.ref_type': Type.Optional(
          Type.Union([Type.Literal('BRANCH'), Type.Literal('TAG'), Type.Literal('ANNOTATED_TAG')]),
        ),
        'target.ref_name': Type.Optional(Type.String()),
        'target.branch': Type.Optional(Type.String()),
        'target.commit.hash': Type.Optional(Type.String()),
        'target.selector.pattern': Type.Optional(Type.String()),
        'target.selector.type': Type.Optional(
          Type.Union([
            Type.Literal('BRANCH'),
            Type.Literal('TAG'),
            Type.Literal('CUSTOM'),
            Type.Literal('PULLREQUESTS'),
            Type.Literal('DEFAULT'),
          ]),
        ),
        created_on: Type.Optional(Type.String({ format: 'date-time' })),
        trigger_type: Type.Optional(
          Type.Union([
            Type.Literal('PUSH'),
            Type.Literal('MANUAL'),
            Type.Literal('SCHEDULED'),
            Type.Literal('PARENT_STEP'),
          ]),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('PARSING'),
            Type.Literal('PENDING'),
            Type.Literal('PAUSED'),
            Type.Literal('HALTED'),
            Type.Literal('BUILDING'),
            Type.Literal('ERROR'),
            Type.Literal('PASSED'),
            Type.Literal('FAILED'),
            Type.Literal('STOPPED'),
            Type.Literal('UNKNOWN'),
          ]),
        ),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('creator.uuid'),
            Type.Literal('created_on'),
            Type.Literal('run_creation_date'),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagelen: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        merge_defaults: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        target_branch_to_create: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', PipelineSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    tbValidator('query', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches/:cache_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        cache_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches/:cache_uuid/content-uri',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        cache_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners/:runner_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        runner_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners/:runner_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        runner_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners/:runner_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        runner_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        pipeline_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        pipeline_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        pipeline_uuid: Type.String(),
        step_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/log',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        pipeline_uuid: Type.String(),
        step_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/logs/:log_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        pipeline_uuid: Type.String(),
        step_uuid: Type.String(),
        log_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        pipeline_uuid: Type.String(),
        step_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports/test_cases',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        pipeline_uuid: Type.String(),
        step_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports/test_cases/:test_case_uuid/test_case_reasons',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        pipeline_uuid: Type.String(),
        step_uuid: Type.String(),
        test_case_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/stopPipeline',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        pipeline_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    tbValidator('json', PipelinesConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/build_number',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    tbValidator('json', PipelineBuildNumberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    tbValidator('json', PipelineSchedulePostRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        schedule_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        schedule_uuid: Type.String(),
      }),
    ),
    tbValidator('json', PipelineSchedulePutRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        schedule_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid/executions',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        schedule_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/key_pair',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/key_pair',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    tbValidator('json', PipelineSshKeyPairSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/key_pair',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    tbValidator('json', PipelineKnownHostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/:known_host_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        known_host_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/:known_host_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        known_host_uuid: Type.String(),
      }),
    ),
    tbValidator('json', PipelineKnownHostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/:known_host_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        known_host_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables',
    tbValidator('param', Type.Object({ workspace: Type.String(), repo_slug: Type.String() })),
    tbValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/:variable_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        variable_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/:variable_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        variable_uuid: Type.String(),
      }),
    ),
    tbValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/:variable_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        variable_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/properties/:app_key/:property_name',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        app_key: Type.String(),
        property_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/properties/:app_key/:property_name',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        app_key: Type.String(),
        property_name: Type.String(),
      }),
    ),
    tbValidator('json', ApplicationPropertySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/properties/:app_key/:property_name',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        app_key: Type.String(),
        property_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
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
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    tbValidator('json', PullrequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/activity',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    tbValidator('json', PullrequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/activity',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/approve',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/approve',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    tbValidator('json', PullrequestCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id',
    tbValidator(
      'param',
      Type.Object({
        comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id',
    tbValidator(
      'param',
      Type.Object({
        comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    tbValidator('json', PullrequestCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id',
    tbValidator(
      'param',
      Type.Object({
        comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id/resolve',
    tbValidator(
      'param',
      Type.Object({
        comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id/resolve',
    tbValidator(
      'param',
      Type.Object({
        comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/commits',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/conflicts',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/decline',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/diff',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/diffstat',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/merge',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        async: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', PullrequestMergeParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/merge/task-status/:task_id',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        task_id: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/mergeability/checks',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ q: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/patch',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/request-changes',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/request-changes',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/statuses',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ q: Type.Optional(Type.String()), sort: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        pagelen: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    tbValidator('json', PullrequestTaskCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks/:task_id',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        task_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks/:task_id',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        task_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        workspace: Type.String(),
      }),
    ),
    tbValidator('json', PullrequestTaskUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks/:task_id',
    tbValidator(
      'param',
      Type.Object({
        pull_request_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        repo_slug: Type.String(),
        task_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pullrequest_id/properties/:app_key/:property_name',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        pullrequest_id: Type.String(),
        app_key: Type.String(),
        property_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pullrequest_id/properties/:app_key/:property_name',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        pullrequest_id: Type.String(),
        app_key: Type.String(),
        property_name: Type.String(),
      }),
    ),
    tbValidator('json', ApplicationPropertySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pullrequest_id/properties/:app_key/:property_name',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        repo_slug: Type.String(),
        pullrequest_id: Type.String(),
        app_key: Type.String(),
        property_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ q: Type.Optional(Type.String()), sort: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/branches',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ q: Type.Optional(Type.String()), sort: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/refs/branches',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/branches/:name',
    tbValidator(
      'param',
      Type.Object({ name: Type.String(), repo_slug: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/refs/branches/:name',
    tbValidator(
      'param',
      Type.Object({ name: Type.String(), repo_slug: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/tags',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ q: Type.Optional(Type.String()), sort: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/refs/tags',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    tbValidator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/tags/:name',
    tbValidator(
      'param',
      Type.Object({ name: Type.String(), repo_slug: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/refs/tags/:name',
    tbValidator(
      'param',
      Type.Object({ name: Type.String(), repo_slug: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/src',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    tbValidator('query', Type.Object({ format: Type.Optional(Type.Literal('meta')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/src',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        message: Type.Optional(Type.String()),
        author: Type.Optional(Type.String()),
        parents: Type.Optional(Type.String()),
        files: Type.Optional(Type.String()),
        branch: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/src/:commit/:path',
    tbValidator(
      'param',
      Type.Object({
        commit: Type.String(),
        path: Type.String(),
        repo_slug: Type.String(),
        workspace: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('meta'), Type.Literal('rendered')])),
        q: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        max_depth: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/watchers',
    tbValidator('param', Type.Object({ repo_slug: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
