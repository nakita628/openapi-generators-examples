import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  GlobalOffboardRequestSchema,
  NewTokenSchema,
  NewTokenImpersonateSchema,
  ExportedUserSchema,
} from '../components'

export const usersHandler = new Hono()
  .post('/users/setpassword', sValidator('json', z.object({ password: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/users/totp', (c) => { throw new Error('Not implemented') })
  .post('/users/totp/setup', sValidator('json', z.object({ password: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/users/totp/enable', sValidator('json', z.object({ code: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/users/totp/recovery_codes', sValidator('json', z.object({ code: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/users/totp/disable', sValidator('json', z.object({ code: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/users/totp/reset/:user', sValidator('param', z.object({ user: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/users/totp/enabled', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/set_password_of/:user',
    sValidator('param', z.object({ user: z.string() })),
    sValidator('json', z.object({ password: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/set_login_type/:user',
    sValidator('param', z.object({ user: z.string() })),
    sValidator('json', z.object({ login_type: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/create',
    sValidator(
      'json',
      z.object({
        email: z.string(),
        password: z.string().exactOptional(),
        super_admin: z.boolean(),
        name: z.string().exactOptional(),
        company: z.string().exactOptional(),
        skip_email: z
          .boolean()
          .meta({ description: 'Skip sending email notifications to the user' })
          .exactOptional(),
        login_type: z
          .string()
          .meta({
            description:
              'password (default, requires `password`), pending_oauth (no credential until the first OAuth login proving the address adopts the account), or a configured OAuth login client key',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/update/:email',
    sValidator('param', z.object({ email: z.string() })),
    sValidator(
      'json',
      z.object({
        is_super_admin: z.boolean().exactOptional(),
        is_devops: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        disabled: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/username_info/:email',
    sValidator('param', z.object({ email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/rename/:email',
    sValidator('param', z.object({ email: z.string() })),
    sValidator('json', z.object({ new_username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/change_email/:email',
    sValidator('param', z.object({ email: z.string() })),
    sValidator('json', z.object({ new_email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/delete/:email', sValidator('param', z.object({ email: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/users/overwrite', sValidator('json', z.array(ExportedUserSchema)), (c) => { throw new Error('Not implemented') })
  .get('/users/export', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/ext_jwt_tokens',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        active_only: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/guests',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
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
    '/users/onboarding',
    sValidator(
      'json',
      z.object({ touch_point: z.string().exactOptional(), use_case: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/offboard_preview/:email',
    sValidator('param', z.object({ email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/offboard/:email',
    sValidator('param', z.object({ email: z.string() })),
    sValidator('json', GlobalOffboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/email', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/refresh_token',
    sValidator(
      'query',
      z.object({
        if_expiring_in_less_than_s: z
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
  .get('/users/tutorial_progress', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/tutorial_progress',
    sValidator(
      'json',
      z.object({ progress: z.int().exactOptional(), skipped_all: z.boolean().exactOptional() }),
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
      z.object({ workspace_id: z.string(), username: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/decline_invite',
    sValidator('json', z.object({ workspace_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/exists/:email', sValidator('param', z.object({ email: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/list_as_super_admin',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        active_only: z.stringbool().exactOptional(),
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
      z.object({
        email: z.string(),
        expires_in_s: z
          .int()
          .meta({ description: 'link lifetime in seconds, at most 900 (default 600)' })
          .exactOptional(),
        rd: z
          .string()
          .meta({
            description:
              'same-origin path the browser lands on after login (default /user/workspaces)',
          })
          .exactOptional(),
        require_login_type: z
          .string()
          .meta({
            description:
              'mint only while the account still has this login type (for example pending_oauth), so a link stops working once the owner has set a password or signed in with a provider',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/cloud_trial_offer', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/cloud_trial_offer',
    sValidator(
      'json',
      z.object({
        email: z.string(),
        consumed: z
          .boolean()
          .meta({
            description:
              'mark the offer used (a trial or subscription now exists) instead of recording it',
          })
          .exactOptional(),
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
      z.object({
        email: z.string(),
        profile: z
          .object({})
          .meta({
            description:
              "free-form context from the invite, every key optional. The frontend reads `touch_point` (answers onboarding's source question), `company` and `workspace_name` (prefill the first workspace's name), `hub_projects` (slugs surfaced first on an empty workspace), `tools` (integrations, used to pick hub projects when none are named) and `starter_prompts` (`[{label, prompt}]`, replacing the home page's example prompts); unknown keys are kept and ignored",
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/tokens/delete/:token_prefix',
    sValidator('param', z.object({ token_prefix: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/tokens/update_scopes/:token_prefix',
    sValidator('param', z.object({ token_prefix: z.string() })),
    sValidator('json', z.object({ scopes: z.array(z.string()).nullable().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/tokens/update_limits/:token_prefix',
    sValidator('param', z.object({ token_prefix: z.string() })),
    sValidator(
      'json',
      z.object({
        expiration: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'new expiration (null = never expires)' })
          .exactOptional(),
        allowed_ips: z
          .array(z.string())
          .nullable()
          .meta({ description: 'IPs or CIDRs the token may be used from (null = anywhere)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/tokens/update_label/:token_prefix',
    sValidator('param', z.object({ token_prefix: z.string() })),
    sValidator('json', z.object({ label: z.string().nullable().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/tokens/list',
    sValidator(
      'query',
      z.object({
        exclude_ephemeral: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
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
  .get('/users/tokens/risk_counts', (c) => { throw new Error('Not implemented') })
  .get('/users/tokens/risk_counts_as_super_admin', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/tokens/list_as_super_admin',
    sValidator(
      'query',
      z.object({
        flag: z
          .enum(['all', 'superadmin', 'admin', 'all_workspaces', 'never_expires', 'unused'])
          .exactOptional(),
        search: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        after_last_used_at: z.iso.datetime({ offset: true }).exactOptional(),
        after_token_prefix: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/tokens/delete_as_super_admin/:email/:token_prefix',
    sValidator('param', z.object({ email: z.string(), token_prefix: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
