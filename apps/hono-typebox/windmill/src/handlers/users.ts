import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  GlobalOffboardRequestSchema,
  NewTokenSchema,
  NewTokenImpersonateSchema,
  ExportedUserSchema,
} from '../components'

export const usersHandler = new Hono()
  .post(
    '/users/setpassword',
    tbValidator('json', Type.Object({ password: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/totp', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/totp/setup',
    tbValidator('json', Type.Object({ password: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/totp/enable', tbValidator('json', Type.Object({ code: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/totp/recovery_codes',
    tbValidator('json', Type.Object({ code: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/totp/disable', tbValidator('json', Type.Object({ code: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/totp/reset/:user',
    tbValidator('param', Type.Object({ user: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/totp/enabled', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/set_password_of/:user',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator('json', Type.Object({ password: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/set_login_type/:user',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator('json', Type.Object({ login_type: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/create',
    tbValidator(
      'json',
      Type.Object({
        email: Type.String(),
        password: Type.Optional(Type.String()),
        super_admin: Type.Boolean(),
        name: Type.Optional(Type.String()),
        company: Type.Optional(Type.String()),
        skip_email: Type.Optional(
          Type.Boolean({ description: 'Skip sending email notifications to the user' }),
        ),
        login_type: Type.Optional(
          Type.String({
            description:
              'password (default, requires `password`), pending_oauth (no credential until the first OAuth login proving the address adopts the account), or a configured OAuth login client key',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/update/:email',
    tbValidator('param', Type.Object({ email: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        is_super_admin: Type.Optional(Type.Boolean()),
        is_devops: Type.Optional(Type.Boolean()),
        name: Type.Optional(Type.String()),
        disabled: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/username_info/:email',
    tbValidator('param', Type.Object({ email: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/rename/:email',
    tbValidator('param', Type.Object({ email: Type.String() })),
    tbValidator('json', Type.Object({ new_username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/change_email/:email',
    tbValidator('param', Type.Object({ email: Type.String() })),
    tbValidator('json', Type.Object({ new_email: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/delete/:email',
    tbValidator('param', Type.Object({ email: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/overwrite', tbValidator('json', Type.Array(ExportedUserSchema)), (c) => { throw new Error('Not implemented') })
  .get('/users/export', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/ext_jwt_tokens',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        active_only: Type.Optional(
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
    '/users/guests',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
    '/users/onboarding',
    tbValidator(
      'json',
      Type.Object({
        touch_point: Type.Optional(Type.String()),
        use_case: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/offboard_preview/:email',
    tbValidator('param', Type.Object({ email: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/offboard/:email',
    tbValidator('param', Type.Object({ email: Type.String() })),
    tbValidator('json', GlobalOffboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/email', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/refresh_token',
    tbValidator(
      'query',
      Type.Object({
        if_expiring_in_less_than_s: Type.Optional(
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
  .get('/users/tutorial_progress', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/tutorial_progress',
    tbValidator(
      'json',
      Type.Object({
        progress: Type.Optional(Type.Integer()),
        skipped_all: Type.Optional(Type.Boolean()),
      }),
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
    tbValidator(
      'json',
      Type.Object({ workspace_id: Type.String(), username: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/decline_invite',
    tbValidator('json', Type.Object({ workspace_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/exists/:email',
    tbValidator('param', Type.Object({ email: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/list_as_super_admin',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        active_only: Type.Optional(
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
  .post('/users/tokens/create', tbValidator('json', NewTokenSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/tokens/impersonate', tbValidator('json', NewTokenImpersonateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/login_links',
    tbValidator(
      'json',
      Type.Object({
        email: Type.String(),
        expires_in_s: Type.Optional(
          Type.Integer({ description: 'link lifetime in seconds, at most 900 (default 600)' }),
        ),
        rd: Type.Optional(
          Type.String({
            description:
              'same-origin path the browser lands on after login (default /user/workspaces)',
          }),
        ),
        require_login_type: Type.Optional(
          Type.String({
            description:
              'mint only while the account still has this login type (for example pending_oauth), so a link stops working once the owner has set a password or signed in with a provider',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/cloud_trial_offer', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/cloud_trial_offer',
    tbValidator(
      'json',
      Type.Object({
        email: Type.String(),
        consumed: Type.Optional(
          Type.Boolean({
            description:
              'mark the offer used (a trial or subscription now exists) instead of recording it',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/cloud_trial_offer/go', (c) => { throw new Error('Not implemented') })
  .get('/users/onboarding_profile', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/onboarding_profile',
    tbValidator(
      'json',
      Type.Object({
        email: Type.String(),
        profile: Type.Object(
          {},
          {
            description:
              "free-form context from the invite, every key optional. The frontend reads `touch_point` (answers onboarding's source question), `company` and `workspace_name` (prefill the first workspace's name), `hub_projects` (slugs surfaced first on an empty workspace), `tools` (integrations, used to pick hub projects when none are named) and `starter_prompts` (`[{label, prompt}]`, replacing the home page's example prompts); unknown keys are kept and ignored",
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/tokens/delete/:token_prefix',
    tbValidator('param', Type.Object({ token_prefix: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/tokens/update_scopes/:token_prefix',
    tbValidator('param', Type.Object({ token_prefix: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ scopes: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/tokens/update_limits/:token_prefix',
    tbValidator('param', Type.Object({ token_prefix: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        expiration: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'new expiration (null = never expires)',
            }),
            Type.Null(),
          ]),
        ),
        allowed_ips: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description: 'IPs or CIDRs the token may be used from (null = anywhere)',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/tokens/update_label/:token_prefix',
    tbValidator('param', Type.Object({ token_prefix: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ label: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/tokens/list',
    tbValidator(
      'query',
      Type.Object({
        exclude_ephemeral: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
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
        per_page: Type.Optional(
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
  .get('/users/tokens/risk_counts', (c) => { throw new Error('Not implemented') })
  .get('/users/tokens/risk_counts_as_super_admin', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/tokens/list_as_super_admin',
    tbValidator(
      'query',
      Type.Object({
        flag: Type.Optional(
          Type.Union([
            Type.Literal('all'),
            Type.Literal('superadmin'),
            Type.Literal('admin'),
            Type.Literal('all_workspaces'),
            Type.Literal('never_expires'),
            Type.Literal('unused'),
          ]),
        ),
        search: Type.Optional(Type.String()),
        per_page: Type.Optional(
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
        after_last_used_at: Type.Optional(Type.String({ format: 'date-time' })),
        after_token_prefix: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/tokens/delete_as_super_admin/:email/:token_prefix',
    tbValidator('param', Type.Object({ email: Type.String(), token_prefix: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
