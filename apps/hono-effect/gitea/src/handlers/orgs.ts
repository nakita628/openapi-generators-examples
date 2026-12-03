import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CreateHookOptionSchema,
  CreateLabelOptionSchema,
  CreateOrUpdateSecretOptionSchema,
  CreateOrgOptionSchema,
  CreateProjectColumnOptionSchema,
  CreateProjectOptionSchema,
  CreateProjectWorkflowOptionSchema,
  CreateRepoOptionSchema,
  CreateTeamOptionSchema,
  CreateVariableOptionSchema,
  EditActionRunnerOptionSchema,
  EditHookOptionSchema,
  EditLabelOptionSchema,
  EditOrgOptionSchema,
  EditProjectColumnOptionSchema,
  EditProjectOptionSchema,
  EditProjectWorkflowOptionSchema,
  MoveProjectColumnsOptionSchema,
  MoveProjectIssueOptionSchema,
  RenameOrgOptionSchema,
  UpdateUserAvatarOptionSchema,
  UpdateVariableOptionSchema,
} from '../components'

export const orgsHandler = new Hono()
  .get(
    '/orgs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/orgs', sValidator('json', Schema.toStandardSchemaV1(CreateOrgOptionSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/orgs/:org',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:org',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EditOrgOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/jobs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/runners',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disabled: Schema.optionalKey(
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
  .post(
    '/orgs/:org/actions/runners/registration-token',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/runners/:runner_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, runner_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/actions/runners/:runner_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, runner_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:org/actions/runners/:runner_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, runner_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EditActionRunnerOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/runs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event: Schema.optionalKey(Schema.String),
          branch: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          actor: Schema.optionalKey(Schema.String),
          head_sha: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/secrets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orgs/:org/actions/secrets/:secretname',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, secretname: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateOrUpdateSecretOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/actions/secrets/:secretname',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, secretname: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/variables',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/variables/:variablename',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, variablename: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orgs/:org/actions/variables/:variablename',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, variablename: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateVariableOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/actions/variables/:variablename',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, variablename: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateVariableOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/actions/variables/:variablename',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, variablename: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/activities/feeds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/avatar',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateUserAvatarOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/avatar',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/blocks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/blocks/:username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, username: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orgs/:org/blocks/:username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, username: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ note: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/blocks/:username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, username: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/hooks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/hooks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateHookOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/hooks/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/hooks/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:org/hooks/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EditHookOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/labels',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/labels',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateLabelOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/labels/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/labels/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:org/labels/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EditLabelOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/members',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/members/:username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, username: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/members/:username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, username: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.Literals(['open', 'closed', 'all']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('open')),
          ),
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/projects',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateProjectOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/projects/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:org/projects/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EditProjectOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects/:id/columns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/projects/:id/columns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateProjectColumnOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/projects/:id/columns/move',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MoveProjectColumnsOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects/:id/columns/:column_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          column_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/projects/:id/columns/:column_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          column_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:org/projects/:id/columns/:column_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          column_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EditProjectColumnOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/projects/:id/columns/:column_id/default',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          column_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects/:id/columns/:column_id/issues',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          column_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/projects/:id/columns/:column_id/issues/:issue_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          column_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          issue_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/projects/:id/columns/:column_id/issues/:issue_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          column_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          issue_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/projects/:id/issues/:issue_id/move',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          issue_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MoveProjectIssueOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects/:id/workflows',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/projects/:id/workflows',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateProjectWorkflowOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects/:id/workflows/:workflow_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          workflow_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/projects/:id/workflows/:workflow_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          workflow_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:org/projects/:id/workflows/:workflow_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          workflow_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EditProjectWorkflowOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/public_members',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/public_members/:username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, username: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orgs/:org/public_members/:username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, username: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/public_members/:username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, username: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/rename',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RenameOrgOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/repos',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/repos',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateRepoOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/repos',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/teams',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/teams',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateTeamOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/teams/search',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          include_desc: Schema.optionalKey(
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
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
