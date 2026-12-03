import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type(
                  type(
                    type({ filename: 'string', last_modified: 'string', size: 'number.integer' }),
                  ).array(),
                )
                  .and(type('unknown[] >= 1'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
            'application/json': { schema: resolver(type({ success: 'string', '+': 'reject' })) },
          },
          description: 'success response',
        },
      },
      summary: 'Create backup',
      tags: ['Backups'],
    }),
    validator('json', type({ with_uploads: 'boolean', '+': 'reject' })),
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
    validator('param', type({ filename: 'string' })),
    validator('query', type({ token: 'string' })),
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
    validator('param', type({ filename: 'string' })),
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
                type({
                  admin_badges: type({
                    badge_grouping_ids: 'unknown[]',
                    badge_ids: 'unknown[]',
                    badge_type_ids: 'unknown[]',
                    protected_system_fields: 'unknown[]',
                    triggers: type({
                      none: 'number.integer',
                      post_action: 'number.integer',
                      post_revision: 'number.integer',
                      trust_level_change: 'number.integer',
                      user_change: 'number.integer',
                      '+': 'reject',
                    }),
                    '+': 'reject',
                  }),
                  badge_groupings: type(
                    type({
                      description: 'string | null',
                      id: 'number.integer',
                      name: 'string',
                      position: 'number.integer',
                      system: 'boolean',
                      '+': 'reject',
                    }),
                  ).array(),
                  badge_types: type(
                    type({
                      id: 'number.integer',
                      name: 'string',
                      sort_order: 'number.integer',
                      '+': 'reject',
                    }),
                  ).array(),
                  badges: type(
                    type({
                      allow_title: 'boolean',
                      auto_revoke: 'boolean',
                      badge_grouping_id: 'number.integer',
                      badge_type_id: 'number.integer',
                      description: 'string',
                      enabled: 'boolean',
                      grant_count: 'number.integer',
                      'i18n_name?': 'string | null',
                      icon: 'string',
                      id: 'number.integer',
                      image_url: 'string | null',
                      listable: 'boolean',
                      long_description: 'string',
                      manually_grantable: 'boolean',
                      multiple_grant: 'boolean',
                      name: 'string',
                      query: 'string | null',
                      show_posts: 'boolean',
                      slug: 'string',
                      system: 'boolean',
                      target_posts: 'boolean',
                      trigger: 'number.integer | null',
                      '+': 'reject',
                    }),
                  ).array(),
                  '+': 'reject',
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
                type({
                  badge: type({
                    allow_title: 'boolean',
                    auto_revoke: 'boolean',
                    badge_grouping_id: 'number.integer',
                    badge_type_id: 'number.integer',
                    description: 'string',
                    enabled: 'boolean',
                    grant_count: 'number.integer',
                    icon: 'string',
                    id: 'number.integer',
                    image_url: 'string | null',
                    listable: 'boolean',
                    long_description: 'string',
                    manually_grantable: 'boolean',
                    multiple_grant: 'boolean',
                    name: 'string',
                    query: 'string | null',
                    show_posts: 'boolean',
                    slug: 'string',
                    system: 'boolean',
                    target_posts: 'boolean',
                    trigger: 'string | null',
                    '+': 'reject',
                  }),
                  badge_types: type(
                    type({
                      id: 'number.integer',
                      name: 'string',
                      sort_order: 'number.integer',
                      '+': 'reject',
                    }),
                  ).array(),
                  '+': 'reject',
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
      type({
        badge_type_id: type('number.integer').describe(
          'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
        ),
        name: type('string').describe('The name for the new badge.'),
        '+': 'reject',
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
                type({
                  badge: type({
                    allow_title: 'boolean',
                    auto_revoke: 'boolean',
                    badge_grouping_id: 'number.integer',
                    badge_type_id: 'number.integer',
                    description: 'string',
                    enabled: 'boolean',
                    grant_count: 'number.integer',
                    icon: 'string',
                    id: 'number.integer',
                    image_url: 'string | null',
                    listable: 'boolean',
                    long_description: 'string',
                    manually_grantable: 'boolean',
                    multiple_grant: 'boolean',
                    name: 'string',
                    query: 'string | null',
                    show_posts: 'boolean',
                    slug: 'string',
                    system: 'boolean',
                    target_posts: 'boolean',
                    trigger: 'string | null',
                    '+': 'reject',
                  }),
                  badge_types: type(
                    type({
                      id: 'number.integer',
                      name: 'string',
                      sort_order: 'number.integer',
                      '+': 'reject',
                    }),
                  ).array(),
                  '+': 'reject',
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        badge_type_id: type('number.integer').describe(
          'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
        ),
        name: type('string').describe('The name for the new badge.'),
        '+': 'reject',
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
    describeRoute({
      operationId: 'createGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  basic_group: type({
                    allow_membership_requests: 'boolean',
                    automatic: 'boolean',
                    bio_cooked: 'string | null',
                    bio_excerpt: 'string | null',
                    bio_raw: 'string | null',
                    can_admin_group: 'boolean',
                    'can_edit_group?': 'boolean',
                    can_see_members: 'boolean',
                    default_notification_level: 'number.integer',
                    flair_bg_color: 'string | null',
                    flair_color: 'string | null',
                    flair_url: 'string | null',
                    full_name: 'string | null',
                    grant_trust_level: 'string | null',
                    has_messages: 'boolean',
                    id: 'number.integer',
                    incoming_email: 'string | null',
                    members_visibility_level: 'number.integer',
                    membership_request_template: 'string | null',
                    mentionable_level: 'number.integer',
                    messageable_level: 'number.integer',
                    name: 'string',
                    primary_group: 'boolean',
                    public_admission: 'boolean',
                    public_exit: 'boolean',
                    publish_read_state: 'boolean',
                    title: 'string | null',
                    user_count: 'number.integer',
                    visibility_level: 'number.integer',
                    '+': 'reject',
                  }),
                  '+': 'reject',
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
      type({
        group: type({
          'automatic_membership_email_domains?': type('string').describe('pipe|separated'),
          'bio_raw?': type('string').describe('About Group'),
          'default_notification_level?': 'number.integer',
          'flair_bg_color?': 'string',
          'flair_icon?': 'string',
          'flair_upload_id?': 'number.integer',
          'full_name?': 'string',
          'muted_category_ids?': 'number.integer[]',
          name: 'string',
          'owner_usernames?': type('string').describe('comma,separated'),
          'primary_group?': 'boolean',
          'public_admission?': 'boolean',
          'public_exit?': 'boolean',
          'regular_category_ids?': 'number.integer[]',
          'tracking_category_ids?': 'number.integer[]',
          'usernames?': type('string').describe('comma,separated'),
          'visibility_level?': 'number.integer',
          'watching_category_ids?': 'number.integer[]',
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
    describeRoute({
      operationId: 'deleteGroup',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ success: 'string', '+': 'reject' })) },
          },
          description: 'response',
        },
      },
      summary: 'Delete a group',
      tags: ['Groups'],
    }),
    validator(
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
    '/admin/users/list/:flag.json',
    describeRoute({
      operationId: 'adminListUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(
                    type({
                      active: 'boolean',
                      admin: 'boolean',
                      avatar_template: 'string',
                      created_at: 'string',
                      created_at_age: 'number | null',
                      days_visited: 'number.integer',
                      'email?': 'string',
                      flag_level: 'number.integer',
                      id: 'number.integer',
                      last_emailed_age: 'number | null',
                      last_emailed_at: 'string | null',
                      last_seen_age: 'number | null',
                      last_seen_at: 'string | null',
                      manual_locked_trust_level: 'string | null',
                      moderator: 'boolean',
                      name: 'string | null',
                      post_count: 'number.integer',
                      posts_read_count: 'number.integer',
                      'secondary_emails?': 'unknown[]',
                      staged: 'boolean',
                      time_read: 'number.integer',
                      title: 'string | null',
                      topics_entered: 'number.integer',
                      trust_level: 'number.integer',
                      username: 'string',
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 1'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
      type({ flag: "'active' | 'new' | 'staff' | 'suspended' | 'blocked' | 'suspect'" }),
    ),
    validator(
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
                type({
                  active: 'boolean',
                  admin: 'boolean',
                  api_key_count: 'number.integer',
                  approved_by: type(
                    type({
                      avatar_template: 'string',
                      id: 'number.integer',
                      name: 'string',
                      username: 'string',
                      '+': 'reject',
                    }),
                  ).or('null'),
                  'associated_accounts?': 'unknown[]',
                  avatar_template: 'string',
                  badge_count: 'number.integer',
                  bounce_score: 'number.integer | null',
                  can_activate: 'boolean',
                  can_be_anonymized: 'boolean',
                  can_be_deleted: 'boolean',
                  can_be_merged: 'boolean',
                  can_deactivate: 'boolean',
                  can_delete_all_posts: 'boolean',
                  can_delete_sso_record: 'boolean',
                  can_disable_second_factor: 'boolean',
                  can_grant_admin: 'boolean',
                  can_grant_moderation: 'boolean',
                  can_impersonate: 'boolean',
                  can_revoke_admin: 'boolean',
                  can_revoke_moderation: 'boolean',
                  can_send_activation_email: 'boolean',
                  can_view_action_logs: 'boolean',
                  created_at: 'string',
                  created_at_age: 'number | null',
                  days_visited: 'number.integer',
                  external_ids: type({}),
                  flag_level: 'number.integer',
                  flags_given_count: 'number.integer',
                  flags_received_count: 'number.integer',
                  full_suspend_reason: 'string | null',
                  groups: type(
                    type({
                      allow_membership_requests: 'boolean',
                      automatic: 'boolean',
                      bio_cooked: 'string | null',
                      bio_excerpt: 'string | null',
                      bio_raw: 'string | null',
                      can_admin_group: 'boolean',
                      can_see_members: 'boolean',
                      default_notification_level: 'number.integer',
                      display_name: 'string',
                      flair_bg_color: 'string | null',
                      flair_color: 'string | null',
                      flair_url: 'string | null',
                      full_name: 'string | null',
                      grant_trust_level: 'string | null',
                      has_messages: 'boolean',
                      id: 'number.integer',
                      incoming_email: 'string | null',
                      members_visibility_level: 'number.integer',
                      membership_request_template: 'string | null',
                      mentionable_level: 'number.integer',
                      messageable_level: 'number.integer',
                      name: 'string',
                      primary_group: 'boolean',
                      public_admission: 'boolean',
                      public_exit: 'boolean',
                      publish_read_state: 'boolean',
                      title: 'string | null',
                      user_count: 'number.integer',
                      visibility_level: 'number.integer',
                      '+': 'reject',
                    }),
                  ).array(),
                  id: 'number.integer',
                  ip_address: 'string',
                  last_emailed_age: 'number | null',
                  last_emailed_at: 'string | null',
                  last_seen_age: 'number | null',
                  last_seen_at: 'string | null',
                  like_count: 'number.integer',
                  like_given_count: 'number.integer',
                  manual_locked_trust_level: 'string | null',
                  moderator: 'boolean',
                  name: 'string | null',
                  'next_penalty?': 'string',
                  'penalty_counts?': type({
                    silenced: 'number.integer',
                    suspended: 'number.integer',
                    '+': 'reject',
                  }),
                  post_count: 'number.integer',
                  'post_edits_count?': 'number.integer | null',
                  posts_read_count: 'number.integer',
                  primary_group_id: 'string | null',
                  private_topics_count: 'number.integer',
                  registration_ip_address: 'string | null',
                  reset_bounce_score_after: 'string | null',
                  silence_reason: 'string | null',
                  silenced_by: 'string | null',
                  single_sign_on_record: 'string | null',
                  staged: 'boolean',
                  suspended_by: 'string | null',
                  time_read: 'number.integer',
                  title: 'string | null',
                  'tl3_requirements?': type({
                    days_visited: 'number.integer',
                    max_flagged_by_users: 'number.integer',
                    max_flagged_posts: 'number.integer',
                    min_days_visited: 'number.integer',
                    min_likes_given: 'number.integer',
                    min_likes_received: 'number.integer',
                    min_likes_received_days: 'number.integer',
                    min_likes_received_users: 'number.integer',
                    min_posts_read: 'number.integer',
                    min_posts_read_all_time: 'number.integer',
                    min_topics_replied_to: 'number.integer',
                    min_topics_viewed: 'number.integer',
                    min_topics_viewed_all_time: 'number.integer',
                    num_flagged_by_users: 'number.integer',
                    num_flagged_posts: 'number.integer',
                    num_likes_given: 'number.integer',
                    num_likes_received: 'number.integer',
                    num_likes_received_days: 'number.integer',
                    num_likes_received_users: 'number.integer',
                    num_topics_replied_to: 'number.integer',
                    on_grace_period: 'boolean',
                    penalty_counts: type({
                      silenced: 'number.integer',
                      suspended: 'number.integer',
                      total: 'number.integer',
                      '+': 'reject',
                    }),
                    posts_read: 'number.integer',
                    posts_read_all_time: 'number.integer',
                    requirements_lost: 'boolean',
                    requirements_met: 'boolean',
                    time_period: 'number.integer',
                    topics_viewed: 'number.integer',
                    topics_viewed_all_time: 'number.integer',
                    trust_level_locked: 'boolean',
                    '+': 'reject',
                  }),
                  topic_count: 'number.integer',
                  topics_entered: 'number.integer',
                  trust_level: 'number.integer',
                  username: 'string',
                  warnings_received_count: 'number.integer',
                  '+': 'reject',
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
    describeRoute({
      operationId: 'deleteUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ deleted: 'boolean', '+': 'reject' })) },
          },
          description: 'response',
        },
      },
      summary: 'Delete a user',
      tags: ['Users', 'Admin'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        'block_email?': 'boolean',
        'block_ip?': 'boolean',
        'block_urls?': 'boolean',
        'delete_posts?': 'boolean',
        '+': 'reject',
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
              schema: resolver(type({ success: 'string', username: 'string', '+': 'reject' })),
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
    '/admin/users/:id/log_out.json',
    describeRoute({
      operationId: 'logOutUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ success: 'string', '+': 'reject' })) },
          },
          description: 'response',
        },
      },
      summary: 'Log a user out',
      tags: ['Users', 'Admin'],
    }),
    validator(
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
    '/admin/users/:id/silence.json',
    describeRoute({
      operationId: 'silenceUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  silence: type({
                    silence_reason: 'string',
                    silenced: 'boolean',
                    silenced_at: 'string',
                    silenced_by: type({
                      avatar_template: 'string',
                      id: 'number.integer',
                      name: 'string',
                      username: 'string',
                      '+': 'reject',
                    }),
                    silenced_till: 'string',
                    '+': 'reject',
                  }),
                  '+': 'reject',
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        'message?': type('string').describe('Will send an email with this message when present'),
        'post_action?': 'string',
        'reason?': 'string',
        'silenced_till?': 'string',
        '+': 'reject',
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
                type({
                  suspension: type({
                    full_suspend_reason: 'string',
                    suspend_reason: 'string',
                    suspended_at: 'string',
                    suspended_by: type({
                      avatar_template: 'string',
                      id: 'number.integer',
                      name: 'string',
                      username: 'string',
                      '+': 'reject',
                    }),
                    suspended_till: 'string',
                    '+': 'reject',
                  }),
                  '+': 'reject',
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        'message?': type('string').describe('Will send an email with this message when present'),
        'post_action?': 'string',
        reason: 'string',
        suspend_until: 'string',
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
