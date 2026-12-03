import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminHandler = new Hono()
  .get('/admin/backups.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/backups.json',
    sValidator('json', z.strictObject({ with_uploads: z.boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/backups/:filename',
    sValidator('param', z.object({ filename: z.string() })),
    sValidator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/backups/:filename',
    sValidator('param', z.object({ filename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/badges.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/badges.json',
    sValidator(
      'json',
      z.strictObject({
        name: z.string().meta({ description: 'The name for the new badge.' }),
        badge_type_id: z
          .int()
          .meta({
            description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/badges/:id.json',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.strictObject({
        name: z.string().meta({ description: 'The name for the new badge.' }),
        badge_type_id: z
          .int()
          .meta({
            description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/badges/:id.json',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/groups.json',
    sValidator(
      'json',
      z.strictObject({
        group: z.strictObject({
          name: z.string(),
          full_name: z.string().exactOptional(),
          bio_raw: z.string().meta({ description: 'About Group' }).exactOptional(),
          usernames: z.string().meta({ description: 'comma,separated' }).exactOptional(),
          owner_usernames: z.string().meta({ description: 'comma,separated' }).exactOptional(),
          automatic_membership_email_domains: z
            .string()
            .meta({ description: 'pipe|separated' })
            .exactOptional(),
          visibility_level: z.int().exactOptional(),
          primary_group: z.boolean().exactOptional(),
          flair_icon: z.string().exactOptional(),
          flair_upload_id: z.int().exactOptional(),
          flair_bg_color: z.string().exactOptional(),
          public_admission: z.boolean().exactOptional(),
          public_exit: z.boolean().exactOptional(),
          default_notification_level: z.int().exactOptional(),
          muted_category_ids: z.array(z.int()).exactOptional(),
          regular_category_ids: z.array(z.int()).exactOptional(),
          watching_category_ids: z.array(z.int()).exactOptional(),
          tracking_category_ids: z.array(z.int()).exactOptional(),
          watching_first_post_category_ids: z.array(z.int()).exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/groups/:id.json',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id.json',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:id.json',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.strictObject({
        delete_posts: z.boolean().exactOptional(),
        block_email: z.boolean().exactOptional(),
        block_urls: z.boolean().exactOptional(),
        block_ip: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id/activate.json',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id/deactivate.json',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id/suspend.json',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.strictObject({
        suspend_until: z.string().meta({ examples: ['2121-02-22'] }),
        reason: z.string(),
        message: z
          .string()
          .meta({ description: 'Will send an email with this message when present' })
          .exactOptional(),
        post_action: z
          .string()
          .meta({ examples: ['delete'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id/silence.json',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.strictObject({
        silenced_till: z.string().meta({ examples: ['2022-06-01T08:00:00.000Z'] }),
        reason: z.string(),
        message: z
          .string()
          .meta({ description: 'Will send an email with this message when present' })
          .exactOptional(),
        post_action: z
          .string()
          .meta({ examples: ['delete'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id/anonymize.json',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:id/merge.json',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    sValidator(
      'json',
      z.strictObject({
        target_username: z.string().meta({ description: 'Username of the user to merge into' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:id/log_out.json',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users.json',
    sValidator(
      'query',
      z.object({
        order: z
          .enum([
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
          ])
          .exactOptional(),
        asc: z.literal('true').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        show_emails: z.stringbool().exactOptional(),
        stats: z.stringbool().exactOptional(),
        email: z.string().exactOptional(),
        ip: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/list/:flag.json',
    sValidator(
      'param',
      z.object({ flag: z.enum(['active', 'new', 'staff', 'suspended', 'blocked', 'suspect']) }),
    ),
    sValidator(
      'query',
      z.object({
        order: z
          .enum([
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
          ])
          .exactOptional(),
        asc: z.literal('true').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        show_emails: z.stringbool().exactOptional(),
        stats: z.stringbool().exactOptional(),
        email: z.string().exactOptional(),
        ip: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
