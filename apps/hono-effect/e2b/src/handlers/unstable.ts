import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AdminSandboxBuildStatusGroupSchema,
  AdminSandboxBuildRestoreRequestSchema,
  AdminTeamListRequestSchema,
  AdminTeamSchedulingLabelsSchema,
  AdminTeamsBanRequestSchema,
  AdminTemplateAliasResolveRequestSchema,
  AdminTemplateAliasCreateRequestSchema,
  AdminDefaultTemplateCreateRequestSchema,
  AdminDefaultTemplateUpdateRequestSchema,
  BuildStatusSchema,
  ManagementProjectSettingsRequestSchema,
  ManagementProjectUpsertRequestSchema,
  ManagementProjectMemberApplyRequestSchema,
  ManagementProjectBlockRequestSchema,
  ManagementProjectBanRequestSchema,
  ManagementProjectLimitsSchema,
} from '../components'

export const unstableHandler = new Hono()
  .get(
    '/unstable/teams/:teamID/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/teams/:teamID/limits',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/sandboxes/:sandboxID/record',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/templates/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          sort: Schema.Literals([
            'created_at_desc',
            'created_at_asc',
            'updated_at_desc',
            'updated_at_asc',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('created_at_desc'))),
          public: Schema.optionalKey(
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
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/builds',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          build_id_or_template: Schema.optionalKey(Schema.String),
          statuses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(BuildStatusSchema)),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/builds/statuses',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          build_ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isMaxLength(100)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/builds/:buildID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ buildID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/sandboxes/:sandboxID/overview',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/sandboxes/:sandboxID/builds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          statusGroup: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AdminSandboxBuildStatusGroupSchema)),
            ),
          ),
          tag: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
            .annotate({ description: 'Sort direction' }),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unstable/admin/sandboxes/:sandboxID/builds/restore',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AdminSandboxBuildRestoreRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/unstable/management/telemetry/names', (c) => { throw new Error('Not implemented') })
  .delete(
    '/unstable/management/clusters/:clusterID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/management/clusters/:clusterID/registration',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/management/clusters/:clusterID/projects',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/clusters/:clusterID/deletion',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/management/clusters/:clusterID/destroy-readiness',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectID: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManagementProjectUpsertRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/management/projects/:projectID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/members/:userID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.String.check(Schema.isUUID()),
          userID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManagementProjectMemberApplyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/limits',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectID: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManagementProjectLimitsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectID: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManagementProjectSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/block',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectID: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManagementProjectBlockRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/ban',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectID: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManagementProjectBanRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unstable/admin/teams/query',
    sValidator('json', Schema.toStandardSchemaV1(AdminTeamListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unstable/admin/teams/bans',
    sValidator('json', Schema.toStandardSchemaV1(AdminTeamsBanRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/teams/:teamID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/admin/teams/:teamID/scheduling-labels',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdminTeamSchedulingLabelsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/admin/teams/:teamID/ban',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/admin/teams/:teamID/ban',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/unstable/admin/clusters/team-counts', (c) => { throw new Error('Not implemented') })
  .get(
    '/unstable/admin/clusters/:clusterID/teams',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          sortBy: Schema.Literals(['createdAt', 'name']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('createdAt')),
          ),
          sortOrder: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/templates/aliases',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unstable/admin/templates/aliases',
    sValidator('json', Schema.toStandardSchemaV1(AdminTemplateAliasCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unstable/admin/templates/aliases/resolve',
    sValidator('json', Schema.toStandardSchemaV1(AdminTemplateAliasResolveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/admin/templates/aliases/:aliasID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ aliasID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unstable/admin/templates/defaults',
    sValidator('json', Schema.toStandardSchemaV1(AdminDefaultTemplateCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/admin/templates/defaults/:templateID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/unstable/admin/templates/defaults/:templateID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AdminDefaultTemplateUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/templates/lookup',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
