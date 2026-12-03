import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  GlobalOffboardRequestSchema,
  NewTokenSchema,
  NewTokenImpersonateSchema,
  ExportedUserSchema,
} from '../components'

export const usersHandler = new Hono()
  .post('/users/setpassword', sValidator('json', type({ password: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/users/totp', (c) => { throw new Error('Not implemented') })
  .post('/users/totp/setup', sValidator('json', type({ password: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/users/totp/enable', sValidator('json', type({ code: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/users/totp/recovery_codes', sValidator('json', type({ code: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/users/totp/disable', sValidator('json', type({ code: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/users/totp/reset/:user', sValidator('param', type({ user: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/users/totp/enabled', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/set_password_of/:user',
    sValidator('param', type({ user: 'string' })),
    sValidator('json', type({ password: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/set_login_type/:user',
    sValidator('param', type({ user: 'string' })),
    sValidator('json', type({ login_type: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/create',
    sValidator(
      'json',
      type({
        email: 'string',
        'password?': 'string',
        super_admin: 'boolean',
        'name?': 'string',
        'company?': 'string',
        'skip_email?': type('boolean').describe('Skip sending email notifications to the user'),
        'login_type?': type('string').describe(
          'password (default, requires `password`), pending_oauth (no credential until the first OAuth login proving the address adopts the account), or a configured OAuth login client key',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/update/:email',
    sValidator('param', type({ email: 'string' })),
    sValidator(
      'json',
      type({
        'is_super_admin?': 'boolean',
        'is_devops?': 'boolean',
        'name?': 'string',
        'disabled?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/username_info/:email', sValidator('param', type({ email: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/rename/:email',
    sValidator('param', type({ email: 'string' })),
    sValidator('json', type({ new_username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/change_email/:email',
    sValidator('param', type({ email: 'string' })),
    sValidator('json', type({ new_email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/delete/:email', sValidator('param', type({ email: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/users/overwrite', sValidator('json', type(ExportedUserSchema).array()), (c) => { throw new Error('Not implemented') })
  .get('/users/export', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/ext_jwt_tokens',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'active_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/guests',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/onboarding',
    sValidator('json', type({ 'touch_point?': 'string', 'use_case?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/offboard_preview/:email', sValidator('param', type({ email: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/offboard/:email',
    sValidator('param', type({ email: 'string' })),
    sValidator('json', GlobalOffboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/email', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/refresh_token',
    sValidator(
      'query',
      type({
        'if_expiring_in_less_than_s?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/tutorial_progress', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/tutorial_progress',
    sValidator('json', type({ 'progress?': 'number.integer', 'skipped_all?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/leave_instance', (c) => { throw new Error('Not implemented') })
  .get('/users/usage', (c) => { throw new Error('Not implemented') })
  .get('/users/all_runnables', (c) => { throw new Error('Not implemented') })
  .get('/users/whoami', (c) => { throw new Error('Not implemented') })
  .get('/users/list_invites', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/accept_invite',
    sValidator('json', type({ workspace_id: 'string', 'username?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/decline_invite', sValidator('json', type({ workspace_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/users/exists/:email', sValidator('param', type({ email: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/list_as_super_admin',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'active_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/tokens/create', sValidator('json', NewTokenSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/tokens/impersonate', sValidator('json', NewTokenImpersonateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/login_links',
    sValidator(
      'json',
      type({
        email: 'string',
        'expires_in_s?': type('number.integer').describe(
          'link lifetime in seconds, at most 900 (default 600)',
        ),
        'rd?': type('string').describe(
          'same-origin path the browser lands on after login (default /user/workspaces)',
        ),
        'require_login_type?': type('string').describe(
          'mint only while the account still has this login type (for example pending_oauth), so a link stops working once the owner has set a password or signed in with a provider',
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
      type({
        email: 'string',
        'consumed?': type('boolean').describe(
          'mark the offer used (a trial or subscription now exists) instead of recording it',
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
      type({
        email: 'string',
        profile: type({}).describe(
          "free-form context from the invite, every key optional. The frontend reads `touch_point` (answers onboarding's source question), `company` and `workspace_name` (prefill the first workspace's name), `hub_projects` (slugs surfaced first on an empty workspace), `tools` (integrations, used to pick hub projects when none are named) and `starter_prompts` (`[{label, prompt}]`, replacing the home page's example prompts); unknown keys are kept and ignored",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/tokens/delete/:token_prefix',
    sValidator('param', type({ token_prefix: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/tokens/update_scopes/:token_prefix',
    sValidator('param', type({ token_prefix: 'string' })),
    sValidator('json', type({ 'scopes?': 'string[] | null' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/tokens/update_limits/:token_prefix',
    sValidator('param', type({ token_prefix: 'string' })),
    sValidator(
      'json',
      type({
        'expiration?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('new expiration (null = never expires)'),
        'allowed_ips?': type('string[] | null').describe(
          'IPs or CIDRs the token may be used from (null = anywhere)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/tokens/update_label/:token_prefix',
    sValidator('param', type({ token_prefix: 'string' })),
    sValidator('json', type({ 'label?': 'string | null' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/tokens/list',
    sValidator(
      'query',
      type({
        'exclude_ephemeral?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/tokens/risk_counts', (c) => { throw new Error('Not implemented') })
  .get('/users/tokens/risk_counts_as_super_admin', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/tokens/list_as_super_admin',
    sValidator(
      'query',
      type({
        'flag?': "'all' | 'superadmin' | 'admin' | 'all_workspaces' | 'never_expires' | 'unused'",
        'search?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'after_last_used_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_token_prefix?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/tokens/delete_as_super_admin/:email/:token_prefix',
    sValidator('param', type({ email: 'string', token_prefix: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
