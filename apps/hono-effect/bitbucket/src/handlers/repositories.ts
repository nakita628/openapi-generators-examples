import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.Literals(['admin', 'contributor', 'member', 'owner'])),
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RepositorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RepositorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ redirect_to: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branch-restrictions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kind: Schema.optionalKey(Schema.String),
          pattern: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/branch-restrictions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BranchrestrictionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branch-restrictions/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/branch-restrictions/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BranchrestrictionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/branch-restrictions/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branching-model',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branching-model/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/branching-model/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/approve',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/approve',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CommitCommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments/:comment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments/:comment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CommitCommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments/:comment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/properties/:app_key/:property_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/properties/:app_key/:property_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApplicationPropertySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/properties/:app_key/:property_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/pullrequests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pagelen: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(ReportAnnotationSchema).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations/:annotationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
          annotationId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations/:annotationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
          annotationId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReportAnnotationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations/:annotationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
          annotationId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refname: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses/build',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CommitstatusSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses/build/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          key: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses/build/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          key: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CommitstatusSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commits',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commits',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commits/:revision',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          revision: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commits/:revision',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          revision: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/default-reviewers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/default-reviewers/:target_username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          target_username: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/default-reviewers/:target_username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          target_username: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/default-reviewers/:target_username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          target_username: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deploy-keys',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/deploy-keys',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deploy-keys/:key_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/deploy-keys/:key_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/deploy-keys/:key_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deployments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deployments/:deployment_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          deployment_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          environment_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          environment_uuid: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeploymentVariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables/:variable_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          environment_uuid: Schema.String,
          variable_uuid: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeploymentVariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables/:variable_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          environment_uuid: Schema.String,
          variable_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/diff/:spec',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, spec: Schema.String, workspace: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          path: Schema.optionalKey(Schema.String),
          ignore_whitespace: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          binary: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          renames: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          merge: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          topic: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, spec: Schema.String, workspace: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignore_whitespace: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          merge: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          path: Schema.optionalKey(Schema.String),
          renames: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          topic: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/downloads',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/downloads',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/downloads/:filename',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filename: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/downloads/:filename',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filename: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/effective-branching-model',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/effective-default-reviewers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/environments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/environments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeploymentEnvironmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/environments/:environment_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          environment_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/environments/:environment_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          environment_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/environments/:environment_uuid/changes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          environment_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/file-conflicts/:spec',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, spec: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/filehistory/:commit/:path',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          path: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          renames: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/forks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.Literals(['admin', 'contributor', 'member', 'owner'])),
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/forks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RepositorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/hooks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/hooks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/hooks/:uid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String, uid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/hooks/:uid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String, uid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/hooks/:uid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String, uid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-base/:revspec',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          revspec: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_branch: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pagelen: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          merge_queue_uuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid/queue',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          merge_queue_uuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pagelen: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid/queue/:pullrequest_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          merge_queue_uuid: Schema.String.check(Schema.isUUID()),
          pullrequest_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid/queue/:pullrequest_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          merge_queue_uuid: Schema.String.check(Schema.isUUID()),
          pullrequest_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/override-settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/override-settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/patch/:spec',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, spec: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/groups/:group_slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_slug: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/permissions-config/groups/:group_slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_slug: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/permissions-config/groups/:group_slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_slug: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/users/:selected_user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          selected_user_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/permissions-config/users/:selected_user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          selected_user_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/permissions-config/users/:selected_user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          selected_user_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'creator.uuid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          'target.ref_type': Schema.optionalKey(
            Schema.Literals(['BRANCH', 'TAG', 'ANNOTATED_TAG']),
          ),
          'target.ref_name': Schema.optionalKey(Schema.String),
          'target.branch': Schema.optionalKey(Schema.String),
          'target.commit.hash': Schema.optionalKey(Schema.String),
          'target.selector.pattern': Schema.optionalKey(Schema.String),
          'target.selector.type': Schema.optionalKey(
            Schema.Literals(['BRANCH', 'TAG', 'CUSTOM', 'PULLREQUESTS', 'DEFAULT']),
          ),
          created_on: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          trigger_type: Schema.optionalKey(
            Schema.Literals(['PUSH', 'MANUAL', 'SCHEDULED', 'PARENT_STEP']),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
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
          sort: Schema.optionalKey(
            Schema.Literals(['creator.uuid', 'created_on', 'run_creation_date']),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pagelen: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merge_defaults: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          target_branch_to_create: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PipelineSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches/:cache_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          cache_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches/:cache_uuid/content-uri',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          cache_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners/:runner_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          runner_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners/:runner_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          runner_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners/:runner_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          runner_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
          step_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/log',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
          step_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/logs/:log_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
          step_uuid: Schema.String,
          log_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
          step_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports/test_cases',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
          step_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports/test_cases/:test_case_uuid/test_case_reasons',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
          step_uuid: Schema.String,
          test_case_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/stopPipeline',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PipelinesConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/build_number',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PipelineBuildNumberSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PipelineSchedulePostRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          schedule_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          schedule_uuid: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PipelineSchedulePutRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          schedule_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid/executions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          schedule_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/key_pair',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/key_pair',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PipelineSshKeyPairSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/key_pair',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PipelineKnownHostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/:known_host_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          known_host_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/:known_host_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          known_host_uuid: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PipelineKnownHostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/:known_host_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          known_host_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PipelineVariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/:variable_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          variable_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/:variable_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          variable_uuid: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PipelineVariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/:variable_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          variable_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/properties/:app_key/:property_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/properties/:app_key/:property_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApplicationPropertySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/properties/:app_key/:property_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(Schema.Literals(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PullrequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/activity',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PullrequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/activity',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/approve',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/approve',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PullrequestCommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PullrequestCommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id/resolve',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id/resolve',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/commits',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/conflicts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/decline',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/diff',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/diffstat',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/merge',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          async: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PullrequestMergeParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/merge/task-status/:task_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          task_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/mergeability/checks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ q: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/patch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/request-changes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/request-changes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/statuses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          pagelen: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PullrequestTaskCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks/:task_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          task_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks/:task_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          task_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          workspace: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PullrequestTaskUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks/:task_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          task_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pullrequest_id/properties/:app_key/:property_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pullrequest_id: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pullrequest_id/properties/:app_key/:property_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pullrequest_id: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApplicationPropertySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pullrequest_id/properties/:app_key/:property_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pullrequest_id: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/branches',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/refs/branches',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/branches/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/refs/branches/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/refs/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/tags/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/refs/tags/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/src',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literal('meta')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/src',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(Schema.String),
          parents: Schema.optionalKey(Schema.String),
          files: Schema.optionalKey(Schema.String),
          branch: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/src/:commit/:path',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          path: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['meta', 'rendered'])),
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          max_depth: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/watchers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
