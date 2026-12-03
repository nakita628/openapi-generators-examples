import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const groupsHandler = new Hono()
  .get(
    '/groups/:id.json',
    describeRoute({
      operationId: 'getGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  extras: v.strictObject({ visible_group_names: v.array(v.any()) }),
                  group: v.strictObject({
                    allow_membership_requests: v.boolean(),
                    allow_unknown_sender_topic_replies: v.boolean(),
                    associated_group_ids: v.optional(v.array(v.any())),
                    automatic: v.boolean(),
                    automatic_membership_email_domains: v.nullable(v.string()),
                    bio_cooked: v.nullable(v.string()),
                    bio_excerpt: v.nullable(v.string()),
                    bio_raw: v.nullable(v.string()),
                    can_admin_group: v.boolean(),
                    can_edit_group: v.optional(v.boolean()),
                    can_see_members: v.boolean(),
                    default_notification_level: v.pipe(v.number(), v.integer()),
                    email_from_alias: v.optional(v.nullable(v.string())),
                    email_password: v.nullable(v.string()),
                    email_username: v.nullable(v.string()),
                    flair_bg_color: v.nullable(v.string()),
                    flair_color: v.nullable(v.string()),
                    flair_url: v.nullable(v.string()),
                    full_name: v.nullable(v.string()),
                    grant_trust_level: v.nullable(v.string()),
                    has_messages: v.boolean(),
                    id: v.pipe(v.number(), v.integer()),
                    imap_enabled: v.optional(v.boolean()),
                    imap_last_error: v.nullable(v.string()),
                    imap_mailbox_name: v.string(),
                    imap_mailboxes: v.array(v.any()),
                    imap_new_emails: v.nullable(v.string()),
                    imap_old_emails: v.nullable(v.string()),
                    imap_port: v.nullable(v.string()),
                    imap_server: v.nullable(v.string()),
                    imap_ssl: v.nullable(v.string()),
                    imap_updated_at: v.optional(v.nullable(v.string())),
                    imap_updated_by: v.optional(v.nullable(v.object({}))),
                    incoming_email: v.nullable(v.string()),
                    is_group_owner_display: v.boolean(),
                    is_group_user: v.boolean(),
                    members_visibility_level: v.pipe(v.number(), v.integer()),
                    membership_request_template: v.nullable(v.string()),
                    mentionable: v.boolean(),
                    mentionable_level: v.pipe(v.number(), v.integer()),
                    message_count: v.pipe(v.number(), v.integer()),
                    messageable: v.boolean(),
                    messageable_level: v.pipe(v.number(), v.integer()),
                    muted_category_ids: v.array(v.any()),
                    muted_tags: v.optional(v.array(v.any())),
                    name: v.string(),
                    primary_group: v.boolean(),
                    public_admission: v.boolean(),
                    public_exit: v.boolean(),
                    publish_read_state: v.boolean(),
                    regular_category_ids: v.array(v.any()),
                    regular_tags: v.optional(v.array(v.any())),
                    smtp_enabled: v.optional(v.boolean()),
                    smtp_port: v.nullable(v.string()),
                    smtp_server: v.nullable(v.string()),
                    smtp_ssl: v.nullable(v.string()),
                    smtp_updated_at: v.optional(v.nullable(v.string())),
                    smtp_updated_by: v.optional(v.nullable(v.object({}))),
                    title: v.nullable(v.string()),
                    tracking_category_ids: v.array(v.any()),
                    tracking_tags: v.optional(v.array(v.any())),
                    user_count: v.pipe(v.number(), v.integer()),
                    visibility_level: v.pipe(v.number(), v.integer()),
                    watching_category_ids: v.array(v.any()),
                    watching_first_post_category_ids: v.array(v.any()),
                    watching_first_post_tags: v.optional(v.array(v.any())),
                    watching_tags: v.optional(v.array(v.any())),
                  }),
                }),
              ),
            },
          },
          description: 'success response',
        },
      },
      summary: 'Get a group',
      tags: ['Groups'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:id.json',
    describeRoute({
      operationId: 'updateGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) }),
                ),
              ),
            },
          },
          description: 'success response',
        },
      },
      summary: 'Update a group',
      tags: ['Groups'],
    }),
    validator(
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
    validator(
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
  .get(
    '/groups/:id/members.json',
    describeRoute({
      operationId: 'listGroupMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  members: v.array(
                    v.strictObject({
                      added_at: v.string(),
                      avatar_template: v.string(),
                      id: v.pipe(v.number(), v.integer()),
                      last_posted_at: v.string(),
                      last_seen_at: v.string(),
                      name: v.nullable(v.string()),
                      timezone: v.string(),
                      title: v.nullable(v.string()),
                      username: v.string(),
                    }),
                  ),
                  meta: v.strictObject({
                    limit: v.pipe(v.number(), v.integer()),
                    offset: v.pipe(v.number(), v.integer()),
                    total: v.pipe(v.number(), v.integer()),
                  }),
                  owners: v.array(
                    v.strictObject({
                      added_at: v.string(),
                      avatar_template: v.string(),
                      id: v.pipe(v.number(), v.integer()),
                      last_posted_at: v.string(),
                      last_seen_at: v.string(),
                      name: v.nullable(v.string()),
                      timezone: v.string(),
                      title: v.nullable(v.string()),
                      username: v.string(),
                    }),
                  ),
                }),
              ),
            },
          },
          description: 'success response',
        },
      },
      summary: 'List group members',
      tags: ['Groups'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:id/members.json',
    describeRoute({
      operationId: 'addGroupMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  emails: v.array(v.any()),
                  success: v.string(),
                  usernames: v.array(v.any()),
                }),
              ),
            },
          },
          description: 'success response',
        },
      },
      summary: 'Add group members',
      tags: ['Groups'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'removeGroupMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  skipped_usernames: v.array(v.any()),
                  success: v.string(),
                  usernames: v.array(v.any()),
                }),
              ),
            },
          },
          description: 'success response',
        },
      },
      summary: 'Remove group members',
      tags: ['Groups'],
    }),
    validator(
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
    validator(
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
