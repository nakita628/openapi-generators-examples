import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminHandler = new Hono()
  .get('/admin/backups.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/backups.json',
    sValidator('json', type({ with_uploads: 'boolean', '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/backups/:filename',
    sValidator('param', type({ filename: 'string' })),
    sValidator('query', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/admin/backups/:filename', sValidator('param', type({ filename: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/admin/badges.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/badges.json',
    sValidator(
      'json',
      type({
        name: type('string').describe('The name for the new badge.'),
        badge_type_id: type('number.integer').describe(
          'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/badges/:id.json',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        name: type('string').describe('The name for the new badge.'),
        badge_type_id: type('number.integer').describe(
          'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/badges/:id.json',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/groups.json',
    sValidator(
      'json',
      type({
        group: type({
          name: 'string',
          'full_name?': 'string',
          'bio_raw?': type('string').describe('About Group'),
          'usernames?': type('string').describe('comma,separated'),
          'owner_usernames?': type('string').describe('comma,separated'),
          'automatic_membership_email_domains?': type('string').describe('pipe|separated'),
          'visibility_level?': 'number.integer',
          'primary_group?': 'boolean',
          'flair_icon?': 'string',
          'flair_upload_id?': 'number.integer',
          'flair_bg_color?': 'string',
          'public_admission?': 'boolean',
          'public_exit?': 'boolean',
          'default_notification_level?': 'number.integer',
          'muted_category_ids?': 'number.integer[]',
          'regular_category_ids?': 'number.integer[]',
          'watching_category_ids?': 'number.integer[]',
          'tracking_category_ids?': 'number.integer[]',
          'watching_first_post_category_ids?': 'number.integer[]',
          '+': 'reject',
        }),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/groups/:id.json',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id.json',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:id.json',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'delete_posts?': 'boolean',
        'block_email?': 'boolean',
        'block_urls?': 'boolean',
        'block_ip?': 'boolean',
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id/activate.json',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id/deactivate.json',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id/suspend.json',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        suspend_until: 'string',
        reason: 'string',
        'message?': type('string').describe('Will send an email with this message when present'),
        'post_action?': 'string',
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id/silence.json',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        silenced_till: 'string',
        reason: 'string',
        'message?': type('string').describe('Will send an email with this message when present'),
        'post_action?': 'string',
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id/anonymize.json',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:id/merge.json',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    sValidator(
      'json',
      type({
        target_username: type('string').describe('Username of the user to merge into'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:id/log_out.json',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users.json',
    sValidator(
      'query',
      type({
        'order?':
          "'created' | 'last_emailed' | 'seen' | 'username' | 'email' | 'trust_level' | 'days_visited' | 'posts_read' | 'topics_viewed' | 'posts' | 'read_time'",
        'asc?': "'true'",
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'show_emails?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'stats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'email?': 'string',
        'ip?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/list/:flag.json',
    sValidator(
      'param',
      type({ flag: "'active' | 'new' | 'staff' | 'suspended' | 'blocked' | 'suspect'" }),
    ),
    sValidator(
      'query',
      type({
        'order?':
          "'created' | 'last_emailed' | 'seen' | 'username' | 'email' | 'trust_level' | 'days_visited' | 'posts_read' | 'topics_viewed' | 'posts' | 'read_time'",
        'asc?': "'true'",
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'show_emails?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'stats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'email?': 'string',
        'ip?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
