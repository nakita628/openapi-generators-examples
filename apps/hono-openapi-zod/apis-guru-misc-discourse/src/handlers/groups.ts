import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.strictObject({
                  extras: z.strictObject({ visible_group_names: z.array(z.any()) }),
                  group: z.strictObject({
                    allow_membership_requests: z.boolean(),
                    allow_unknown_sender_topic_replies: z.boolean(),
                    associated_group_ids: z.array(z.any()).exactOptional(),
                    automatic: z.boolean(),
                    automatic_membership_email_domains: z.string().nullable(),
                    bio_cooked: z.string().nullable(),
                    bio_excerpt: z.string().nullable(),
                    bio_raw: z.string().nullable(),
                    can_admin_group: z.boolean(),
                    can_edit_group: z.boolean().exactOptional(),
                    can_see_members: z.boolean(),
                    default_notification_level: z.int(),
                    email_from_alias: z.string().nullable().exactOptional(),
                    email_password: z.string().nullable(),
                    email_username: z.string().nullable(),
                    flair_bg_color: z.string().nullable(),
                    flair_color: z.string().nullable(),
                    flair_url: z.string().nullable(),
                    full_name: z.string().nullable(),
                    grant_trust_level: z.string().nullable(),
                    has_messages: z.boolean(),
                    id: z.int(),
                    imap_enabled: z.boolean().exactOptional(),
                    imap_last_error: z.string().nullable(),
                    imap_mailbox_name: z.string(),
                    imap_mailboxes: z.array(z.any()),
                    imap_new_emails: z.string().nullable(),
                    imap_old_emails: z.string().nullable(),
                    imap_port: z.string().nullable(),
                    imap_server: z.string().nullable(),
                    imap_ssl: z.string().nullable(),
                    imap_updated_at: z.string().nullable().exactOptional(),
                    imap_updated_by: z.object({}).nullable().exactOptional(),
                    incoming_email: z.string().nullable(),
                    is_group_owner_display: z.boolean(),
                    is_group_user: z.boolean(),
                    members_visibility_level: z.int(),
                    membership_request_template: z.string().nullable(),
                    mentionable: z.boolean(),
                    mentionable_level: z.int(),
                    message_count: z.int(),
                    messageable: z.boolean(),
                    messageable_level: z.int(),
                    muted_category_ids: z.array(z.any()),
                    muted_tags: z.array(z.any()).exactOptional(),
                    name: z.string(),
                    primary_group: z.boolean(),
                    public_admission: z.boolean(),
                    public_exit: z.boolean(),
                    publish_read_state: z.boolean(),
                    regular_category_ids: z.array(z.any()),
                    regular_tags: z.array(z.any()).exactOptional(),
                    smtp_enabled: z.boolean().exactOptional(),
                    smtp_port: z.string().nullable(),
                    smtp_server: z.string().nullable(),
                    smtp_ssl: z.string().nullable(),
                    smtp_updated_at: z.string().nullable().exactOptional(),
                    smtp_updated_by: z.object({}).nullable().exactOptional(),
                    title: z.string().nullable(),
                    tracking_category_ids: z.array(z.any()),
                    tracking_tags: z.array(z.any()).exactOptional(),
                    user_count: z.int(),
                    visibility_level: z.int(),
                    watching_category_ids: z.array(z.any()),
                    watching_first_post_category_ids: z.array(z.any()),
                    watching_first_post_tags: z.array(z.any()).exactOptional(),
                    watching_tags: z.array(z.any()).exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
                z.object({
                  success: z
                    .string()
                    .meta({ examples: ['OK'] })
                    .exactOptional(),
                }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        group: z.strictObject({
          automatic_membership_email_domains: z
            .string()
            .meta({ description: 'pipe|separated' })
            .exactOptional(),
          bio_raw: z.string().meta({ description: 'About Group' }).exactOptional(),
          default_notification_level: z.int().exactOptional(),
          flair_bg_color: z.string().exactOptional(),
          flair_icon: z.string().exactOptional(),
          flair_upload_id: z.int().exactOptional(),
          full_name: z.string().exactOptional(),
          muted_category_ids: z.array(z.int()).exactOptional(),
          name: z.string(),
          owner_usernames: z.string().meta({ description: 'comma,separated' }).exactOptional(),
          primary_group: z.boolean().exactOptional(),
          public_admission: z.boolean().exactOptional(),
          public_exit: z.boolean().exactOptional(),
          regular_category_ids: z.array(z.int()).exactOptional(),
          tracking_category_ids: z.array(z.int()).exactOptional(),
          usernames: z.string().meta({ description: 'comma,separated' }).exactOptional(),
          visibility_level: z.int().exactOptional(),
          watching_category_ids: z.array(z.int()).exactOptional(),
          watching_first_post_category_ids: z.array(z.int()).exactOptional(),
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
                z.strictObject({
                  members: z.array(
                    z.strictObject({
                      added_at: z.string(),
                      avatar_template: z.string(),
                      id: z.int(),
                      last_posted_at: z.string(),
                      last_seen_at: z.string(),
                      name: z.string().nullable(),
                      timezone: z.string(),
                      title: z.string().nullable(),
                      username: z.string(),
                    }),
                  ),
                  meta: z.strictObject({ limit: z.int(), offset: z.int(), total: z.int() }),
                  owners: z.array(
                    z.strictObject({
                      added_at: z.string(),
                      avatar_template: z.string(),
                      id: z.int(),
                      last_posted_at: z.string(),
                      last_seen_at: z.string(),
                      name: z.string().nullable(),
                      timezone: z.string(),
                      title: z.string().nullable(),
                      username: z.string(),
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
    validator('param', z.object({ id: z.string() })),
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
                z.strictObject({
                  emails: z.array(z.any()),
                  success: z.string(),
                  usernames: z.array(z.any()),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        usernames: z
          .string()
          .meta({ description: 'comma separated list', examples: ['username1,username2'] })
          .exactOptional(),
      }),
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
                z.strictObject({
                  skipped_usernames: z.array(z.any()),
                  success: z.string(),
                  usernames: z.array(z.any()),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        usernames: z
          .string()
          .meta({ description: 'comma separated list', examples: ['username1,username2'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
