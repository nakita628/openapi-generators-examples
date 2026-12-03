import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/oembed',
    sValidator(
      'query',
      v.object({
        url: v.optional(v.string()),
        maxwidth: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '400',
          ),
          v.metadata({ default: 400 }),
        ),
        maxheight: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/proofs',
    sValidator('query', v.partial(v.object({ provider: v.string(), username: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/accounts', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/accounts/relationships',
    sValidator(
      'query',
      v.object({
        id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/search',
    sValidator(
      'query',
      v.object({
        q: v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '40',
          ),
          v.metadata({ default: 40 }),
        ),
        resolve: v.optional(v.string()),
        following: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/api/v1/accounts/update_credentials', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/accounts/verify_credentials', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/accounts/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/accounts/:id/block', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/accounts/:id/featured_tags',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/accounts/:id/follow', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/accounts/:id/followers',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '40',
          ),
          v.metadata({ default: 40 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:id/following',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '40',
          ),
          v.metadata({ default: 40 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:id/identity_proofs',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/accounts/:id/lists', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/accounts/:id/mute', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/accounts/:id/note', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/accounts/:id/pin', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/accounts/:id/statuses',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:id/unblock',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:id/unfollow',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/accounts/:id/unmute', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/accounts/:id/unpin', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/admin/accounts',
    sValidator(
      'query',
      v.partial(
        v.object({
          local: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          remote: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          by_domain: v.string(),
          active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          pending: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          disabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          silenced: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          suspended: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          staff: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          username: v.string(),
          display_name: v.string(),
          email: v.string(),
          ip: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/admin/accounts/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/admin/accounts/:id/action',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          report_id: v.pipe(
            v.string(),
            v.description('ID of an associated report that caused this action to be taken'),
          ),
          send_email_notification: v.pipe(
            v.boolean(),
            v.description(
              'Whether an email should be sent to the user with the above information.',
            ),
          ),
          text: v.pipe(
            v.string(),
            v.description('Additional text for clarification of why this action was taken'),
          ),
          type: v.pipe(
            v.picklist(['none', 'disable', 'silence', 'suspend']),
            v.description(
              'Type of action to be taken. Enumerable oneOf: none disable silence suspend',
            ),
          ),
          warning_preset_id: v.pipe(v.string(), v.description('ID of a preset warning')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/accounts/:id/approve',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/accounts/:id/enable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/accounts/:id/reject',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/accounts/:id/unsilence',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/accounts/:id/unsuspend',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/admin/reports',
    sValidator(
      'query',
      v.partial(
        v.object({
          resolved: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          account_id: v.string(),
          target_account_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/admin/reports/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/admin/reports/:id/assign_to_self',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/reports/:id/reopen',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/reports/:id/resolve',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/reports/:id/unassign',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/announcements',
    sValidator(
      'query',
      v.partial(
        v.object({
          with_dismissed: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/announcements/:id/dismiss',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/announcements/:id/reactions/:name',
    sValidator('param', v.object({ id: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/announcements/:id/reactions/:name',
    sValidator('param', v.object({ id: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/apps', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/apps/verify_credentials', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/blocks',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          max_id: v.string(),
          since_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bookmarks',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          max_id: v.string(),
          since_id: v.string(),
          min_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/conversations',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/conversations/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/conversations/:id/read',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/custom_emojis', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/directory',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '40',
          ),
          v.metadata({ default: 40 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        order: v.optional(v.picklist(['active', 'new']), 'active'),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/domain_blocks',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          max_id: v.string(),
          since_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/domain_blocks', (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/domain_blocks', sValidator('query', v.object({ domain: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/endorsements',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '40',
          ),
          v.metadata({ default: 40 }),
        ),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/favourites',
    sValidator(
      'query',
      v.partial(v.object({ limit: v.string(), max_id: v.string(), min_id: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/featured_tags', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/featured_tags',
    sValidator('json', v.partial(v.object({ name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/featured_tags/suggestions', (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/featured_tags/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/filters', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/filters', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/filters/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put('/api/v1/filters/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/filters/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/follow_requests',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '40',
          ),
          v.metadata({ default: 40 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/follow_requests/:id/authorize',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/follow_requests/:id/reject',
    sValidator('param', v.object({ id: v.string() })),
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
      v.object({
        replies_policy: v.pipe(
          v.optional(v.picklist(['followed', 'list', 'none']), 'list'),
          v.description('Enumerable oneOf followed list none. Defaults to list.'),
        ),
        title: v.optional(
          v.pipe(v.string(), v.description('The title of the list to be created.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/lists',
    sValidator(
      'json',
      v.object({
        replies_policy: v.pipe(
          v.optional(v.picklist(['followed', 'list', 'none']), 'list'),
          v.description('Enumerable oneOf followed list none. Defaults to list.'),
        ),
        title: v.pipe(v.string(), v.description('The title of the list to be created.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/lists', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/lists/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/lists/:id/accounts',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '40',
          ),
          v.metadata({ default: 40 }),
        ),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/lists/:id/accounts',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.object({
        account_ids: v.pipe(
          v.array(v.string()),
          v.description('Array of account IDs to add to the list.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/lists/:id/accounts',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        account_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/markers',
    sValidator(
      'query',
      v.object({
        timeline: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.object({})),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/markers', sValidator('json', v.object({})), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/media', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/media/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/media/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/mutes',
    sValidator(
      'query',
      v.partial(v.object({ limit: v.string(), max_id: v.string(), since_id: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notifications',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
        exclude_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        account_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/notifications/clear', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/notifications/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/notifications/:id/dismiss',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/polls/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/polls/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.object({ choices: v.array(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/preferences', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/push/subscription', (c) => { throw new Error('Not implemented') })
  .put('/api/v1/push/subscription', sValidator('json', v.object({ data: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/push/subscription',
    sValidator('json', v.object({ data: v.string(), subscription: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/push/subscription', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/reports',
    sValidator(
      'json',
      v.object({
        account_id: v.pipe(v.string(), v.description('ID of the account to report')),
        comment: v.optional(
          v.pipe(v.string(), v.description('Reason for the report (default max 1000 characters)')),
        ),
        forward: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If the account is remote, should the report be forwarded to the remote admin?',
            ),
          ),
        ),
        status_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Array of Statuses to attach to the report, for context'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/scheduled_statuses',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/scheduled_statuses/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/scheduled_statuses/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          scheduled_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'ISO 8601 Datetime at which the status will be published. Must be at least 5 minutes into the future.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/scheduled_statuses/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/statuses',
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator(
      'json',
      v.array(
        v.partial(
          v.object({
            in_reply_to_id: v.pipe(
              v.string(),
              v.description('ID of the status being replied to, if status is a reply'),
            ),
            language: v.pipe(v.string(), v.description('ISO 639 language code for this status.')),
            media_ids: v.pipe(
              v.array(v.string()),
              v.description(
                'Array of Attachment ids to be attached as media. If provided, `status` becomes optional, and `poll` cannot be used.',
              ),
            ),
            poll: v.array(v.object({})),
            scheduled_at: v.pipe(
              v.string(),
              v.description(
                'ISO 8601 Datetime at which to schedule a status. Providing this paramter will cause ScheduledStatus to be returned instead of Status. Must be at least 5 minutes in the future.',
              ),
            ),
            sensitive: v.pipe(
              v.boolean(),
              v.description('Mark status and attached media as sensitive?'),
            ),
            spoiler_text: v.pipe(
              v.string(),
              v.description(
                'Text to be shown as a warning or subject before the actual content. Statuses are generally collapsed behind this field.',
              ),
            ),
            status: v.pipe(
              v.string(),
              v.description(
                'Text content of the status. If `media_ids` is provided, this becomes optional. Attaching a `poll` is optional while `status` is provided.',
              ),
            ),
            visibility: v.pipe(
              v.picklist(['public', 'unlisted', 'private', 'direct']),
              v.description(
                'Visibility of the posted status. Enumerable oneOf public, unlisted, private, direct.',
              ),
            ),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/statuses/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/statuses/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/statuses/:id/bookmark',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/statuses/:id/context', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/statuses/:id/favourite',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/statuses/:id/favourited_by',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/statuses/:id/mute', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/statuses/:id/pin', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/statuses/:id/reblog',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          visibility: v.pipe(
            v.string(),
            v.description(
              'any visibility except limited or direct (i.e. public, unlisted, private). Defaults to public. Currently unused in UI.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/statuses/:id/reblogged_by',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/statuses/:id/unbookmark',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/statuses/:id/unfavourite',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/statuses/:id/unmute', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/statuses/:id/unpin', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/statuses/:id/unreblog',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/suggestions',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '40',
          ),
          v.metadata({ default: 40 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/suggestions/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/timelines/home',
    sValidator(
      'query',
      v.object({
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/timelines/list/:list_id',
    sValidator('param', v.object({ list_id: v.string() })),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/timelines/public',
    sValidator(
      'query',
      v.object({
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        remote: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        only_media: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/timelines/tag/:hashtag',
    sValidator('param', v.object({ hashtag: v.string() })),
    sValidator(
      'query',
      v.object({
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        remote: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        only_media: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/trends',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/search',
    sValidator(
      'query',
      v.object({
        q: v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        resolve: v.optional(v.string()),
        following: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        account_id: v.optional(v.string()),
        max_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
        type: v.optional(v.picklist(['accounts', 'hashtags', 'statuses'])),
        exclude_unreviewed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
