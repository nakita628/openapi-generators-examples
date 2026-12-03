import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminHandler = new Hono()
  .get('/admin/backups.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/backups.json',
    sValidator('json', v.strictObject({ with_uploads: v.boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/backups/:filename',
    sValidator('param', v.object({ filename: v.string() })),
    sValidator('query', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/backups/:filename',
    sValidator('param', v.object({ filename: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/badges.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/badges.json',
    sValidator(
      'json',
      v.strictObject({
        badge_type_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.'),
        ),
        name: v.pipe(v.string(), v.description('The name for the new badge.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/badges/:id.json',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.strictObject({
        badge_type_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.'),
        ),
        name: v.pipe(v.string(), v.description('The name for the new badge.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/badges/:id.json',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/groups.json',
    sValidator(
      'json',
      v.strictObject({
        group: v.strictObject({
          automatic_membership_email_domains: v.optional(
            v.pipe(v.string(), v.description('pipe|separated')),
          ),
          bio_raw: v.optional(v.pipe(v.string(), v.description('About Group'))),
          default_notification_level: v.optional(v.pipe(v.number(), v.integer())),
          flair_bg_color: v.optional(v.string()),
          flair_icon: v.optional(v.string()),
          flair_upload_id: v.optional(v.pipe(v.number(), v.integer())),
          full_name: v.optional(v.string()),
          muted_category_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
          name: v.string(),
          owner_usernames: v.optional(v.pipe(v.string(), v.description('comma,separated'))),
          primary_group: v.optional(v.boolean()),
          public_admission: v.optional(v.boolean()),
          public_exit: v.optional(v.boolean()),
          regular_category_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
          tracking_category_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
          usernames: v.optional(v.pipe(v.string(), v.description('comma,separated'))),
          visibility_level: v.optional(v.pipe(v.number(), v.integer())),
          watching_category_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
          watching_first_post_category_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/groups/:id.json',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/list/:flag.json',
    sValidator(
      'param',
      v.object({ flag: v.picklist(['active', 'new', 'staff', 'suspended', 'blocked', 'suspect']) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          order: v.picklist([
            'created',
            'last_emailed',
            'seen',
            'username',
            'email',
            'trust_level',
            'days_visited',
            'posts_read',
            'topics_viewed',
            'posts',
            'read_time',
          ]),
          asc: v.literal('true'),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          show_emails: v.pipe(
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
    '/admin/users/:id.json',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:id.json',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          block_email: v.boolean(),
          block_ip: v.boolean(),
          block_urls: v.boolean(),
          delete_posts: v.boolean(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id/anonymize.json',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:id/log_out.json',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id/silence.json',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          message: v.pipe(
            v.string(),
            v.description('Will send an email with this message when present'),
          ),
          post_action: v.pipe(v.string(), v.metadata({ examples: ['delete'] })),
          reason: v.string(),
          silenced_till: v.pipe(v.string(), v.metadata({ examples: ['2022-06-01T08:00:00.000Z'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id/suspend.json',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.strictObject({
        message: v.optional(
          v.pipe(v.string(), v.description('Will send an email with this message when present')),
        ),
        post_action: v.optional(v.pipe(v.string(), v.metadata({ examples: ['delete'] }))),
        reason: v.string(),
        suspend_until: v.pipe(v.string(), v.metadata({ examples: ['2121-02-22'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
