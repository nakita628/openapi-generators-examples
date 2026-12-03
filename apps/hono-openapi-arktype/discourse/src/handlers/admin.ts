import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const adminHandler = new Hono()
  .get(
    '/admin/backups.json',
    describeRoute({
      summary: 'List backups',
      tags: ['Backups'],
      operationId: 'getBackups',
      responses: {
        '200': {
          description: 'success response',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(
                    type({ filename: 'string', size: 'number.integer', last_modified: 'string' }),
                  ).array(),
                )
                  .and(type('unknown[] >= 1'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/backups.json',
    describeRoute({
      summary: 'Create backup',
      tags: ['Backups'],
      operationId: 'createBackup',
      responses: {
        '200': {
          description: 'success response',
          content: {
            'application/json': { schema: resolver(type({ success: 'string', '+': 'reject' })) },
          },
        },
      },
    }),
    validator('json', type({ with_uploads: 'boolean', '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/backups/:filename',
    describeRoute({
      summary: 'Download backup',
      tags: ['Backups'],
      operationId: 'downloadBackup',
      responses: { '200': { description: 'success response' } },
    }),
    validator('param', type({ filename: 'string' })),
    validator('query', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/backups/:filename',
    describeRoute({
      summary: 'Send download backup email',
      tags: ['Backups'],
      operationId: 'sendDownloadBackupEmail',
      responses: { '200': { description: 'success response' } },
    }),
    validator('param', type({ filename: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/badges.json',
    describeRoute({
      summary: 'List badges',
      tags: ['Badges'],
      operationId: 'adminListBadges',
      responses: {
        '200': {
          description: 'success response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  badges: type(
                    type({
                      id: 'number.integer',
                      name: 'string',
                      description: 'string',
                      grant_count: 'number.integer',
                      allow_title: 'boolean',
                      multiple_grant: 'boolean',
                      icon: 'string',
                      image_url: 'string | null',
                      listable: 'boolean',
                      enabled: 'boolean',
                      badge_grouping_id: 'number.integer',
                      system: 'boolean',
                      long_description: 'string',
                      slug: 'string',
                      manually_grantable: 'boolean',
                      query: 'string | null',
                      trigger: 'number.integer | null',
                      target_posts: 'boolean',
                      auto_revoke: 'boolean',
                      show_posts: 'boolean',
                      'i18n_name?': 'string | null',
                      image_upload_id: 'number.integer | null',
                      badge_type_id: 'number.integer',
                      show_in_post_header: 'boolean',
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
                  badge_groupings: type(
                    type({
                      id: 'number.integer',
                      name: 'string',
                      description: 'string | null',
                      position: 'number.integer',
                      system: 'boolean',
                      '+': 'reject',
                    }),
                  ).array(),
                  admin_badges: type({
                    protected_system_fields: 'unknown[]',
                    triggers: type({
                      user_change: 'number.integer',
                      none: 'number.integer',
                      post_revision: 'number.integer',
                      trust_level_change: 'number.integer',
                      post_action: 'number.integer',
                      '+': 'reject',
                    }),
                    badge_ids: 'unknown[]',
                    badge_grouping_ids: 'unknown[]',
                    badge_type_ids: 'unknown[]',
                    '+': 'reject',
                  }),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/badges.json',
    describeRoute({
      summary: 'Create badge',
      tags: ['Badges'],
      operationId: 'createBadge',
      responses: {
        '200': {
          description: 'success response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  badge_types: type(
                    type({
                      id: 'number.integer',
                      name: 'string',
                      sort_order: 'number.integer',
                      '+': 'reject',
                    }),
                  ).array(),
                  badge: type({
                    id: 'number.integer',
                    name: 'string',
                    description: 'string',
                    grant_count: 'number.integer',
                    allow_title: 'boolean',
                    multiple_grant: 'boolean',
                    icon: 'string',
                    image_url: 'string | null',
                    image_upload_id: 'number.integer | null',
                    listable: 'boolean',
                    enabled: 'boolean',
                    badge_grouping_id: 'number.integer',
                    system: 'boolean',
                    long_description: 'string',
                    slug: 'string',
                    manually_grantable: 'boolean',
                    query: 'string | null',
                    trigger: 'string | null',
                    target_posts: 'boolean',
                    auto_revoke: 'boolean',
                    show_posts: 'boolean',
                    badge_type_id: 'number.integer',
                    show_in_post_header: 'boolean',
                    '+': 'reject',
                  }),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Update badge',
      tags: ['Badges'],
      operationId: 'updateBadge',
      responses: {
        '200': {
          description: 'success response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  badge_types: type(
                    type({
                      id: 'number.integer',
                      name: 'string',
                      sort_order: 'number.integer',
                      '+': 'reject',
                    }),
                  ).array(),
                  badge: type({
                    id: 'number.integer',
                    name: 'string',
                    description: 'string',
                    grant_count: 'number.integer',
                    allow_title: 'boolean',
                    multiple_grant: 'boolean',
                    icon: 'string',
                    image_url: 'string | null',
                    image_upload_id: 'number.integer | null',
                    listable: 'boolean',
                    enabled: 'boolean',
                    badge_grouping_id: 'number.integer',
                    system: 'boolean',
                    long_description: 'string',
                    slug: 'string',
                    manually_grantable: 'boolean',
                    query: 'string | null',
                    trigger: 'string | null',
                    target_posts: 'boolean',
                    auto_revoke: 'boolean',
                    show_posts: 'boolean',
                    badge_type_id: 'number.integer',
                    show_in_post_header: 'boolean',
                    '+': 'reject',
                  }),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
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
    describeRoute({
      summary: 'Delete badge',
      tags: ['Badges'],
      operationId: 'deleteBadge',
      responses: { '200': { description: 'success response' } },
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
      summary: 'Create a group',
      tags: ['Groups'],
      operationId: 'createGroup',
      responses: {
        '200': {
          description: 'group created',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  basic_group: type({
                    id: 'number.integer',
                    automatic: 'boolean',
                    name: 'string',
                    user_count: 'number.integer',
                    mentionable_level: 'number.integer',
                    messageable_level: 'number.integer',
                    visibility_level: 'number.integer',
                    primary_group: 'boolean',
                    title: 'string | null',
                    grant_trust_level: 'string | null',
                    incoming_email: 'string | null',
                    has_messages: 'boolean',
                    flair_url: 'string | null',
                    flair_bg_color: 'string | null',
                    flair_color: 'string | null',
                    bio_raw: 'string | null',
                    bio_cooked: 'string | null',
                    bio_excerpt: 'string | null',
                    public_admission: 'boolean',
                    public_exit: 'boolean',
                    allow_membership_requests: 'boolean',
                    full_name: 'string | null',
                    default_notification_level: 'number.integer',
                    membership_request_template: 'string | null',
                    members_visibility_level: 'number.integer',
                    can_see_members: 'boolean',
                    can_admin_group: 'boolean',
                    'can_edit_group?': 'boolean',
                    publish_read_state: 'boolean',
                    '+': 'reject',
                  }),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Delete a group',
      tags: ['Groups'],
      operationId: 'deleteGroup',
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': { schema: resolver(type({ success: 'string', '+': 'reject' })) },
          },
        },
      },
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
    '/admin/users/:id.json',
    describeRoute({
      summary: 'Get a user by id',
      tags: ['Users', 'Admin'],
      operationId: 'adminGetUser',
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  id: 'number.integer',
                  username: 'string',
                  name: 'string | null',
                  avatar_template: 'string',
                  active: 'boolean',
                  admin: 'boolean',
                  'interactive_bot?': type('boolean').describe(
                    'Whether the bot is interactive. Only present for\nbot users.',
                  ),
                  moderator: 'boolean',
                  last_seen_at: 'string | null',
                  last_emailed_at: 'string | null',
                  created_at: 'string',
                  last_seen_age: 'number | null',
                  last_emailed_age: 'number | null',
                  created_at_age: 'number | null',
                  trust_level: 'number.integer',
                  manual_locked_trust_level: 'string | null',
                  title: 'string | null',
                  time_read: 'number.integer',
                  staged: 'boolean',
                  days_visited: 'number.integer',
                  posts_read_count: 'number.integer',
                  topics_entered: 'number.integer',
                  post_count: 'number.integer',
                  'associated_accounts?': 'unknown[]',
                  can_send_activation_email: 'boolean',
                  can_activate: 'boolean',
                  can_deactivate: 'boolean',
                  'can_change_trust_level?': 'boolean',
                  ip_address: 'string',
                  registration_ip_address: 'string | null',
                  can_grant_admin: 'boolean',
                  can_revoke_admin: 'boolean',
                  can_grant_moderation: 'boolean',
                  can_revoke_moderation: 'boolean',
                  can_impersonate: 'boolean',
                  like_count: 'number.integer',
                  like_given_count: 'number.integer',
                  topic_count: 'number.integer',
                  flags_given_count: 'number.integer',
                  flags_received_count: 'number.integer',
                  private_topics_count: 'number.integer',
                  can_delete_all_posts: 'boolean',
                  'can_be_deleted?': 'boolean',
                  can_be_anonymized: 'boolean',
                  can_be_merged: 'boolean',
                  full_suspend_reason: 'string | null',
                  'latest_export?': type(type({})).or('null'),
                  'full_silence_reason?': 'string | null',
                  'silence_reason?': 'string | null',
                  'post_edits_count?': 'number.integer | null',
                  primary_group_id: 'number.integer | null',
                  badge_count: 'number.integer',
                  warnings_received_count: 'number.integer',
                  bounce_score: 'number.integer | null',
                  reset_bounce_score_after: 'string | null',
                  can_view_action_logs: 'boolean',
                  can_disable_second_factor: 'boolean',
                  can_delete_sso_record: 'boolean',
                  api_key_count: 'number.integer',
                  'similar_users_count?': 'number.integer',
                  single_sign_on_record: 'string | null',
                  approved_by: type(
                    type({
                      id: 'number.integer',
                      username: 'string',
                      name: 'string',
                      avatar_template: 'string',
                      '+': 'reject',
                    }),
                  ).or('null'),
                  suspended_by: 'string | null',
                  silenced_by: 'string | null',
                  'penalty_counts?': type({
                    silenced: 'number.integer',
                    suspended: 'number.integer',
                    '+': 'reject',
                  }),
                  'next_penalty?': 'string',
                  'tl3_requirements?': type({
                    time_period: 'number.integer',
                    requirements_met: 'boolean',
                    requirements_lost: 'boolean',
                    trust_level_locked: 'boolean',
                    on_grace_period: 'boolean',
                    days_visited: 'number.integer',
                    min_days_visited: 'number.integer',
                    num_topics_replied_to: 'number.integer',
                    min_topics_replied_to: 'number.integer',
                    topics_viewed: 'number.integer',
                    min_topics_viewed: 'number.integer',
                    posts_read: 'number.integer',
                    min_posts_read: 'number.integer',
                    topics_viewed_all_time: 'number.integer',
                    min_topics_viewed_all_time: 'number.integer',
                    posts_read_all_time: 'number.integer',
                    min_posts_read_all_time: 'number.integer',
                    num_flagged_posts: 'number.integer',
                    max_flagged_posts: 'number.integer',
                    num_flagged_by_users: 'number.integer',
                    max_flagged_by_users: 'number.integer',
                    num_likes_given: 'number.integer',
                    min_likes_given: 'number.integer',
                    num_likes_received: 'number.integer',
                    min_likes_received: 'number.integer',
                    num_likes_received_days: 'number.integer',
                    min_likes_received_days: 'number.integer',
                    num_likes_received_users: 'number.integer',
                    min_likes_received_users: 'number.integer',
                    penalty_counts: type({
                      silenced: 'number.integer',
                      suspended: 'number.integer',
                      total: 'number.integer',
                      '+': 'reject',
                    }),
                    '+': 'reject',
                  }),
                  groups: type(
                    type({
                      id: 'number.integer',
                      automatic: 'boolean',
                      name: 'string',
                      display_name: 'string',
                      user_count: 'number.integer',
                      mentionable_level: 'number.integer',
                      messageable_level: 'number.integer',
                      visibility_level: 'number.integer',
                      primary_group: 'boolean',
                      title: 'string | null',
                      grant_trust_level: 'string | null',
                      incoming_email: 'string | null',
                      has_messages: 'boolean',
                      flair_url: 'string | null',
                      flair_bg_color: 'string | null',
                      flair_color: 'string | null',
                      'flair_group_id?': 'number.integer | null',
                      bio_raw: 'string | null',
                      bio_cooked: 'string | null',
                      bio_excerpt: 'string | null',
                      public_admission: 'boolean',
                      public_exit: 'boolean',
                      allow_membership_requests: 'boolean',
                      full_name: 'string | null',
                      default_notification_level: 'number.integer',
                      membership_request_template: 'string | null',
                      members_visibility_level: 'number.integer',
                      can_see_members: 'boolean',
                      can_admin_group: 'boolean',
                      publish_read_state: 'boolean',
                      '+': 'reject',
                    }),
                  ).array(),
                  external_ids: type({}),
                  include_ip: 'boolean',
                  'upcoming_changes_stats?': type(
                    type({
                      name: 'string',
                      humanized_name: 'string',
                      description: 'string',
                      enabled: 'boolean',
                      specific_groups: 'string[]',
                      reason:
                        "'enabled_for_everyone' | 'enabled_for_no_one' | 'in_specific_groups' | 'not_in_specific_groups'",
                      '+': 'reject',
                    }),
                  ).array(),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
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
      summary: 'Delete a user',
      tags: ['Users', 'Admin'],
      operationId: 'deleteUser',
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': { schema: resolver(type({ deleted: 'boolean', '+': 'reject' })) },
          },
        },
      },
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
    describeRoute({
      summary: 'Activate a user',
      tags: ['Users', 'Admin'],
      operationId: 'activateUser',
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': { schema: resolver(type({ success: 'string', '+': 'reject' })) },
          },
        },
      },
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
    '/admin/users/:id/deactivate.json',
    describeRoute({
      summary: 'Deactivate a user',
      tags: ['Users', 'Admin'],
      operationId: 'deactivateUser',
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': { schema: resolver(type({ success: 'string', '+': 'reject' })) },
          },
        },
      },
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
    '/admin/users/:id/suspend.json',
    describeRoute({
      summary: 'Suspend a user',
      tags: ['Users', 'Admin'],
      operationId: 'suspendUser',
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  suspension: type({
                    suspend_reason: 'string',
                    full_suspend_reason: 'string',
                    suspended_till: 'string',
                    suspended_at: 'string',
                    suspended_by: type({
                      id: 'number.integer',
                      username: 'string',
                      name: 'string',
                      avatar_template: 'string',
                      '+': 'reject',
                    }),
                    '+': 'reject',
                  }),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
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
    describeRoute({
      summary: 'Silence a user',
      tags: ['Users', 'Admin'],
      operationId: 'silenceUser',
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  silence: type({
                    silenced: 'boolean',
                    silence_reason: 'string',
                    full_silence_reason: 'string',
                    silenced_till: 'string',
                    silenced_at: 'string',
                    silenced_by: type({
                      id: 'number.integer',
                      username: 'string',
                      name: 'string',
                      avatar_template: 'string',
                      '+': 'reject',
                    }),
                    '+': 'reject',
                  }),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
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
    describeRoute({
      summary: 'Anonymize a user',
      tags: ['Users', 'Admin'],
      operationId: 'anonymizeUser',
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(type({ success: 'string', username: 'string', '+': 'reject' })),
            },
          },
        },
      },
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
    '/admin/users/:id/merge.json',
    describeRoute({
      summary: 'Merge a user',
      tags: ['Users', 'Admin'],
      operationId: 'mergeUser',
      description:
        'Merge a user into another user. Requires admin permissions. The\nsource user cannot be a staff member. The merge runs in the background and\ndeletes the source user when complete.',
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': { schema: resolver(type({ success: 'string', '+': 'reject' })) },
          },
        },
      },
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
    validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    validator(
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
    describeRoute({
      summary: 'Log a user out',
      tags: ['Users', 'Admin'],
      operationId: 'logOutUser',
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': { schema: resolver(type({ success: 'string', '+': 'reject' })) },
          },
        },
      },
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
    '/admin/users.json',
    describeRoute({
      summary: 'List users',
      tags: ['Users', 'Admin'],
      operationId: 'adminListUsers',
      responses: {
        '200': {
          description: 'users response',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(
                    type({
                      id: 'number.integer',
                      username: 'string',
                      name: 'string | null',
                      avatar_template: 'string',
                      'email?': 'string',
                      'secondary_emails?': 'unknown[]',
                      active: 'boolean',
                      admin: 'boolean',
                      moderator: 'boolean',
                      last_seen_at: 'string | null',
                      last_emailed_at: 'string | null',
                      created_at: 'string',
                      last_seen_age: 'number | null',
                      last_emailed_age: 'number | null',
                      created_at_age: 'number | null',
                      trust_level: 'number.integer',
                      manual_locked_trust_level: 'string | null',
                      title: 'string | null',
                      time_read: 'number.integer',
                      staged: 'boolean',
                      days_visited: 'number.integer',
                      posts_read_count: 'number.integer',
                      topics_entered: 'number.integer',
                      post_count: 'number.integer',
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 1'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              ),
            },
          },
        },
      },
    }),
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
    describeRoute({
      summary: 'List users by flag',
      tags: ['Users', 'Admin'],
      operationId: 'adminListUsersFlag',
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(
                    type({
                      id: 'number.integer',
                      username: 'string',
                      name: 'string | null',
                      avatar_template: 'string',
                      'email?': 'string',
                      'secondary_emails?': 'unknown[]',
                      active: 'boolean',
                      admin: 'boolean',
                      moderator: 'boolean',
                      last_seen_at: 'string | null',
                      last_emailed_at: 'string | null',
                      created_at: 'string',
                      last_seen_age: 'number | null',
                      last_emailed_age: 'number | null',
                      created_at_age: 'number | null',
                      trust_level: 'number.integer',
                      manual_locked_trust_level: 'string | null',
                      title: 'string | null',
                      time_read: 'number.integer',
                      staged: 'boolean',
                      days_visited: 'number.integer',
                      posts_read_count: 'number.integer',
                      topics_entered: 'number.integer',
                      post_count: 'number.integer',
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 1'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              ),
            },
          },
        },
      },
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
        'stats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'email?': 'string',
        'ip?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
