import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AddProjectJWKSRequestSchema,
  ProjectCreateRequestSchema,
  ProjectUpdateRequestSchema,
  GrantPermissionToProjectRequestSchema,
  BranchCreateRequestSchema,
  BranchUpdateRequestSchema,
  BranchRestoreRequestSchema,
  EndpointCreateRequestSchema,
  EndpointUpdateRequestSchema,
  VPCEndpointAssignmentSchema,
  RoleCreateRequestSchema,
  DatabaseCreateRequestSchema,
  DatabaseUpdateRequestSchema,
  AnnotationCreateValueRequestSchema,
} from '../components'

export const projectsHandler = new Hono()
  .get(
    '/projects/:project_id/operations/:operation_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          operation_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(400),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/))),
          timeout: Schema.optionalKey(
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
    '/projects',
    sValidator('json', Schema.toStandardSchemaV1(ProjectCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/shared',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(400),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/operations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GrantPermissionToProjectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/permissions/:permission_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          permission_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/jwks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/jwks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddProjectJWKSRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/jwks/:jwks_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          jwks_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/connection_uri',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          branch_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/))),
          endpoint_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          ),
          database_name: Schema.String,
          role_name: Schema.String,
          pooled: Schema.optionalKey(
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
    '/projects/:project_id/branches',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          sort_by: Schema.Literals(['name', 'created_at', 'updated_at']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('updated_at')),
          ),
          cursor: Schema.optionalKey(Schema.String),
          sort_order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(10000),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BranchCreateRequestSchema
          const M1 = AnnotationCreateValueRequestSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/branches/:branch_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/branches/:branch_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BranchUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/restore',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BranchRestoreRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/schema',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db_name: Schema.String,
          lsn: Schema.optionalKey(Schema.String),
          timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-11-30T20:09:48Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/compare_schema',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          base_branch_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          ),
          db_name: Schema.String,
          lsn: Schema.optionalKey(Schema.String),
          timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-11-30T20:09:48Z'] }),
          ),
          base_lsn: Schema.optionalKey(Schema.String),
          base_timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-11-30T20:09:48Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/set_as_default',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/endpoints',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/databases',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/databases',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DatabaseCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/databases/:database_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          database_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/branches/:branch_id/databases/:database_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          database_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/branches/:branch_id/databases/:database_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          database_name: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DatabaseUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RoleCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/roles/:role_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          role_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/branches/:branch_id/roles/:role_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          role_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/roles/:role_name/reveal_password',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          role_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/roles/:role_name/reset_password',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          role_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/vpc_endpoints',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/vpc_endpoints/:vpc_endpoint_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          vpc_endpoint_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VPCEndpointAssignmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/vpc_endpoints/:vpc_endpoint_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          vpc_endpoint_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/endpoints',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EndpointCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/endpoints/:endpoint_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/endpoints/:endpoint_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/endpoints/:endpoint_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EndpointUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints/:endpoint_id/start',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints/:endpoint_id/suspend',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints/:endpoint_id/restart',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
