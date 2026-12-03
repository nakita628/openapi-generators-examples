import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  GlobalOffboardRequestSchema,
  NewTokenSchema,
  NewTokenImpersonateSchema,
  ExportedUserSchema,
} from '../components'

export const usersHandler = new Hono()
  .post(
    '/users/setpassword',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ password: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/totp', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/totp/setup',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ password: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/totp/enable',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/totp/recovery_codes',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/totp/disable',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/totp/reset/:user',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/totp/enabled', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/set_password_of/:user',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ password: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/set_login_type/:user',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ login_type: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/create',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String,
          password: Schema.optionalKey(Schema.String),
          super_admin: Schema.Boolean,
          name: Schema.optionalKey(Schema.String),
          company: Schema.optionalKey(Schema.String),
          skip_email: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Skip sending email notifications to the user',
            }),
          ),
          login_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'password (default, requires `password`), pending_oauth (no credential until the first OAuth login proving the address adopts the account), or a configured OAuth login client key',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/update/:email',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_super_admin: Schema.optionalKey(Schema.Boolean),
          is_devops: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          disabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/username_info/:email',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/rename/:email',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ new_username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/change_email/:email',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ new_email: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/delete/:email',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/overwrite',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(ExportedUserSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/export', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/ext_jwt_tokens',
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
          per_page: Schema.optionalKey(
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
          active_only: Schema.optionalKey(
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
    '/users/guests',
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
          per_page: Schema.optionalKey(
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
    '/users/onboarding',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          touch_point: Schema.optionalKey(Schema.String),
          use_case: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/offboard_preview/:email',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/offboard/:email',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GlobalOffboardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/email', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/refresh_token',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          if_expiring_in_less_than_s: Schema.optionalKey(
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
  .get('/users/tutorial_progress', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/tutorial_progress',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          progress: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          skipped_all: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/leave_instance', (c) => { throw new Error('Not implemented') })
  .get('/users/usage', (c) => { throw new Error('Not implemented') })
  .get('/users/all_runnables', (c) => { throw new Error('Not implemented') })
  .get('/users/whoami', (c) => { throw new Error('Not implemented') })
  .get('/users/list_invites', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/accept_invite',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_id: Schema.String, username: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/decline_invite',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ workspace_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/exists/:email',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/list_as_super_admin',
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
          per_page: Schema.optionalKey(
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
          active_only: Schema.optionalKey(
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
    '/users/tokens/create',
    sValidator('json', Schema.toStandardSchemaV1(NewTokenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/tokens/impersonate',
    sValidator('json', Schema.toStandardSchemaV1(NewTokenImpersonateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/login_links',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String,
          expires_in_s: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'link lifetime in seconds, at most 900 (default 600)',
            }),
          ),
          rd: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'same-origin path the browser lands on after login (default /user/workspaces)',
            }),
          ),
          require_login_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'mint only while the account still has this login type (for example pending_oauth), so a link stops working once the owner has set a password or signed in with a provider',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/cloud_trial_offer', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/cloud_trial_offer',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String,
          consumed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'mark the offer used (a trial or subscription now exists) instead of recording it',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/cloud_trial_offer/go', (c) => { throw new Error('Not implemented') })
  .get('/users/onboarding_profile', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/onboarding_profile',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String,
          profile: Schema.Struct({}).annotate({
            description:
              "free-form context from the invite, every key optional. The frontend reads `touch_point` (answers onboarding's source question), `company` and `workspace_name` (prefill the first workspace's name), `hub_projects` (slugs surfaced first on an empty workspace), `tools` (integrations, used to pick hub projects when none are named) and `starter_prompts` (`[{label, prompt}]`, replacing the home page's example prompts); unknown keys are kept and ignored",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/tokens/delete/:token_prefix',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token_prefix: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/tokens/update_scopes/:token_prefix',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token_prefix: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ scopes: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/tokens/update_limits/:token_prefix',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token_prefix: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'new expiration (null = never expires)' }),
          ),
          allowed_ips: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'IPs or CIDRs the token may be used from (null = anywhere)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/tokens/update_label/:token_prefix',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token_prefix: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ label: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/tokens/list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exclude_ephemeral: Schema.optionalKey(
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
          per_page: Schema.optionalKey(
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
  .get('/users/tokens/risk_counts', (c) => { throw new Error('Not implemented') })
  .get('/users/tokens/risk_counts_as_super_admin', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/tokens/list_as_super_admin',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flag: Schema.optionalKey(
            Schema.Literals([
              'all',
              'superadmin',
              'admin',
              'all_workspaces',
              'never_expires',
              'unused',
            ]),
          ),
          search: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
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
          after_last_used_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after_token_prefix: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/tokens/delete_as_super_admin/:email/:token_prefix',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ email: Schema.String, token_prefix: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
