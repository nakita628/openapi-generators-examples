import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      filename: Type.String(),
                      size: Type.Integer(),
                      last_modified: Type.String(),
                    }),
                    { minItems: 1, uniqueItems: true },
                  ),
                ),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { success: Type.String({ examples: ['OK'] }) },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ with_uploads: Type.Boolean() }, { additionalProperties: false }),
      ),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ filename: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ filename: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      badges: Type.Array(
                        Type.Object(
                          {
                            id: Type.Integer(),
                            name: Type.String(),
                            description: Type.String(),
                            grant_count: Type.Integer(),
                            allow_title: Type.Boolean(),
                            multiple_grant: Type.Boolean(),
                            icon: Type.String(),
                            image_url: Type.Union([Type.String(), Type.Null()]),
                            listable: Type.Boolean(),
                            enabled: Type.Boolean(),
                            badge_grouping_id: Type.Integer(),
                            system: Type.Boolean(),
                            long_description: Type.String(),
                            slug: Type.String(),
                            manually_grantable: Type.Boolean(),
                            query: Type.Union([Type.String(), Type.Null()]),
                            trigger: Type.Union([Type.Integer(), Type.Null()]),
                            target_posts: Type.Boolean(),
                            auto_revoke: Type.Boolean(),
                            show_posts: Type.Boolean(),
                            i18n_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            image_upload_id: Type.Union([Type.Integer(), Type.Null()]),
                            badge_type_id: Type.Integer(),
                            show_in_post_header: Type.Boolean(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      badge_types: Type.Array(
                        Type.Object(
                          { id: Type.Integer(), name: Type.String(), sort_order: Type.Integer() },
                          { additionalProperties: false },
                        ),
                      ),
                      badge_groupings: Type.Array(
                        Type.Object(
                          {
                            id: Type.Integer(),
                            name: Type.String(),
                            description: Type.Union([Type.String(), Type.Null()]),
                            position: Type.Integer(),
                            system: Type.Boolean(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      admin_badges: Type.Object(
                        {
                          protected_system_fields: Type.Array(Type.Any()),
                          triggers: Type.Object(
                            {
                              user_change: Type.Integer(),
                              none: Type.Integer(),
                              post_revision: Type.Integer(),
                              trust_level_change: Type.Integer(),
                              post_action: Type.Integer(),
                            },
                            { additionalProperties: false },
                          ),
                          badge_ids: Type.Array(Type.Any()),
                          badge_grouping_ids: Type.Array(Type.Any()),
                          badge_type_ids: Type.Array(Type.Any()),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      badge_types: Type.Array(
                        Type.Object(
                          { id: Type.Integer(), name: Type.String(), sort_order: Type.Integer() },
                          { additionalProperties: false },
                        ),
                      ),
                      badge: Type.Object(
                        {
                          id: Type.Integer(),
                          name: Type.String(),
                          description: Type.String(),
                          grant_count: Type.Integer(),
                          allow_title: Type.Boolean(),
                          multiple_grant: Type.Boolean(),
                          icon: Type.String(),
                          image_url: Type.Union([Type.String(), Type.Null()]),
                          image_upload_id: Type.Union([Type.Integer(), Type.Null()]),
                          listable: Type.Boolean(),
                          enabled: Type.Boolean(),
                          badge_grouping_id: Type.Integer(),
                          system: Type.Boolean(),
                          long_description: Type.String(),
                          slug: Type.String(),
                          manually_grantable: Type.Boolean(),
                          query: Type.Union([Type.String(), Type.Null()]),
                          trigger: Type.Union([Type.String(), Type.Null()]),
                          target_posts: Type.Boolean(),
                          auto_revoke: Type.Boolean(),
                          show_posts: Type.Boolean(),
                          badge_type_id: Type.Integer(),
                          show_in_post_header: Type.Boolean(),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.String({ description: 'The name for the new badge.' }),
            badge_type_id: Type.Integer({
              description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
            }),
          },
          { additionalProperties: false },
        ),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      badge_types: Type.Array(
                        Type.Object(
                          { id: Type.Integer(), name: Type.String(), sort_order: Type.Integer() },
                          { additionalProperties: false },
                        ),
                      ),
                      badge: Type.Object(
                        {
                          id: Type.Integer(),
                          name: Type.String(),
                          description: Type.String(),
                          grant_count: Type.Integer(),
                          allow_title: Type.Boolean(),
                          multiple_grant: Type.Boolean(),
                          icon: Type.String(),
                          image_url: Type.Union([Type.String(), Type.Null()]),
                          image_upload_id: Type.Union([Type.Integer(), Type.Null()]),
                          listable: Type.Boolean(),
                          enabled: Type.Boolean(),
                          badge_grouping_id: Type.Integer(),
                          system: Type.Boolean(),
                          long_description: Type.String(),
                          slug: Type.String(),
                          manually_grantable: Type.Boolean(),
                          query: Type.Union([Type.String(), Type.Null()]),
                          trigger: Type.Union([Type.String(), Type.Null()]),
                          target_posts: Type.Boolean(),
                          auto_revoke: Type.Boolean(),
                          show_posts: Type.Boolean(),
                          badge_type_id: Type.Integer(),
                          show_in_post_header: Type.Boolean(),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.String({ description: 'The name for the new badge.' }),
            badge_type_id: Type.Integer({
              description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
            }),
          },
          { additionalProperties: false },
        ),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      basic_group: Type.Object(
                        {
                          id: Type.Integer(),
                          automatic: Type.Boolean(),
                          name: Type.String(),
                          user_count: Type.Integer(),
                          mentionable_level: Type.Integer(),
                          messageable_level: Type.Integer(),
                          visibility_level: Type.Integer(),
                          primary_group: Type.Boolean(),
                          title: Type.Union([Type.String(), Type.Null()]),
                          grant_trust_level: Type.Union([Type.String(), Type.Null()]),
                          incoming_email: Type.Union([Type.String(), Type.Null()]),
                          has_messages: Type.Boolean(),
                          flair_url: Type.Union([Type.String(), Type.Null()]),
                          flair_bg_color: Type.Union([Type.String(), Type.Null()]),
                          flair_color: Type.Union([Type.String(), Type.Null()]),
                          bio_raw: Type.Union([Type.String(), Type.Null()]),
                          bio_cooked: Type.Union([Type.String(), Type.Null()]),
                          bio_excerpt: Type.Union([Type.String(), Type.Null()]),
                          public_admission: Type.Boolean(),
                          public_exit: Type.Boolean(),
                          allow_membership_requests: Type.Boolean(),
                          full_name: Type.Union([Type.String(), Type.Null()]),
                          default_notification_level: Type.Integer(),
                          membership_request_template: Type.Union([Type.String(), Type.Null()]),
                          members_visibility_level: Type.Integer(),
                          can_see_members: Type.Boolean(),
                          can_admin_group: Type.Boolean(),
                          can_edit_group: Type.Optional(Type.Boolean()),
                          publish_read_state: Type.Boolean(),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            group: Type.Object(
              {
                name: Type.String(),
                full_name: Type.Optional(Type.String()),
                bio_raw: Type.Optional(Type.String({ description: 'About Group' })),
                usernames: Type.Optional(Type.String({ description: 'comma,separated' })),
                owner_usernames: Type.Optional(Type.String({ description: 'comma,separated' })),
                automatic_membership_email_domains: Type.Optional(
                  Type.String({ description: 'pipe|separated' }),
                ),
                visibility_level: Type.Optional(Type.Integer()),
                primary_group: Type.Optional(Type.Boolean()),
                flair_icon: Type.Optional(Type.String()),
                flair_upload_id: Type.Optional(Type.Integer()),
                flair_bg_color: Type.Optional(Type.String()),
                public_admission: Type.Optional(Type.Boolean()),
                public_exit: Type.Optional(Type.Boolean()),
                default_notification_level: Type.Optional(Type.Integer()),
                muted_category_ids: Type.Optional(Type.Array(Type.Integer())),
                regular_category_ids: Type.Optional(Type.Array(Type.Integer())),
                watching_category_ids: Type.Optional(Type.Array(Type.Integer())),
                tracking_category_ids: Type.Optional(Type.Array(Type.Integer())),
                watching_first_post_category_ids: Type.Optional(Type.Array(Type.Integer())),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
      ),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { success: Type.String({ examples: ['OK'] }) },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.Integer(),
                      username: Type.String(),
                      name: Type.Union([Type.String(), Type.Null()]),
                      avatar_template: Type.String(),
                      active: Type.Boolean(),
                      admin: Type.Boolean(),
                      interactive_bot: Type.Optional(
                        Type.Boolean({
                          description:
                            'Whether the bot is interactive. Only present for\nbot users.',
                        }),
                      ),
                      moderator: Type.Boolean(),
                      last_seen_at: Type.Union([Type.String(), Type.Null()]),
                      last_emailed_at: Type.Union([Type.String(), Type.Null()]),
                      created_at: Type.String(),
                      last_seen_age: Type.Union([Type.Number(), Type.Null()]),
                      last_emailed_age: Type.Union([Type.Number(), Type.Null()]),
                      created_at_age: Type.Union([Type.Number(), Type.Null()]),
                      trust_level: Type.Integer(),
                      manual_locked_trust_level: Type.Union([Type.String(), Type.Null()]),
                      title: Type.Union([Type.String(), Type.Null()]),
                      time_read: Type.Integer(),
                      staged: Type.Boolean(),
                      days_visited: Type.Integer(),
                      posts_read_count: Type.Integer(),
                      topics_entered: Type.Integer(),
                      post_count: Type.Integer(),
                      associated_accounts: Type.Optional(Type.Array(Type.Any())),
                      can_send_activation_email: Type.Boolean(),
                      can_activate: Type.Boolean(),
                      can_deactivate: Type.Boolean(),
                      can_change_trust_level: Type.Optional(Type.Boolean()),
                      ip_address: Type.String(),
                      registration_ip_address: Type.Union([Type.String(), Type.Null()]),
                      can_grant_admin: Type.Boolean(),
                      can_revoke_admin: Type.Boolean(),
                      can_grant_moderation: Type.Boolean(),
                      can_revoke_moderation: Type.Boolean(),
                      can_impersonate: Type.Boolean(),
                      like_count: Type.Integer(),
                      like_given_count: Type.Integer(),
                      topic_count: Type.Integer(),
                      flags_given_count: Type.Integer(),
                      flags_received_count: Type.Integer(),
                      private_topics_count: Type.Integer(),
                      can_delete_all_posts: Type.Boolean(),
                      can_be_deleted: Type.Optional(Type.Boolean()),
                      can_be_anonymized: Type.Boolean(),
                      can_be_merged: Type.Boolean(),
                      full_suspend_reason: Type.Union([Type.String(), Type.Null()]),
                      latest_export: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
                      full_silence_reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      silence_reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      post_edits_count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                      primary_group_id: Type.Union([Type.Integer(), Type.Null()]),
                      badge_count: Type.Integer(),
                      warnings_received_count: Type.Integer(),
                      bounce_score: Type.Union([Type.Integer(), Type.Null()]),
                      reset_bounce_score_after: Type.Union([Type.String(), Type.Null()]),
                      can_view_action_logs: Type.Boolean(),
                      can_disable_second_factor: Type.Boolean(),
                      can_delete_sso_record: Type.Boolean(),
                      api_key_count: Type.Integer(),
                      similar_users_count: Type.Optional(Type.Integer()),
                      single_sign_on_record: Type.Union([Type.String(), Type.Null()]),
                      approved_by: Type.Union([
                        Type.Object(
                          {
                            id: Type.Integer(),
                            username: Type.String(),
                            name: Type.String(),
                            avatar_template: Type.String(),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Null(),
                      ]),
                      suspended_by: Type.Union([Type.String(), Type.Null()]),
                      silenced_by: Type.Union([Type.String(), Type.Null()]),
                      penalty_counts: Type.Optional(
                        Type.Object(
                          { silenced: Type.Integer(), suspended: Type.Integer() },
                          { additionalProperties: false },
                        ),
                      ),
                      next_penalty: Type.Optional(Type.String()),
                      tl3_requirements: Type.Optional(
                        Type.Object(
                          {
                            time_period: Type.Integer(),
                            requirements_met: Type.Boolean(),
                            requirements_lost: Type.Boolean(),
                            trust_level_locked: Type.Boolean(),
                            on_grace_period: Type.Boolean(),
                            days_visited: Type.Integer(),
                            min_days_visited: Type.Integer(),
                            num_topics_replied_to: Type.Integer(),
                            min_topics_replied_to: Type.Integer(),
                            topics_viewed: Type.Integer(),
                            min_topics_viewed: Type.Integer(),
                            posts_read: Type.Integer(),
                            min_posts_read: Type.Integer(),
                            topics_viewed_all_time: Type.Integer(),
                            min_topics_viewed_all_time: Type.Integer(),
                            posts_read_all_time: Type.Integer(),
                            min_posts_read_all_time: Type.Integer(),
                            num_flagged_posts: Type.Integer(),
                            max_flagged_posts: Type.Integer(),
                            num_flagged_by_users: Type.Integer(),
                            max_flagged_by_users: Type.Integer(),
                            num_likes_given: Type.Integer(),
                            min_likes_given: Type.Integer(),
                            num_likes_received: Type.Integer(),
                            min_likes_received: Type.Integer(),
                            num_likes_received_days: Type.Integer(),
                            min_likes_received_days: Type.Integer(),
                            num_likes_received_users: Type.Integer(),
                            min_likes_received_users: Type.Integer(),
                            penalty_counts: Type.Object(
                              {
                                silenced: Type.Integer(),
                                suspended: Type.Integer(),
                                total: Type.Integer(),
                              },
                              { additionalProperties: false },
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      groups: Type.Array(
                        Type.Object(
                          {
                            id: Type.Integer(),
                            automatic: Type.Boolean(),
                            name: Type.String(),
                            display_name: Type.String(),
                            user_count: Type.Integer(),
                            mentionable_level: Type.Integer(),
                            messageable_level: Type.Integer(),
                            visibility_level: Type.Integer(),
                            primary_group: Type.Boolean(),
                            title: Type.Union([Type.String(), Type.Null()]),
                            grant_trust_level: Type.Union([Type.String(), Type.Null()]),
                            incoming_email: Type.Union([Type.String(), Type.Null()]),
                            has_messages: Type.Boolean(),
                            flair_url: Type.Union([Type.String(), Type.Null()]),
                            flair_bg_color: Type.Union([Type.String(), Type.Null()]),
                            flair_color: Type.Union([Type.String(), Type.Null()]),
                            flair_group_id: Type.Optional(
                              Type.Union([Type.Integer(), Type.Null()]),
                            ),
                            bio_raw: Type.Union([Type.String(), Type.Null()]),
                            bio_cooked: Type.Union([Type.String(), Type.Null()]),
                            bio_excerpt: Type.Union([Type.String(), Type.Null()]),
                            public_admission: Type.Boolean(),
                            public_exit: Type.Boolean(),
                            allow_membership_requests: Type.Boolean(),
                            full_name: Type.Union([Type.String(), Type.Null()]),
                            default_notification_level: Type.Integer(),
                            membership_request_template: Type.Union([Type.String(), Type.Null()]),
                            members_visibility_level: Type.Integer(),
                            can_see_members: Type.Boolean(),
                            can_admin_group: Type.Boolean(),
                            publish_read_state: Type.Boolean(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      external_ids: Type.Object({}),
                      include_ip: Type.Boolean(),
                      upcoming_changes_stats: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              name: Type.String(),
                              humanized_name: Type.String(),
                              description: Type.String(),
                              enabled: Type.Boolean(),
                              specific_groups: Type.Array(Type.String()),
                              reason: Type.Union([
                                Type.Literal('enabled_for_everyone'),
                                Type.Literal('enabled_for_no_one'),
                                Type.Literal('in_specific_groups'),
                                Type.Literal('not_in_specific_groups'),
                              ]),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ deleted: Type.Boolean() }, { additionalProperties: false }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            delete_posts: Type.Optional(Type.Boolean()),
            block_email: Type.Optional(Type.Boolean()),
            block_urls: Type.Optional(Type.Boolean()),
            block_ip: Type.Optional(Type.Boolean()),
          },
          { additionalProperties: false },
        ),
      ),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { success: Type.String({ examples: ['OK'] }) },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { success: Type.String({ examples: ['OK'] }) },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      suspension: Type.Object(
                        {
                          suspend_reason: Type.String(),
                          full_suspend_reason: Type.String(),
                          suspended_till: Type.String(),
                          suspended_at: Type.String(),
                          suspended_by: Type.Object(
                            {
                              id: Type.Integer(),
                              username: Type.String(),
                              name: Type.String(),
                              avatar_template: Type.String(),
                            },
                            { additionalProperties: false },
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            suspend_until: Type.String({ examples: ['2121-02-22'] }),
            reason: Type.String(),
            message: Type.Optional(
              Type.String({ description: 'Will send an email with this message when present' }),
            ),
            post_action: Type.Optional(Type.String({ examples: ['delete'] })),
          },
          { additionalProperties: false },
        ),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      silence: Type.Object(
                        {
                          silenced: Type.Boolean(),
                          silence_reason: Type.String(),
                          full_silence_reason: Type.String(),
                          silenced_till: Type.String(),
                          silenced_at: Type.String(),
                          silenced_by: Type.Object(
                            {
                              id: Type.Integer(),
                              username: Type.String(),
                              name: Type.String(),
                              avatar_template: Type.String(),
                            },
                            { additionalProperties: false },
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            silenced_till: Type.String({ examples: ['2022-06-01T08:00:00.000Z'] }),
            reason: Type.String(),
            message: Type.Optional(
              Type.String({ description: 'Will send an email with this message when present' }),
            ),
            post_action: Type.Optional(Type.String({ examples: ['delete'] })),
          },
          { additionalProperties: false },
        ),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { success: Type.String(), username: Type.String() },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { success: Type.String({ examples: ['OK'] }) },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { target_username: Type.String({ description: 'Username of the user to merge into' }) },
          { additionalProperties: false },
        ),
      ),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { success: Type.String({ examples: ['OK'] }) },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer(),
                      username: Type.String(),
                      name: Type.Union([Type.String(), Type.Null()]),
                      avatar_template: Type.String(),
                      email: Type.Optional(Type.String()),
                      secondary_emails: Type.Optional(Type.Array(Type.Any())),
                      active: Type.Boolean(),
                      admin: Type.Boolean(),
                      moderator: Type.Boolean(),
                      last_seen_at: Type.Union([Type.String(), Type.Null()]),
                      last_emailed_at: Type.Union([Type.String(), Type.Null()]),
                      created_at: Type.String(),
                      last_seen_age: Type.Union([Type.Number(), Type.Null()]),
                      last_emailed_age: Type.Union([Type.Number(), Type.Null()]),
                      created_at_age: Type.Union([Type.Number(), Type.Null()]),
                      trust_level: Type.Integer(),
                      manual_locked_trust_level: Type.Union([Type.String(), Type.Null()]),
                      title: Type.Union([Type.String(), Type.Null()]),
                      time_read: Type.Integer(),
                      staged: Type.Boolean(),
                      days_visited: Type.Integer(),
                      posts_read_count: Type.Integer(),
                      topics_entered: Type.Integer(),
                      post_count: Type.Integer(),
                    }),
                    { minItems: 1, uniqueItems: true },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          order: Type.Optional(
            Type.Union([
              Type.Literal('created'),
              Type.Literal('last_emailed'),
              Type.Literal('seen'),
              Type.Literal('username'),
              Type.Literal('email'),
              Type.Literal('trust_level'),
              Type.Literal('days_visited'),
              Type.Literal('posts_read'),
              Type.Literal('topics_viewed'),
              Type.Literal('posts'),
              Type.Literal('read_time'),
            ]),
          ),
          asc: Type.Optional(Type.Literal('true')),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          show_emails: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          stats: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          email: Type.Optional(Type.String()),
          ip: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer(),
                      username: Type.String(),
                      name: Type.Union([Type.String(), Type.Null()]),
                      avatar_template: Type.String(),
                      email: Type.Optional(Type.String()),
                      secondary_emails: Type.Optional(Type.Array(Type.Any())),
                      active: Type.Boolean(),
                      admin: Type.Boolean(),
                      moderator: Type.Boolean(),
                      last_seen_at: Type.Union([Type.String(), Type.Null()]),
                      last_emailed_at: Type.Union([Type.String(), Type.Null()]),
                      created_at: Type.String(),
                      last_seen_age: Type.Union([Type.Number(), Type.Null()]),
                      last_emailed_age: Type.Union([Type.Number(), Type.Null()]),
                      created_at_age: Type.Union([Type.Number(), Type.Null()]),
                      trust_level: Type.Integer(),
                      manual_locked_trust_level: Type.Union([Type.String(), Type.Null()]),
                      title: Type.Union([Type.String(), Type.Null()]),
                      time_read: Type.Integer(),
                      staged: Type.Boolean(),
                      days_visited: Type.Integer(),
                      posts_read_count: Type.Integer(),
                      topics_entered: Type.Integer(),
                      post_count: Type.Integer(),
                    }),
                    { minItems: 1, uniqueItems: true },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          flag: Type.Union([
            Type.Literal('active'),
            Type.Literal('new'),
            Type.Literal('staff'),
            Type.Literal('suspended'),
            Type.Literal('blocked'),
            Type.Literal('suspect'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          order: Type.Optional(
            Type.Union([
              Type.Literal('created'),
              Type.Literal('last_emailed'),
              Type.Literal('seen'),
              Type.Literal('username'),
              Type.Literal('email'),
              Type.Literal('trust_level'),
              Type.Literal('days_visited'),
              Type.Literal('posts_read'),
              Type.Literal('topics_viewed'),
              Type.Literal('posts'),
              Type.Literal('read_time'),
            ]),
          ),
          asc: Type.Optional(Type.Literal('true')),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          show_emails: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          stats: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          email: Type.Optional(Type.String()),
          ip: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
