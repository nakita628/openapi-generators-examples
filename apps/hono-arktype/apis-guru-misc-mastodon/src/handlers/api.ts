import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get(
    '/api/oembed',
    sValidator(
      'query',
      type({
        'url?': 'string',
        'maxwidth?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'maxheight?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/proofs',
    sValidator('query', type({ 'provider?': 'string', 'username?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/accounts', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/accounts/relationships',
    sValidator(
      'query',
      type({
        id: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/search',
    sValidator(
      'query',
      type({
        q: 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'resolve?': 'string',
        'following?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/api/v1/accounts/update_credentials', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/accounts/verify_credentials', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/accounts/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/accounts/:id/block', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/accounts/:id/featured_tags', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/accounts/:id/follow', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/accounts/:id/followers',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'max_id?': 'string',
        'since_id?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:id/following',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'max_id?': 'string',
        'since_id?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:id/identity_proofs',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/accounts/:id/lists', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/accounts/:id/mute', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/accounts/:id/note', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/accounts/:id/pin', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/accounts/:id/statuses', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/accounts/:id/unblock', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/accounts/:id/unfollow', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/accounts/:id/unmute', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/accounts/:id/unpin', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/admin/accounts',
    sValidator(
      'query',
      type({
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'remote?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'by_domain?': 'string',
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'silenced?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'suspended?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'staff?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'username?': 'string',
        'display_name?': 'string',
        'email?': 'string',
        'ip?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/admin/accounts/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/admin/accounts/:id/action',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        'report_id?': type('string').describe(
          'ID of an associated report that caused this action to be taken',
        ),
        'send_email_notification?': type('boolean').describe(
          'Whether an email should be sent to the user with the above information.',
        ),
        'text?': type('string').describe(
          'Additional text for clarification of why this action was taken',
        ),
        'type?': type("'none' | 'disable' | 'silence' | 'suspend'").describe(
          'Type of action to be taken. Enumerable oneOf: none disable silence suspend',
        ),
        'warning_preset_id?': type('string').describe('ID of a preset warning'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/accounts/:id/approve',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/admin/accounts/:id/enable', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/admin/accounts/:id/reject', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/admin/accounts/:id/unsilence',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/accounts/:id/unsuspend',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/admin/reports',
    sValidator(
      'query',
      type({
        'resolved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'account_id?': 'string',
        'target_account_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/admin/reports/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/admin/reports/:id/assign_to_self',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/admin/reports/:id/reopen', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/admin/reports/:id/resolve', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/admin/reports/:id/unassign',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/announcements',
    sValidator(
      'query',
      type({
        'with_dismissed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/announcements/:id/dismiss', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/announcements/:id/reactions/:name',
    sValidator('param', type({ id: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/announcements/:id/reactions/:name',
    sValidator('param', type({ id: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/apps', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/apps/verify_credentials', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/blocks',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'max_id?': 'string',
        'since_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bookmarks',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'max_id?': 'string',
        'since_id?': 'string',
        'min_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/conversations',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'max_id?': 'string',
        'since_id?': 'string',
        'min_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/conversations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/conversations/:id/read', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/custom_emojis', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/directory',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order?': "'active' | 'new'",
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/domain_blocks',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'max_id?': 'string',
        'since_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/domain_blocks', (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/domain_blocks', sValidator('query', type({ domain: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/endorsements',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'max_id?': 'string',
        'since_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/favourites',
    sValidator('query', type({ 'limit?': 'string', 'max_id?': 'string', 'min_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/featured_tags', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/featured_tags', sValidator('json', type({ 'name?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/featured_tags/suggestions', (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/featured_tags/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/filters', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/filters', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/filters/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put('/api/v1/filters/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/filters/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/follow_requests',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/follow_requests/:id/authorize',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/follow_requests/:id/reject',
    sValidator('param', type({ id: 'string' })),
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
      type({
        'replies_policy?': type("'followed' | 'list' | 'none'").describe(
          'Enumerable oneOf followed list none. Defaults to list.',
        ),
        'title?': type('string').describe('The title of the list to be created.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/lists',
    sValidator(
      'json',
      type({
        'replies_policy?': type("'followed' | 'list' | 'none'").describe(
          'Enumerable oneOf followed list none. Defaults to list.',
        ),
        title: type('string').describe('The title of the list to be created.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/lists', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/lists/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/lists/:id/accounts',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'max_id?': 'string',
        'since_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/lists/:id/accounts',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({ account_ids: type('string[]').describe('Array of account IDs to add to the list.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/lists/:id/accounts',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        account_ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/markers',
    sValidator(
      'query',
      type({
        timeline: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({})).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/markers', sValidator('json', type({})), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/media', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/media/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/media/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/mutes',
    sValidator('query', type({ 'limit?': 'string', 'max_id?': 'string', 'since_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notifications',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'max_id?': 'string',
        'since_id?': 'string',
        'min_id?': 'string',
        'exclude_types?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'account_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/notifications/clear', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/notifications/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/notifications/:id/dismiss', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/polls/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/polls/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ choices: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/preferences', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/push/subscription', (c) => { throw new Error('Not implemented') })
  .put('/api/v1/push/subscription', sValidator('json', type({ data: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/push/subscription',
    sValidator('json', type({ data: 'string', subscription: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/push/subscription', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/reports',
    sValidator(
      'json',
      type({
        account_id: type('string').describe('ID of the account to report'),
        'comment?': type('string').describe('Reason for the report (default max 1000 characters)'),
        'forward?': type('boolean').describe(
          'If the account is remote, should the report be forwarded to the remote admin?',
        ),
        'status_ids?': type('string[]').describe(
          'Array of Statuses to attach to the report, for context',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/scheduled_statuses',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'max_id?': 'string',
        'since_id?': 'string',
        'min_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/scheduled_statuses/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/scheduled_statuses/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        'scheduled_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'ISO 8601 Datetime at which the status will be published. Must be at least 5 minutes into the future.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/scheduled_statuses/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/statuses',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator(
      'json',
      type(
        type({
          'in_reply_to_id?': type('string').describe(
            'ID of the status being replied to, if status is a reply',
          ),
          'language?': type('string').describe('ISO 639 language code for this status.'),
          'media_ids?': type('string[]').describe(
            'Array of Attachment ids to be attached as media. If provided, `status` becomes optional, and `poll` cannot be used.',
          ),
          'poll?': type(type({})).array(),
          'scheduled_at?': type('string').describe(
            'ISO 8601 Datetime at which to schedule a status. Providing this paramter will cause ScheduledStatus to be returned instead of Status. Must be at least 5 minutes in the future.',
          ),
          'sensitive?': type('boolean').describe('Mark status and attached media as sensitive?'),
          'spoiler_text?': type('string').describe(
            'Text to be shown as a warning or subject before the actual content. Statuses are generally collapsed behind this field.',
          ),
          'status?': type('string').describe(
            'Text content of the status. If `media_ids` is provided, this becomes optional. Attaching a `poll` is optional while `status` is provided.',
          ),
          'visibility?': type("'public' | 'unlisted' | 'private' | 'direct'").describe(
            'Visibility of the posted status. Enumerable oneOf public, unlisted, private, direct.',
          ),
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/statuses/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/statuses/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/statuses/:id/bookmark', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/statuses/:id/context', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/statuses/:id/favourite', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/statuses/:id/favourited_by', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/statuses/:id/mute', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/statuses/:id/pin', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/statuses/:id/reblog',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        'visibility?': type('string').describe(
          'any visibility except limited or direct (i.e. public, unlisted, private). Defaults to public. Currently unused in UI.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/statuses/:id/reblogged_by', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/statuses/:id/unbookmark', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/statuses/:id/unfavourite', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/statuses/:id/unmute', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/statuses/:id/unpin', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/statuses/:id/unreblog', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/suggestions',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/suggestions/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/timelines/home',
    sValidator(
      'query',
      type({
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'max_id?': 'string',
        'since_id?': 'string',
        'min_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/timelines/list/:list_id',
    sValidator('param', type({ list_id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'max_id?': 'string',
        'since_id?': 'string',
        'min_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/timelines/public',
    sValidator(
      'query',
      type({
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'remote?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'only_media?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'max_id?': 'string',
        'since_id?': 'string',
        'min_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/timelines/tag/:hashtag',
    sValidator('param', type({ hashtag: 'string' })),
    sValidator(
      'query',
      type({
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'remote?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'only_media?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'max_id?': 'string',
        'since_id?': 'string',
        'min_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/trends',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/search',
    sValidator(
      'query',
      type({
        q: 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'resolve?': 'string',
        'following?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'account_id?': 'string',
        'max_id?': 'string',
        'min_id?': 'string',
        'type?': "'accounts' | 'hashtags' | 'statuses'",
        'exclude_unreviewed?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
