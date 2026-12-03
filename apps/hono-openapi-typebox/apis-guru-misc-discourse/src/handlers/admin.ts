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
      operationId: 'getBackups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      filename: Type.String(),
                      last_modified: Type.String(),
                      size: Type.Integer(),
                    }),
                    { minItems: 1, uniqueItems: true },
                  ),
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
                toStandardSchemaV1(
                  Type.Object(
                    { success: Type.String({ examples: ['OK'] }) },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
          description: 'success response',
        },
      },
      summary: 'Create backup',
      tags: ['Backups'],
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
      operationId: 'downloadBackup',
      responses: { '200': { description: 'success response' } },
      summary: 'Download backup',
      tags: ['Backups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ filename: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ filename: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      admin_badges: Type.Object(
                        {
                          badge_grouping_ids: Type.Array(Type.Any()),
                          badge_ids: Type.Array(Type.Any()),
                          badge_type_ids: Type.Array(Type.Any()),
                          protected_system_fields: Type.Array(Type.Any()),
                          triggers: Type.Object(
                            {
                              none: Type.Integer(),
                              post_action: Type.Integer(),
                              post_revision: Type.Integer(),
                              trust_level_change: Type.Integer(),
                              user_change: Type.Integer(),
                            },
                            { additionalProperties: false },
                          ),
                        },
                        { additionalProperties: false },
                      ),
                      badge_groupings: Type.Array(
                        Type.Object(
                          {
                            description: Type.Union([Type.String(), Type.Null()]),
                            id: Type.Integer(),
                            name: Type.String(),
                            position: Type.Integer(),
                            system: Type.Boolean(),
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
                      badges: Type.Array(
                        Type.Object(
                          {
                            allow_title: Type.Boolean(),
                            auto_revoke: Type.Boolean(),
                            badge_grouping_id: Type.Integer(),
                            badge_type_id: Type.Integer(),
                            description: Type.String(),
                            enabled: Type.Boolean(),
                            grant_count: Type.Integer(),
                            i18n_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            icon: Type.String(),
                            id: Type.Integer(),
                            image_url: Type.Union([Type.String(), Type.Null()]),
                            listable: Type.Boolean(),
                            long_description: Type.String(),
                            manually_grantable: Type.Boolean(),
                            multiple_grant: Type.Boolean(),
                            name: Type.String(),
                            query: Type.Union([Type.String(), Type.Null()]),
                            show_posts: Type.Boolean(),
                            slug: Type.String(),
                            system: Type.Boolean(),
                            target_posts: Type.Boolean(),
                            trigger: Type.Union([Type.Integer(), Type.Null()]),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      badge: Type.Object(
                        {
                          allow_title: Type.Boolean(),
                          auto_revoke: Type.Boolean(),
                          badge_grouping_id: Type.Integer(),
                          badge_type_id: Type.Integer(),
                          description: Type.String(),
                          enabled: Type.Boolean(),
                          grant_count: Type.Integer(),
                          icon: Type.String(),
                          id: Type.Integer(),
                          image_url: Type.Union([Type.String(), Type.Null()]),
                          listable: Type.Boolean(),
                          long_description: Type.String(),
                          manually_grantable: Type.Boolean(),
                          multiple_grant: Type.Boolean(),
                          name: Type.String(),
                          query: Type.Union([Type.String(), Type.Null()]),
                          show_posts: Type.Boolean(),
                          slug: Type.String(),
                          system: Type.Boolean(),
                          target_posts: Type.Boolean(),
                          trigger: Type.Union([Type.String(), Type.Null()]),
                        },
                        { additionalProperties: false },
                      ),
                      badge_types: Type.Array(
                        Type.Object(
                          { id: Type.Integer(), name: Type.String(), sort_order: Type.Integer() },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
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
      toStandardSchemaV1(
        Type.Object(
          {
            badge_type_id: Type.Integer({
              description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
            }),
            name: Type.String({ description: 'The name for the new badge.' }),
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
      operationId: 'updateBadge',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      badge: Type.Object(
                        {
                          allow_title: Type.Boolean(),
                          auto_revoke: Type.Boolean(),
                          badge_grouping_id: Type.Integer(),
                          badge_type_id: Type.Integer(),
                          description: Type.String(),
                          enabled: Type.Boolean(),
                          grant_count: Type.Integer(),
                          icon: Type.String(),
                          id: Type.Integer(),
                          image_url: Type.Union([Type.String(), Type.Null()]),
                          listable: Type.Boolean(),
                          long_description: Type.String(),
                          manually_grantable: Type.Boolean(),
                          multiple_grant: Type.Boolean(),
                          name: Type.String(),
                          query: Type.Union([Type.String(), Type.Null()]),
                          show_posts: Type.Boolean(),
                          slug: Type.String(),
                          system: Type.Boolean(),
                          target_posts: Type.Boolean(),
                          trigger: Type.Union([Type.String(), Type.Null()]),
                        },
                        { additionalProperties: false },
                      ),
                      badge_types: Type.Array(
                        Type.Object(
                          { id: Type.Integer(), name: Type.String(), sort_order: Type.Integer() },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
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
            badge_type_id: Type.Integer({
              description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
            }),
            name: Type.String({ description: 'The name for the new badge.' }),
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
      operationId: 'deleteBadge',
      responses: { '200': { description: 'success response' } },
      summary: 'Delete badge',
      tags: ['Badges'],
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
      operationId: 'createGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      basic_group: Type.Object(
                        {
                          allow_membership_requests: Type.Boolean(),
                          automatic: Type.Boolean(),
                          bio_cooked: Type.Union([Type.String(), Type.Null()]),
                          bio_excerpt: Type.Union([Type.String(), Type.Null()]),
                          bio_raw: Type.Union([Type.String(), Type.Null()]),
                          can_admin_group: Type.Boolean(),
                          can_edit_group: Type.Optional(Type.Boolean()),
                          can_see_members: Type.Boolean(),
                          default_notification_level: Type.Integer(),
                          flair_bg_color: Type.Union([Type.String(), Type.Null()]),
                          flair_color: Type.Union([Type.String(), Type.Null()]),
                          flair_url: Type.Union([Type.String(), Type.Null()]),
                          full_name: Type.Union([Type.String(), Type.Null()]),
                          grant_trust_level: Type.Union([Type.String(), Type.Null()]),
                          has_messages: Type.Boolean(),
                          id: Type.Integer(),
                          incoming_email: Type.Union([Type.String(), Type.Null()]),
                          members_visibility_level: Type.Integer(),
                          membership_request_template: Type.Union([Type.String(), Type.Null()]),
                          mentionable_level: Type.Integer(),
                          messageable_level: Type.Integer(),
                          name: Type.String(),
                          primary_group: Type.Boolean(),
                          public_admission: Type.Boolean(),
                          public_exit: Type.Boolean(),
                          publish_read_state: Type.Boolean(),
                          title: Type.Union([Type.String(), Type.Null()]),
                          user_count: Type.Integer(),
                          visibility_level: Type.Integer(),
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
          description: 'group created',
        },
      },
      summary: 'Create a group',
      tags: ['Groups'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            group: Type.Object(
              {
                automatic_membership_email_domains: Type.Optional(
                  Type.String({ description: 'pipe|separated' }),
                ),
                bio_raw: Type.Optional(Type.String({ description: 'About Group' })),
                default_notification_level: Type.Optional(Type.Integer()),
                flair_bg_color: Type.Optional(Type.String()),
                flair_icon: Type.Optional(Type.String()),
                flair_upload_id: Type.Optional(Type.Integer()),
                full_name: Type.Optional(Type.String()),
                muted_category_ids: Type.Optional(Type.Array(Type.Integer())),
                name: Type.String(),
                owner_usernames: Type.Optional(Type.String({ description: 'comma,separated' })),
                primary_group: Type.Optional(Type.Boolean()),
                public_admission: Type.Optional(Type.Boolean()),
                public_exit: Type.Optional(Type.Boolean()),
                regular_category_ids: Type.Optional(Type.Array(Type.Integer())),
                tracking_category_ids: Type.Optional(Type.Array(Type.Integer())),
                usernames: Type.Optional(Type.String({ description: 'comma,separated' })),
                visibility_level: Type.Optional(Type.Integer()),
                watching_category_ids: Type.Optional(Type.Array(Type.Integer())),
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
      operationId: 'deleteGroup',
      responses: {
        '200': {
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
          description: 'response',
        },
      },
      summary: 'Delete a group',
      tags: ['Groups'],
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
    '/admin/users/list/:flag.json',
    describeRoute({
      operationId: 'adminListUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      active: Type.Boolean(),
                      admin: Type.Boolean(),
                      avatar_template: Type.String(),
                      created_at: Type.String(),
                      created_at_age: Type.Union([Type.Number(), Type.Null()]),
                      days_visited: Type.Integer(),
                      email: Type.Optional(Type.String()),
                      flag_level: Type.Integer(),
                      id: Type.Integer(),
                      last_emailed_age: Type.Union([Type.Number(), Type.Null()]),
                      last_emailed_at: Type.Union([Type.String(), Type.Null()]),
                      last_seen_age: Type.Union([Type.Number(), Type.Null()]),
                      last_seen_at: Type.Union([Type.String(), Type.Null()]),
                      manual_locked_trust_level: Type.Union([Type.String(), Type.Null()]),
                      moderator: Type.Boolean(),
                      name: Type.Union([Type.String(), Type.Null()]),
                      post_count: Type.Integer(),
                      posts_read_count: Type.Integer(),
                      secondary_emails: Type.Optional(Type.Array(Type.Any())),
                      staged: Type.Boolean(),
                      time_read: Type.Integer(),
                      title: Type.Union([Type.String(), Type.Null()]),
                      topics_entered: Type.Integer(),
                      trust_level: Type.Integer(),
                      username: Type.String(),
                    }),
                    { minItems: 1, uniqueItems: true },
                  ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      active: Type.Boolean(),
                      admin: Type.Boolean(),
                      api_key_count: Type.Integer(),
                      approved_by: Type.Union([
                        Type.Object(
                          {
                            avatar_template: Type.String(),
                            id: Type.Integer(),
                            name: Type.String(),
                            username: Type.String(),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Null(),
                      ]),
                      associated_accounts: Type.Optional(Type.Array(Type.Any())),
                      avatar_template: Type.String(),
                      badge_count: Type.Integer(),
                      bounce_score: Type.Union([Type.Integer(), Type.Null()]),
                      can_activate: Type.Boolean(),
                      can_be_anonymized: Type.Boolean(),
                      can_be_deleted: Type.Boolean(),
                      can_be_merged: Type.Boolean(),
                      can_deactivate: Type.Boolean(),
                      can_delete_all_posts: Type.Boolean(),
                      can_delete_sso_record: Type.Boolean(),
                      can_disable_second_factor: Type.Boolean(),
                      can_grant_admin: Type.Boolean(),
                      can_grant_moderation: Type.Boolean(),
                      can_impersonate: Type.Boolean(),
                      can_revoke_admin: Type.Boolean(),
                      can_revoke_moderation: Type.Boolean(),
                      can_send_activation_email: Type.Boolean(),
                      can_view_action_logs: Type.Boolean(),
                      created_at: Type.String(),
                      created_at_age: Type.Union([Type.Number(), Type.Null()]),
                      days_visited: Type.Integer(),
                      external_ids: Type.Object({}),
                      flag_level: Type.Integer(),
                      flags_given_count: Type.Integer(),
                      flags_received_count: Type.Integer(),
                      full_suspend_reason: Type.Union([Type.String(), Type.Null()]),
                      groups: Type.Array(
                        Type.Object(
                          {
                            allow_membership_requests: Type.Boolean(),
                            automatic: Type.Boolean(),
                            bio_cooked: Type.Union([Type.String(), Type.Null()]),
                            bio_excerpt: Type.Union([Type.String(), Type.Null()]),
                            bio_raw: Type.Union([Type.String(), Type.Null()]),
                            can_admin_group: Type.Boolean(),
                            can_see_members: Type.Boolean(),
                            default_notification_level: Type.Integer(),
                            display_name: Type.String(),
                            flair_bg_color: Type.Union([Type.String(), Type.Null()]),
                            flair_color: Type.Union([Type.String(), Type.Null()]),
                            flair_url: Type.Union([Type.String(), Type.Null()]),
                            full_name: Type.Union([Type.String(), Type.Null()]),
                            grant_trust_level: Type.Union([Type.String(), Type.Null()]),
                            has_messages: Type.Boolean(),
                            id: Type.Integer(),
                            incoming_email: Type.Union([Type.String(), Type.Null()]),
                            members_visibility_level: Type.Integer(),
                            membership_request_template: Type.Union([Type.String(), Type.Null()]),
                            mentionable_level: Type.Integer(),
                            messageable_level: Type.Integer(),
                            name: Type.String(),
                            primary_group: Type.Boolean(),
                            public_admission: Type.Boolean(),
                            public_exit: Type.Boolean(),
                            publish_read_state: Type.Boolean(),
                            title: Type.Union([Type.String(), Type.Null()]),
                            user_count: Type.Integer(),
                            visibility_level: Type.Integer(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      id: Type.Integer(),
                      ip_address: Type.String(),
                      last_emailed_age: Type.Union([Type.Number(), Type.Null()]),
                      last_emailed_at: Type.Union([Type.String(), Type.Null()]),
                      last_seen_age: Type.Union([Type.Number(), Type.Null()]),
                      last_seen_at: Type.Union([Type.String(), Type.Null()]),
                      like_count: Type.Integer(),
                      like_given_count: Type.Integer(),
                      manual_locked_trust_level: Type.Union([Type.String(), Type.Null()]),
                      moderator: Type.Boolean(),
                      name: Type.Union([Type.String(), Type.Null()]),
                      next_penalty: Type.Optional(Type.String()),
                      penalty_counts: Type.Optional(
                        Type.Object(
                          { silenced: Type.Integer(), suspended: Type.Integer() },
                          { additionalProperties: false },
                        ),
                      ),
                      post_count: Type.Integer(),
                      post_edits_count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                      posts_read_count: Type.Integer(),
                      primary_group_id: Type.Union([Type.String(), Type.Null()]),
                      private_topics_count: Type.Integer(),
                      registration_ip_address: Type.Union([Type.String(), Type.Null()]),
                      reset_bounce_score_after: Type.Union([Type.String(), Type.Null()]),
                      silence_reason: Type.Union([Type.String(), Type.Null()]),
                      silenced_by: Type.Union([Type.String(), Type.Null()]),
                      single_sign_on_record: Type.Union([Type.String(), Type.Null()]),
                      staged: Type.Boolean(),
                      suspended_by: Type.Union([Type.String(), Type.Null()]),
                      time_read: Type.Integer(),
                      title: Type.Union([Type.String(), Type.Null()]),
                      tl3_requirements: Type.Optional(
                        Type.Object(
                          {
                            days_visited: Type.Integer(),
                            max_flagged_by_users: Type.Integer(),
                            max_flagged_posts: Type.Integer(),
                            min_days_visited: Type.Integer(),
                            min_likes_given: Type.Integer(),
                            min_likes_received: Type.Integer(),
                            min_likes_received_days: Type.Integer(),
                            min_likes_received_users: Type.Integer(),
                            min_posts_read: Type.Integer(),
                            min_posts_read_all_time: Type.Integer(),
                            min_topics_replied_to: Type.Integer(),
                            min_topics_viewed: Type.Integer(),
                            min_topics_viewed_all_time: Type.Integer(),
                            num_flagged_by_users: Type.Integer(),
                            num_flagged_posts: Type.Integer(),
                            num_likes_given: Type.Integer(),
                            num_likes_received: Type.Integer(),
                            num_likes_received_days: Type.Integer(),
                            num_likes_received_users: Type.Integer(),
                            num_topics_replied_to: Type.Integer(),
                            on_grace_period: Type.Boolean(),
                            penalty_counts: Type.Object(
                              {
                                silenced: Type.Integer(),
                                suspended: Type.Integer(),
                                total: Type.Integer(),
                              },
                              { additionalProperties: false },
                            ),
                            posts_read: Type.Integer(),
                            posts_read_all_time: Type.Integer(),
                            requirements_lost: Type.Boolean(),
                            requirements_met: Type.Boolean(),
                            time_period: Type.Integer(),
                            topics_viewed: Type.Integer(),
                            topics_viewed_all_time: Type.Integer(),
                            trust_level_locked: Type.Boolean(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      topic_count: Type.Integer(),
                      topics_entered: Type.Integer(),
                      trust_level: Type.Integer(),
                      username: Type.String(),
                      warnings_received_count: Type.Integer(),
                    },
                    { additionalProperties: false },
                  ),
                ),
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
      operationId: 'deleteUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ deleted: Type.Boolean() }, { additionalProperties: false }),
                ),
              ),
            },
          },
          description: 'response',
        },
      },
      summary: 'Delete a user',
      tags: ['Users', 'Admin'],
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
            block_email: Type.Optional(Type.Boolean()),
            block_ip: Type.Optional(Type.Boolean()),
            block_urls: Type.Optional(Type.Boolean()),
            delete_posts: Type.Optional(Type.Boolean()),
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
      operationId: 'anonymizeUser',
      responses: {
        '200': {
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
          description: 'response',
        },
      },
      summary: 'Anonymize a user',
      tags: ['Users', 'Admin'],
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
    '/admin/users/:id/log_out.json',
    describeRoute({
      operationId: 'logOutUser',
      responses: {
        '200': {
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
          description: 'response',
        },
      },
      summary: 'Log a user out',
      tags: ['Users', 'Admin'],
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
    '/admin/users/:id/silence.json',
    describeRoute({
      operationId: 'silenceUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      silence: Type.Object(
                        {
                          silence_reason: Type.String(),
                          silenced: Type.Boolean(),
                          silenced_at: Type.String(),
                          silenced_by: Type.Object(
                            {
                              avatar_template: Type.String(),
                              id: Type.Integer(),
                              name: Type.String(),
                              username: Type.String(),
                            },
                            { additionalProperties: false },
                          ),
                          silenced_till: Type.String(),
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
          description: 'response',
        },
      },
      summary: 'Silence a user',
      tags: ['Users', 'Admin'],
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
            message: Type.Optional(
              Type.String({ description: 'Will send an email with this message when present' }),
            ),
            post_action: Type.Optional(Type.String({ examples: ['delete'] })),
            reason: Type.Optional(Type.String()),
            silenced_till: Type.Optional(Type.String({ examples: ['2022-06-01T08:00:00.000Z'] })),
          },
          { additionalProperties: false },
        ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      suspension: Type.Object(
                        {
                          full_suspend_reason: Type.String(),
                          suspend_reason: Type.String(),
                          suspended_at: Type.String(),
                          suspended_by: Type.Object(
                            {
                              avatar_template: Type.String(),
                              id: Type.Integer(),
                              name: Type.String(),
                              username: Type.String(),
                            },
                            { additionalProperties: false },
                          ),
                          suspended_till: Type.String(),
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
          description: 'response',
        },
      },
      summary: 'Suspend a user',
      tags: ['Users', 'Admin'],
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
            message: Type.Optional(
              Type.String({ description: 'Will send an email with this message when present' }),
            ),
            post_action: Type.Optional(Type.String({ examples: ['delete'] })),
            reason: Type.String(),
            suspend_until: Type.String({ examples: ['2121-02-22'] }),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
