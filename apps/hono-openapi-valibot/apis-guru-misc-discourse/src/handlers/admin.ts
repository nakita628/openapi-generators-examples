import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const adminHandler = new Hono()
  .get(
    '/admin/backups.json',
    describeRoute({
      operationId: 'getBackups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.array(
                    v.object({
                      filename: v.string(),
                      last_modified: v.string(),
                      size: v.pipe(v.number(), v.integer()),
                    }),
                  ),
                  v.minLength(1),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
            },
          },
          description: 'success response',
        },
      },
      summary: 'List backups',
      tags: ['Backups'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/backups.json',
    describeRoute({
      operationId: 'createBackup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) }),
              ),
            },
          },
          description: 'success response',
        },
      },
      summary: 'Create backup',
      tags: ['Backups'],
    }),
    validator('json', v.strictObject({ with_uploads: v.boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/backups/:filename',
    describeRoute({
      operationId: 'downloadBackup',
      responses: { '200': { description: 'success response' } },
      summary: 'Download backup',
      tags: ['Backups'],
    }),
    validator('param', v.object({ filename: v.string() })),
    validator('query', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/backups/:filename',
    describeRoute({
      operationId: 'sendDownloadBackupEmail',
      responses: { '200': { description: 'success response' } },
      summary: 'Send download backup email',
      tags: ['Backups'],
    }),
    validator('param', v.object({ filename: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/badges.json',
    describeRoute({
      operationId: 'adminListBadges',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  admin_badges: v.strictObject({
                    badge_grouping_ids: v.array(v.any()),
                    badge_ids: v.array(v.any()),
                    badge_type_ids: v.array(v.any()),
                    protected_system_fields: v.array(v.any()),
                    triggers: v.strictObject({
                      none: v.pipe(v.number(), v.integer()),
                      post_action: v.pipe(v.number(), v.integer()),
                      post_revision: v.pipe(v.number(), v.integer()),
                      trust_level_change: v.pipe(v.number(), v.integer()),
                      user_change: v.pipe(v.number(), v.integer()),
                    }),
                  }),
                  badge_groupings: v.array(
                    v.strictObject({
                      description: v.nullable(v.string()),
                      id: v.pipe(v.number(), v.integer()),
                      name: v.string(),
                      position: v.pipe(v.number(), v.integer()),
                      system: v.boolean(),
                    }),
                  ),
                  badge_types: v.array(
                    v.strictObject({
                      id: v.pipe(v.number(), v.integer()),
                      name: v.string(),
                      sort_order: v.pipe(v.number(), v.integer()),
                    }),
                  ),
                  badges: v.array(
                    v.strictObject({
                      allow_title: v.boolean(),
                      auto_revoke: v.boolean(),
                      badge_grouping_id: v.pipe(v.number(), v.integer()),
                      badge_type_id: v.pipe(v.number(), v.integer()),
                      description: v.string(),
                      enabled: v.boolean(),
                      grant_count: v.pipe(v.number(), v.integer()),
                      i18n_name: v.optional(v.nullable(v.string())),
                      icon: v.string(),
                      id: v.pipe(v.number(), v.integer()),
                      image_url: v.nullable(v.string()),
                      listable: v.boolean(),
                      long_description: v.string(),
                      manually_grantable: v.boolean(),
                      multiple_grant: v.boolean(),
                      name: v.string(),
                      query: v.nullable(v.string()),
                      show_posts: v.boolean(),
                      slug: v.string(),
                      system: v.boolean(),
                      target_posts: v.boolean(),
                      trigger: v.nullable(v.pipe(v.number(), v.integer())),
                    }),
                  ),
                }),
              ),
            },
          },
          description: 'success response',
        },
      },
      summary: 'List badges',
      tags: ['Badges'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/badges.json',
    describeRoute({
      operationId: 'createBadge',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  badge: v.strictObject({
                    allow_title: v.boolean(),
                    auto_revoke: v.boolean(),
                    badge_grouping_id: v.pipe(v.number(), v.integer()),
                    badge_type_id: v.pipe(v.number(), v.integer()),
                    description: v.string(),
                    enabled: v.boolean(),
                    grant_count: v.pipe(v.number(), v.integer()),
                    icon: v.string(),
                    id: v.pipe(v.number(), v.integer()),
                    image_url: v.nullable(v.string()),
                    listable: v.boolean(),
                    long_description: v.string(),
                    manually_grantable: v.boolean(),
                    multiple_grant: v.boolean(),
                    name: v.string(),
                    query: v.nullable(v.string()),
                    show_posts: v.boolean(),
                    slug: v.string(),
                    system: v.boolean(),
                    target_posts: v.boolean(),
                    trigger: v.nullable(v.string()),
                  }),
                  badge_types: v.array(
                    v.strictObject({
                      id: v.pipe(v.number(), v.integer()),
                      name: v.string(),
                      sort_order: v.pipe(v.number(), v.integer()),
                    }),
                  ),
                }),
              ),
            },
          },
          description: 'success response',
        },
      },
      summary: 'Create badge',
      tags: ['Badges'],
    }),
    validator(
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
    describeRoute({
      operationId: 'updateBadge',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  badge: v.strictObject({
                    allow_title: v.boolean(),
                    auto_revoke: v.boolean(),
                    badge_grouping_id: v.pipe(v.number(), v.integer()),
                    badge_type_id: v.pipe(v.number(), v.integer()),
                    description: v.string(),
                    enabled: v.boolean(),
                    grant_count: v.pipe(v.number(), v.integer()),
                    icon: v.string(),
                    id: v.pipe(v.number(), v.integer()),
                    image_url: v.nullable(v.string()),
                    listable: v.boolean(),
                    long_description: v.string(),
                    manually_grantable: v.boolean(),
                    multiple_grant: v.boolean(),
                    name: v.string(),
                    query: v.nullable(v.string()),
                    show_posts: v.boolean(),
                    slug: v.string(),
                    system: v.boolean(),
                    target_posts: v.boolean(),
                    trigger: v.nullable(v.string()),
                  }),
                  badge_types: v.array(
                    v.strictObject({
                      id: v.pipe(v.number(), v.integer()),
                      name: v.string(),
                      sort_order: v.pipe(v.number(), v.integer()),
                    }),
                  ),
                }),
              ),
            },
          },
          description: 'success response',
        },
      },
      summary: 'Update badge',
      tags: ['Badges'],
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
    describeRoute({
      operationId: 'deleteBadge',
      responses: { '200': { description: 'success response' } },
      summary: 'Delete badge',
      tags: ['Badges'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/groups.json',
    describeRoute({
      operationId: 'createGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  basic_group: v.strictObject({
                    allow_membership_requests: v.boolean(),
                    automatic: v.boolean(),
                    bio_cooked: v.nullable(v.string()),
                    bio_excerpt: v.nullable(v.string()),
                    bio_raw: v.nullable(v.string()),
                    can_admin_group: v.boolean(),
                    can_edit_group: v.optional(v.boolean()),
                    can_see_members: v.boolean(),
                    default_notification_level: v.pipe(v.number(), v.integer()),
                    flair_bg_color: v.nullable(v.string()),
                    flair_color: v.nullable(v.string()),
                    flair_url: v.nullable(v.string()),
                    full_name: v.nullable(v.string()),
                    grant_trust_level: v.nullable(v.string()),
                    has_messages: v.boolean(),
                    id: v.pipe(v.number(), v.integer()),
                    incoming_email: v.nullable(v.string()),
                    members_visibility_level: v.pipe(v.number(), v.integer()),
                    membership_request_template: v.nullable(v.string()),
                    mentionable_level: v.pipe(v.number(), v.integer()),
                    messageable_level: v.pipe(v.number(), v.integer()),
                    name: v.string(),
                    primary_group: v.boolean(),
                    public_admission: v.boolean(),
                    public_exit: v.boolean(),
                    publish_read_state: v.boolean(),
                    title: v.nullable(v.string()),
                    user_count: v.pipe(v.number(), v.integer()),
                    visibility_level: v.pipe(v.number(), v.integer()),
                  }),
                }),
              ),
            },
          },
          description: 'group created',
        },
      },
      summary: 'Create a group',
      tags: ['Groups'],
    }),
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
  .delete(
    '/admin/groups/:id.json',
    describeRoute({
      operationId: 'deleteGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) }),
              ),
            },
          },
          description: 'response',
        },
      },
      summary: 'Delete a group',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/list/:flag.json',
    describeRoute({
      operationId: 'adminListUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.array(
                    v.object({
                      active: v.boolean(),
                      admin: v.boolean(),
                      avatar_template: v.string(),
                      created_at: v.string(),
                      created_at_age: v.nullable(v.number()),
                      days_visited: v.pipe(v.number(), v.integer()),
                      email: v.optional(v.string()),
                      flag_level: v.pipe(v.number(), v.integer()),
                      id: v.pipe(v.number(), v.integer()),
                      last_emailed_age: v.nullable(v.number()),
                      last_emailed_at: v.nullable(v.string()),
                      last_seen_age: v.nullable(v.number()),
                      last_seen_at: v.nullable(v.string()),
                      manual_locked_trust_level: v.nullable(v.string()),
                      moderator: v.boolean(),
                      name: v.nullable(v.string()),
                      post_count: v.pipe(v.number(), v.integer()),
                      posts_read_count: v.pipe(v.number(), v.integer()),
                      secondary_emails: v.optional(v.array(v.any())),
                      staged: v.boolean(),
                      time_read: v.pipe(v.number(), v.integer()),
                      title: v.nullable(v.string()),
                      topics_entered: v.pipe(v.number(), v.integer()),
                      trust_level: v.pipe(v.number(), v.integer()),
                      username: v.string(),
                    }),
                  ),
                  v.minLength(1),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
            },
          },
          description: 'response',
        },
      },
      summary: 'Get a list of users',
      tags: ['Users', 'Admin'],
    }),
    validator(
      'param',
      v.object({ flag: v.picklist(['active', 'new', 'staff', 'suspended', 'blocked', 'suspect']) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'adminGetUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  active: v.boolean(),
                  admin: v.boolean(),
                  api_key_count: v.pipe(v.number(), v.integer()),
                  approved_by: v.nullable(
                    v.strictObject({
                      avatar_template: v.string(),
                      id: v.pipe(v.number(), v.integer()),
                      name: v.string(),
                      username: v.string(),
                    }),
                  ),
                  associated_accounts: v.optional(v.array(v.any())),
                  avatar_template: v.string(),
                  badge_count: v.pipe(v.number(), v.integer()),
                  bounce_score: v.nullable(v.pipe(v.number(), v.integer())),
                  can_activate: v.boolean(),
                  can_be_anonymized: v.boolean(),
                  can_be_deleted: v.boolean(),
                  can_be_merged: v.boolean(),
                  can_deactivate: v.boolean(),
                  can_delete_all_posts: v.boolean(),
                  can_delete_sso_record: v.boolean(),
                  can_disable_second_factor: v.boolean(),
                  can_grant_admin: v.boolean(),
                  can_grant_moderation: v.boolean(),
                  can_impersonate: v.boolean(),
                  can_revoke_admin: v.boolean(),
                  can_revoke_moderation: v.boolean(),
                  can_send_activation_email: v.boolean(),
                  can_view_action_logs: v.boolean(),
                  created_at: v.string(),
                  created_at_age: v.nullable(v.number()),
                  days_visited: v.pipe(v.number(), v.integer()),
                  external_ids: v.object({}),
                  flag_level: v.pipe(v.number(), v.integer()),
                  flags_given_count: v.pipe(v.number(), v.integer()),
                  flags_received_count: v.pipe(v.number(), v.integer()),
                  full_suspend_reason: v.nullable(v.string()),
                  groups: v.array(
                    v.strictObject({
                      allow_membership_requests: v.boolean(),
                      automatic: v.boolean(),
                      bio_cooked: v.nullable(v.string()),
                      bio_excerpt: v.nullable(v.string()),
                      bio_raw: v.nullable(v.string()),
                      can_admin_group: v.boolean(),
                      can_see_members: v.boolean(),
                      default_notification_level: v.pipe(v.number(), v.integer()),
                      display_name: v.string(),
                      flair_bg_color: v.nullable(v.string()),
                      flair_color: v.nullable(v.string()),
                      flair_url: v.nullable(v.string()),
                      full_name: v.nullable(v.string()),
                      grant_trust_level: v.nullable(v.string()),
                      has_messages: v.boolean(),
                      id: v.pipe(v.number(), v.integer()),
                      incoming_email: v.nullable(v.string()),
                      members_visibility_level: v.pipe(v.number(), v.integer()),
                      membership_request_template: v.nullable(v.string()),
                      mentionable_level: v.pipe(v.number(), v.integer()),
                      messageable_level: v.pipe(v.number(), v.integer()),
                      name: v.string(),
                      primary_group: v.boolean(),
                      public_admission: v.boolean(),
                      public_exit: v.boolean(),
                      publish_read_state: v.boolean(),
                      title: v.nullable(v.string()),
                      user_count: v.pipe(v.number(), v.integer()),
                      visibility_level: v.pipe(v.number(), v.integer()),
                    }),
                  ),
                  id: v.pipe(v.number(), v.integer()),
                  ip_address: v.string(),
                  last_emailed_age: v.nullable(v.number()),
                  last_emailed_at: v.nullable(v.string()),
                  last_seen_age: v.nullable(v.number()),
                  last_seen_at: v.nullable(v.string()),
                  like_count: v.pipe(v.number(), v.integer()),
                  like_given_count: v.pipe(v.number(), v.integer()),
                  manual_locked_trust_level: v.nullable(v.string()),
                  moderator: v.boolean(),
                  name: v.nullable(v.string()),
                  next_penalty: v.optional(v.string()),
                  penalty_counts: v.optional(
                    v.strictObject({
                      silenced: v.pipe(v.number(), v.integer()),
                      suspended: v.pipe(v.number(), v.integer()),
                    }),
                  ),
                  post_count: v.pipe(v.number(), v.integer()),
                  post_edits_count: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
                  posts_read_count: v.pipe(v.number(), v.integer()),
                  primary_group_id: v.nullable(v.string()),
                  private_topics_count: v.pipe(v.number(), v.integer()),
                  registration_ip_address: v.nullable(v.string()),
                  reset_bounce_score_after: v.nullable(v.string()),
                  silence_reason: v.nullable(v.string()),
                  silenced_by: v.nullable(v.string()),
                  single_sign_on_record: v.nullable(v.string()),
                  staged: v.boolean(),
                  suspended_by: v.nullable(v.string()),
                  time_read: v.pipe(v.number(), v.integer()),
                  title: v.nullable(v.string()),
                  tl3_requirements: v.optional(
                    v.strictObject({
                      days_visited: v.pipe(v.number(), v.integer()),
                      max_flagged_by_users: v.pipe(v.number(), v.integer()),
                      max_flagged_posts: v.pipe(v.number(), v.integer()),
                      min_days_visited: v.pipe(v.number(), v.integer()),
                      min_likes_given: v.pipe(v.number(), v.integer()),
                      min_likes_received: v.pipe(v.number(), v.integer()),
                      min_likes_received_days: v.pipe(v.number(), v.integer()),
                      min_likes_received_users: v.pipe(v.number(), v.integer()),
                      min_posts_read: v.pipe(v.number(), v.integer()),
                      min_posts_read_all_time: v.pipe(v.number(), v.integer()),
                      min_topics_replied_to: v.pipe(v.number(), v.integer()),
                      min_topics_viewed: v.pipe(v.number(), v.integer()),
                      min_topics_viewed_all_time: v.pipe(v.number(), v.integer()),
                      num_flagged_by_users: v.pipe(v.number(), v.integer()),
                      num_flagged_posts: v.pipe(v.number(), v.integer()),
                      num_likes_given: v.pipe(v.number(), v.integer()),
                      num_likes_received: v.pipe(v.number(), v.integer()),
                      num_likes_received_days: v.pipe(v.number(), v.integer()),
                      num_likes_received_users: v.pipe(v.number(), v.integer()),
                      num_topics_replied_to: v.pipe(v.number(), v.integer()),
                      on_grace_period: v.boolean(),
                      penalty_counts: v.strictObject({
                        silenced: v.pipe(v.number(), v.integer()),
                        suspended: v.pipe(v.number(), v.integer()),
                        total: v.pipe(v.number(), v.integer()),
                      }),
                      posts_read: v.pipe(v.number(), v.integer()),
                      posts_read_all_time: v.pipe(v.number(), v.integer()),
                      requirements_lost: v.boolean(),
                      requirements_met: v.boolean(),
                      time_period: v.pipe(v.number(), v.integer()),
                      topics_viewed: v.pipe(v.number(), v.integer()),
                      topics_viewed_all_time: v.pipe(v.number(), v.integer()),
                      trust_level_locked: v.boolean(),
                    }),
                  ),
                  topic_count: v.pipe(v.number(), v.integer()),
                  topics_entered: v.pipe(v.number(), v.integer()),
                  trust_level: v.pipe(v.number(), v.integer()),
                  username: v.string(),
                  warnings_received_count: v.pipe(v.number(), v.integer()),
                }),
              ),
            },
          },
          description: 'response',
        },
      },
      summary: 'Get a user by id',
      tags: ['Users', 'Admin'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:id.json',
    describeRoute({
      operationId: 'deleteUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.strictObject({ deleted: v.boolean() })) },
          },
          description: 'response',
        },
      },
      summary: 'Delete a user',
      tags: ['Users', 'Admin'],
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
    describeRoute({
      operationId: 'anonymizeUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.strictObject({ success: v.string(), username: v.string() })),
            },
          },
          description: 'response',
        },
      },
      summary: 'Anonymize a user',
      tags: ['Users', 'Admin'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:id/log_out.json',
    describeRoute({
      operationId: 'logOutUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) }),
              ),
            },
          },
          description: 'response',
        },
      },
      summary: 'Log a user out',
      tags: ['Users', 'Admin'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id/silence.json',
    describeRoute({
      operationId: 'silenceUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  silence: v.strictObject({
                    silence_reason: v.string(),
                    silenced: v.boolean(),
                    silenced_at: v.string(),
                    silenced_by: v.strictObject({
                      avatar_template: v.string(),
                      id: v.pipe(v.number(), v.integer()),
                      name: v.string(),
                      username: v.string(),
                    }),
                    silenced_till: v.string(),
                  }),
                }),
              ),
            },
          },
          description: 'response',
        },
      },
      summary: 'Silence a user',
      tags: ['Users', 'Admin'],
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
    describeRoute({
      operationId: 'suspendUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  suspension: v.strictObject({
                    full_suspend_reason: v.string(),
                    suspend_reason: v.string(),
                    suspended_at: v.string(),
                    suspended_by: v.strictObject({
                      avatar_template: v.string(),
                      id: v.pipe(v.number(), v.integer()),
                      name: v.string(),
                      username: v.string(),
                    }),
                    suspended_till: v.string(),
                  }),
                }),
              ),
            },
          },
          description: 'response',
        },
      },
      summary: 'Suspend a user',
      tags: ['Users', 'Admin'],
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
