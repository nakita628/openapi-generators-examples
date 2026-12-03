import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const groupsHandler = new Hono()
  .get('/groups/:name.json', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/groups/:id.json',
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
        group: v.strictObject({
          name: v.string(),
          full_name: v.optional(v.string()),
          bio_raw: v.optional(v.pipe(v.string(), v.description('About Group'))),
          usernames: v.optional(v.pipe(v.string(), v.description('comma,separated'))),
          owner_usernames: v.optional(v.pipe(v.string(), v.description('comma,separated'))),
          automatic_membership_email_domains: v.optional(
            v.pipe(v.string(), v.description('pipe|separated')),
          ),
          visibility_level: v.optional(v.pipe(v.number(), v.integer())),
          primary_group: v.optional(v.boolean()),
          flair_icon: v.optional(v.string()),
          flair_upload_id: v.optional(v.pipe(v.number(), v.integer())),
          flair_bg_color: v.optional(v.string()),
          public_admission: v.optional(v.boolean()),
          public_exit: v.optional(v.boolean()),
          default_notification_level: v.optional(v.pipe(v.number(), v.integer())),
          muted_category_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
          regular_category_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
          watching_category_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
          tracking_category_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
          watching_first_post_category_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/by-id/:id.json', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/groups/:name/members.json', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/groups/:id/members.json',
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
          usernames: v.pipe(
            v.string(),
            v.description('comma separated list'),
            v.metadata({ examples: ['username1,username2'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:id/members.json',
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
          usernames: v.pipe(
            v.string(),
            v.description('comma separated list'),
            v.metadata({ examples: ['username1,username2'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
