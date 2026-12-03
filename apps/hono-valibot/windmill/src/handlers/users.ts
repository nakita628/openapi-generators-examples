import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  GlobalOffboardRequestSchema,
  NewTokenSchema,
  NewTokenImpersonateSchema,
  ExportedUserSchema,
} from '../components'

export const usersHandler = new Hono()
  .post('/users/setpassword', sValidator('json', v.object({ password: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/users/totp', (c) => { throw new Error('Not implemented') })
  .post('/users/totp/setup', sValidator('json', v.object({ password: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/users/totp/enable', sValidator('json', v.object({ code: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/users/totp/recovery_codes', sValidator('json', v.object({ code: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/users/totp/disable', sValidator('json', v.object({ code: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/users/totp/reset/:user', sValidator('param', v.object({ user: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/users/totp/enabled', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/set_password_of/:user',
    sValidator('param', v.object({ user: v.string() })),
    sValidator('json', v.object({ password: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/set_login_type/:user',
    sValidator('param', v.object({ user: v.string() })),
    sValidator('json', v.object({ login_type: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/create',
    sValidator(
      'json',
      v.object({
        email: v.string(),
        password: v.optional(v.string()),
        super_admin: v.boolean(),
        name: v.optional(v.string()),
        company: v.optional(v.string()),
        skip_email: v.optional(
          v.pipe(v.boolean(), v.description('Skip sending email notifications to the user')),
        ),
        login_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'password (default, requires `password`), pending_oauth (no credential until the first OAuth login proving the address adopts the account), or a configured OAuth login client key',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/update/:email',
    sValidator('param', v.object({ email: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          is_super_admin: v.boolean(),
          is_devops: v.boolean(),
          name: v.string(),
          disabled: v.boolean(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/username_info/:email',
    sValidator('param', v.object({ email: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/rename/:email',
    sValidator('param', v.object({ email: v.string() })),
    sValidator('json', v.object({ new_username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/change_email/:email',
    sValidator('param', v.object({ email: v.string() })),
    sValidator('json', v.object({ new_email: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/delete/:email', sValidator('param', v.object({ email: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/users/overwrite', sValidator('json', v.array(ExportedUserSchema)), (c) => { throw new Error('Not implemented') })
  .get('/users/export', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/ext_jwt_tokens',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          active_only: v.pipe(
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
    '/users/guests',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          per_page: v.pipe(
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
    '/users/onboarding',
    sValidator('json', v.partial(v.object({ touch_point: v.string(), use_case: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/offboard_preview/:email',
    sValidator('param', v.object({ email: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/offboard/:email',
    sValidator('param', v.object({ email: v.string() })),
    sValidator('json', GlobalOffboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/email', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/refresh_token',
    sValidator(
      'query',
      v.partial(
        v.object({
          if_expiring_in_less_than_s: v.pipe(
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
  .get('/users/tutorial_progress', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/tutorial_progress',
    sValidator(
      'json',
      v.partial(v.object({ progress: v.pipe(v.number(), v.integer()), skipped_all: v.boolean() })),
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
    sValidator('json', v.object({ workspace_id: v.string(), username: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/decline_invite',
    sValidator('json', v.object({ workspace_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/exists/:email', sValidator('param', v.object({ email: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/list_as_super_admin',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          active_only: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/tokens/create', sValidator('json', NewTokenSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/tokens/impersonate', sValidator('json', NewTokenImpersonateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/login_links',
    sValidator(
      'json',
      v.object({
        email: v.string(),
        expires_in_s: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('link lifetime in seconds, at most 900 (default 600)'),
          ),
        ),
        rd: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'same-origin path the browser lands on after login (default /user/workspaces)',
            ),
          ),
        ),
        require_login_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'mint only while the account still has this login type (for example pending_oauth), so a link stops working once the owner has set a password or signed in with a provider',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/cloud_trial_offer', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/cloud_trial_offer',
    sValidator(
      'json',
      v.object({
        email: v.string(),
        consumed: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'mark the offer used (a trial or subscription now exists) instead of recording it',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/cloud_trial_offer/go', (c) => { throw new Error('Not implemented') })
  .get('/users/onboarding_profile', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/onboarding_profile',
    sValidator(
      'json',
      v.object({
        email: v.string(),
        profile: v.pipe(
          v.object({}),
          v.description(
            "free-form context from the invite, every key optional. The frontend reads `touch_point` (answers onboarding's source question), `company` and `workspace_name` (prefill the first workspace's name), `hub_projects` (slugs surfaced first on an empty workspace), `tools` (integrations, used to pick hub projects when none are named) and `starter_prompts` (`[{label, prompt}]`, replacing the home page's example prompts); unknown keys are kept and ignored",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/tokens/delete/:token_prefix',
    sValidator('param', v.object({ token_prefix: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/tokens/update_scopes/:token_prefix',
    sValidator('param', v.object({ token_prefix: v.string() })),
    sValidator('json', v.partial(v.object({ scopes: v.nullable(v.array(v.string())) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/tokens/update_limits/:token_prefix',
    sValidator('param', v.object({ token_prefix: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('new expiration (null = never expires)'),
          ),
          allowed_ips: v.pipe(
            v.nullable(v.array(v.string())),
            v.description('IPs or CIDRs the token may be used from (null = anywhere)'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/tokens/update_label/:token_prefix',
    sValidator('param', v.object({ token_prefix: v.string() })),
    sValidator('json', v.partial(v.object({ label: v.nullable(v.string()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/tokens/list',
    sValidator(
      'query',
      v.partial(
        v.object({
          exclude_ephemeral: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          per_page: v.pipe(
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
  .get('/users/tokens/risk_counts', (c) => { throw new Error('Not implemented') })
  .get('/users/tokens/risk_counts_as_super_admin', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/tokens/list_as_super_admin',
    sValidator(
      'query',
      v.partial(
        v.object({
          flag: v.picklist([
            'all',
            'superadmin',
            'admin',
            'all_workspaces',
            'never_expires',
            'unused',
          ]),
          search: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          after_last_used_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          after_token_prefix: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/tokens/delete_as_super_admin/:email/:token_prefix',
    sValidator('param', v.object({ email: v.string(), token_prefix: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
