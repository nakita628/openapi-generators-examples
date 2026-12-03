import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const groupsHandler = new Hono()
  .get(
    '/groups/:name.json',
    describeRoute({
      summary: 'Get a group',
      tags: ['Groups'],
      operationId: 'getGroup',
      responses: {
        '200': {
          description: 'success response',
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  group: v.strictObject({
                    id: v.pipe(v.number(), v.integer()),
                    automatic: v.boolean(),
                    name: v.string(),
                    user_count: v.optional(v.pipe(v.number(), v.integer())),
                    mentionable_level: v.pipe(v.number(), v.integer()),
                    messageable_level: v.pipe(v.number(), v.integer()),
                    visibility_level: v.pipe(v.number(), v.integer()),
                    primary_group: v.boolean(),
                    title: v.nullable(v.string()),
                    grant_trust_level: v.nullable(v.string()),
                    incoming_email: v.nullable(v.string()),
                    has_messages: v.boolean(),
                    flair_url: v.nullable(v.string()),
                    flair_bg_color: v.nullable(v.string()),
                    flair_color: v.nullable(v.string()),
                    bio_raw: v.nullable(v.string()),
                    bio_cooked: v.nullable(v.string()),
                    bio_excerpt: v.nullable(v.string()),
                    public_admission: v.boolean(),
                    public_exit: v.boolean(),
                    allow_membership_requests: v.boolean(),
                    full_name: v.nullable(v.string()),
                    default_notification_level: v.pipe(v.number(), v.integer()),
                    membership_request_template: v.nullable(v.string()),
                    is_group_user: v.boolean(),
                    members_visibility_level: v.pipe(v.number(), v.integer()),
                    can_see_members: v.boolean(),
                    can_admin_group: v.boolean(),
                    can_edit_group: v.optional(v.boolean()),
                    publish_read_state: v.boolean(),
                    is_group_owner_display: v.boolean(),
                    mentionable: v.boolean(),
                    messageable: v.boolean(),
                    automatic_membership_email_domains: v.nullable(v.string()),
                    smtp_updated_at: v.optional(v.nullable(v.string())),
                    smtp_updated_by: v.optional(v.nullable(v.object({}))),
                    smtp_enabled: v.optional(v.boolean()),
                    smtp_server: v.nullable(v.string()),
                    smtp_port: v.nullable(v.string()),
                    smtp_ssl_mode: v.nullable(v.pipe(v.number(), v.integer())),
                    email_username: v.nullable(v.string()),
                    email_from_alias: v.optional(v.nullable(v.string())),
                    email_password: v.nullable(v.string()),
                    message_count: v.pipe(v.number(), v.integer()),
                    allow_unknown_sender_topic_replies: v.boolean(),
                    associated_group_ids: v.optional(v.array(v.any())),
                    watching_category_ids: v.array(v.any()),
                    tracking_category_ids: v.array(v.any()),
                    watching_first_post_category_ids: v.array(v.any()),
                    regular_category_ids: v.array(v.any()),
                    muted_category_ids: v.array(v.any()),
                    watching_tags: v.optional(v.array(v.any())),
                    watching_first_post_tags: v.optional(v.array(v.any())),
                    tracking_tags: v.optional(v.array(v.any())),
                    regular_tags: v.optional(v.array(v.any())),
                    muted_tags: v.optional(v.array(v.any())),
                  }),
                  extras: v.strictObject({ visible_group_names: v.array(v.any()) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:id.json',
    describeRoute({
      summary: 'Update a group',
      tags: ['Groups'],
      operationId: 'updateGroup',
      responses: {
        '200': {
          description: 'success response',
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) }),
              ),
            },
          },
        },
      },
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
  .get(
    '/groups/by-id/:id.json',
    describeRoute({
      summary: 'Get a group by id',
      tags: ['Groups'],
      operationId: 'getGroupById',
      responses: {
        '200': {
          description: 'success response (by id)',
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  group: v.strictObject({
                    id: v.pipe(v.number(), v.integer()),
                    automatic: v.boolean(),
                    name: v.string(),
                    user_count: v.optional(v.pipe(v.number(), v.integer())),
                    mentionable_level: v.pipe(v.number(), v.integer()),
                    messageable_level: v.pipe(v.number(), v.integer()),
                    visibility_level: v.pipe(v.number(), v.integer()),
                    primary_group: v.boolean(),
                    title: v.nullable(v.string()),
                    grant_trust_level: v.nullable(v.string()),
                    incoming_email: v.nullable(v.string()),
                    has_messages: v.boolean(),
                    flair_url: v.nullable(v.string()),
                    flair_bg_color: v.nullable(v.string()),
                    flair_color: v.nullable(v.string()),
                    bio_raw: v.nullable(v.string()),
                    bio_cooked: v.nullable(v.string()),
                    bio_excerpt: v.nullable(v.string()),
                    public_admission: v.boolean(),
                    public_exit: v.boolean(),
                    allow_membership_requests: v.boolean(),
                    full_name: v.nullable(v.string()),
                    default_notification_level: v.pipe(v.number(), v.integer()),
                    membership_request_template: v.nullable(v.string()),
                    is_group_user: v.boolean(),
                    members_visibility_level: v.pipe(v.number(), v.integer()),
                    can_see_members: v.boolean(),
                    can_admin_group: v.boolean(),
                    can_edit_group: v.optional(v.boolean()),
                    publish_read_state: v.boolean(),
                    is_group_owner_display: v.boolean(),
                    mentionable: v.boolean(),
                    messageable: v.boolean(),
                    automatic_membership_email_domains: v.nullable(v.string()),
                    smtp_updated_at: v.optional(v.nullable(v.string())),
                    smtp_updated_by: v.optional(v.nullable(v.object({}))),
                    smtp_enabled: v.optional(v.boolean()),
                    smtp_server: v.nullable(v.string()),
                    smtp_port: v.nullable(v.string()),
                    smtp_ssl_mode: v.nullable(v.pipe(v.number(), v.integer())),
                    email_username: v.nullable(v.string()),
                    email_from_alias: v.optional(v.nullable(v.string())),
                    email_password: v.nullable(v.string()),
                    message_count: v.pipe(v.number(), v.integer()),
                    allow_unknown_sender_topic_replies: v.boolean(),
                    associated_group_ids: v.optional(v.array(v.any())),
                    watching_category_ids: v.array(v.any()),
                    tracking_category_ids: v.array(v.any()),
                    watching_first_post_category_ids: v.array(v.any()),
                    regular_category_ids: v.array(v.any()),
                    muted_category_ids: v.array(v.any()),
                    watching_tags: v.optional(v.array(v.any())),
                    watching_first_post_tags: v.optional(v.array(v.any())),
                    tracking_tags: v.optional(v.array(v.any())),
                    regular_tags: v.optional(v.array(v.any())),
                    muted_tags: v.optional(v.array(v.any())),
                  }),
                  extras: v.strictObject({ visible_group_names: v.array(v.any()) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:name/members.json',
    describeRoute({
      summary: 'List group members',
      tags: ['Groups'],
      operationId: 'listGroupMembers',
      responses: {
        '200': {
          description: 'success response',
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  members: v.array(
                    v.strictObject({
                      id: v.pipe(v.number(), v.integer()),
                      username: v.string(),
                      name: v.nullable(v.string()),
                      avatar_template: v.string(),
                      title: v.nullable(v.string()),
                      last_posted_at: v.string(),
                      last_seen_at: v.string(),
                      added_at: v.string(),
                      timezone: v.string(),
                    }),
                  ),
                  owners: v.array(
                    v.strictObject({
                      id: v.pipe(v.number(), v.integer()),
                      username: v.string(),
                      name: v.nullable(v.string()),
                      avatar_template: v.string(),
                      title: v.nullable(v.string()),
                      last_posted_at: v.string(),
                      last_seen_at: v.string(),
                      added_at: v.string(),
                      timezone: v.string(),
                    }),
                  ),
                  meta: v.strictObject({
                    total: v.pipe(v.number(), v.integer()),
                    limit: v.pipe(v.number(), v.integer()),
                    offset: v.pipe(v.number(), v.integer()),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:id/members.json',
    describeRoute({
      summary: 'Add group members',
      tags: ['Groups'],
      operationId: 'addGroupMembers',
      responses: {
        '200': {
          description: 'success response',
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  success: v.string(),
                  usernames: v.array(v.any()),
                  emails: v.array(v.any()),
                }),
              ),
            },
          },
        },
      },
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
      summary: 'Remove group members',
      tags: ['Groups'],
      operationId: 'removeGroupMembers',
      responses: {
        '200': {
          description: 'success response',
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  success: v.string(),
                  usernames: v.array(v.any()),
                  skipped_usernames: v.array(v.any()),
                }),
              ),
            },
          },
        },
      },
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
