import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z
                  .array(
                    z.object({ filename: z.string(), last_modified: z.string(), size: z.int() }),
                  )
                  .min(1)
                  .refine((val) => new Set(val).size === val.length),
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
              schema: resolver(z.strictObject({ success: z.string().meta({ examples: ['OK'] }) })),
            },
          },
          description: 'success response',
        },
      },
      summary: 'Create backup',
      tags: ['Backups'],
    }),
    validator('json', z.strictObject({ with_uploads: z.boolean() })),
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
    validator('param', z.object({ filename: z.string() })),
    validator('query', z.object({ token: z.string() })),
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
    validator('param', z.object({ filename: z.string() })),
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
                z.strictObject({
                  admin_badges: z.strictObject({
                    badge_grouping_ids: z.array(z.any()),
                    badge_ids: z.array(z.any()),
                    badge_type_ids: z.array(z.any()),
                    protected_system_fields: z.array(z.any()),
                    triggers: z.strictObject({
                      none: z.int(),
                      post_action: z.int(),
                      post_revision: z.int(),
                      trust_level_change: z.int(),
                      user_change: z.int(),
                    }),
                  }),
                  badge_groupings: z.array(
                    z.strictObject({
                      description: z.string().nullable(),
                      id: z.int(),
                      name: z.string(),
                      position: z.int(),
                      system: z.boolean(),
                    }),
                  ),
                  badge_types: z.array(
                    z.strictObject({ id: z.int(), name: z.string(), sort_order: z.int() }),
                  ),
                  badges: z.array(
                    z.strictObject({
                      allow_title: z.boolean(),
                      auto_revoke: z.boolean(),
                      badge_grouping_id: z.int(),
                      badge_type_id: z.int(),
                      description: z.string(),
                      enabled: z.boolean(),
                      grant_count: z.int(),
                      i18n_name: z.string().nullable().exactOptional(),
                      icon: z.string(),
                      id: z.int(),
                      image_url: z.string().nullable(),
                      listable: z.boolean(),
                      long_description: z.string(),
                      manually_grantable: z.boolean(),
                      multiple_grant: z.boolean(),
                      name: z.string(),
                      query: z.string().nullable(),
                      show_posts: z.boolean(),
                      slug: z.string(),
                      system: z.boolean(),
                      target_posts: z.boolean(),
                      trigger: z.int().nullable(),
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
                z.strictObject({
                  badge: z.strictObject({
                    allow_title: z.boolean(),
                    auto_revoke: z.boolean(),
                    badge_grouping_id: z.int(),
                    badge_type_id: z.int(),
                    description: z.string(),
                    enabled: z.boolean(),
                    grant_count: z.int(),
                    icon: z.string(),
                    id: z.int(),
                    image_url: z.string().nullable(),
                    listable: z.boolean(),
                    long_description: z.string(),
                    manually_grantable: z.boolean(),
                    multiple_grant: z.boolean(),
                    name: z.string(),
                    query: z.string().nullable(),
                    show_posts: z.boolean(),
                    slug: z.string(),
                    system: z.boolean(),
                    target_posts: z.boolean(),
                    trigger: z.string().nullable(),
                  }),
                  badge_types: z.array(
                    z.strictObject({ id: z.int(), name: z.string(), sort_order: z.int() }),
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
      z.strictObject({
        badge_type_id: z
          .int()
          .meta({
            description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
          }),
        name: z.string().meta({ description: 'The name for the new badge.' }),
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
                z.strictObject({
                  badge: z.strictObject({
                    allow_title: z.boolean(),
                    auto_revoke: z.boolean(),
                    badge_grouping_id: z.int(),
                    badge_type_id: z.int(),
                    description: z.string(),
                    enabled: z.boolean(),
                    grant_count: z.int(),
                    icon: z.string(),
                    id: z.int(),
                    image_url: z.string().nullable(),
                    listable: z.boolean(),
                    long_description: z.string(),
                    manually_grantable: z.boolean(),
                    multiple_grant: z.boolean(),
                    name: z.string(),
                    query: z.string().nullable(),
                    show_posts: z.boolean(),
                    slug: z.string(),
                    system: z.boolean(),
                    target_posts: z.boolean(),
                    trigger: z.string().nullable(),
                  }),
                  badge_types: z.array(
                    z.strictObject({ id: z.int(), name: z.string(), sort_order: z.int() }),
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
        badge_type_id: z
          .int()
          .meta({
            description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
          }),
        name: z.string().meta({ description: 'The name for the new badge.' }),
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
    describeRoute({
      operationId: 'createGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
                  basic_group: z.strictObject({
                    allow_membership_requests: z.boolean(),
                    automatic: z.boolean(),
                    bio_cooked: z.string().nullable(),
                    bio_excerpt: z.string().nullable(),
                    bio_raw: z.string().nullable(),
                    can_admin_group: z.boolean(),
                    can_edit_group: z.boolean().exactOptional(),
                    can_see_members: z.boolean(),
                    default_notification_level: z.int(),
                    flair_bg_color: z.string().nullable(),
                    flair_color: z.string().nullable(),
                    flair_url: z.string().nullable(),
                    full_name: z.string().nullable(),
                    grant_trust_level: z.string().nullable(),
                    has_messages: z.boolean(),
                    id: z.int(),
                    incoming_email: z.string().nullable(),
                    members_visibility_level: z.int(),
                    membership_request_template: z.string().nullable(),
                    mentionable_level: z.int(),
                    messageable_level: z.int(),
                    name: z.string(),
                    primary_group: z.boolean(),
                    public_admission: z.boolean(),
                    public_exit: z.boolean(),
                    publish_read_state: z.boolean(),
                    title: z.string().nullable(),
                    user_count: z.int(),
                    visibility_level: z.int(),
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
  .delete(
    '/admin/groups/:id.json',
    describeRoute({
      operationId: 'deleteGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.strictObject({ success: z.string().meta({ examples: ['OK'] }) })),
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
    '/admin/users/list/:flag.json',
    describeRoute({
      operationId: 'adminListUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .array(
                    z.object({
                      active: z.boolean(),
                      admin: z.boolean(),
                      avatar_template: z.string(),
                      created_at: z.string(),
                      created_at_age: z.number().nullable(),
                      days_visited: z.int(),
                      email: z.string().exactOptional(),
                      flag_level: z.int(),
                      id: z.int(),
                      last_emailed_age: z.number().nullable(),
                      last_emailed_at: z.string().nullable(),
                      last_seen_age: z.number().nullable(),
                      last_seen_at: z.string().nullable(),
                      manual_locked_trust_level: z.string().nullable(),
                      moderator: z.boolean(),
                      name: z.string().nullable(),
                      post_count: z.int(),
                      posts_read_count: z.int(),
                      secondary_emails: z.array(z.any()).exactOptional(),
                      staged: z.boolean(),
                      time_read: z.int(),
                      title: z.string().nullable(),
                      topics_entered: z.int(),
                      trust_level: z.int(),
                      username: z.string(),
                    }),
                  )
                  .min(1)
                  .refine((val) => new Set(val).size === val.length),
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
      z.object({ flag: z.enum(['active', 'new', 'staff', 'suspended', 'blocked', 'suspect']) }),
    ),
    validator(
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
      }),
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
                z.strictObject({
                  active: z.boolean(),
                  admin: z.boolean(),
                  api_key_count: z.int(),
                  approved_by: z
                    .strictObject({
                      avatar_template: z.string(),
                      id: z.int(),
                      name: z.string(),
                      username: z.string(),
                    })
                    .nullable(),
                  associated_accounts: z.array(z.any()).exactOptional(),
                  avatar_template: z.string(),
                  badge_count: z.int(),
                  bounce_score: z.int().nullable(),
                  can_activate: z.boolean(),
                  can_be_anonymized: z.boolean(),
                  can_be_deleted: z.boolean(),
                  can_be_merged: z.boolean(),
                  can_deactivate: z.boolean(),
                  can_delete_all_posts: z.boolean(),
                  can_delete_sso_record: z.boolean(),
                  can_disable_second_factor: z.boolean(),
                  can_grant_admin: z.boolean(),
                  can_grant_moderation: z.boolean(),
                  can_impersonate: z.boolean(),
                  can_revoke_admin: z.boolean(),
                  can_revoke_moderation: z.boolean(),
                  can_send_activation_email: z.boolean(),
                  can_view_action_logs: z.boolean(),
                  created_at: z.string(),
                  created_at_age: z.number().nullable(),
                  days_visited: z.int(),
                  external_ids: z.object({}),
                  flag_level: z.int(),
                  flags_given_count: z.int(),
                  flags_received_count: z.int(),
                  full_suspend_reason: z.string().nullable(),
                  groups: z.array(
                    z.strictObject({
                      allow_membership_requests: z.boolean(),
                      automatic: z.boolean(),
                      bio_cooked: z.string().nullable(),
                      bio_excerpt: z.string().nullable(),
                      bio_raw: z.string().nullable(),
                      can_admin_group: z.boolean(),
                      can_see_members: z.boolean(),
                      default_notification_level: z.int(),
                      display_name: z.string(),
                      flair_bg_color: z.string().nullable(),
                      flair_color: z.string().nullable(),
                      flair_url: z.string().nullable(),
                      full_name: z.string().nullable(),
                      grant_trust_level: z.string().nullable(),
                      has_messages: z.boolean(),
                      id: z.int(),
                      incoming_email: z.string().nullable(),
                      members_visibility_level: z.int(),
                      membership_request_template: z.string().nullable(),
                      mentionable_level: z.int(),
                      messageable_level: z.int(),
                      name: z.string(),
                      primary_group: z.boolean(),
                      public_admission: z.boolean(),
                      public_exit: z.boolean(),
                      publish_read_state: z.boolean(),
                      title: z.string().nullable(),
                      user_count: z.int(),
                      visibility_level: z.int(),
                    }),
                  ),
                  id: z.int(),
                  ip_address: z.string(),
                  last_emailed_age: z.number().nullable(),
                  last_emailed_at: z.string().nullable(),
                  last_seen_age: z.number().nullable(),
                  last_seen_at: z.string().nullable(),
                  like_count: z.int(),
                  like_given_count: z.int(),
                  manual_locked_trust_level: z.string().nullable(),
                  moderator: z.boolean(),
                  name: z.string().nullable(),
                  next_penalty: z.string().exactOptional(),
                  penalty_counts: z
                    .strictObject({ silenced: z.int(), suspended: z.int() })
                    .exactOptional(),
                  post_count: z.int(),
                  post_edits_count: z.int().nullable().exactOptional(),
                  posts_read_count: z.int(),
                  primary_group_id: z.string().nullable(),
                  private_topics_count: z.int(),
                  registration_ip_address: z.string().nullable(),
                  reset_bounce_score_after: z.string().nullable(),
                  silence_reason: z.string().nullable(),
                  silenced_by: z.string().nullable(),
                  single_sign_on_record: z.string().nullable(),
                  staged: z.boolean(),
                  suspended_by: z.string().nullable(),
                  time_read: z.int(),
                  title: z.string().nullable(),
                  tl3_requirements: z
                    .strictObject({
                      days_visited: z.int(),
                      max_flagged_by_users: z.int(),
                      max_flagged_posts: z.int(),
                      min_days_visited: z.int(),
                      min_likes_given: z.int(),
                      min_likes_received: z.int(),
                      min_likes_received_days: z.int(),
                      min_likes_received_users: z.int(),
                      min_posts_read: z.int(),
                      min_posts_read_all_time: z.int(),
                      min_topics_replied_to: z.int(),
                      min_topics_viewed: z.int(),
                      min_topics_viewed_all_time: z.int(),
                      num_flagged_by_users: z.int(),
                      num_flagged_posts: z.int(),
                      num_likes_given: z.int(),
                      num_likes_received: z.int(),
                      num_likes_received_days: z.int(),
                      num_likes_received_users: z.int(),
                      num_topics_replied_to: z.int(),
                      on_grace_period: z.boolean(),
                      penalty_counts: z.strictObject({
                        silenced: z.int(),
                        suspended: z.int(),
                        total: z.int(),
                      }),
                      posts_read: z.int(),
                      posts_read_all_time: z.int(),
                      requirements_lost: z.boolean(),
                      requirements_met: z.boolean(),
                      time_period: z.int(),
                      topics_viewed: z.int(),
                      topics_viewed_all_time: z.int(),
                      trust_level_locked: z.boolean(),
                    })
                    .exactOptional(),
                  topic_count: z.int(),
                  topics_entered: z.int(),
                  trust_level: z.int(),
                  username: z.string(),
                  warnings_received_count: z.int(),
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
    describeRoute({
      operationId: 'deleteUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.strictObject({ deleted: z.boolean() })) },
          },
          description: 'response',
        },
      },
      summary: 'Delete a user',
      tags: ['Users', 'Admin'],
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
        block_email: z.boolean().exactOptional(),
        block_ip: z.boolean().exactOptional(),
        block_urls: z.boolean().exactOptional(),
        delete_posts: z.boolean().exactOptional(),
      }),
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
              schema: resolver(z.strictObject({ success: z.string(), username: z.string() })),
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
    '/admin/users/:id/log_out.json',
    describeRoute({
      operationId: 'logOutUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.strictObject({ success: z.string().meta({ examples: ['OK'] }) })),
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
    '/admin/users/:id/silence.json',
    describeRoute({
      operationId: 'silenceUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
                  silence: z.strictObject({
                    silence_reason: z.string(),
                    silenced: z.boolean(),
                    silenced_at: z.string(),
                    silenced_by: z.strictObject({
                      avatar_template: z.string(),
                      id: z.int(),
                      name: z.string(),
                      username: z.string(),
                    }),
                    silenced_till: z.string(),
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
        message: z
          .string()
          .meta({ description: 'Will send an email with this message when present' })
          .exactOptional(),
        post_action: z
          .string()
          .meta({ examples: ['delete'] })
          .exactOptional(),
        reason: z.string().exactOptional(),
        silenced_till: z
          .string()
          .meta({ examples: ['2022-06-01T08:00:00.000Z'] })
          .exactOptional(),
      }),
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
                z.strictObject({
                  suspension: z.strictObject({
                    full_suspend_reason: z.string(),
                    suspend_reason: z.string(),
                    suspended_at: z.string(),
                    suspended_by: z.strictObject({
                      avatar_template: z.string(),
                      id: z.int(),
                      name: z.string(),
                      username: z.string(),
                    }),
                    suspended_till: z.string(),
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
        message: z
          .string()
          .meta({ description: 'Will send an email with this message when present' })
          .exactOptional(),
        post_action: z
          .string()
          .meta({ examples: ['delete'] })
          .exactOptional(),
        reason: z.string(),
        suspend_until: z.string().meta({ examples: ['2121-02-22'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
