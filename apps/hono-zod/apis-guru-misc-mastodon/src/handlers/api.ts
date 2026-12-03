import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/oembed',
    sValidator(
      'query',
      z.object({
        url: z.string().exactOptional(),
        maxwidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(400)
          .exactOptional(),
        maxheight: z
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
  .get(
    '/api/proofs',
    sValidator(
      'query',
      z.object({ provider: z.string().exactOptional(), username: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/accounts', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/accounts/relationships',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/search',
    sValidator(
      'query',
      z.object({
        q: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(40)
          .exactOptional(),
        resolve: z.string().exactOptional(),
        following: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/api/v1/accounts/update_credentials', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/accounts/verify_credentials', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/accounts/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/accounts/:id/block', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/accounts/:id/featured_tags',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/accounts/:id/follow', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/accounts/:id/followers',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(40)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:id/following',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(40)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:id/identity_proofs',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/accounts/:id/lists', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/accounts/:id/mute', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/accounts/:id/note', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/accounts/:id/pin', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/accounts/:id/statuses',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:id/unblock',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:id/unfollow',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/accounts/:id/unmute', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/accounts/:id/unpin', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/admin/accounts',
    sValidator(
      'query',
      z.object({
        local: z.stringbool().exactOptional(),
        remote: z.stringbool().exactOptional(),
        by_domain: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
        pending: z.stringbool().exactOptional(),
        disabled: z.stringbool().exactOptional(),
        silenced: z.stringbool().exactOptional(),
        suspended: z.stringbool().exactOptional(),
        staff: z.stringbool().exactOptional(),
        username: z.string().exactOptional(),
        display_name: z.string().exactOptional(),
        email: z.string().exactOptional(),
        ip: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/admin/accounts/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/admin/accounts/:id/action',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        report_id: z
          .string()
          .meta({ description: 'ID of an associated report that caused this action to be taken' })
          .exactOptional(),
        send_email_notification: z
          .boolean()
          .meta({
            description: 'Whether an email should be sent to the user with the above information.',
          })
          .exactOptional(),
        text: z
          .string()
          .meta({ description: 'Additional text for clarification of why this action was taken' })
          .exactOptional(),
        type: z
          .enum(['none', 'disable', 'silence', 'suspend'])
          .meta({
            description:
              'Type of action to be taken. Enumerable oneOf: none disable silence suspend',
          })
          .exactOptional(),
        warning_preset_id: z
          .string()
          .meta({ description: 'ID of a preset warning' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/accounts/:id/approve',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/accounts/:id/enable',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/accounts/:id/reject',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/accounts/:id/unsilence',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/accounts/:id/unsuspend',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/admin/reports',
    sValidator(
      'query',
      z.object({
        resolved: z.stringbool().exactOptional(),
        account_id: z.string().exactOptional(),
        target_account_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/admin/reports/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/admin/reports/:id/assign_to_self',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/reports/:id/reopen',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/reports/:id/resolve',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/reports/:id/unassign',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/announcements',
    sValidator('query', z.object({ with_dismissed: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/announcements/:id/dismiss',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/announcements/:id/reactions/:name',
    sValidator('param', z.object({ id: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/announcements/:id/reactions/:name',
    sValidator('param', z.object({ id: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/apps', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/apps/verify_credentials', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/blocks',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bookmarks',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
        min_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/conversations',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
        min_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/conversations/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/conversations/:id/read',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/custom_emojis', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/directory',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(40)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        order: z.enum(['active', 'new']).default('active').exactOptional(),
        local: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/domain_blocks',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/domain_blocks', (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/domain_blocks', sValidator('query', z.object({ domain: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/endorsements',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(40)
          .exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/favourites',
    sValidator(
      'query',
      z.object({
        limit: z.string().exactOptional(),
        max_id: z.string().exactOptional(),
        min_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/featured_tags', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/featured_tags',
    sValidator('json', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/featured_tags/suggestions', (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/featured_tags/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/filters', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/filters', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/filters/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put('/api/v1/filters/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/filters/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/follow_requests',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(40)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/follow_requests/:id/authorize',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/follow_requests/:id/reject',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/instance', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/instance/activity', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/instance/peers', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/lists', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/lists',
    sValidator(
      'json',
      z.object({
        replies_policy: z
          .enum(['followed', 'list', 'none'])
          .default('list')
          .meta({ description: 'Enumerable oneOf followed list none. Defaults to list.' })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'The title of the list to be created.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/lists',
    sValidator(
      'json',
      z.object({
        replies_policy: z
          .enum(['followed', 'list', 'none'])
          .default('list')
          .meta({ description: 'Enumerable oneOf followed list none. Defaults to list.' })
          .exactOptional(),
        title: z.string().meta({ description: 'The title of the list to be created.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/lists', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/lists/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/lists/:id/accounts',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(40)
          .exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/lists/:id/accounts',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        account_ids: z
          .array(z.string())
          .meta({ description: 'Array of account IDs to add to the list.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/lists/:id/accounts',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        account_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/markers',
    sValidator(
      'query',
      z.object({
        timeline: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/markers', sValidator('json', z.object({})), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/media', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/media/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/media/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/mutes',
    sValidator(
      'query',
      z.object({
        limit: z.string().exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notifications',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
        min_id: z.string().exactOptional(),
        exclude_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        account_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/notifications/clear', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/notifications/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/notifications/:id/dismiss',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/polls/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/polls/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.object({ choices: z.array(z.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/preferences', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/push/subscription', (c) => { throw new Error('Not implemented') })
  .put('/api/v1/push/subscription', sValidator('json', z.object({ data: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/push/subscription',
    sValidator('json', z.object({ data: z.string(), subscription: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/push/subscription', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/reports',
    sValidator(
      'json',
      z.object({
        account_id: z.string().meta({ description: 'ID of the account to report' }),
        comment: z
          .string()
          .meta({ description: 'Reason for the report (default max 1000 characters)' })
          .exactOptional(),
        forward: z
          .boolean()
          .meta({
            description:
              'If the account is remote, should the report be forwarded to the remote admin?',
          })
          .exactOptional(),
        status_ids: z
          .array(z.string())
          .meta({ description: 'Array of Statuses to attach to the report, for context' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/scheduled_statuses',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
        min_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/scheduled_statuses/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/scheduled_statuses/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        scheduled_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'ISO 8601 Datetime at which the status will be published. Must be at least 5 minutes into the future.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/scheduled_statuses/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/statuses',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator(
      'json',
      z.array(
        z.object({
          in_reply_to_id: z
            .string()
            .meta({ description: 'ID of the status being replied to, if status is a reply' })
            .exactOptional(),
          language: z
            .string()
            .meta({ description: 'ISO 639 language code for this status.' })
            .exactOptional(),
          media_ids: z
            .array(z.string())
            .meta({
              description:
                'Array of Attachment ids to be attached as media. If provided, `status` becomes optional, and `poll` cannot be used.',
            })
            .exactOptional(),
          poll: z.array(z.object({})).exactOptional(),
          scheduled_at: z
            .string()
            .meta({
              description:
                'ISO 8601 Datetime at which to schedule a status. Providing this paramter will cause ScheduledStatus to be returned instead of Status. Must be at least 5 minutes in the future.',
            })
            .exactOptional(),
          sensitive: z
            .boolean()
            .meta({ description: 'Mark status and attached media as sensitive?' })
            .exactOptional(),
          spoiler_text: z
            .string()
            .meta({
              description:
                'Text to be shown as a warning or subject before the actual content. Statuses are generally collapsed behind this field.',
            })
            .exactOptional(),
          status: z
            .string()
            .meta({
              description:
                'Text content of the status. If `media_ids` is provided, this becomes optional. Attaching a `poll` is optional while `status` is provided.',
            })
            .exactOptional(),
          visibility: z
            .enum(['public', 'unlisted', 'private', 'direct'])
            .meta({
              description:
                'Visibility of the posted status. Enumerable oneOf public, unlisted, private, direct.',
            })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/statuses/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/statuses/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/statuses/:id/bookmark',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/statuses/:id/context', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/statuses/:id/favourite',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/statuses/:id/favourited_by',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/statuses/:id/mute', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/statuses/:id/pin', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/statuses/:id/reblog',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        visibility: z
          .string()
          .meta({
            description:
              'any visibility except limited or direct (i.e. public, unlisted, private). Defaults to public. Currently unused in UI.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/statuses/:id/reblogged_by',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/statuses/:id/unbookmark',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/statuses/:id/unfavourite',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/statuses/:id/unmute', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/statuses/:id/unpin', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/statuses/:id/unreblog',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/suggestions',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(40)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/suggestions/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/timelines/home',
    sValidator(
      'query',
      z.object({
        local: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
        min_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/timelines/list/:list_id',
    sValidator('param', z.object({ list_id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
        min_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/timelines/public',
    sValidator(
      'query',
      z.object({
        local: z.stringbool().default(false).exactOptional(),
        remote: z.stringbool().default(false).exactOptional(),
        only_media: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
        min_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/timelines/tag/:hashtag',
    sValidator('param', z.object({ hashtag: z.string() })),
    sValidator(
      'query',
      z.object({
        local: z.stringbool().default(false).exactOptional(),
        remote: z.stringbool().default(false).exactOptional(),
        only_media: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
        min_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/trends',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/search',
    sValidator(
      'query',
      z.object({
        q: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        resolve: z.string().exactOptional(),
        following: z.stringbool().exactOptional(),
        account_id: z.string().exactOptional(),
        max_id: z.string().exactOptional(),
        min_id: z.string().exactOptional(),
        type: z.enum(['accounts', 'hashtags', 'statuses']).exactOptional(),
        exclude_unreviewed: z.stringbool().exactOptional(),
        offset: z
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
