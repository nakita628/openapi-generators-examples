import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const getAdminBackupsJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        filename: Schema.String,
        last_modified: Schema.String,
        size: Schema.Number.check(Schema.isInt()),
      }),
    ).check(Schema.isMinLength(1), Schema.isUnique()),
  ),
})

export const postAdminBackupsJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ with_uploads: Schema.Boolean }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['with_uploads'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ success: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['success'].includes(key))),
    ),
  ),
})

export const getAdminBackupsFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
})

export const putAdminBackupsFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })),
})

export const getAdminBadgesJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        admin_badges: Schema.StructWithRest(
          Schema.Struct({
            badge_grouping_ids: Schema.Array(Schema.Unknown),
            badge_ids: Schema.Array(Schema.Unknown),
            badge_type_ids: Schema.Array(Schema.Unknown),
            protected_system_fields: Schema.Array(Schema.Unknown),
            triggers: Schema.StructWithRest(
              Schema.Struct({
                none: Schema.Number.check(Schema.isInt()),
                post_action: Schema.Number.check(Schema.isInt()),
                post_revision: Schema.Number.check(Schema.isInt()),
                trust_level_change: Schema.Number.check(Schema.isInt()),
                user_change: Schema.Number.check(Schema.isInt()),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'none',
                    'post_action',
                    'post_revision',
                    'trust_level_change',
                    'user_change',
                  ].includes(key),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'badge_grouping_ids',
                'badge_ids',
                'badge_type_ids',
                'protected_system_fields',
                'triggers',
              ].includes(key),
            ),
          ),
        ),
        badge_groupings: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.NullOr(Schema.String),
              id: Schema.Number.check(Schema.isInt()),
              name: Schema.String,
              position: Schema.Number.check(Schema.isInt()),
              system: Schema.Boolean,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['description', 'id', 'name', 'position', 'system'].includes(key),
              ),
            ),
          ),
        ),
        badge_types: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              name: Schema.String,
              sort_order: Schema.Number.check(Schema.isInt()),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['id', 'name', 'sort_order'].includes(key)),
            ),
          ),
        ),
        badges: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              allow_title: Schema.Boolean,
              auto_revoke: Schema.Boolean,
              badge_grouping_id: Schema.Number.check(Schema.isInt()),
              badge_type_id: Schema.Number.check(Schema.isInt()),
              description: Schema.String,
              enabled: Schema.Boolean,
              grant_count: Schema.Number.check(Schema.isInt()),
              i18n_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
              icon: Schema.String,
              id: Schema.Number.check(Schema.isInt()),
              image_url: Schema.NullOr(Schema.String),
              listable: Schema.Boolean,
              long_description: Schema.String,
              manually_grantable: Schema.Boolean,
              multiple_grant: Schema.Boolean,
              name: Schema.String,
              query: Schema.NullOr(Schema.String),
              show_posts: Schema.Boolean,
              slug: Schema.String,
              system: Schema.Boolean,
              target_posts: Schema.Boolean,
              trigger: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'allow_title',
                  'auto_revoke',
                  'badge_grouping_id',
                  'badge_type_id',
                  'description',
                  'enabled',
                  'grant_count',
                  'i18n_name',
                  'icon',
                  'id',
                  'image_url',
                  'listable',
                  'long_description',
                  'manually_grantable',
                  'multiple_grant',
                  'name',
                  'query',
                  'show_posts',
                  'slug',
                  'system',
                  'target_posts',
                  'trigger',
                ].includes(key),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['admin_badges', 'badge_groupings', 'badge_types', 'badges'].includes(key),
        ),
      ),
    ),
  ),
})

export const postAdminBadgesJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        badge_type_id: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
        }),
        name: Schema.String.annotate({ description: 'The name for the new badge.' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['badge_type_id', 'name'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        badge: Schema.StructWithRest(
          Schema.Struct({
            allow_title: Schema.Boolean,
            auto_revoke: Schema.Boolean,
            badge_grouping_id: Schema.Number.check(Schema.isInt()),
            badge_type_id: Schema.Number.check(Schema.isInt()),
            description: Schema.String,
            enabled: Schema.Boolean,
            grant_count: Schema.Number.check(Schema.isInt()),
            icon: Schema.String,
            id: Schema.Number.check(Schema.isInt()),
            image_url: Schema.NullOr(Schema.String),
            listable: Schema.Boolean,
            long_description: Schema.String,
            manually_grantable: Schema.Boolean,
            multiple_grant: Schema.Boolean,
            name: Schema.String,
            query: Schema.NullOr(Schema.String),
            show_posts: Schema.Boolean,
            slug: Schema.String,
            system: Schema.Boolean,
            target_posts: Schema.Boolean,
            trigger: Schema.NullOr(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'allow_title',
                'auto_revoke',
                'badge_grouping_id',
                'badge_type_id',
                'description',
                'enabled',
                'grant_count',
                'icon',
                'id',
                'image_url',
                'listable',
                'long_description',
                'manually_grantable',
                'multiple_grant',
                'name',
                'query',
                'show_posts',
                'slug',
                'system',
                'target_posts',
                'trigger',
              ].includes(key),
            ),
          ),
        ),
        badge_types: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              name: Schema.String,
              sort_order: Schema.Number.check(Schema.isInt()),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['id', 'name', 'sort_order'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['badge', 'badge_types'].includes(key)),
      ),
    ),
  ),
})

export const putAdminBadgesIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        badge_type_id: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
        }),
        name: Schema.String.annotate({ description: 'The name for the new badge.' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['badge_type_id', 'name'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        badge: Schema.StructWithRest(
          Schema.Struct({
            allow_title: Schema.Boolean,
            auto_revoke: Schema.Boolean,
            badge_grouping_id: Schema.Number.check(Schema.isInt()),
            badge_type_id: Schema.Number.check(Schema.isInt()),
            description: Schema.String,
            enabled: Schema.Boolean,
            grant_count: Schema.Number.check(Schema.isInt()),
            icon: Schema.String,
            id: Schema.Number.check(Schema.isInt()),
            image_url: Schema.NullOr(Schema.String),
            listable: Schema.Boolean,
            long_description: Schema.String,
            manually_grantable: Schema.Boolean,
            multiple_grant: Schema.Boolean,
            name: Schema.String,
            query: Schema.NullOr(Schema.String),
            show_posts: Schema.Boolean,
            slug: Schema.String,
            system: Schema.Boolean,
            target_posts: Schema.Boolean,
            trigger: Schema.NullOr(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'allow_title',
                'auto_revoke',
                'badge_grouping_id',
                'badge_type_id',
                'description',
                'enabled',
                'grant_count',
                'icon',
                'id',
                'image_url',
                'listable',
                'long_description',
                'manually_grantable',
                'multiple_grant',
                'name',
                'query',
                'show_posts',
                'slug',
                'system',
                'target_posts',
                'trigger',
              ].includes(key),
            ),
          ),
        ),
        badge_types: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              name: Schema.String,
              sort_order: Schema.Number.check(Schema.isInt()),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['id', 'name', 'sort_order'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['badge', 'badge_types'].includes(key)),
      ),
    ),
  ),
})

export const deleteAdminBadgesIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const postAdminGroupsJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        group: Schema.StructWithRest(
          Schema.Struct({
            automatic_membership_email_domains: Schema.optionalKey(
              Schema.String.annotate({ description: 'pipe|separated' }),
            ),
            bio_raw: Schema.optionalKey(Schema.String.annotate({ description: 'About Group' })),
            default_notification_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            flair_bg_color: Schema.optionalKey(Schema.String),
            flair_icon: Schema.optionalKey(Schema.String),
            flair_upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            full_name: Schema.optionalKey(Schema.String),
            muted_category_ids: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())),
            ),
            name: Schema.String,
            owner_usernames: Schema.optionalKey(
              Schema.String.annotate({ description: 'comma,separated' }),
            ),
            primary_group: Schema.optionalKey(Schema.Boolean),
            public_admission: Schema.optionalKey(Schema.Boolean),
            public_exit: Schema.optionalKey(Schema.Boolean),
            regular_category_ids: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())),
            ),
            tracking_category_ids: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())),
            ),
            usernames: Schema.optionalKey(
              Schema.String.annotate({ description: 'comma,separated' }),
            ),
            visibility_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            watching_category_ids: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())),
            ),
            watching_first_post_category_ids: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'automatic_membership_email_domains',
                'bio_raw',
                'default_notification_level',
                'flair_bg_color',
                'flair_icon',
                'flair_upload_id',
                'full_name',
                'muted_category_ids',
                'name',
                'owner_usernames',
                'primary_group',
                'public_admission',
                'public_exit',
                'regular_category_ids',
                'tracking_category_ids',
                'usernames',
                'visibility_level',
                'watching_category_ids',
                'watching_first_post_category_ids',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['group'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        basic_group: Schema.StructWithRest(
          Schema.Struct({
            allow_membership_requests: Schema.Boolean,
            automatic: Schema.Boolean,
            bio_cooked: Schema.NullOr(Schema.String),
            bio_excerpt: Schema.NullOr(Schema.String),
            bio_raw: Schema.NullOr(Schema.String),
            can_admin_group: Schema.Boolean,
            can_edit_group: Schema.optionalKey(Schema.Boolean),
            can_see_members: Schema.Boolean,
            default_notification_level: Schema.Number.check(Schema.isInt()),
            flair_bg_color: Schema.NullOr(Schema.String),
            flair_color: Schema.NullOr(Schema.String),
            flair_url: Schema.NullOr(Schema.String),
            full_name: Schema.NullOr(Schema.String),
            grant_trust_level: Schema.NullOr(Schema.String),
            has_messages: Schema.Boolean,
            id: Schema.Number.check(Schema.isInt()),
            incoming_email: Schema.NullOr(Schema.String),
            members_visibility_level: Schema.Number.check(Schema.isInt()),
            membership_request_template: Schema.NullOr(Schema.String),
            mentionable_level: Schema.Number.check(Schema.isInt()),
            messageable_level: Schema.Number.check(Schema.isInt()),
            name: Schema.String,
            primary_group: Schema.Boolean,
            public_admission: Schema.Boolean,
            public_exit: Schema.Boolean,
            publish_read_state: Schema.Boolean,
            title: Schema.NullOr(Schema.String),
            user_count: Schema.Number.check(Schema.isInt()),
            visibility_level: Schema.Number.check(Schema.isInt()),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'allow_membership_requests',
                'automatic',
                'bio_cooked',
                'bio_excerpt',
                'bio_raw',
                'can_admin_group',
                'can_edit_group',
                'can_see_members',
                'default_notification_level',
                'flair_bg_color',
                'flair_color',
                'flair_url',
                'full_name',
                'grant_trust_level',
                'has_messages',
                'id',
                'incoming_email',
                'members_visibility_level',
                'membership_request_template',
                'mentionable_level',
                'messageable_level',
                'name',
                'primary_group',
                'public_admission',
                'public_exit',
                'publish_read_state',
                'title',
                'user_count',
                'visibility_level',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['basic_group'].includes(key)),
      ),
    ),
  ),
})

export const deleteAdminGroupsIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ success: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['success'].includes(key))),
    ),
  ),
})

export const getAdminUsersListFlagJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      flag: Schema.Literals(['active', 'new', 'staff', 'suspended', 'blocked', 'suspect']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(
        Schema.Literals([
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
      ),
      asc: Schema.optionalKey(Schema.Literal('true')),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      show_emails: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        active: Schema.Boolean,
        admin: Schema.Boolean,
        avatar_template: Schema.String,
        created_at: Schema.String,
        created_at_age: Schema.NullOr(Schema.Number),
        days_visited: Schema.Number.check(Schema.isInt()),
        email: Schema.optionalKey(Schema.String),
        flag_level: Schema.Number.check(Schema.isInt()),
        id: Schema.Number.check(Schema.isInt()),
        last_emailed_age: Schema.NullOr(Schema.Number),
        last_emailed_at: Schema.NullOr(Schema.String),
        last_seen_age: Schema.NullOr(Schema.Number),
        last_seen_at: Schema.NullOr(Schema.String),
        manual_locked_trust_level: Schema.NullOr(Schema.String),
        moderator: Schema.Boolean,
        name: Schema.NullOr(Schema.String),
        post_count: Schema.Number.check(Schema.isInt()),
        posts_read_count: Schema.Number.check(Schema.isInt()),
        secondary_emails: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        staged: Schema.Boolean,
        time_read: Schema.Number.check(Schema.isInt()),
        title: Schema.NullOr(Schema.String),
        topics_entered: Schema.Number.check(Schema.isInt()),
        trust_level: Schema.Number.check(Schema.isInt()),
        username: Schema.String,
      }),
    ).check(Schema.isMinLength(1), Schema.isUnique()),
  ),
})

export const getAdminUsersIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        active: Schema.Boolean,
        admin: Schema.Boolean,
        api_key_count: Schema.Number.check(Schema.isInt()),
        approved_by: Schema.NullOr(
          Schema.StructWithRest(
            Schema.Struct({
              avatar_template: Schema.String,
              id: Schema.Number.check(Schema.isInt()),
              name: Schema.String,
              username: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['avatar_template', 'id', 'name', 'username'].includes(key),
              ),
            ),
          ),
        ),
        associated_accounts: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        avatar_template: Schema.String,
        badge_count: Schema.Number.check(Schema.isInt()),
        bounce_score: Schema.NullOr(Schema.Number.check(Schema.isInt())),
        can_activate: Schema.Boolean,
        can_be_anonymized: Schema.Boolean,
        can_be_deleted: Schema.Boolean,
        can_be_merged: Schema.Boolean,
        can_deactivate: Schema.Boolean,
        can_delete_all_posts: Schema.Boolean,
        can_delete_sso_record: Schema.Boolean,
        can_disable_second_factor: Schema.Boolean,
        can_grant_admin: Schema.Boolean,
        can_grant_moderation: Schema.Boolean,
        can_impersonate: Schema.Boolean,
        can_revoke_admin: Schema.Boolean,
        can_revoke_moderation: Schema.Boolean,
        can_send_activation_email: Schema.Boolean,
        can_view_action_logs: Schema.Boolean,
        created_at: Schema.String,
        created_at_age: Schema.NullOr(Schema.Number),
        days_visited: Schema.Number.check(Schema.isInt()),
        external_ids: Schema.Struct({}),
        flag_level: Schema.Number.check(Schema.isInt()),
        flags_given_count: Schema.Number.check(Schema.isInt()),
        flags_received_count: Schema.Number.check(Schema.isInt()),
        full_suspend_reason: Schema.NullOr(Schema.String),
        groups: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              allow_membership_requests: Schema.Boolean,
              automatic: Schema.Boolean,
              bio_cooked: Schema.NullOr(Schema.String),
              bio_excerpt: Schema.NullOr(Schema.String),
              bio_raw: Schema.NullOr(Schema.String),
              can_admin_group: Schema.Boolean,
              can_see_members: Schema.Boolean,
              default_notification_level: Schema.Number.check(Schema.isInt()),
              display_name: Schema.String,
              flair_bg_color: Schema.NullOr(Schema.String),
              flair_color: Schema.NullOr(Schema.String),
              flair_url: Schema.NullOr(Schema.String),
              full_name: Schema.NullOr(Schema.String),
              grant_trust_level: Schema.NullOr(Schema.String),
              has_messages: Schema.Boolean,
              id: Schema.Number.check(Schema.isInt()),
              incoming_email: Schema.NullOr(Schema.String),
              members_visibility_level: Schema.Number.check(Schema.isInt()),
              membership_request_template: Schema.NullOr(Schema.String),
              mentionable_level: Schema.Number.check(Schema.isInt()),
              messageable_level: Schema.Number.check(Schema.isInt()),
              name: Schema.String,
              primary_group: Schema.Boolean,
              public_admission: Schema.Boolean,
              public_exit: Schema.Boolean,
              publish_read_state: Schema.Boolean,
              title: Schema.NullOr(Schema.String),
              user_count: Schema.Number.check(Schema.isInt()),
              visibility_level: Schema.Number.check(Schema.isInt()),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'allow_membership_requests',
                  'automatic',
                  'bio_cooked',
                  'bio_excerpt',
                  'bio_raw',
                  'can_admin_group',
                  'can_see_members',
                  'default_notification_level',
                  'display_name',
                  'flair_bg_color',
                  'flair_color',
                  'flair_url',
                  'full_name',
                  'grant_trust_level',
                  'has_messages',
                  'id',
                  'incoming_email',
                  'members_visibility_level',
                  'membership_request_template',
                  'mentionable_level',
                  'messageable_level',
                  'name',
                  'primary_group',
                  'public_admission',
                  'public_exit',
                  'publish_read_state',
                  'title',
                  'user_count',
                  'visibility_level',
                ].includes(key),
              ),
            ),
          ),
        ),
        id: Schema.Number.check(Schema.isInt()),
        ip_address: Schema.String,
        last_emailed_age: Schema.NullOr(Schema.Number),
        last_emailed_at: Schema.NullOr(Schema.String),
        last_seen_age: Schema.NullOr(Schema.Number),
        last_seen_at: Schema.NullOr(Schema.String),
        like_count: Schema.Number.check(Schema.isInt()),
        like_given_count: Schema.Number.check(Schema.isInt()),
        manual_locked_trust_level: Schema.NullOr(Schema.String),
        moderator: Schema.Boolean,
        name: Schema.NullOr(Schema.String),
        next_penalty: Schema.optionalKey(Schema.String),
        penalty_counts: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              silenced: Schema.Number.check(Schema.isInt()),
              suspended: Schema.Number.check(Schema.isInt()),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['silenced', 'suspended'].includes(key)),
            ),
          ),
        ),
        post_count: Schema.Number.check(Schema.isInt()),
        post_edits_count: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        posts_read_count: Schema.Number.check(Schema.isInt()),
        primary_group_id: Schema.NullOr(Schema.String),
        private_topics_count: Schema.Number.check(Schema.isInt()),
        registration_ip_address: Schema.NullOr(Schema.String),
        reset_bounce_score_after: Schema.NullOr(Schema.String),
        silence_reason: Schema.NullOr(Schema.String),
        silenced_by: Schema.NullOr(Schema.String),
        single_sign_on_record: Schema.NullOr(Schema.String),
        staged: Schema.Boolean,
        suspended_by: Schema.NullOr(Schema.String),
        time_read: Schema.Number.check(Schema.isInt()),
        title: Schema.NullOr(Schema.String),
        tl3_requirements: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              days_visited: Schema.Number.check(Schema.isInt()),
              max_flagged_by_users: Schema.Number.check(Schema.isInt()),
              max_flagged_posts: Schema.Number.check(Schema.isInt()),
              min_days_visited: Schema.Number.check(Schema.isInt()),
              min_likes_given: Schema.Number.check(Schema.isInt()),
              min_likes_received: Schema.Number.check(Schema.isInt()),
              min_likes_received_days: Schema.Number.check(Schema.isInt()),
              min_likes_received_users: Schema.Number.check(Schema.isInt()),
              min_posts_read: Schema.Number.check(Schema.isInt()),
              min_posts_read_all_time: Schema.Number.check(Schema.isInt()),
              min_topics_replied_to: Schema.Number.check(Schema.isInt()),
              min_topics_viewed: Schema.Number.check(Schema.isInt()),
              min_topics_viewed_all_time: Schema.Number.check(Schema.isInt()),
              num_flagged_by_users: Schema.Number.check(Schema.isInt()),
              num_flagged_posts: Schema.Number.check(Schema.isInt()),
              num_likes_given: Schema.Number.check(Schema.isInt()),
              num_likes_received: Schema.Number.check(Schema.isInt()),
              num_likes_received_days: Schema.Number.check(Schema.isInt()),
              num_likes_received_users: Schema.Number.check(Schema.isInt()),
              num_topics_replied_to: Schema.Number.check(Schema.isInt()),
              on_grace_period: Schema.Boolean,
              penalty_counts: Schema.StructWithRest(
                Schema.Struct({
                  silenced: Schema.Number.check(Schema.isInt()),
                  suspended: Schema.Number.check(Schema.isInt()),
                  total: Schema.Number.check(Schema.isInt()),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['silenced', 'suspended', 'total'].includes(key),
                  ),
                ),
              ),
              posts_read: Schema.Number.check(Schema.isInt()),
              posts_read_all_time: Schema.Number.check(Schema.isInt()),
              requirements_lost: Schema.Boolean,
              requirements_met: Schema.Boolean,
              time_period: Schema.Number.check(Schema.isInt()),
              topics_viewed: Schema.Number.check(Schema.isInt()),
              topics_viewed_all_time: Schema.Number.check(Schema.isInt()),
              trust_level_locked: Schema.Boolean,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'days_visited',
                  'max_flagged_by_users',
                  'max_flagged_posts',
                  'min_days_visited',
                  'min_likes_given',
                  'min_likes_received',
                  'min_likes_received_days',
                  'min_likes_received_users',
                  'min_posts_read',
                  'min_posts_read_all_time',
                  'min_topics_replied_to',
                  'min_topics_viewed',
                  'min_topics_viewed_all_time',
                  'num_flagged_by_users',
                  'num_flagged_posts',
                  'num_likes_given',
                  'num_likes_received',
                  'num_likes_received_days',
                  'num_likes_received_users',
                  'num_topics_replied_to',
                  'on_grace_period',
                  'penalty_counts',
                  'posts_read',
                  'posts_read_all_time',
                  'requirements_lost',
                  'requirements_met',
                  'time_period',
                  'topics_viewed',
                  'topics_viewed_all_time',
                  'trust_level_locked',
                ].includes(key),
              ),
            ),
          ),
        ),
        topic_count: Schema.Number.check(Schema.isInt()),
        topics_entered: Schema.Number.check(Schema.isInt()),
        trust_level: Schema.Number.check(Schema.isInt()),
        username: Schema.String,
        warnings_received_count: Schema.Number.check(Schema.isInt()),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'active',
            'admin',
            'api_key_count',
            'approved_by',
            'associated_accounts',
            'avatar_template',
            'badge_count',
            'bounce_score',
            'can_activate',
            'can_be_anonymized',
            'can_be_deleted',
            'can_be_merged',
            'can_deactivate',
            'can_delete_all_posts',
            'can_delete_sso_record',
            'can_disable_second_factor',
            'can_grant_admin',
            'can_grant_moderation',
            'can_impersonate',
            'can_revoke_admin',
            'can_revoke_moderation',
            'can_send_activation_email',
            'can_view_action_logs',
            'created_at',
            'created_at_age',
            'days_visited',
            'external_ids',
            'flag_level',
            'flags_given_count',
            'flags_received_count',
            'full_suspend_reason',
            'groups',
            'id',
            'ip_address',
            'last_emailed_age',
            'last_emailed_at',
            'last_seen_age',
            'last_seen_at',
            'like_count',
            'like_given_count',
            'manual_locked_trust_level',
            'moderator',
            'name',
            'next_penalty',
            'penalty_counts',
            'post_count',
            'post_edits_count',
            'posts_read_count',
            'primary_group_id',
            'private_topics_count',
            'registration_ip_address',
            'reset_bounce_score_after',
            'silence_reason',
            'silenced_by',
            'single_sign_on_record',
            'staged',
            'suspended_by',
            'time_read',
            'title',
            'tl3_requirements',
            'topic_count',
            'topics_entered',
            'trust_level',
            'username',
            'warnings_received_count',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const deleteAdminUsersIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        block_email: Schema.optionalKey(Schema.Boolean),
        block_ip: Schema.optionalKey(Schema.Boolean),
        block_urls: Schema.optionalKey(Schema.Boolean),
        delete_posts: Schema.optionalKey(Schema.Boolean),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['block_email', 'block_ip', 'block_urls', 'delete_posts'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ deleted: Schema.Boolean }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['deleted'].includes(key))),
    ),
  ),
})

export const putAdminUsersIdAnonymizeJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ success: Schema.String, username: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['success', 'username'].includes(key)),
      ),
    ),
  ),
})

export const postAdminUsersIdLogOutJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ success: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['success'].includes(key))),
    ),
  ),
})

export const putAdminUsersIdSilenceJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        message: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Will send an email with this message when present',
          }),
        ),
        post_action: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['delete'] })),
        reason: Schema.optionalKey(Schema.String),
        silenced_till: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['2022-06-01T08:00:00.000Z'] }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['message', 'post_action', 'reason', 'silenced_till'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        silence: Schema.StructWithRest(
          Schema.Struct({
            silence_reason: Schema.String,
            silenced: Schema.Boolean,
            silenced_at: Schema.String,
            silenced_by: Schema.StructWithRest(
              Schema.Struct({
                avatar_template: Schema.String,
                id: Schema.Number.check(Schema.isInt()),
                name: Schema.String,
                username: Schema.String,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['avatar_template', 'id', 'name', 'username'].includes(key),
                ),
              ),
            ),
            silenced_till: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'silence_reason',
                'silenced',
                'silenced_at',
                'silenced_by',
                'silenced_till',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['silence'].includes(key))),
    ),
  ),
})

export const putAdminUsersIdSuspendJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        message: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Will send an email with this message when present',
          }),
        ),
        post_action: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['delete'] })),
        reason: Schema.String,
        suspend_until: Schema.String.annotate({ jsonSchemaExamples: ['2121-02-22'] }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['message', 'post_action', 'reason', 'suspend_until'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        suspension: Schema.StructWithRest(
          Schema.Struct({
            full_suspend_reason: Schema.String,
            suspend_reason: Schema.String,
            suspended_at: Schema.String,
            suspended_by: Schema.StructWithRest(
              Schema.Struct({
                avatar_template: Schema.String,
                id: Schema.Number.check(Schema.isInt()),
                name: Schema.String,
                username: Schema.String,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['avatar_template', 'id', 'name', 'username'].includes(key),
                ),
              ),
            ),
            suspended_till: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'full_suspend_reason',
                'suspend_reason',
                'suspended_at',
                'suspended_by',
                'suspended_till',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['suspension'].includes(key))),
    ),
  ),
})

export const getCIdShowJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        category: Schema.StructWithRest(
          Schema.Struct({
            all_topics_wiki: Schema.Boolean,
            allow_badges: Schema.Boolean,
            allow_global_tags: Schema.optionalKey(Schema.Boolean),
            allow_unlimited_owner_edits_on_first_post: Schema.Boolean,
            allowed_tag_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            allowed_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            auto_close_based_on_last_post: Schema.Boolean,
            auto_close_hours: Schema.NullOr(Schema.String),
            available_groups: Schema.Array(Schema.Unknown),
            can_delete: Schema.Boolean,
            can_edit: Schema.Boolean,
            color: Schema.String,
            custom_fields: Schema.StructWithRest(Schema.Struct({}), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
            default_list_filter: Schema.String,
            default_slow_mode_seconds: Schema.NullOr(Schema.String),
            default_top_period: Schema.String,
            default_view: Schema.NullOr(Schema.String),
            description: Schema.NullOr(Schema.String),
            description_excerpt: Schema.NullOr(Schema.String),
            description_text: Schema.NullOr(Schema.String),
            email_in: Schema.NullOr(Schema.String),
            email_in_allow_strangers: Schema.Boolean,
            form_template_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            group_permissions: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  group_name: Schema.String,
                  permission_type: Schema.Number.check(Schema.isInt()),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['group_name', 'permission_type'].includes(key),
                  ),
                ),
              ),
            ),
            has_children: Schema.NullOr(Schema.String),
            id: Schema.Number.check(Schema.isInt()),
            mailinglist_mirror: Schema.Boolean,
            minimum_required_tags: Schema.Number.check(Schema.isInt()),
            name: Schema.String,
            navigate_to_first_post_after_read: Schema.Boolean,
            notification_level: Schema.Number.check(Schema.isInt()),
            num_featured_topics: Schema.Number.check(Schema.isInt()),
            permission: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            position: Schema.Number.check(Schema.isInt()),
            post_count: Schema.Number.check(Schema.isInt()),
            read_only_banner: Schema.NullOr(Schema.String),
            read_restricted: Schema.Boolean,
            required_tag_groups: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  min_count: Schema.Number.check(Schema.isInt()),
                  name: Schema.String,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['min_count', 'name'].includes(key)),
                ),
              ),
            ),
            search_priority: Schema.Number.check(Schema.isInt()),
            show_subcategory_list: Schema.Boolean,
            slug: Schema.String,
            sort_ascending: Schema.NullOr(Schema.String),
            sort_order: Schema.NullOr(Schema.String),
            subcategory_list_style: Schema.String,
            text_color: Schema.String,
            topic_count: Schema.Number.check(Schema.isInt()),
            topic_featured_link_allowed: Schema.Boolean,
            topic_template: Schema.NullOr(Schema.String),
            topic_url: Schema.NullOr(Schema.String),
            uploaded_background: Schema.NullOr(Schema.String),
            uploaded_logo: Schema.NullOr(Schema.String),
            uploaded_logo_dark: Schema.NullOr(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'all_topics_wiki',
                'allow_badges',
                'allow_global_tags',
                'allow_unlimited_owner_edits_on_first_post',
                'allowed_tag_groups',
                'allowed_tags',
                'auto_close_based_on_last_post',
                'auto_close_hours',
                'available_groups',
                'can_delete',
                'can_edit',
                'color',
                'custom_fields',
                'default_list_filter',
                'default_slow_mode_seconds',
                'default_top_period',
                'default_view',
                'description',
                'description_excerpt',
                'description_text',
                'email_in',
                'email_in_allow_strangers',
                'form_template_ids',
                'group_permissions',
                'has_children',
                'id',
                'mailinglist_mirror',
                'minimum_required_tags',
                'name',
                'navigate_to_first_post_after_read',
                'notification_level',
                'num_featured_topics',
                'permission',
                'position',
                'post_count',
                'read_only_banner',
                'read_restricted',
                'required_tag_groups',
                'search_priority',
                'show_subcategory_list',
                'slug',
                'sort_ascending',
                'sort_order',
                'subcategory_list_style',
                'text_color',
                'topic_count',
                'topic_featured_link_allowed',
                'topic_template',
                'topic_url',
                'uploaded_background',
                'uploaded_logo',
                'uploaded_logo_dark',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['category'].includes(key))),
    ),
  ),
})

export const getCSlugIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      slug: Schema.String,
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        primary_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        topic_list: Schema.StructWithRest(
          Schema.Struct({
            can_create_topic: Schema.Boolean,
            per_page: Schema.Number.check(Schema.isInt()),
            top_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            topics: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  archetype: Schema.String,
                  archived: Schema.Boolean,
                  bookmarked: Schema.NullOr(Schema.String),
                  bumped: Schema.Boolean,
                  bumped_at: Schema.String,
                  category_id: Schema.Number.check(Schema.isInt()),
                  closed: Schema.Boolean,
                  created_at: Schema.String,
                  excerpt: Schema.String,
                  fancy_title: Schema.String,
                  featured_link: Schema.NullOr(Schema.String),
                  has_summary: Schema.Boolean,
                  highest_post_number: Schema.Number.check(Schema.isInt()),
                  id: Schema.Number.check(Schema.isInt()),
                  image_url: Schema.NullOr(Schema.String),
                  last_posted_at: Schema.String,
                  last_poster_username: Schema.String,
                  like_count: Schema.Number.check(Schema.isInt()),
                  liked: Schema.NullOr(Schema.String),
                  pinned: Schema.Boolean,
                  pinned_globally: Schema.Boolean,
                  posters: Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        description: Schema.String,
                        extras: Schema.String,
                        primary_group_id: Schema.NullOr(Schema.String),
                        user_id: Schema.Number.check(Schema.isInt()),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['description', 'extras', 'primary_group_id', 'user_id'].includes(key),
                        ),
                      ),
                    ),
                  ),
                  posts_count: Schema.Number.check(Schema.isInt()),
                  reply_count: Schema.Number.check(Schema.isInt()),
                  slug: Schema.String,
                  title: Schema.String,
                  unpinned: Schema.NullOr(Schema.String),
                  unseen: Schema.Boolean,
                  views: Schema.Number.check(Schema.isInt()),
                  visible: Schema.Boolean,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'archetype',
                      'archived',
                      'bookmarked',
                      'bumped',
                      'bumped_at',
                      'category_id',
                      'closed',
                      'created_at',
                      'excerpt',
                      'fancy_title',
                      'featured_link',
                      'has_summary',
                      'highest_post_number',
                      'id',
                      'image_url',
                      'last_posted_at',
                      'last_poster_username',
                      'like_count',
                      'liked',
                      'pinned',
                      'pinned_globally',
                      'posters',
                      'posts_count',
                      'reply_count',
                      'slug',
                      'title',
                      'unpinned',
                      'unseen',
                      'views',
                      'visible',
                    ].includes(key),
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['can_create_topic', 'per_page', 'top_tags', 'topics'].includes(key),
            ),
          ),
        ),
        users: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                avatar_template: Schema.String,
                id: Schema.Number.check(Schema.isInt()),
                name: Schema.String,
                username: Schema.String,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['avatar_template', 'id', 'name', 'username'].includes(key),
                ),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['primary_groups', 'topic_list', 'users'].includes(key)),
      ),
    ),
  ),
})

export const getCategoriesJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_subcategories: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literal(true))),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        category_list: Schema.StructWithRest(
          Schema.Struct({
            can_create_category: Schema.Boolean,
            can_create_topic: Schema.Boolean,
            categories: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  can_edit: Schema.Boolean,
                  color: Schema.String,
                  default_list_filter: Schema.String,
                  default_top_period: Schema.String,
                  default_view: Schema.NullOr(Schema.String),
                  description: Schema.NullOr(Schema.String),
                  description_excerpt: Schema.NullOr(Schema.String),
                  description_text: Schema.NullOr(Schema.String),
                  has_children: Schema.Boolean,
                  id: Schema.Number.check(Schema.isInt()),
                  is_uncategorized: Schema.optionalKey(Schema.Boolean),
                  minimum_required_tags: Schema.Number.check(Schema.isInt()),
                  name: Schema.String,
                  navigate_to_first_post_after_read: Schema.Boolean,
                  notification_level: Schema.Number.check(Schema.isInt()),
                  num_featured_topics: Schema.Number.check(Schema.isInt()),
                  permission: Schema.Number.check(Schema.isInt()),
                  position: Schema.Number.check(Schema.isInt()),
                  post_count: Schema.Number.check(Schema.isInt()),
                  read_restricted: Schema.Boolean,
                  show_subcategory_list: Schema.Boolean,
                  slug: Schema.String,
                  sort_ascending: Schema.NullOr(Schema.String),
                  sort_order: Schema.NullOr(Schema.String),
                  subcategory_ids: Schema.Array(Schema.Unknown),
                  subcategory_list: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
                  subcategory_list_style: Schema.String,
                  text_color: Schema.String,
                  topic_count: Schema.Number.check(Schema.isInt()),
                  topic_template: Schema.NullOr(Schema.String),
                  topic_url: Schema.NullOr(Schema.String),
                  topics_all_time: Schema.Number.check(Schema.isInt()),
                  topics_day: Schema.Number.check(Schema.isInt()),
                  topics_month: Schema.Number.check(Schema.isInt()),
                  topics_week: Schema.Number.check(Schema.isInt()),
                  topics_year: Schema.Number.check(Schema.isInt()),
                  uploaded_background: Schema.NullOr(Schema.String),
                  uploaded_logo: Schema.NullOr(Schema.String),
                  uploaded_logo_dark: Schema.NullOr(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'can_edit',
                      'color',
                      'default_list_filter',
                      'default_top_period',
                      'default_view',
                      'description',
                      'description_excerpt',
                      'description_text',
                      'has_children',
                      'id',
                      'is_uncategorized',
                      'minimum_required_tags',
                      'name',
                      'navigate_to_first_post_after_read',
                      'notification_level',
                      'num_featured_topics',
                      'permission',
                      'position',
                      'post_count',
                      'read_restricted',
                      'show_subcategory_list',
                      'slug',
                      'sort_ascending',
                      'sort_order',
                      'subcategory_ids',
                      'subcategory_list',
                      'subcategory_list_style',
                      'text_color',
                      'topic_count',
                      'topic_template',
                      'topic_url',
                      'topics_all_time',
                      'topics_day',
                      'topics_month',
                      'topics_week',
                      'topics_year',
                      'uploaded_background',
                      'uploaded_logo',
                      'uploaded_logo_dark',
                    ].includes(key),
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['can_create_category', 'can_create_topic', 'categories'].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['category_list'].includes(key)),
      ),
    ),
  ),
})

export const postCategoriesJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        allow_badges: Schema.optionalKey(Schema.Boolean),
        color: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['49d9e9'] })),
        form_template_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        name: Schema.String,
        parent_category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        permissions: Schema.optionalKey(
          Schema.Struct({
            everyone: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
            ),
            staff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        search_priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        slug: Schema.optionalKey(Schema.String),
        text_color: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['f0fcfd'] })),
        topic_featured_links_allowed: Schema.optionalKey(Schema.Boolean),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'allow_badges',
            'color',
            'form_template_ids',
            'name',
            'parent_category_id',
            'permissions',
            'search_priority',
            'slug',
            'text_color',
            'topic_featured_links_allowed',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        category: Schema.StructWithRest(
          Schema.Struct({
            all_topics_wiki: Schema.Boolean,
            allow_badges: Schema.Boolean,
            allow_global_tags: Schema.optionalKey(Schema.Boolean),
            allow_unlimited_owner_edits_on_first_post: Schema.Boolean,
            allowed_tag_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            allowed_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            auto_close_based_on_last_post: Schema.Boolean,
            auto_close_hours: Schema.NullOr(Schema.String),
            available_groups: Schema.Array(Schema.Unknown),
            can_delete: Schema.Boolean,
            can_edit: Schema.Boolean,
            color: Schema.String,
            custom_fields: Schema.StructWithRest(Schema.Struct({}), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
            default_list_filter: Schema.String,
            default_slow_mode_seconds: Schema.NullOr(Schema.String),
            default_top_period: Schema.String,
            default_view: Schema.NullOr(Schema.String),
            description: Schema.NullOr(Schema.String),
            description_excerpt: Schema.NullOr(Schema.String),
            description_text: Schema.NullOr(Schema.String),
            email_in: Schema.NullOr(Schema.String),
            email_in_allow_strangers: Schema.Boolean,
            form_template_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            group_permissions: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  group_name: Schema.String,
                  permission_type: Schema.Number.check(Schema.isInt()),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['group_name', 'permission_type'].includes(key),
                  ),
                ),
              ),
            ),
            has_children: Schema.NullOr(Schema.String),
            id: Schema.Number.check(Schema.isInt()),
            mailinglist_mirror: Schema.Boolean,
            minimum_required_tags: Schema.Number.check(Schema.isInt()),
            name: Schema.String,
            navigate_to_first_post_after_read: Schema.Boolean,
            notification_level: Schema.Number.check(Schema.isInt()),
            num_featured_topics: Schema.Number.check(Schema.isInt()),
            permission: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            position: Schema.Number.check(Schema.isInt()),
            post_count: Schema.Number.check(Schema.isInt()),
            read_only_banner: Schema.NullOr(Schema.String),
            read_restricted: Schema.Boolean,
            required_tag_groups: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  min_count: Schema.Number.check(Schema.isInt()),
                  name: Schema.String,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['min_count', 'name'].includes(key)),
                ),
              ),
            ),
            search_priority: Schema.Number.check(Schema.isInt()),
            show_subcategory_list: Schema.Boolean,
            slug: Schema.String,
            sort_ascending: Schema.NullOr(Schema.String),
            sort_order: Schema.NullOr(Schema.String),
            subcategory_list_style: Schema.String,
            text_color: Schema.String,
            topic_count: Schema.Number.check(Schema.isInt()),
            topic_featured_link_allowed: Schema.Boolean,
            topic_template: Schema.NullOr(Schema.String),
            topic_url: Schema.NullOr(Schema.String),
            uploaded_background: Schema.NullOr(Schema.String),
            uploaded_logo: Schema.NullOr(Schema.String),
            uploaded_logo_dark: Schema.NullOr(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'all_topics_wiki',
                'allow_badges',
                'allow_global_tags',
                'allow_unlimited_owner_edits_on_first_post',
                'allowed_tag_groups',
                'allowed_tags',
                'auto_close_based_on_last_post',
                'auto_close_hours',
                'available_groups',
                'can_delete',
                'can_edit',
                'color',
                'custom_fields',
                'default_list_filter',
                'default_slow_mode_seconds',
                'default_top_period',
                'default_view',
                'description',
                'description_excerpt',
                'description_text',
                'email_in',
                'email_in_allow_strangers',
                'form_template_ids',
                'group_permissions',
                'has_children',
                'id',
                'mailinglist_mirror',
                'minimum_required_tags',
                'name',
                'navigate_to_first_post_after_read',
                'notification_level',
                'num_featured_topics',
                'permission',
                'position',
                'post_count',
                'read_only_banner',
                'read_restricted',
                'required_tag_groups',
                'search_priority',
                'show_subcategory_list',
                'slug',
                'sort_ascending',
                'sort_order',
                'subcategory_list_style',
                'text_color',
                'topic_count',
                'topic_featured_link_allowed',
                'topic_template',
                'topic_url',
                'uploaded_background',
                'uploaded_logo',
                'uploaded_logo_dark',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['category'].includes(key))),
    ),
  ),
})

export const putCategoriesIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        allow_badges: Schema.optionalKey(Schema.Boolean),
        color: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['49d9e9'] })),
        form_template_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        name: Schema.String,
        parent_category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        permissions: Schema.optionalKey(
          Schema.Struct({
            everyone: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
            ),
            staff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        search_priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        slug: Schema.optionalKey(Schema.String),
        text_color: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['f0fcfd'] })),
        topic_featured_links_allowed: Schema.optionalKey(Schema.Boolean),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'allow_badges',
            'color',
            'form_template_ids',
            'name',
            'parent_category_id',
            'permissions',
            'search_priority',
            'slug',
            'text_color',
            'topic_featured_links_allowed',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        category: Schema.StructWithRest(
          Schema.Struct({
            all_topics_wiki: Schema.Boolean,
            allow_badges: Schema.Boolean,
            allow_global_tags: Schema.optionalKey(Schema.Boolean),
            allow_unlimited_owner_edits_on_first_post: Schema.Boolean,
            allowed_tag_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            allowed_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            auto_close_based_on_last_post: Schema.Boolean,
            auto_close_hours: Schema.NullOr(Schema.String),
            available_groups: Schema.Array(Schema.Unknown),
            can_delete: Schema.Boolean,
            can_edit: Schema.Boolean,
            color: Schema.String,
            custom_fields: Schema.StructWithRest(Schema.Struct({}), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
            default_list_filter: Schema.String,
            default_slow_mode_seconds: Schema.NullOr(Schema.String),
            default_top_period: Schema.String,
            default_view: Schema.NullOr(Schema.String),
            description: Schema.NullOr(Schema.String),
            description_excerpt: Schema.NullOr(Schema.String),
            description_text: Schema.NullOr(Schema.String),
            email_in: Schema.NullOr(Schema.String),
            email_in_allow_strangers: Schema.Boolean,
            form_template_ids: Schema.Array(Schema.Unknown),
            group_permissions: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  group_name: Schema.String,
                  permission_type: Schema.Number.check(Schema.isInt()),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['group_name', 'permission_type'].includes(key),
                  ),
                ),
              ),
            ),
            has_children: Schema.NullOr(Schema.String),
            id: Schema.Number.check(Schema.isInt()),
            mailinglist_mirror: Schema.Boolean,
            minimum_required_tags: Schema.Number.check(Schema.isInt()),
            name: Schema.String,
            navigate_to_first_post_after_read: Schema.Boolean,
            notification_level: Schema.Number.check(Schema.isInt()),
            num_featured_topics: Schema.Number.check(Schema.isInt()),
            permission: Schema.NullOr(Schema.String),
            position: Schema.Number.check(Schema.isInt()),
            post_count: Schema.Number.check(Schema.isInt()),
            read_only_banner: Schema.NullOr(Schema.String),
            read_restricted: Schema.Boolean,
            required_tag_groups: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  min_count: Schema.Number.check(Schema.isInt()),
                  name: Schema.String,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['min_count', 'name'].includes(key)),
                ),
              ),
            ),
            search_priority: Schema.Number.check(Schema.isInt()),
            show_subcategory_list: Schema.Boolean,
            slug: Schema.String,
            sort_ascending: Schema.NullOr(Schema.String),
            sort_order: Schema.NullOr(Schema.String),
            subcategory_list_style: Schema.String,
            text_color: Schema.String,
            topic_count: Schema.Number.check(Schema.isInt()),
            topic_featured_link_allowed: Schema.Boolean,
            topic_template: Schema.NullOr(Schema.String),
            topic_url: Schema.NullOr(Schema.String),
            uploaded_background: Schema.NullOr(Schema.String),
            uploaded_logo: Schema.NullOr(Schema.String),
            uploaded_logo_dark: Schema.NullOr(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'all_topics_wiki',
                'allow_badges',
                'allow_global_tags',
                'allow_unlimited_owner_edits_on_first_post',
                'allowed_tag_groups',
                'allowed_tags',
                'auto_close_based_on_last_post',
                'auto_close_hours',
                'available_groups',
                'can_delete',
                'can_edit',
                'color',
                'custom_fields',
                'default_list_filter',
                'default_slow_mode_seconds',
                'default_top_period',
                'default_view',
                'description',
                'description_excerpt',
                'description_text',
                'email_in',
                'email_in_allow_strangers',
                'form_template_ids',
                'group_permissions',
                'has_children',
                'id',
                'mailinglist_mirror',
                'minimum_required_tags',
                'name',
                'navigate_to_first_post_after_read',
                'notification_level',
                'num_featured_topics',
                'permission',
                'position',
                'post_count',
                'read_only_banner',
                'read_restricted',
                'required_tag_groups',
                'search_priority',
                'show_subcategory_list',
                'slug',
                'sort_ascending',
                'sort_order',
                'subcategory_list_style',
                'text_color',
                'topic_count',
                'topic_featured_link_allowed',
                'topic_template',
                'topic_url',
                'uploaded_background',
                'uploaded_logo',
                'uploaded_logo_dark',
              ].includes(key),
            ),
          ),
        ),
        success: Schema.String,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['category', 'success'].includes(key)),
      ),
    ),
  ),
})

export const getDirectoryItemsJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      period: Schema.Literals(['daily', 'weekly', 'monthly', 'quarterly', 'yearly', 'all']),
      order: Schema.Literals([
        'likes_received',
        'likes_given',
        'topic_count',
        'post_count',
        'topics_entered',
        'posts_read',
        'days_visited',
      ]),
      asc: Schema.optionalKey(Schema.Literal('true')),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        directory_items: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              days_visited: Schema.Number.check(Schema.isInt()),
              id: Schema.Number.check(Schema.isInt()),
              likes_given: Schema.Number.check(Schema.isInt()),
              likes_received: Schema.Number.check(Schema.isInt()),
              post_count: Schema.Number.check(Schema.isInt()),
              posts_read: Schema.Number.check(Schema.isInt()),
              topic_count: Schema.Number.check(Schema.isInt()),
              topics_entered: Schema.Number.check(Schema.isInt()),
              user: Schema.StructWithRest(
                Schema.Struct({
                  avatar_template: Schema.String,
                  id: Schema.Number.check(Schema.isInt()),
                  name: Schema.NullOr(Schema.String),
                  title: Schema.NullOr(Schema.String),
                  username: Schema.String,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['avatar_template', 'id', 'name', 'title', 'username'].includes(key),
                  ),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'days_visited',
                  'id',
                  'likes_given',
                  'likes_received',
                  'post_count',
                  'posts_read',
                  'topic_count',
                  'topics_entered',
                  'user',
                ].includes(key),
              ),
            ),
          ),
        ),
        meta: Schema.StructWithRest(
          Schema.Struct({
            last_updated_at: Schema.NullOr(Schema.String),
            load_more_directory_items: Schema.String,
            total_rows_directory_items: Schema.Number.check(Schema.isInt()),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'last_updated_at',
                'load_more_directory_items',
                'total_rows_directory_items',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['directory_items', 'meta'].includes(key)),
      ),
    ),
  ),
})

export const getGroupsJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        extras: Schema.StructWithRest(
          Schema.Struct({ type_filters: Schema.Array(Schema.Unknown) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['type_filters'].includes(key)),
          ),
        ),
        groups: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              allow_membership_requests: Schema.Boolean,
              automatic: Schema.Boolean,
              bio_cooked: Schema.NullOr(Schema.String),
              bio_excerpt: Schema.NullOr(Schema.String),
              bio_raw: Schema.NullOr(Schema.String),
              can_admin_group: Schema.Boolean,
              can_edit_group: Schema.optionalKey(Schema.Boolean),
              can_see_members: Schema.Boolean,
              default_notification_level: Schema.Number.check(Schema.isInt()),
              display_name: Schema.String,
              flair_bg_color: Schema.NullOr(Schema.String),
              flair_color: Schema.NullOr(Schema.String),
              flair_url: Schema.NullOr(Schema.String),
              full_name: Schema.NullOr(Schema.String),
              grant_trust_level: Schema.NullOr(Schema.String),
              has_messages: Schema.Boolean,
              id: Schema.Number.check(Schema.isInt()),
              incoming_email: Schema.NullOr(Schema.String),
              is_group_owner: Schema.optionalKey(Schema.Boolean),
              is_group_user: Schema.optionalKey(Schema.Boolean),
              members_visibility_level: Schema.Number.check(Schema.isInt()),
              membership_request_template: Schema.NullOr(Schema.String),
              mentionable_level: Schema.Number.check(Schema.isInt()),
              messageable_level: Schema.Number.check(Schema.isInt()),
              name: Schema.String,
              primary_group: Schema.Boolean,
              public_admission: Schema.Boolean,
              public_exit: Schema.Boolean,
              publish_read_state: Schema.Boolean,
              title: Schema.NullOr(Schema.String),
              user_count: Schema.Number.check(Schema.isInt()),
              visibility_level: Schema.Number.check(Schema.isInt()),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'allow_membership_requests',
                  'automatic',
                  'bio_cooked',
                  'bio_excerpt',
                  'bio_raw',
                  'can_admin_group',
                  'can_edit_group',
                  'can_see_members',
                  'default_notification_level',
                  'display_name',
                  'flair_bg_color',
                  'flair_color',
                  'flair_url',
                  'full_name',
                  'grant_trust_level',
                  'has_messages',
                  'id',
                  'incoming_email',
                  'is_group_owner',
                  'is_group_user',
                  'members_visibility_level',
                  'membership_request_template',
                  'mentionable_level',
                  'messageable_level',
                  'name',
                  'primary_group',
                  'public_admission',
                  'public_exit',
                  'publish_read_state',
                  'title',
                  'user_count',
                  'visibility_level',
                ].includes(key),
              ),
            ),
          ),
        ),
        load_more_groups: Schema.String,
        total_rows_groups: Schema.Number.check(Schema.isInt()),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['extras', 'groups', 'load_more_groups', 'total_rows_groups'].includes(key),
        ),
      ),
    ),
  ),
})

export const getGroupsIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        extras: Schema.StructWithRest(
          Schema.Struct({ visible_group_names: Schema.Array(Schema.Unknown) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['visible_group_names'].includes(key)),
          ),
        ),
        group: Schema.StructWithRest(
          Schema.Struct({
            allow_membership_requests: Schema.Boolean,
            allow_unknown_sender_topic_replies: Schema.Boolean,
            associated_group_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            automatic: Schema.Boolean,
            automatic_membership_email_domains: Schema.NullOr(Schema.String),
            bio_cooked: Schema.NullOr(Schema.String),
            bio_excerpt: Schema.NullOr(Schema.String),
            bio_raw: Schema.NullOr(Schema.String),
            can_admin_group: Schema.Boolean,
            can_edit_group: Schema.optionalKey(Schema.Boolean),
            can_see_members: Schema.Boolean,
            default_notification_level: Schema.Number.check(Schema.isInt()),
            email_from_alias: Schema.optionalKey(Schema.NullOr(Schema.String)),
            email_password: Schema.NullOr(Schema.String),
            email_username: Schema.NullOr(Schema.String),
            flair_bg_color: Schema.NullOr(Schema.String),
            flair_color: Schema.NullOr(Schema.String),
            flair_url: Schema.NullOr(Schema.String),
            full_name: Schema.NullOr(Schema.String),
            grant_trust_level: Schema.NullOr(Schema.String),
            has_messages: Schema.Boolean,
            id: Schema.Number.check(Schema.isInt()),
            imap_enabled: Schema.optionalKey(Schema.Boolean),
            imap_last_error: Schema.NullOr(Schema.String),
            imap_mailbox_name: Schema.String,
            imap_mailboxes: Schema.Array(Schema.Unknown),
            imap_new_emails: Schema.NullOr(Schema.String),
            imap_old_emails: Schema.NullOr(Schema.String),
            imap_port: Schema.NullOr(Schema.String),
            imap_server: Schema.NullOr(Schema.String),
            imap_ssl: Schema.NullOr(Schema.String),
            imap_updated_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
            imap_updated_by: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
            incoming_email: Schema.NullOr(Schema.String),
            is_group_owner_display: Schema.Boolean,
            is_group_user: Schema.Boolean,
            members_visibility_level: Schema.Number.check(Schema.isInt()),
            membership_request_template: Schema.NullOr(Schema.String),
            mentionable: Schema.Boolean,
            mentionable_level: Schema.Number.check(Schema.isInt()),
            message_count: Schema.Number.check(Schema.isInt()),
            messageable: Schema.Boolean,
            messageable_level: Schema.Number.check(Schema.isInt()),
            muted_category_ids: Schema.Array(Schema.Unknown),
            muted_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            name: Schema.String,
            primary_group: Schema.Boolean,
            public_admission: Schema.Boolean,
            public_exit: Schema.Boolean,
            publish_read_state: Schema.Boolean,
            regular_category_ids: Schema.Array(Schema.Unknown),
            regular_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            smtp_enabled: Schema.optionalKey(Schema.Boolean),
            smtp_port: Schema.NullOr(Schema.String),
            smtp_server: Schema.NullOr(Schema.String),
            smtp_ssl: Schema.NullOr(Schema.String),
            smtp_updated_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
            smtp_updated_by: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
            title: Schema.NullOr(Schema.String),
            tracking_category_ids: Schema.Array(Schema.Unknown),
            tracking_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            user_count: Schema.Number.check(Schema.isInt()),
            visibility_level: Schema.Number.check(Schema.isInt()),
            watching_category_ids: Schema.Array(Schema.Unknown),
            watching_first_post_category_ids: Schema.Array(Schema.Unknown),
            watching_first_post_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            watching_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'allow_membership_requests',
                'allow_unknown_sender_topic_replies',
                'associated_group_ids',
                'automatic',
                'automatic_membership_email_domains',
                'bio_cooked',
                'bio_excerpt',
                'bio_raw',
                'can_admin_group',
                'can_edit_group',
                'can_see_members',
                'default_notification_level',
                'email_from_alias',
                'email_password',
                'email_username',
                'flair_bg_color',
                'flair_color',
                'flair_url',
                'full_name',
                'grant_trust_level',
                'has_messages',
                'id',
                'imap_enabled',
                'imap_last_error',
                'imap_mailbox_name',
                'imap_mailboxes',
                'imap_new_emails',
                'imap_old_emails',
                'imap_port',
                'imap_server',
                'imap_ssl',
                'imap_updated_at',
                'imap_updated_by',
                'incoming_email',
                'is_group_owner_display',
                'is_group_user',
                'members_visibility_level',
                'membership_request_template',
                'mentionable',
                'mentionable_level',
                'message_count',
                'messageable',
                'messageable_level',
                'muted_category_ids',
                'muted_tags',
                'name',
                'primary_group',
                'public_admission',
                'public_exit',
                'publish_read_state',
                'regular_category_ids',
                'regular_tags',
                'smtp_enabled',
                'smtp_port',
                'smtp_server',
                'smtp_ssl',
                'smtp_updated_at',
                'smtp_updated_by',
                'title',
                'tracking_category_ids',
                'tracking_tags',
                'user_count',
                'visibility_level',
                'watching_category_ids',
                'watching_first_post_category_ids',
                'watching_first_post_tags',
                'watching_tags',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['extras', 'group'].includes(key)),
      ),
    ),
  ),
})

export const putGroupsIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        group: Schema.StructWithRest(
          Schema.Struct({
            automatic_membership_email_domains: Schema.optionalKey(
              Schema.String.annotate({ description: 'pipe|separated' }),
            ),
            bio_raw: Schema.optionalKey(Schema.String.annotate({ description: 'About Group' })),
            default_notification_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            flair_bg_color: Schema.optionalKey(Schema.String),
            flair_icon: Schema.optionalKey(Schema.String),
            flair_upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            full_name: Schema.optionalKey(Schema.String),
            muted_category_ids: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())),
            ),
            name: Schema.String,
            owner_usernames: Schema.optionalKey(
              Schema.String.annotate({ description: 'comma,separated' }),
            ),
            primary_group: Schema.optionalKey(Schema.Boolean),
            public_admission: Schema.optionalKey(Schema.Boolean),
            public_exit: Schema.optionalKey(Schema.Boolean),
            regular_category_ids: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())),
            ),
            tracking_category_ids: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())),
            ),
            usernames: Schema.optionalKey(
              Schema.String.annotate({ description: 'comma,separated' }),
            ),
            visibility_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            watching_category_ids: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())),
            ),
            watching_first_post_category_ids: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'automatic_membership_email_domains',
                'bio_raw',
                'default_notification_level',
                'flair_bg_color',
                'flair_icon',
                'flair_upload_id',
                'full_name',
                'muted_category_ids',
                'name',
                'owner_usernames',
                'primary_group',
                'public_admission',
                'public_exit',
                'regular_category_ids',
                'tracking_category_ids',
                'usernames',
                'visibility_level',
                'watching_category_ids',
                'watching_first_post_category_ids',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['group'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OK'] })),
    }),
  ),
})

export const getGroupsIdMembersJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        members: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              added_at: Schema.String,
              avatar_template: Schema.String,
              id: Schema.Number.check(Schema.isInt()),
              last_posted_at: Schema.String,
              last_seen_at: Schema.String,
              name: Schema.NullOr(Schema.String),
              timezone: Schema.String,
              title: Schema.NullOr(Schema.String),
              username: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'added_at',
                  'avatar_template',
                  'id',
                  'last_posted_at',
                  'last_seen_at',
                  'name',
                  'timezone',
                  'title',
                  'username',
                ].includes(key),
              ),
            ),
          ),
        ),
        meta: Schema.StructWithRest(
          Schema.Struct({
            limit: Schema.Number.check(Schema.isInt()),
            offset: Schema.Number.check(Schema.isInt()),
            total: Schema.Number.check(Schema.isInt()),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['limit', 'offset', 'total'].includes(key)),
          ),
        ),
        owners: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              added_at: Schema.String,
              avatar_template: Schema.String,
              id: Schema.Number.check(Schema.isInt()),
              last_posted_at: Schema.String,
              last_seen_at: Schema.String,
              name: Schema.NullOr(Schema.String),
              timezone: Schema.String,
              title: Schema.NullOr(Schema.String),
              username: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'added_at',
                  'avatar_template',
                  'id',
                  'last_posted_at',
                  'last_seen_at',
                  'name',
                  'timezone',
                  'title',
                  'username',
                ].includes(key),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['members', 'meta', 'owners'].includes(key)),
      ),
    ),
  ),
})

export const putGroupsIdMembersJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        usernames: Schema.optionalKey(
          Schema.String.annotate({
            description: 'comma separated list',
            jsonSchemaExamples: ['username1,username2'],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['usernames'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        emails: Schema.Array(Schema.Unknown),
        success: Schema.String,
        usernames: Schema.Array(Schema.Unknown),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['emails', 'success', 'usernames'].includes(key)),
      ),
    ),
  ),
})

export const deleteGroupsIdMembersJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        usernames: Schema.optionalKey(
          Schema.String.annotate({
            description: 'comma separated list',
            jsonSchemaExamples: ['username1,username2'],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['usernames'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        skipped_usernames: Schema.Array(Schema.Unknown),
        success: Schema.String,
        usernames: Schema.Array(Schema.Unknown),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['skipped_usernames', 'success', 'usernames'].includes(key),
        ),
      ),
    ),
  ),
})

export const postInvitesJsonHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      custom_message: Schema.optionalKey(
        Schema.String.annotate({ description: 'optional, for email invites' }),
      ),
      email: Schema.optionalKey(
        Schema.String.annotate({
          description: 'required for email invites only',
          jsonSchemaExamples: ['not-a-user-yet@example.com'],
        }),
      ),
      expires_at: Schema.optionalKey(
        Schema.String.annotate({
          description: 'optional, if not supplied, the invite_expiry_days site\nsetting is used',
        }),
      ),
      group_id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'optional, either this or `group_names`',
        }),
      ),
      group_names: Schema.optionalKey(
        Schema.String.annotate({ description: 'optional, either this or `group_id`' }),
      ),
      max_redemptions_allowed: Schema.Number.check(Schema.isInt())
        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
        .annotate({ description: 'optional, for link invites', jsonSchemaExamples: [5] }),
      skip_email: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
      topic_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      created_at: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01T12:00:00.000Z'] }),
      ),
      custom_message: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Hello world!'] }),
      ),
      email: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['not-a-user-yet@example.com'] }),
      ),
      emailed: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
      expired: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
      expires_at: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2021-02-01T12:00:00.000Z'] }),
      ),
      groups: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ jsonSchemaExamples: [[]] }),
      ),
      id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [42] }),
      ),
      link: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['http://example.com/invites/9045fd767efe201ca60c6658bcf14158'],
        }),
      ),
      topics: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ jsonSchemaExamples: [[]] }),
      ),
      updated_at: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01T12:00:00.000Z'] }),
      ),
    }),
  ),
})

export const getLatestJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.String),
      ascending: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      primary_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      topic_list: Schema.optionalKey(
        Schema.Struct({
          can_create_topic: Schema.optionalKey(Schema.Boolean),
          draft: Schema.optionalKey(Schema.NullOr(Schema.String)),
          draft_key: Schema.optionalKey(Schema.String),
          draft_sequence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          topics: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                archetype: Schema.optionalKey(Schema.String),
                archived: Schema.optionalKey(Schema.Boolean),
                bookmarked: Schema.optionalKey(Schema.Boolean),
                bumped: Schema.optionalKey(Schema.Boolean),
                bumped_at: Schema.optionalKey(Schema.String),
                category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                closed: Schema.optionalKey(Schema.Boolean),
                created_at: Schema.optionalKey(Schema.String),
                fancy_title: Schema.optionalKey(Schema.String),
                featured_link: Schema.optionalKey(Schema.NullOr(Schema.String)),
                has_summary: Schema.optionalKey(Schema.Boolean),
                highest_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                image_url: Schema.optionalKey(Schema.String),
                last_posted_at: Schema.optionalKey(Schema.String),
                last_poster_username: Schema.optionalKey(Schema.String),
                last_read_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                like_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                liked: Schema.optionalKey(Schema.Boolean),
                notification_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                op_like_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                pinned: Schema.optionalKey(Schema.Boolean),
                pinned_globally: Schema.optionalKey(Schema.Boolean),
                posters: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      description: Schema.optionalKey(Schema.String),
                      extras: Schema.optionalKey(Schema.String),
                      primary_group_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }),
                  ),
                ),
                posts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                slug: Schema.optionalKey(Schema.String),
                title: Schema.optionalKey(Schema.String),
                unpinned: Schema.optionalKey(Schema.NullOr(Schema.String)),
                unread_posts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                unseen: Schema.optionalKey(Schema.Boolean),
                views: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                visible: Schema.optionalKey(Schema.Boolean),
              }),
            ),
          ),
        }),
      ),
      users: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            avatar_template: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            username: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
})

export const getNotificationsJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      load_more_notifications: Schema.optionalKey(Schema.String),
      notifications: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            created_at: Schema.optionalKey(Schema.String),
            data: Schema.optionalKey(
              Schema.Struct({
                badge_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                badge_name: Schema.optionalKey(Schema.String),
                badge_slug: Schema.optionalKey(Schema.String),
                badge_title: Schema.optionalKey(Schema.Boolean),
                username: Schema.optionalKey(Schema.String),
              }),
            ),
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            notification_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            post_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
            read: Schema.optionalKey(Schema.Boolean),
            slug: Schema.optionalKey(Schema.NullOr(Schema.String)),
            topic_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
            user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      seen_notification_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total_rows_notifications: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
})

export const putNotificationsMarkReadJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: '(optional) Leave off to mark all notifications as\nread',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.String) }),
  ),
})

export const postPostActionsJsonHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      flag_topic: Schema.optionalKey(Schema.Boolean),
      id: Schema.Number.check(Schema.isInt()),
      post_action_type_id: Schema.Number.check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      actions_summary: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            acted: Schema.optionalKey(Schema.Boolean),
            can_undo: Schema.optionalKey(Schema.Boolean),
            count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      admin: Schema.optionalKey(Schema.Boolean),
      avatar_template: Schema.optionalKey(Schema.String),
      can_delete: Schema.optionalKey(Schema.Boolean),
      can_edit: Schema.optionalKey(Schema.Boolean),
      can_recover: Schema.optionalKey(Schema.Boolean),
      can_view_edit_history: Schema.optionalKey(Schema.Boolean),
      can_wiki: Schema.optionalKey(Schema.Boolean),
      cooked: Schema.optionalKey(Schema.String),
      created_at: Schema.optionalKey(Schema.String),
      deleted_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
      display_username: Schema.optionalKey(Schema.String),
      edit_reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
      flair_bg_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
      flair_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
      flair_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      flair_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
      hidden: Schema.optionalKey(Schema.Boolean),
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      incoming_link_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      moderator: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(Schema.String),
      notice: Schema.optionalKey(Schema.Struct({})),
      post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      post_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      primary_group_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      quote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      readers_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      reads: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      reply_to_post_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
      reviewable_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
      reviewable_score_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      reviewable_score_pending_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      score: Schema.optionalKey(Schema.Number),
      staff: Schema.optionalKey(Schema.Boolean),
      topic_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      topic_slug: Schema.optionalKey(Schema.String),
      trust_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      updated_at: Schema.optionalKey(Schema.String),
      user_deleted: Schema.optionalKey(Schema.Boolean),
      user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      user_title: Schema.optionalKey(Schema.NullOr(Schema.String)),
      username: Schema.optionalKey(Schema.String),
      version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      wiki: Schema.optionalKey(Schema.Boolean),
      yours: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getPostsJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ before: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      latest_posts: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            actions_summary: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  can_act: Schema.optionalKey(Schema.Boolean),
                  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
            ),
            admin: Schema.optionalKey(Schema.Boolean),
            avatar_template: Schema.optionalKey(Schema.String),
            can_delete: Schema.optionalKey(Schema.Boolean),
            can_edit: Schema.optionalKey(Schema.Boolean),
            can_recover: Schema.optionalKey(Schema.Boolean),
            can_view_edit_history: Schema.optionalKey(Schema.Boolean),
            can_wiki: Schema.optionalKey(Schema.Boolean),
            category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            cooked: Schema.optionalKey(Schema.String),
            created_at: Schema.optionalKey(Schema.String),
            deleted_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
            display_username: Schema.optionalKey(Schema.String),
            edit_reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
            flair_bg_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
            flair_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
            flair_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            flair_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
            hidden: Schema.optionalKey(Schema.Boolean),
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            incoming_link_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            moderator: Schema.optionalKey(Schema.Boolean),
            name: Schema.optionalKey(Schema.String),
            post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            post_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            primary_group_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            quote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            raw: Schema.optionalKey(Schema.String),
            readers_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            reads: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            reply_to_post_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
            reviewable_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
            reviewable_score_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            reviewable_score_pending_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            score: Schema.optionalKey(Schema.Number),
            staff: Schema.optionalKey(Schema.Boolean),
            topic_html_title: Schema.optionalKey(Schema.String),
            topic_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            topic_slug: Schema.optionalKey(Schema.String),
            topic_title: Schema.optionalKey(Schema.String),
            trust_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            updated_at: Schema.optionalKey(Schema.String),
            user_deleted: Schema.optionalKey(Schema.Boolean),
            user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            user_title: Schema.optionalKey(Schema.NullOr(Schema.String)),
            username: Schema.optionalKey(Schema.String),
            version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            wiki: Schema.optionalKey(Schema.Boolean),
            yours: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      ),
    }),
  ),
})

export const postPostsJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        archetype: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Required for new private message.',
            jsonSchemaExamples: ['private_message'],
          }),
        ),
        category: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Optional if creating a new topic, and ignored if creating\na new post.',
          }),
        ),
        created_at: Schema.optionalKey(Schema.String),
        embed_url: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Provide a URL from a remote system to associate a forum\ntopic with that URL, typically for using Discourse as a comments\nsystem for an external blog.',
          }),
        ),
        external_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Provide an external_id from a remote system to associate\na forum topic with that id.',
          }),
        ),
        raw: Schema.String,
        target_recipients: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Required for private message, comma separated.',
            jsonSchemaExamples: ['blake,sam'],
          }),
        ),
        target_usernames: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Deprecated. Use target_recipients instead.',
            jsonSchemaDeprecated: true,
          }),
        ),
        title: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Required if creating a new topic or new private message.',
          }),
        ),
        topic_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Required if creating a new post.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'archetype',
            'category',
            'created_at',
            'embed_url',
            'external_id',
            'raw',
            'target_recipients',
            'target_usernames',
            'title',
            'topic_id',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        actions_summary: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({ can_act: Schema.Boolean, id: Schema.Number.check(Schema.isInt()) }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['can_act', 'id'].includes(key)),
            ),
          ),
        ),
        admin: Schema.Boolean,
        avatar_template: Schema.String,
        bookmarked: Schema.Boolean,
        can_delete: Schema.Boolean,
        can_edit: Schema.Boolean,
        can_recover: Schema.Boolean,
        can_view_edit_history: Schema.Boolean,
        can_wiki: Schema.Boolean,
        cooked: Schema.String,
        created_at: Schema.String,
        deleted_at: Schema.NullOr(Schema.String),
        display_username: Schema.NullOr(Schema.String),
        draft_sequence: Schema.Number.check(Schema.isInt()),
        edit_reason: Schema.NullOr(Schema.String),
        flair_bg_color: Schema.NullOr(Schema.String),
        flair_color: Schema.NullOr(Schema.String),
        flair_name: Schema.NullOr(Schema.String),
        flair_url: Schema.NullOr(Schema.String),
        hidden: Schema.Boolean,
        id: Schema.Number.check(Schema.isInt()),
        incoming_link_count: Schema.Number.check(Schema.isInt()),
        mentioned_users: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        moderator: Schema.Boolean,
        name: Schema.NullOr(Schema.String),
        post_number: Schema.Number.check(Schema.isInt()),
        post_type: Schema.Number.check(Schema.isInt()),
        primary_group_name: Schema.NullOr(Schema.String),
        quote_count: Schema.Number.check(Schema.isInt()),
        raw: Schema.optionalKey(Schema.String),
        readers_count: Schema.Number.check(Schema.isInt()),
        reads: Schema.Number.check(Schema.isInt()),
        reply_count: Schema.Number.check(Schema.isInt()),
        reply_to_post_number: Schema.NullOr(Schema.String),
        reviewable_id: Schema.NullOr(Schema.String),
        reviewable_score_count: Schema.Number.check(Schema.isInt()),
        reviewable_score_pending_count: Schema.Number.check(Schema.isInt()),
        score: Schema.Number.check(Schema.isInt()),
        staff: Schema.Boolean,
        topic_id: Schema.Number.check(Schema.isInt()),
        topic_slug: Schema.String,
        trust_level: Schema.Number.check(Schema.isInt()),
        updated_at: Schema.String,
        user_deleted: Schema.Boolean,
        user_id: Schema.Number.check(Schema.isInt()),
        user_title: Schema.NullOr(Schema.String),
        username: Schema.String,
        version: Schema.Number.check(Schema.isInt()),
        wiki: Schema.Boolean,
        yours: Schema.Boolean,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'actions_summary',
            'admin',
            'avatar_template',
            'bookmarked',
            'can_delete',
            'can_edit',
            'can_recover',
            'can_view_edit_history',
            'can_wiki',
            'cooked',
            'created_at',
            'deleted_at',
            'display_username',
            'draft_sequence',
            'edit_reason',
            'flair_bg_color',
            'flair_color',
            'flair_name',
            'flair_url',
            'hidden',
            'id',
            'incoming_link_count',
            'mentioned_users',
            'moderator',
            'name',
            'post_number',
            'post_type',
            'primary_group_name',
            'quote_count',
            'raw',
            'readers_count',
            'reads',
            'reply_count',
            'reply_to_post_number',
            'reviewable_id',
            'reviewable_score_count',
            'reviewable_score_pending_count',
            'score',
            'staff',
            'topic_id',
            'topic_slug',
            'trust_level',
            'updated_at',
            'user_deleted',
            'user_id',
            'user_title',
            'username',
            'version',
            'wiki',
            'yours',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const getPostsIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      actions_summary: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            can_act: Schema.optionalKey(Schema.Boolean),
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      admin: Schema.optionalKey(Schema.Boolean),
      avatar_template: Schema.optionalKey(Schema.String),
      can_delete: Schema.optionalKey(Schema.Boolean),
      can_edit: Schema.optionalKey(Schema.Boolean),
      can_recover: Schema.optionalKey(Schema.Boolean),
      can_view_edit_history: Schema.optionalKey(Schema.Boolean),
      can_wiki: Schema.optionalKey(Schema.Boolean),
      cooked: Schema.optionalKey(Schema.String),
      created_at: Schema.optionalKey(Schema.String),
      deleted_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
      display_username: Schema.optionalKey(Schema.NullOr(Schema.String)),
      edit_reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
      flair_bg_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
      flair_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
      flair_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      flair_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
      hidden: Schema.optionalKey(Schema.Boolean),
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      incoming_link_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      moderator: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      post_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      primary_group_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      quote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      raw: Schema.optionalKey(Schema.String),
      readers_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      reads: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      reply_to_post_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
      reviewable_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
      reviewable_score_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      reviewable_score_pending_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      staff: Schema.optionalKey(Schema.Boolean),
      topic_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      topic_slug: Schema.optionalKey(Schema.String),
      trust_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      updated_at: Schema.optionalKey(Schema.String),
      user_deleted: Schema.optionalKey(Schema.Boolean),
      user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      user_title: Schema.optionalKey(Schema.NullOr(Schema.String)),
      username: Schema.optionalKey(Schema.String),
      version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      wiki: Schema.optionalKey(Schema.Boolean),
      yours: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const putPostsIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      post: Schema.optionalKey(
        Schema.Struct({ edit_reason: Schema.optionalKey(Schema.String), raw: Schema.String }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      post: Schema.optionalKey(
        Schema.Struct({
          actions_summary: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                can_act: Schema.optionalKey(Schema.Boolean),
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
          admin: Schema.optionalKey(Schema.Boolean),
          avatar_template: Schema.optionalKey(Schema.String),
          can_delete: Schema.optionalKey(Schema.Boolean),
          can_edit: Schema.optionalKey(Schema.Boolean),
          can_recover: Schema.optionalKey(Schema.Boolean),
          can_view_edit_history: Schema.optionalKey(Schema.Boolean),
          can_wiki: Schema.optionalKey(Schema.Boolean),
          cooked: Schema.optionalKey(Schema.String),
          created_at: Schema.optionalKey(Schema.String),
          deleted_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
          display_username: Schema.optionalKey(Schema.NullOr(Schema.String)),
          draft_sequence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          edit_reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
          flair_bg_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
          flair_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
          flair_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
          hidden: Schema.optionalKey(Schema.Boolean),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          incoming_link_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          moderator: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          post_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          primary_group_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          quote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          readers_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          reads: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          reply_to_post_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
          reviewable_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          reviewable_score_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          reviewable_score_pending_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          score: Schema.optionalKey(Schema.Number),
          staff: Schema.optionalKey(Schema.Boolean),
          topic_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          topic_slug: Schema.optionalKey(Schema.String),
          trust_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          updated_at: Schema.optionalKey(Schema.String),
          user_deleted: Schema.optionalKey(Schema.Boolean),
          user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          user_title: Schema.optionalKey(Schema.NullOr(Schema.String)),
          username: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          wiki: Schema.optionalKey(Schema.Boolean),
          yours: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    }),
  ),
})

export const deletePostsIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        force_destroy: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'The `SiteSetting.can_permanently_delete` needs to be\nenabled first before this param can be used. Also this endpoint\nneeds to be called first without `force_destroy` and then followed\nup with a second call 5 minutes later with `force_destroy` to\npermanently delete.',
            jsonSchemaExamples: [true],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['force_destroy'].includes(key)),
      ),
    ),
  ),
})

export const putPostsIdLockedJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ locked: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ locked: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getPostsIdRepliesJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        actions_summary: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({ can_act: Schema.Boolean, id: Schema.Number.check(Schema.isInt()) }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['can_act', 'id'].includes(key)),
            ),
          ),
        ),
        admin: Schema.Boolean,
        avatar_template: Schema.String,
        bookmarked: Schema.Boolean,
        can_delete: Schema.Boolean,
        can_edit: Schema.Boolean,
        can_recover: Schema.Boolean,
        can_view_edit_history: Schema.Boolean,
        can_wiki: Schema.Boolean,
        cooked: Schema.String,
        created_at: Schema.String,
        deleted_at: Schema.NullOr(Schema.String),
        display_username: Schema.NullOr(Schema.String),
        edit_reason: Schema.NullOr(Schema.String),
        flair_bg_color: Schema.NullOr(Schema.String),
        flair_color: Schema.NullOr(Schema.String),
        flair_name: Schema.NullOr(Schema.String),
        flair_url: Schema.NullOr(Schema.String),
        hidden: Schema.Boolean,
        id: Schema.Number.check(Schema.isInt()),
        incoming_link_count: Schema.Number.check(Schema.isInt()),
        moderator: Schema.Boolean,
        name: Schema.NullOr(Schema.String),
        post_number: Schema.Number.check(Schema.isInt()),
        post_type: Schema.Number.check(Schema.isInt()),
        primary_group_name: Schema.NullOr(Schema.String),
        quote_count: Schema.Number.check(Schema.isInt()),
        readers_count: Schema.Number.check(Schema.isInt()),
        reads: Schema.Number.check(Schema.isInt()),
        reply_count: Schema.Number.check(Schema.isInt()),
        reply_to_post_number: Schema.Number.check(Schema.isInt()),
        reply_to_user: Schema.StructWithRest(
          Schema.Struct({
            avatar_template: Schema.String,
            name: Schema.optionalKey(Schema.String),
            username: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['avatar_template', 'name', 'username'].includes(key),
            ),
          ),
        ),
        reviewable_id: Schema.NullOr(Schema.String),
        reviewable_score_count: Schema.Number.check(Schema.isInt()),
        reviewable_score_pending_count: Schema.Number.check(Schema.isInt()),
        score: Schema.Number.check(Schema.isInt()),
        staff: Schema.Boolean,
        topic_id: Schema.Number.check(Schema.isInt()),
        topic_slug: Schema.String,
        trust_level: Schema.Number.check(Schema.isInt()),
        updated_at: Schema.String,
        user_deleted: Schema.Boolean,
        user_id: Schema.Number.check(Schema.isInt()),
        user_title: Schema.NullOr(Schema.String),
        username: Schema.String,
        version: Schema.Number.check(Schema.isInt()),
        wiki: Schema.Boolean,
        yours: Schema.Boolean,
      }),
    ).check(Schema.isMinLength(1), Schema.isUnique()),
  ),
})

export const getSearchJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        categories: Schema.Array(Schema.Unknown),
        grouped_search_result: Schema.StructWithRest(
          Schema.Struct({
            can_create_topic: Schema.Boolean,
            category_ids: Schema.Array(Schema.Unknown),
            error: Schema.NullOr(Schema.String),
            group_ids: Schema.Array(Schema.Unknown),
            more_categories: Schema.NullOr(Schema.String),
            more_full_page_results: Schema.NullOr(Schema.String),
            more_posts: Schema.NullOr(Schema.String),
            more_users: Schema.NullOr(Schema.String),
            post_ids: Schema.Array(Schema.Unknown),
            search_log_id: Schema.Number.check(Schema.isInt()),
            tag_ids: Schema.Array(Schema.Unknown),
            term: Schema.String,
            user_ids: Schema.Array(Schema.Unknown),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'can_create_topic',
                'category_ids',
                'error',
                'group_ids',
                'more_categories',
                'more_full_page_results',
                'more_posts',
                'more_users',
                'post_ids',
                'search_log_id',
                'tag_ids',
                'term',
                'user_ids',
              ].includes(key),
            ),
          ),
        ),
        groups: Schema.Array(Schema.Unknown),
        posts: Schema.Array(Schema.Unknown),
        tags: Schema.Array(Schema.Unknown),
        users: Schema.Array(Schema.Unknown),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['categories', 'grouped_search_result', 'groups', 'posts', 'tags', 'users'].includes(key),
        ),
      ),
    ),
  ),
})

export const postSessionForgotPasswordJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ login: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['login'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ success: Schema.String, user_found: Schema.Boolean }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['success', 'user_found'].includes(key)),
      ),
    ),
  ),
})

export const getSiteJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        anonymous_top_menu_items: Schema.Array(Schema.Unknown),
        archetypes: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.String,
              name: Schema.String,
              options: Schema.Array(Schema.Unknown),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['id', 'name', 'options'].includes(key)),
            ),
          ),
        ),
        auth_providers: Schema.Array(Schema.Unknown),
        can_associate_groups: Schema.optionalKey(Schema.Boolean),
        can_create_tag: Schema.Boolean,
        can_tag_pms: Schema.Boolean,
        can_tag_topics: Schema.Boolean,
        categories: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              allow_global_tags: Schema.Boolean,
              allowed_tag_groups: Schema.Array(Schema.Unknown),
              allowed_tags: Schema.Array(Schema.Unknown),
              can_edit: Schema.Boolean,
              color: Schema.String,
              custom_fields: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
              default_list_filter: Schema.String,
              default_top_period: Schema.String,
              default_view: Schema.NullOr(Schema.String),
              description: Schema.optionalKey(Schema.NullOr(Schema.String)),
              description_excerpt: Schema.optionalKey(Schema.NullOr(Schema.String)),
              description_text: Schema.optionalKey(Schema.NullOr(Schema.String)),
              form_template_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              has_children: Schema.Boolean,
              id: Schema.Number.check(Schema.isInt()),
              minimum_required_tags: Schema.Number.check(Schema.isInt()),
              name: Schema.String,
              navigate_to_first_post_after_read: Schema.Boolean,
              notification_level: Schema.Number.check(Schema.isInt()),
              num_featured_topics: Schema.Number.check(Schema.isInt()),
              parent_category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              permission: Schema.Number.check(Schema.isInt()),
              position: Schema.Number.check(Schema.isInt()),
              post_count: Schema.Number.check(Schema.isInt()),
              read_only_banner: Schema.NullOr(Schema.String),
              read_restricted: Schema.Boolean,
              required_tag_groups: Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    min_count: Schema.Number.check(Schema.isInt()),
                    name: Schema.String,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['min_count', 'name'].includes(key)),
                  ),
                ),
              ),
              show_subcategory_list: Schema.Boolean,
              slug: Schema.String,
              sort_ascending: Schema.NullOr(Schema.String),
              sort_order: Schema.NullOr(Schema.String),
              subcategory_list_style: Schema.String,
              text_color: Schema.String,
              topic_count: Schema.Number.check(Schema.isInt()),
              topic_template: Schema.NullOr(Schema.String),
              topic_url: Schema.String,
              uploaded_background: Schema.NullOr(Schema.String),
              uploaded_logo: Schema.NullOr(Schema.String),
              uploaded_logo_dark: Schema.NullOr(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'allow_global_tags',
                  'allowed_tag_groups',
                  'allowed_tags',
                  'can_edit',
                  'color',
                  'custom_fields',
                  'default_list_filter',
                  'default_top_period',
                  'default_view',
                  'description',
                  'description_excerpt',
                  'description_text',
                  'form_template_ids',
                  'has_children',
                  'id',
                  'minimum_required_tags',
                  'name',
                  'navigate_to_first_post_after_read',
                  'notification_level',
                  'num_featured_topics',
                  'parent_category_id',
                  'permission',
                  'position',
                  'post_count',
                  'read_only_banner',
                  'read_restricted',
                  'required_tag_groups',
                  'show_subcategory_list',
                  'slug',
                  'sort_ascending',
                  'sort_order',
                  'subcategory_list_style',
                  'text_color',
                  'topic_count',
                  'topic_template',
                  'topic_url',
                  'uploaded_background',
                  'uploaded_logo',
                  'uploaded_logo_dark',
                ].includes(key),
              ),
            ),
          ),
        ),
        censored_regexp: Schema.Array(Schema.Struct({})),
        custom_emoji_translation: Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
        default_archetype: Schema.String,
        default_dark_color_scheme: Schema.NullOr(Schema.Struct({})),
        displayed_about_plugin_stat_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        filters: Schema.Array(Schema.Unknown),
        groups: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              flair_bg_color: Schema.NullOr(Schema.String),
              flair_color: Schema.NullOr(Schema.String),
              flair_url: Schema.NullOr(Schema.String),
              id: Schema.Number.check(Schema.isInt()),
              name: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['flair_bg_color', 'flair_color', 'flair_url', 'id', 'name'].includes(key),
              ),
            ),
          ),
        ),
        hashtag_configurations: Schema.optionalKey(Schema.Struct({})),
        hashtag_icons: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        markdown_additional_options: Schema.optionalKey(Schema.Struct({})),
        notification_types: Schema.StructWithRest(
          Schema.Struct({
            assigned: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            bookmark_reminder: Schema.Number.check(Schema.isInt()),
            chat_group_mention: Schema.Number.check(Schema.isInt()),
            chat_invitation: Schema.Number.check(Schema.isInt()),
            chat_mention: Schema.Number.check(Schema.isInt()),
            chat_message: Schema.Number.check(Schema.isInt()),
            chat_quoted: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            circles_activity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            code_review_commit_approved: Schema.Number.check(Schema.isInt()),
            custom: Schema.Number.check(Schema.isInt()),
            edited: Schema.Number.check(Schema.isInt()),
            event_invitation: Schema.Number.check(Schema.isInt()),
            event_reminder: Schema.Number.check(Schema.isInt()),
            following: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            following_created_topic: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            following_replied: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            granted_badge: Schema.Number.check(Schema.isInt()),
            group_mentioned: Schema.Number.check(Schema.isInt()),
            group_message_summary: Schema.Number.check(Schema.isInt()),
            invited_to_private_message: Schema.Number.check(Schema.isInt()),
            invited_to_topic: Schema.Number.check(Schema.isInt()),
            invitee_accepted: Schema.Number.check(Schema.isInt()),
            liked: Schema.Number.check(Schema.isInt()),
            liked_consolidated: Schema.Number.check(Schema.isInt()),
            linked: Schema.Number.check(Schema.isInt()),
            membership_request_accepted: Schema.Number.check(Schema.isInt()),
            membership_request_consolidated: Schema.Number.check(Schema.isInt()),
            mentioned: Schema.Number.check(Schema.isInt()),
            moved_post: Schema.Number.check(Schema.isInt()),
            new_features: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            post_approved: Schema.Number.check(Schema.isInt()),
            posted: Schema.Number.check(Schema.isInt()),
            private_message: Schema.Number.check(Schema.isInt()),
            question_answer_user_commented: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            quoted: Schema.Number.check(Schema.isInt()),
            reaction: Schema.Number.check(Schema.isInt()),
            replied: Schema.Number.check(Schema.isInt()),
            topic_reminder: Schema.Number.check(Schema.isInt()),
            votes_released: Schema.Number.check(Schema.isInt()),
            watching_category_or_tag: Schema.Number.check(Schema.isInt()),
            watching_first_post: Schema.Number.check(Schema.isInt()),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'assigned',
                'bookmark_reminder',
                'chat_group_mention',
                'chat_invitation',
                'chat_mention',
                'chat_message',
                'chat_quoted',
                'circles_activity',
                'code_review_commit_approved',
                'custom',
                'edited',
                'event_invitation',
                'event_reminder',
                'following',
                'following_created_topic',
                'following_replied',
                'granted_badge',
                'group_mentioned',
                'group_message_summary',
                'invited_to_private_message',
                'invited_to_topic',
                'invitee_accepted',
                'liked',
                'liked_consolidated',
                'linked',
                'membership_request_accepted',
                'membership_request_consolidated',
                'mentioned',
                'moved_post',
                'new_features',
                'post_approved',
                'posted',
                'private_message',
                'question_answer_user_commented',
                'quoted',
                'reaction',
                'replied',
                'topic_reminder',
                'votes_released',
                'watching_category_or_tag',
                'watching_first_post',
              ].includes(key),
            ),
          ),
        ),
        periods: Schema.Array(Schema.Unknown),
        post_action_types: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.String,
              id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
              is_custom_flag: Schema.Boolean,
              is_flag: Schema.Boolean,
              name: Schema.String,
              name_key: Schema.NullOr(Schema.String),
              short_description: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'description',
                  'id',
                  'is_custom_flag',
                  'is_flag',
                  'name',
                  'name_key',
                  'short_description',
                ].includes(key),
              ),
            ),
          ),
        ),
        post_types: Schema.StructWithRest(
          Schema.Struct({
            moderator_action: Schema.Number.check(Schema.isInt()),
            regular: Schema.Number.check(Schema.isInt()),
            small_action: Schema.Number.check(Schema.isInt()),
            whisper: Schema.Number.check(Schema.isInt()),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['moderator_action', 'regular', 'small_action', 'whisper'].includes(key),
            ),
          ),
        ),
        show_welcome_topic_banner: Schema.optionalKey(Schema.Boolean),
        tags_filter_regexp: Schema.String,
        top_menu_items: Schema.Array(Schema.Unknown),
        top_tags: Schema.Array(Schema.Unknown),
        topic_featured_link_allowed_category_ids: Schema.Array(Schema.Unknown),
        topic_flag_types: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.String,
              id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
              is_custom_flag: Schema.Boolean,
              is_flag: Schema.Boolean,
              name: Schema.String,
              name_key: Schema.NullOr(Schema.String),
              short_description: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'description',
                  'id',
                  'is_custom_flag',
                  'is_flag',
                  'name',
                  'name_key',
                  'short_description',
                ].includes(key),
              ),
            ),
          ),
        ),
        trust_levels: Schema.StructWithRest(
          Schema.Struct({
            basic: Schema.Number.check(Schema.isInt()),
            leader: Schema.Number.check(Schema.isInt()),
            member: Schema.Number.check(Schema.isInt()),
            newuser: Schema.Number.check(Schema.isInt()),
            regular: Schema.Number.check(Schema.isInt()),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['basic', 'leader', 'member', 'newuser', 'regular'].includes(key),
            ),
          ),
        ),
        uncategorized_category_id: Schema.Number.check(Schema.isInt()),
        user_color_schemes: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              is_dark: Schema.Boolean,
              name: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['id', 'is_dark', 'name'].includes(key)),
            ),
          ),
        ),
        user_field_max_length: Schema.Number.check(Schema.isInt()),
        user_fields: Schema.Array(Schema.Unknown),
        user_themes: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              color_scheme_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
              default: Schema.Boolean,
              name: Schema.String,
              theme_id: Schema.Number.check(Schema.isInt()),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['color_scheme_id', 'default', 'name', 'theme_id'].includes(key),
              ),
            ),
          ),
        ),
        watched_words_link: Schema.NullOr(Schema.String),
        watched_words_replace: Schema.NullOr(Schema.String),
        whispers_allowed_groups_names: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        wizard_required: Schema.optionalKey(Schema.Boolean),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'anonymous_top_menu_items',
            'archetypes',
            'auth_providers',
            'can_associate_groups',
            'can_create_tag',
            'can_tag_pms',
            'can_tag_topics',
            'categories',
            'censored_regexp',
            'custom_emoji_translation',
            'default_archetype',
            'default_dark_color_scheme',
            'displayed_about_plugin_stat_groups',
            'filters',
            'groups',
            'hashtag_configurations',
            'hashtag_icons',
            'markdown_additional_options',
            'notification_types',
            'periods',
            'post_action_types',
            'post_types',
            'show_welcome_topic_banner',
            'tags_filter_regexp',
            'top_menu_items',
            'top_tags',
            'topic_featured_link_allowed_category_ids',
            'topic_flag_types',
            'trust_levels',
            'uncategorized_category_id',
            'user_color_schemes',
            'user_field_max_length',
            'user_fields',
            'user_themes',
            'watched_words_link',
            'watched_words_replace',
            'whispers_allowed_groups_names',
            'wizard_required',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const putTIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      topic: Schema.optionalKey(
        Schema.Struct({
          category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          title: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      basic_topic: Schema.optionalKey(
        Schema.Struct({
          fancy_title: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          posts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          slug: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
})

export const getTExternalIdExternalIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String })),
})

export const getTIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        actions_summary: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              can_act: Schema.Boolean,
              count: Schema.Number.check(Schema.isInt()),
              hidden: Schema.Boolean,
              id: Schema.Number.check(Schema.isInt()),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['can_act', 'count', 'hidden', 'id'].includes(key)),
            ),
          ),
        ),
        archetype: Schema.String,
        archived: Schema.Boolean,
        bookmarked: Schema.Boolean,
        bookmarks: Schema.Array(Schema.Unknown),
        category_id: Schema.Number.check(Schema.isInt()),
        chunk_size: Schema.Number.check(Schema.isInt()),
        closed: Schema.Boolean,
        created_at: Schema.String,
        current_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        deleted_at: Schema.NullOr(Schema.String),
        deleted_by: Schema.NullOr(Schema.String),
        details: Schema.StructWithRest(
          Schema.Struct({
            can_archive_topic: Schema.Boolean,
            can_close_topic: Schema.Boolean,
            can_convert_topic: Schema.Boolean,
            can_create_post: Schema.Boolean,
            can_delete: Schema.Boolean,
            can_edit: Schema.Boolean,
            can_edit_staff_notes: Schema.Boolean,
            can_flag_topic: Schema.optionalKey(Schema.Boolean),
            can_invite_to: Schema.optionalKey(Schema.Boolean),
            can_invite_via_email: Schema.optionalKey(Schema.Boolean),
            can_moderate_category: Schema.Boolean,
            can_move_posts: Schema.Boolean,
            can_pin_unpin_topic: Schema.Boolean,
            can_remove_allowed_users: Schema.Boolean,
            can_remove_self_id: Schema.Number.check(Schema.isInt()),
            can_reply_as_new_topic: Schema.Boolean,
            can_review_topic: Schema.Boolean,
            can_split_merge_topic: Schema.Boolean,
            can_toggle_topic_visibility: Schema.Boolean,
            created_by: Schema.StructWithRest(
              Schema.Struct({
                avatar_template: Schema.String,
                id: Schema.Number.check(Schema.isInt()),
                name: Schema.String,
                username: Schema.String,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['avatar_template', 'id', 'name', 'username'].includes(key),
                ),
              ),
            ),
            last_poster: Schema.StructWithRest(
              Schema.Struct({
                avatar_template: Schema.String,
                id: Schema.Number.check(Schema.isInt()),
                name: Schema.String,
                username: Schema.String,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['avatar_template', 'id', 'name', 'username'].includes(key),
                ),
              ),
            ),
            notification_level: Schema.Number.check(Schema.isInt()),
            participants: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    admin: Schema.Boolean,
                    avatar_template: Schema.String,
                    flair_bg_color: Schema.NullOr(Schema.String),
                    flair_color: Schema.NullOr(Schema.String),
                    flair_name: Schema.NullOr(Schema.String),
                    flair_url: Schema.NullOr(Schema.String),
                    id: Schema.Number.check(Schema.isInt()),
                    moderator: Schema.Boolean,
                    name: Schema.String,
                    post_count: Schema.Number.check(Schema.isInt()),
                    primary_group_name: Schema.NullOr(Schema.String),
                    trust_level: Schema.Number.check(Schema.isInt()),
                    username: Schema.String,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'admin',
                        'avatar_template',
                        'flair_bg_color',
                        'flair_color',
                        'flair_name',
                        'flair_url',
                        'id',
                        'moderator',
                        'name',
                        'post_count',
                        'primary_group_name',
                        'trust_level',
                        'username',
                      ].includes(key),
                    ),
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'can_archive_topic',
                'can_close_topic',
                'can_convert_topic',
                'can_create_post',
                'can_delete',
                'can_edit',
                'can_edit_staff_notes',
                'can_flag_topic',
                'can_invite_to',
                'can_invite_via_email',
                'can_moderate_category',
                'can_move_posts',
                'can_pin_unpin_topic',
                'can_remove_allowed_users',
                'can_remove_self_id',
                'can_reply_as_new_topic',
                'can_review_topic',
                'can_split_merge_topic',
                'can_toggle_topic_visibility',
                'created_by',
                'last_poster',
                'notification_level',
                'participants',
              ].includes(key),
            ),
          ),
        ),
        draft: Schema.NullOr(Schema.String),
        draft_key: Schema.String,
        draft_sequence: Schema.Number.check(Schema.isInt()),
        fancy_title: Schema.String,
        featured_link: Schema.NullOr(Schema.String),
        has_deleted: Schema.Boolean,
        has_summary: Schema.Boolean,
        highest_post_number: Schema.NullOr(Schema.Number.check(Schema.isInt())),
        id: Schema.Number.check(Schema.isInt()),
        image_url: Schema.NullOr(Schema.String),
        last_posted_at: Schema.NullOr(Schema.String),
        like_count: Schema.Number.check(Schema.isInt()),
        message_bus_last_id: Schema.Number.check(Schema.isInt()),
        participant_count: Schema.Number.check(Schema.isInt()),
        pinned: Schema.Boolean,
        pinned_at: Schema.NullOr(Schema.String),
        pinned_globally: Schema.Boolean,
        pinned_until: Schema.NullOr(Schema.String),
        post_stream: Schema.StructWithRest(
          Schema.Struct({
            posts: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  actions_summary: Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        can_act: Schema.Boolean,
                        id: Schema.Number.check(Schema.isInt()),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['can_act', 'id'].includes(key)),
                      ),
                    ),
                  ),
                  admin: Schema.Boolean,
                  avatar_template: Schema.String,
                  bookmarked: Schema.Boolean,
                  can_delete: Schema.Boolean,
                  can_edit: Schema.Boolean,
                  can_recover: Schema.Boolean,
                  can_view_edit_history: Schema.Boolean,
                  can_wiki: Schema.Boolean,
                  cooked: Schema.String,
                  created_at: Schema.String,
                  deleted_at: Schema.NullOr(Schema.String),
                  display_username: Schema.String,
                  edit_reason: Schema.NullOr(Schema.String),
                  flair_bg_color: Schema.NullOr(Schema.String),
                  flair_color: Schema.NullOr(Schema.String),
                  flair_name: Schema.NullOr(Schema.String),
                  flair_url: Schema.NullOr(Schema.String),
                  hidden: Schema.Boolean,
                  id: Schema.Number.check(Schema.isInt()),
                  incoming_link_count: Schema.Number.check(Schema.isInt()),
                  link_counts: Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        clicks: Schema.Number.check(Schema.isInt()),
                        internal: Schema.Boolean,
                        reflection: Schema.Boolean,
                        title: Schema.String,
                        url: Schema.String,
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['clicks', 'internal', 'reflection', 'title', 'url'].includes(key),
                        ),
                      ),
                    ),
                  ),
                  moderator: Schema.Boolean,
                  name: Schema.String,
                  post_number: Schema.Number.check(Schema.isInt()),
                  post_type: Schema.Number.check(Schema.isInt()),
                  primary_group_name: Schema.NullOr(Schema.String),
                  quote_count: Schema.Number.check(Schema.isInt()),
                  read: Schema.Boolean,
                  readers_count: Schema.Number.check(Schema.isInt()),
                  reads: Schema.Number.check(Schema.isInt()),
                  reply_count: Schema.Number.check(Schema.isInt()),
                  reply_to_post_number: Schema.NullOr(Schema.String),
                  reviewable_id: Schema.Number.check(Schema.isInt()),
                  reviewable_score_count: Schema.Number.check(Schema.isInt()),
                  reviewable_score_pending_count: Schema.Number.check(Schema.isInt()),
                  score: Schema.Number.check(Schema.isInt()),
                  staff: Schema.Boolean,
                  topic_id: Schema.Number.check(Schema.isInt()),
                  topic_slug: Schema.String,
                  trust_level: Schema.Number.check(Schema.isInt()),
                  updated_at: Schema.String,
                  user_deleted: Schema.Boolean,
                  user_id: Schema.Number.check(Schema.isInt()),
                  user_title: Schema.NullOr(Schema.String),
                  username: Schema.String,
                  version: Schema.Number.check(Schema.isInt()),
                  wiki: Schema.Boolean,
                  yours: Schema.Boolean,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'actions_summary',
                      'admin',
                      'avatar_template',
                      'bookmarked',
                      'can_delete',
                      'can_edit',
                      'can_recover',
                      'can_view_edit_history',
                      'can_wiki',
                      'cooked',
                      'created_at',
                      'deleted_at',
                      'display_username',
                      'edit_reason',
                      'flair_bg_color',
                      'flair_color',
                      'flair_name',
                      'flair_url',
                      'hidden',
                      'id',
                      'incoming_link_count',
                      'link_counts',
                      'moderator',
                      'name',
                      'post_number',
                      'post_type',
                      'primary_group_name',
                      'quote_count',
                      'read',
                      'readers_count',
                      'reads',
                      'reply_count',
                      'reply_to_post_number',
                      'reviewable_id',
                      'reviewable_score_count',
                      'reviewable_score_pending_count',
                      'score',
                      'staff',
                      'topic_id',
                      'topic_slug',
                      'trust_level',
                      'updated_at',
                      'user_deleted',
                      'user_id',
                      'user_title',
                      'username',
                      'version',
                      'wiki',
                      'yours',
                    ].includes(key),
                  ),
                ),
              ),
            ),
            stream: Schema.Array(Schema.Unknown),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['posts', 'stream'].includes(key)),
          ),
        ),
        posts_count: Schema.Number.check(Schema.isInt()),
        reply_count: Schema.Number.check(Schema.isInt()),
        show_read_indicator: Schema.Boolean,
        slow_mode_enabled_until: Schema.NullOr(Schema.String),
        slow_mode_seconds: Schema.Number.check(Schema.isInt()),
        slug: Schema.String,
        suggested_topics: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              archetype: Schema.String,
              archived: Schema.Boolean,
              bookmarked: Schema.NullOr(Schema.String),
              bumped: Schema.Boolean,
              bumped_at: Schema.String,
              category_id: Schema.Number.check(Schema.isInt()),
              closed: Schema.Boolean,
              created_at: Schema.String,
              excerpt: Schema.String,
              fancy_title: Schema.String,
              featured_link: Schema.NullOr(Schema.String),
              highest_post_number: Schema.Number.check(Schema.isInt()),
              id: Schema.Number.check(Schema.isInt()),
              image_url: Schema.NullOr(Schema.String),
              last_posted_at: Schema.NullOr(Schema.String),
              like_count: Schema.Number.check(Schema.isInt()),
              liked: Schema.NullOr(Schema.String),
              pinned: Schema.Boolean,
              posters: Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    description: Schema.String,
                    extras: Schema.String,
                    user: Schema.StructWithRest(
                      Schema.Struct({
                        avatar_template: Schema.String,
                        id: Schema.Number.check(Schema.isInt()),
                        name: Schema.String,
                        username: Schema.String,
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['avatar_template', 'id', 'name', 'username'].includes(key),
                        ),
                      ),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['description', 'extras', 'user'].includes(key),
                    ),
                  ),
                ),
              ),
              posts_count: Schema.Number.check(Schema.isInt()),
              reply_count: Schema.Number.check(Schema.isInt()),
              slug: Schema.String,
              tags: Schema.Array(Schema.Unknown),
              tags_descriptions: Schema.StructWithRest(Schema.Struct({}), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
              title: Schema.String,
              unpinned: Schema.NullOr(Schema.String),
              unseen: Schema.Boolean,
              views: Schema.Number.check(Schema.isInt()),
              visible: Schema.Boolean,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'archetype',
                  'archived',
                  'bookmarked',
                  'bumped',
                  'bumped_at',
                  'category_id',
                  'closed',
                  'created_at',
                  'excerpt',
                  'fancy_title',
                  'featured_link',
                  'highest_post_number',
                  'id',
                  'image_url',
                  'last_posted_at',
                  'like_count',
                  'liked',
                  'pinned',
                  'posters',
                  'posts_count',
                  'reply_count',
                  'slug',
                  'tags',
                  'tags_descriptions',
                  'title',
                  'unpinned',
                  'unseen',
                  'views',
                  'visible',
                ].includes(key),
              ),
            ),
          ),
        ),
        tags: Schema.Array(Schema.Unknown),
        tags_descriptions: Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
        thumbnails: Schema.NullOr(Schema.String),
        timeline_lookup: Schema.Array(Schema.Unknown),
        title: Schema.String,
        topic_timer: Schema.NullOr(Schema.String),
        unpinned: Schema.NullOr(Schema.String),
        user_id: Schema.Number.check(Schema.isInt()),
        views: Schema.Number.check(Schema.isInt()),
        visible: Schema.Boolean,
        word_count: Schema.NullOr(Schema.Number.check(Schema.isInt())),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'actions_summary',
            'archetype',
            'archived',
            'bookmarked',
            'bookmarks',
            'category_id',
            'chunk_size',
            'closed',
            'created_at',
            'current_post_number',
            'deleted_at',
            'deleted_by',
            'details',
            'draft',
            'draft_key',
            'draft_sequence',
            'fancy_title',
            'featured_link',
            'has_deleted',
            'has_summary',
            'highest_post_number',
            'id',
            'image_url',
            'last_posted_at',
            'like_count',
            'message_bus_last_id',
            'participant_count',
            'pinned',
            'pinned_at',
            'pinned_globally',
            'pinned_until',
            'post_stream',
            'posts_count',
            'reply_count',
            'show_read_indicator',
            'slow_mode_enabled_until',
            'slow_mode_seconds',
            'slug',
            'suggested_topics',
            'tags',
            'tags_descriptions',
            'thumbnails',
            'timeline_lookup',
            'title',
            'topic_timer',
            'unpinned',
            'user_id',
            'views',
            'visible',
            'word_count',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const deleteTIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
})

export const putTIdBookmarkJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
})

export const putTIdChangeTimestampJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ timestamp: Schema.String.annotate({ jsonSchemaExamples: ['1594291380'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OK'] })),
    }),
  ),
})

export const postTIdInviteJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(Schema.String),
      user: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      user: Schema.optionalKey(
        Schema.Struct({
          avatar_template: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
})

export const postTIdNotificationsJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ notification_level: Schema.Literals(['0', '1', '2', '3']) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OK'] })),
    }),
  ),
})

export const getTIdPostsJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ 'post_ids[]': Schema.Number.check(Schema.isInt()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      post_stream: Schema.optionalKey(
        Schema.Struct({
          posts: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                actions_summary: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      can_act: Schema.optionalKey(Schema.Boolean),
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }),
                  ),
                ),
                admin: Schema.optionalKey(Schema.Boolean),
                avatar_template: Schema.optionalKey(Schema.String),
                can_delete: Schema.optionalKey(Schema.Boolean),
                can_edit: Schema.optionalKey(Schema.Boolean),
                can_recover: Schema.optionalKey(Schema.Boolean),
                can_view_edit_history: Schema.optionalKey(Schema.Boolean),
                can_wiki: Schema.optionalKey(Schema.Boolean),
                cooked: Schema.optionalKey(Schema.String),
                created_at: Schema.optionalKey(Schema.String),
                deleted_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
                display_username: Schema.optionalKey(Schema.NullOr(Schema.String)),
                edit_reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
                flair_bg_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
                flair_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
                flair_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                flair_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                hidden: Schema.optionalKey(Schema.Boolean),
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                incoming_link_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                moderator: Schema.optionalKey(Schema.Boolean),
                name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                post_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                primary_group_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                quote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                read: Schema.optionalKey(Schema.Boolean),
                readers_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                reads: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                reply_to_post_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
                reviewable_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                reviewable_score_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                reviewable_score_pending_count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()),
                ),
                score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                staff: Schema.optionalKey(Schema.Boolean),
                topic_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                topic_slug: Schema.optionalKey(Schema.String),
                trust_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                updated_at: Schema.optionalKey(Schema.String),
                user_deleted: Schema.optionalKey(Schema.Boolean),
                user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                user_title: Schema.optionalKey(Schema.NullOr(Schema.String)),
                username: Schema.optionalKey(Schema.String),
                version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                wiki: Schema.optionalKey(Schema.Boolean),
                yours: Schema.optionalKey(Schema.Boolean),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
})

export const putTIdStatusJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      enabled: Schema.Literals(['true', 'false']),
      status: Schema.Literals(['closed', 'pinned', 'pinned_globally', 'archived', 'visible']),
      until: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Only required for `pinned` and `pinned_globally`',
          jsonSchemaExamples: ['2030-12-31'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OK'] })),
      topic_status_update: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
})

export const postTIdTimerJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      based_on_last_post: Schema.optionalKey(Schema.Boolean),
      category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      status_type: Schema.optionalKey(Schema.String),
      time: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      based_on_last_post: Schema.optionalKey(Schema.Boolean),
      category_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
      closed: Schema.optionalKey(Schema.Boolean),
      duration: Schema.optionalKey(Schema.NullOr(Schema.String)),
      execute_at: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OK'] })),
    }),
  ),
})

export const getTagNameJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      primary_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      topic_list: Schema.optionalKey(
        Schema.Struct({
          can_create_topic: Schema.optionalKey(Schema.Boolean),
          draft: Schema.optionalKey(Schema.NullOr(Schema.String)),
          draft_key: Schema.optionalKey(Schema.String),
          draft_sequence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                name: Schema.optionalKey(Schema.String),
                staff: Schema.optionalKey(Schema.Boolean),
                topic_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
          topics: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                archetype: Schema.optionalKey(Schema.String),
                archived: Schema.optionalKey(Schema.Boolean),
                bookmarked: Schema.optionalKey(Schema.Boolean),
                bumped: Schema.optionalKey(Schema.Boolean),
                bumped_at: Schema.optionalKey(Schema.String),
                category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                closed: Schema.optionalKey(Schema.Boolean),
                created_at: Schema.optionalKey(Schema.String),
                fancy_title: Schema.optionalKey(Schema.String),
                featured_link: Schema.optionalKey(Schema.NullOr(Schema.String)),
                has_summary: Schema.optionalKey(Schema.Boolean),
                highest_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                image_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                last_posted_at: Schema.optionalKey(Schema.String),
                last_poster_username: Schema.optionalKey(Schema.String),
                last_read_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                like_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                liked: Schema.optionalKey(Schema.Boolean),
                notification_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                pinned: Schema.optionalKey(Schema.Boolean),
                pinned_globally: Schema.optionalKey(Schema.Boolean),
                posters: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      description: Schema.optionalKey(Schema.String),
                      extras: Schema.optionalKey(Schema.String),
                      primary_group_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }),
                  ),
                ),
                posts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                slug: Schema.optionalKey(Schema.String),
                tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                title: Schema.optionalKey(Schema.String),
                unpinned: Schema.optionalKey(Schema.NullOr(Schema.String)),
                unread_posts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                unseen: Schema.optionalKey(Schema.Boolean),
                views: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                visible: Schema.optionalKey(Schema.Boolean),
              }),
            ),
          ),
        }),
      ),
      users: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            avatar_template: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            username: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
})

export const getTagGroupsJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      tag_groups: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            name: Schema.optionalKey(Schema.String),
            one_per_topic: Schema.optionalKey(Schema.Boolean),
            parent_tag_name: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            permissions: Schema.optionalKey(
              Schema.Struct({ staff: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
            ),
            tag_names: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          }),
        ),
      ),
    }),
  ),
})

export const postTagGroupsJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ name: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        tag_group: Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.String,
          one_per_topic: Schema.Boolean,
          parent_tag_name: Schema.Array(Schema.Unknown),
          permissions: Schema.Struct({}),
          tag_names: Schema.Array(Schema.Unknown),
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['tag_group'].includes(key))),
    ),
  ),
})

export const getTagGroupsIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      tag_group: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(Schema.String),
          one_per_topic: Schema.optionalKey(Schema.Boolean),
          parent_tag_name: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          permissions: Schema.optionalKey(
            Schema.Struct({ everyone: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
          ),
          tag_names: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        }),
      ),
    }),
  ),
})

export const putTagGroupsIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.String),
      tag_group: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(Schema.String),
          one_per_topic: Schema.optionalKey(Schema.Boolean),
          parent_tag_name: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          permissions: Schema.optionalKey(
            Schema.Struct({ everyone: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
          ),
          tag_names: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        }),
      ),
    }),
  ),
})

export const getTagsJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      extras: Schema.optionalKey(
        Schema.Struct({ categories: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
      ),
      tags: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            id: Schema.optionalKey(Schema.String),
            pm_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            target_tag: Schema.optionalKey(Schema.NullOr(Schema.String)),
            text: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
})

export const getTopJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      primary_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      topic_list: Schema.optionalKey(
        Schema.Struct({
          can_create_topic: Schema.optionalKey(Schema.Boolean),
          draft: Schema.optionalKey(Schema.NullOr(Schema.String)),
          draft_key: Schema.optionalKey(Schema.String),
          draft_sequence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          for_period: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          topics: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                archetype: Schema.optionalKey(Schema.String),
                archived: Schema.optionalKey(Schema.Boolean),
                bookmarked: Schema.optionalKey(Schema.Boolean),
                bumped: Schema.optionalKey(Schema.Boolean),
                bumped_at: Schema.optionalKey(Schema.String),
                category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                closed: Schema.optionalKey(Schema.Boolean),
                created_at: Schema.optionalKey(Schema.String),
                fancy_title: Schema.optionalKey(Schema.String),
                featured_link: Schema.optionalKey(Schema.NullOr(Schema.String)),
                has_summary: Schema.optionalKey(Schema.Boolean),
                highest_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                image_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                last_posted_at: Schema.optionalKey(Schema.String),
                last_poster_username: Schema.optionalKey(Schema.String),
                last_read_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                like_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                liked: Schema.optionalKey(Schema.Boolean),
                notification_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                op_like_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                pinned: Schema.optionalKey(Schema.Boolean),
                pinned_globally: Schema.optionalKey(Schema.Boolean),
                posters: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      description: Schema.optionalKey(Schema.String),
                      extras: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      primary_group_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }),
                  ),
                ),
                posts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                slug: Schema.optionalKey(Schema.String),
                title: Schema.optionalKey(Schema.String),
                unpinned: Schema.optionalKey(Schema.Boolean),
                unread_posts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                unseen: Schema.optionalKey(Schema.Boolean),
                views: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                visible: Schema.optionalKey(Schema.Boolean),
              }),
            ),
          ),
        }),
      ),
      users: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            avatar_template: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            name: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
})

export const getTopicsPrivateMessagesSentUsernameJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      primary_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      topic_list: Schema.optionalKey(
        Schema.Struct({
          can_create_topic: Schema.optionalKey(Schema.Boolean),
          draft: Schema.optionalKey(Schema.NullOr(Schema.String)),
          draft_key: Schema.optionalKey(Schema.String),
          draft_sequence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          topics: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                allowed_user_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                archetype: Schema.optionalKey(Schema.String),
                archived: Schema.optionalKey(Schema.Boolean),
                bookmarked: Schema.optionalKey(Schema.Boolean),
                bumped: Schema.optionalKey(Schema.Boolean),
                bumped_at: Schema.optionalKey(Schema.String),
                category_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                closed: Schema.optionalKey(Schema.Boolean),
                created_at: Schema.optionalKey(Schema.String),
                fancy_title: Schema.optionalKey(Schema.String),
                featured_link: Schema.optionalKey(Schema.NullOr(Schema.String)),
                has_summary: Schema.optionalKey(Schema.Boolean),
                highest_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                image_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                last_posted_at: Schema.optionalKey(Schema.String),
                last_poster_username: Schema.optionalKey(Schema.String),
                last_read_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                like_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                liked: Schema.optionalKey(Schema.Boolean),
                notification_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                participants: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                pinned: Schema.optionalKey(Schema.Boolean),
                pinned_globally: Schema.optionalKey(Schema.Boolean),
                posters: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      description: Schema.optionalKey(Schema.String),
                      extras: Schema.optionalKey(Schema.String),
                      primary_group_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }),
                  ),
                ),
                posts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                slug: Schema.optionalKey(Schema.String),
                title: Schema.optionalKey(Schema.String),
                unpinned: Schema.optionalKey(Schema.NullOr(Schema.String)),
                unread_posts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                unseen: Schema.optionalKey(Schema.Boolean),
                views: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                visible: Schema.optionalKey(Schema.Boolean),
              }),
            ),
          ),
        }),
      ),
      users: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            avatar_template: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            username: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
})

export const getTopicsPrivateMessagesUsernameJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      primary_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      topic_list: Schema.optionalKey(
        Schema.Struct({
          can_create_topic: Schema.optionalKey(Schema.Boolean),
          draft: Schema.optionalKey(Schema.NullOr(Schema.String)),
          draft_key: Schema.optionalKey(Schema.String),
          draft_sequence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          topics: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                allowed_user_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                archetype: Schema.optionalKey(Schema.String),
                archived: Schema.optionalKey(Schema.Boolean),
                bookmarked: Schema.optionalKey(Schema.Boolean),
                bumped: Schema.optionalKey(Schema.Boolean),
                bumped_at: Schema.optionalKey(Schema.String),
                category_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                closed: Schema.optionalKey(Schema.Boolean),
                created_at: Schema.optionalKey(Schema.String),
                fancy_title: Schema.optionalKey(Schema.String),
                featured_link: Schema.optionalKey(Schema.NullOr(Schema.String)),
                has_summary: Schema.optionalKey(Schema.Boolean),
                highest_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                image_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                last_posted_at: Schema.optionalKey(Schema.String),
                last_poster_username: Schema.optionalKey(Schema.String),
                last_read_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                like_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                liked: Schema.optionalKey(Schema.Boolean),
                notification_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                participants: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      description: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      extras: Schema.optionalKey(Schema.String),
                      primary_group_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }),
                  ),
                ),
                pinned: Schema.optionalKey(Schema.Boolean),
                pinned_globally: Schema.optionalKey(Schema.Boolean),
                posters: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      description: Schema.optionalKey(Schema.String),
                      extras: Schema.optionalKey(Schema.String),
                      primary_group_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }),
                  ),
                ),
                posts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                slug: Schema.optionalKey(Schema.String),
                title: Schema.optionalKey(Schema.String),
                unpinned: Schema.optionalKey(Schema.NullOr(Schema.String)),
                unread_posts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                unseen: Schema.optionalKey(Schema.Boolean),
                views: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                visible: Schema.optionalKey(Schema.Boolean),
              }),
            ),
          ),
        }),
      ),
      users: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            avatar_template: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            name: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
})

export const getUByExternalExternalIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        user: Schema.StructWithRest(
          Schema.Struct({
            admin: Schema.Boolean,
            allowed_pm_usernames: Schema.Array(Schema.Unknown),
            avatar_template: Schema.String,
            badge_count: Schema.Number.check(Schema.isInt()),
            can_be_deleted: Schema.Boolean,
            can_change_bio: Schema.Boolean,
            can_change_location: Schema.Boolean,
            can_change_tracking_preferences: Schema.Boolean,
            can_change_website: Schema.Boolean,
            can_delete_all_posts: Schema.Boolean,
            can_edit: Schema.Boolean,
            can_edit_email: Schema.Boolean,
            can_edit_name: Schema.Boolean,
            can_edit_username: Schema.Boolean,
            can_ignore_user: Schema.Boolean,
            can_mute_user: Schema.Boolean,
            can_send_private_message_to_user: Schema.Boolean,
            can_send_private_messages: Schema.Boolean,
            can_upload_profile_header: Schema.Boolean,
            can_upload_user_card_background: Schema.Boolean,
            created_at: Schema.String,
            custom_fields: Schema.StructWithRest(
              Schema.Struct({ first_name: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['first_name'].includes(key)),
              ),
            ),
            featured_topic: Schema.NullOr(Schema.String),
            featured_user_badge_ids: Schema.Array(Schema.Unknown),
            flair_bg_color: Schema.NullOr(Schema.String),
            flair_color: Schema.NullOr(Schema.String),
            flair_group_id: Schema.NullOr(Schema.String),
            flair_name: Schema.NullOr(Schema.String),
            flair_url: Schema.NullOr(Schema.String),
            group_users: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  group_id: Schema.Number.check(Schema.isInt()),
                  notification_level: Schema.Number.check(Schema.isInt()),
                  owner: Schema.optionalKey(Schema.Boolean),
                  user_id: Schema.Number.check(Schema.isInt()),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['group_id', 'notification_level', 'owner', 'user_id'].includes(key),
                  ),
                ),
              ),
            ),
            groups: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  allow_membership_requests: Schema.Boolean,
                  automatic: Schema.Boolean,
                  bio_cooked: Schema.NullOr(Schema.String),
                  bio_excerpt: Schema.NullOr(Schema.String),
                  bio_raw: Schema.NullOr(Schema.String),
                  can_admin_group: Schema.Boolean,
                  can_see_members: Schema.Boolean,
                  default_notification_level: Schema.Number.check(Schema.isInt()),
                  display_name: Schema.String,
                  flair_bg_color: Schema.NullOr(Schema.String),
                  flair_color: Schema.NullOr(Schema.String),
                  flair_url: Schema.NullOr(Schema.String),
                  full_name: Schema.NullOr(Schema.String),
                  grant_trust_level: Schema.NullOr(Schema.String),
                  has_messages: Schema.Boolean,
                  id: Schema.Number.check(Schema.isInt()),
                  incoming_email: Schema.NullOr(Schema.String),
                  members_visibility_level: Schema.Number.check(Schema.isInt()),
                  membership_request_template: Schema.NullOr(Schema.String),
                  mentionable_level: Schema.Number.check(Schema.isInt()),
                  messageable_level: Schema.Number.check(Schema.isInt()),
                  name: Schema.String,
                  primary_group: Schema.Boolean,
                  public_admission: Schema.Boolean,
                  public_exit: Schema.Boolean,
                  publish_read_state: Schema.Boolean,
                  title: Schema.NullOr(Schema.String),
                  user_count: Schema.Number.check(Schema.isInt()),
                  visibility_level: Schema.Number.check(Schema.isInt()),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'allow_membership_requests',
                      'automatic',
                      'bio_cooked',
                      'bio_excerpt',
                      'bio_raw',
                      'can_admin_group',
                      'can_see_members',
                      'default_notification_level',
                      'display_name',
                      'flair_bg_color',
                      'flair_color',
                      'flair_url',
                      'full_name',
                      'grant_trust_level',
                      'has_messages',
                      'id',
                      'incoming_email',
                      'members_visibility_level',
                      'membership_request_template',
                      'mentionable_level',
                      'messageable_level',
                      'name',
                      'primary_group',
                      'public_admission',
                      'public_exit',
                      'publish_read_state',
                      'title',
                      'user_count',
                      'visibility_level',
                    ].includes(key),
                  ),
                ),
              ),
            ),
            has_title_badges: Schema.Boolean,
            id: Schema.Number.check(Schema.isInt()),
            ignored: Schema.Boolean,
            ignored_usernames: Schema.Array(Schema.Unknown),
            invited_by: Schema.NullOr(Schema.String),
            last_posted_at: Schema.NullOr(Schema.String),
            last_seen_at: Schema.NullOr(Schema.String),
            locale: Schema.NullOr(Schema.String),
            mailing_list_posts_per_day: Schema.Number.check(Schema.isInt()),
            moderator: Schema.Boolean,
            muted: Schema.Boolean,
            muted_category_ids: Schema.Array(Schema.Unknown),
            muted_tags: Schema.Array(Schema.Unknown),
            muted_usernames: Schema.Array(Schema.Unknown),
            name: Schema.String,
            pending_count: Schema.Number.check(Schema.isInt()),
            pending_posts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            post_count: Schema.Number.check(Schema.isInt()),
            primary_group_id: Schema.NullOr(Schema.String),
            primary_group_name: Schema.NullOr(Schema.String),
            profile_view_count: Schema.Number.check(Schema.isInt()),
            recent_time_read: Schema.Number.check(Schema.isInt()),
            regular_category_ids: Schema.Array(Schema.Unknown),
            second_factor_backup_enabled: Schema.optionalKey(Schema.Boolean),
            second_factor_enabled: Schema.Boolean,
            staged: Schema.Boolean,
            system_avatar_template: Schema.String,
            system_avatar_upload_id: Schema.NullOr(Schema.String),
            time_read: Schema.Number.check(Schema.isInt()),
            title: Schema.NullOr(Schema.String),
            tracked_category_ids: Schema.Array(Schema.Unknown),
            tracked_tags: Schema.Array(Schema.Unknown),
            trust_level: Schema.Number.check(Schema.isInt()),
            uploaded_avatar_id: Schema.NullOr(Schema.String),
            use_logo_small_as_avatar: Schema.Boolean,
            user_api_keys: Schema.NullOr(Schema.String),
            user_auth_tokens: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  browser: Schema.String,
                  client_ip: Schema.String,
                  created_at: Schema.String,
                  device: Schema.String,
                  icon: Schema.String,
                  id: Schema.Number.check(Schema.isInt()),
                  is_active: Schema.Boolean,
                  location: Schema.String,
                  os: Schema.String,
                  seen_at: Schema.String,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'browser',
                      'client_ip',
                      'created_at',
                      'device',
                      'icon',
                      'id',
                      'is_active',
                      'location',
                      'os',
                      'seen_at',
                    ].includes(key),
                  ),
                ),
              ),
            ),
            user_fields: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  '1': Schema.NullOr(Schema.String),
                  '2': Schema.NullOr(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['1', '2'].includes(key)),
                ),
              ),
            ),
            user_notification_schedule: Schema.StructWithRest(
              Schema.Struct({
                day_0_end_time: Schema.Number.check(Schema.isInt()),
                day_0_start_time: Schema.Number.check(Schema.isInt()),
                day_1_end_time: Schema.Number.check(Schema.isInt()),
                day_1_start_time: Schema.Number.check(Schema.isInt()),
                day_2_end_time: Schema.Number.check(Schema.isInt()),
                day_2_start_time: Schema.Number.check(Schema.isInt()),
                day_3_end_time: Schema.Number.check(Schema.isInt()),
                day_3_start_time: Schema.Number.check(Schema.isInt()),
                day_4_end_time: Schema.Number.check(Schema.isInt()),
                day_4_start_time: Schema.Number.check(Schema.isInt()),
                day_5_end_time: Schema.Number.check(Schema.isInt()),
                day_5_start_time: Schema.Number.check(Schema.isInt()),
                day_6_end_time: Schema.Number.check(Schema.isInt()),
                day_6_start_time: Schema.Number.check(Schema.isInt()),
                enabled: Schema.Boolean,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'day_0_end_time',
                    'day_0_start_time',
                    'day_1_end_time',
                    'day_1_start_time',
                    'day_2_end_time',
                    'day_2_start_time',
                    'day_3_end_time',
                    'day_3_start_time',
                    'day_4_end_time',
                    'day_4_start_time',
                    'day_5_end_time',
                    'day_5_start_time',
                    'day_6_end_time',
                    'day_6_start_time',
                    'enabled',
                  ].includes(key),
                ),
              ),
            ),
            user_option: Schema.StructWithRest(
              Schema.Struct({
                allow_private_messages: Schema.Boolean,
                auto_track_topics_after_msecs: Schema.Number.check(Schema.isInt()),
                automatically_unpin_topics: Schema.Boolean,
                bookmark_auto_delete_preference: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()),
                ),
                color_scheme_id: Schema.NullOr(Schema.String),
                dark_scheme_id: Schema.NullOr(Schema.String),
                default_calendar: Schema.optionalKey(Schema.String),
                digest_after_minutes: Schema.Number.check(Schema.isInt()),
                dynamic_favicon: Schema.Boolean,
                email_digests: Schema.Boolean,
                email_in_reply_to: Schema.Boolean,
                email_level: Schema.Number.check(Schema.isInt()),
                email_messages_level: Schema.Number.check(Schema.isInt()),
                email_previous_replies: Schema.Number.check(Schema.isInt()),
                enable_allowed_pm_users: Schema.Boolean,
                enable_defer: Schema.Boolean,
                enable_quoting: Schema.Boolean,
                external_links_in_new_tab: Schema.Boolean,
                hide_profile_and_presence: Schema.Boolean,
                homepage_id: Schema.NullOr(Schema.String),
                include_tl0_in_digests: Schema.Boolean,
                like_notification_frequency: Schema.Number.check(Schema.isInt()),
                mailing_list_mode: Schema.Boolean,
                mailing_list_mode_frequency: Schema.Number.check(Schema.isInt()),
                new_topic_duration_minutes: Schema.Number.check(Schema.isInt()),
                notification_level_when_replying: Schema.Number.check(Schema.isInt()),
                oldest_search_log_date: Schema.optionalKey(Schema.NullOr(Schema.String)),
                seen_popups: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
                sidebar_list_destination: Schema.optionalKey(Schema.String),
                skip_new_user_tips: Schema.Boolean,
                text_size: Schema.String,
                text_size_seq: Schema.Number.check(Schema.isInt()),
                theme_ids: Schema.Array(Schema.Unknown),
                theme_key_seq: Schema.Number.check(Schema.isInt()),
                timezone: Schema.NullOr(Schema.String),
                title_count_mode: Schema.String,
                user_id: Schema.Number.check(Schema.isInt()),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'allow_private_messages',
                    'auto_track_topics_after_msecs',
                    'automatically_unpin_topics',
                    'bookmark_auto_delete_preference',
                    'color_scheme_id',
                    'dark_scheme_id',
                    'default_calendar',
                    'digest_after_minutes',
                    'dynamic_favicon',
                    'email_digests',
                    'email_in_reply_to',
                    'email_level',
                    'email_messages_level',
                    'email_previous_replies',
                    'enable_allowed_pm_users',
                    'enable_defer',
                    'enable_quoting',
                    'external_links_in_new_tab',
                    'hide_profile_and_presence',
                    'homepage_id',
                    'include_tl0_in_digests',
                    'like_notification_frequency',
                    'mailing_list_mode',
                    'mailing_list_mode_frequency',
                    'new_topic_duration_minutes',
                    'notification_level_when_replying',
                    'oldest_search_log_date',
                    'seen_popups',
                    'sidebar_list_destination',
                    'skip_new_user_tips',
                    'text_size',
                    'text_size_seq',
                    'theme_ids',
                    'theme_key_seq',
                    'timezone',
                    'title_count_mode',
                    'user_id',
                  ].includes(key),
                ),
              ),
            ),
            username: Schema.String,
            watched_category_ids: Schema.Array(Schema.Unknown),
            watched_first_post_category_ids: Schema.Array(Schema.Unknown),
            watched_tags: Schema.Array(Schema.Unknown),
            watching_first_post_tags: Schema.Array(Schema.Unknown),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'admin',
                'allowed_pm_usernames',
                'avatar_template',
                'badge_count',
                'can_be_deleted',
                'can_change_bio',
                'can_change_location',
                'can_change_tracking_preferences',
                'can_change_website',
                'can_delete_all_posts',
                'can_edit',
                'can_edit_email',
                'can_edit_name',
                'can_edit_username',
                'can_ignore_user',
                'can_mute_user',
                'can_send_private_message_to_user',
                'can_send_private_messages',
                'can_upload_profile_header',
                'can_upload_user_card_background',
                'created_at',
                'custom_fields',
                'featured_topic',
                'featured_user_badge_ids',
                'flair_bg_color',
                'flair_color',
                'flair_group_id',
                'flair_name',
                'flair_url',
                'group_users',
                'groups',
                'has_title_badges',
                'id',
                'ignored',
                'ignored_usernames',
                'invited_by',
                'last_posted_at',
                'last_seen_at',
                'locale',
                'mailing_list_posts_per_day',
                'moderator',
                'muted',
                'muted_category_ids',
                'muted_tags',
                'muted_usernames',
                'name',
                'pending_count',
                'pending_posts_count',
                'post_count',
                'primary_group_id',
                'primary_group_name',
                'profile_view_count',
                'recent_time_read',
                'regular_category_ids',
                'second_factor_backup_enabled',
                'second_factor_enabled',
                'staged',
                'system_avatar_template',
                'system_avatar_upload_id',
                'time_read',
                'title',
                'tracked_category_ids',
                'tracked_tags',
                'trust_level',
                'uploaded_avatar_id',
                'use_logo_small_as_avatar',
                'user_api_keys',
                'user_auth_tokens',
                'user_fields',
                'user_notification_schedule',
                'user_option',
                'username',
                'watched_category_ids',
                'watched_first_post_category_ids',
                'watched_tags',
                'watching_first_post_tags',
              ].includes(key),
            ),
          ),
        ),
        user_badges: Schema.Array(Schema.Unknown),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['user', 'user_badges'].includes(key)),
      ),
    ),
  ),
})

export const getUByExternalProviderExternalIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ provider: Schema.String, external_id: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        user: Schema.StructWithRest(
          Schema.Struct({
            admin: Schema.Boolean,
            allowed_pm_usernames: Schema.Array(Schema.Unknown),
            avatar_template: Schema.String,
            badge_count: Schema.Number.check(Schema.isInt()),
            can_be_deleted: Schema.Boolean,
            can_change_bio: Schema.Boolean,
            can_change_location: Schema.Boolean,
            can_change_tracking_preferences: Schema.Boolean,
            can_change_website: Schema.Boolean,
            can_delete_all_posts: Schema.Boolean,
            can_edit: Schema.Boolean,
            can_edit_email: Schema.Boolean,
            can_edit_name: Schema.Boolean,
            can_edit_username: Schema.Boolean,
            can_ignore_user: Schema.Boolean,
            can_mute_user: Schema.Boolean,
            can_send_private_message_to_user: Schema.Boolean,
            can_send_private_messages: Schema.Boolean,
            can_upload_profile_header: Schema.Boolean,
            can_upload_user_card_background: Schema.Boolean,
            created_at: Schema.String,
            custom_fields: Schema.StructWithRest(
              Schema.Struct({ first_name: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['first_name'].includes(key)),
              ),
            ),
            featured_topic: Schema.NullOr(Schema.String),
            featured_user_badge_ids: Schema.Array(Schema.Unknown),
            flair_bg_color: Schema.NullOr(Schema.String),
            flair_color: Schema.NullOr(Schema.String),
            flair_group_id: Schema.NullOr(Schema.String),
            flair_name: Schema.NullOr(Schema.String),
            flair_url: Schema.NullOr(Schema.String),
            group_users: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  group_id: Schema.Number.check(Schema.isInt()),
                  notification_level: Schema.Number.check(Schema.isInt()),
                  owner: Schema.optionalKey(Schema.Boolean),
                  user_id: Schema.Number.check(Schema.isInt()),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['group_id', 'notification_level', 'owner', 'user_id'].includes(key),
                  ),
                ),
              ),
            ),
            groups: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  allow_membership_requests: Schema.Boolean,
                  automatic: Schema.Boolean,
                  bio_cooked: Schema.NullOr(Schema.String),
                  bio_excerpt: Schema.NullOr(Schema.String),
                  bio_raw: Schema.NullOr(Schema.String),
                  can_admin_group: Schema.Boolean,
                  can_see_members: Schema.Boolean,
                  default_notification_level: Schema.Number.check(Schema.isInt()),
                  display_name: Schema.String,
                  flair_bg_color: Schema.NullOr(Schema.String),
                  flair_color: Schema.NullOr(Schema.String),
                  flair_url: Schema.NullOr(Schema.String),
                  full_name: Schema.NullOr(Schema.String),
                  grant_trust_level: Schema.NullOr(Schema.String),
                  has_messages: Schema.Boolean,
                  id: Schema.Number.check(Schema.isInt()),
                  incoming_email: Schema.NullOr(Schema.String),
                  members_visibility_level: Schema.Number.check(Schema.isInt()),
                  membership_request_template: Schema.NullOr(Schema.String),
                  mentionable_level: Schema.Number.check(Schema.isInt()),
                  messageable_level: Schema.Number.check(Schema.isInt()),
                  name: Schema.String,
                  primary_group: Schema.Boolean,
                  public_admission: Schema.Boolean,
                  public_exit: Schema.Boolean,
                  publish_read_state: Schema.Boolean,
                  title: Schema.NullOr(Schema.String),
                  user_count: Schema.Number.check(Schema.isInt()),
                  visibility_level: Schema.Number.check(Schema.isInt()),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'allow_membership_requests',
                      'automatic',
                      'bio_cooked',
                      'bio_excerpt',
                      'bio_raw',
                      'can_admin_group',
                      'can_see_members',
                      'default_notification_level',
                      'display_name',
                      'flair_bg_color',
                      'flair_color',
                      'flair_url',
                      'full_name',
                      'grant_trust_level',
                      'has_messages',
                      'id',
                      'incoming_email',
                      'members_visibility_level',
                      'membership_request_template',
                      'mentionable_level',
                      'messageable_level',
                      'name',
                      'primary_group',
                      'public_admission',
                      'public_exit',
                      'publish_read_state',
                      'title',
                      'user_count',
                      'visibility_level',
                    ].includes(key),
                  ),
                ),
              ),
            ),
            has_title_badges: Schema.Boolean,
            id: Schema.Number.check(Schema.isInt()),
            ignored: Schema.Boolean,
            ignored_usernames: Schema.Array(Schema.Unknown),
            invited_by: Schema.NullOr(Schema.String),
            last_posted_at: Schema.NullOr(Schema.String),
            last_seen_at: Schema.NullOr(Schema.String),
            locale: Schema.NullOr(Schema.String),
            mailing_list_posts_per_day: Schema.Number.check(Schema.isInt()),
            moderator: Schema.Boolean,
            muted: Schema.Boolean,
            muted_category_ids: Schema.Array(Schema.Unknown),
            muted_tags: Schema.Array(Schema.Unknown),
            muted_usernames: Schema.Array(Schema.Unknown),
            name: Schema.String,
            pending_count: Schema.Number.check(Schema.isInt()),
            pending_posts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            post_count: Schema.Number.check(Schema.isInt()),
            primary_group_id: Schema.NullOr(Schema.String),
            primary_group_name: Schema.NullOr(Schema.String),
            profile_view_count: Schema.Number.check(Schema.isInt()),
            recent_time_read: Schema.Number.check(Schema.isInt()),
            regular_category_ids: Schema.Array(Schema.Unknown),
            second_factor_backup_enabled: Schema.optionalKey(Schema.Boolean),
            second_factor_enabled: Schema.Boolean,
            staged: Schema.Boolean,
            system_avatar_template: Schema.String,
            system_avatar_upload_id: Schema.NullOr(Schema.String),
            time_read: Schema.Number.check(Schema.isInt()),
            title: Schema.NullOr(Schema.String),
            tracked_category_ids: Schema.Array(Schema.Unknown),
            tracked_tags: Schema.Array(Schema.Unknown),
            trust_level: Schema.Number.check(Schema.isInt()),
            uploaded_avatar_id: Schema.NullOr(Schema.String),
            use_logo_small_as_avatar: Schema.Boolean,
            user_api_keys: Schema.NullOr(Schema.String),
            user_auth_tokens: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  browser: Schema.String,
                  client_ip: Schema.String,
                  created_at: Schema.String,
                  device: Schema.String,
                  icon: Schema.String,
                  id: Schema.Number.check(Schema.isInt()),
                  is_active: Schema.Boolean,
                  location: Schema.String,
                  os: Schema.String,
                  seen_at: Schema.String,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'browser',
                      'client_ip',
                      'created_at',
                      'device',
                      'icon',
                      'id',
                      'is_active',
                      'location',
                      'os',
                      'seen_at',
                    ].includes(key),
                  ),
                ),
              ),
            ),
            user_fields: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  '1': Schema.NullOr(Schema.String),
                  '2': Schema.NullOr(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['1', '2'].includes(key)),
                ),
              ),
            ),
            user_notification_schedule: Schema.StructWithRest(
              Schema.Struct({
                day_0_end_time: Schema.Number.check(Schema.isInt()),
                day_0_start_time: Schema.Number.check(Schema.isInt()),
                day_1_end_time: Schema.Number.check(Schema.isInt()),
                day_1_start_time: Schema.Number.check(Schema.isInt()),
                day_2_end_time: Schema.Number.check(Schema.isInt()),
                day_2_start_time: Schema.Number.check(Schema.isInt()),
                day_3_end_time: Schema.Number.check(Schema.isInt()),
                day_3_start_time: Schema.Number.check(Schema.isInt()),
                day_4_end_time: Schema.Number.check(Schema.isInt()),
                day_4_start_time: Schema.Number.check(Schema.isInt()),
                day_5_end_time: Schema.Number.check(Schema.isInt()),
                day_5_start_time: Schema.Number.check(Schema.isInt()),
                day_6_end_time: Schema.Number.check(Schema.isInt()),
                day_6_start_time: Schema.Number.check(Schema.isInt()),
                enabled: Schema.Boolean,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'day_0_end_time',
                    'day_0_start_time',
                    'day_1_end_time',
                    'day_1_start_time',
                    'day_2_end_time',
                    'day_2_start_time',
                    'day_3_end_time',
                    'day_3_start_time',
                    'day_4_end_time',
                    'day_4_start_time',
                    'day_5_end_time',
                    'day_5_start_time',
                    'day_6_end_time',
                    'day_6_start_time',
                    'enabled',
                  ].includes(key),
                ),
              ),
            ),
            user_option: Schema.StructWithRest(
              Schema.Struct({
                allow_private_messages: Schema.Boolean,
                auto_track_topics_after_msecs: Schema.Number.check(Schema.isInt()),
                automatically_unpin_topics: Schema.Boolean,
                bookmark_auto_delete_preference: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()),
                ),
                color_scheme_id: Schema.NullOr(Schema.String),
                dark_scheme_id: Schema.NullOr(Schema.String),
                default_calendar: Schema.optionalKey(Schema.String),
                digest_after_minutes: Schema.Number.check(Schema.isInt()),
                dynamic_favicon: Schema.Boolean,
                email_digests: Schema.Boolean,
                email_in_reply_to: Schema.Boolean,
                email_level: Schema.Number.check(Schema.isInt()),
                email_messages_level: Schema.Number.check(Schema.isInt()),
                email_previous_replies: Schema.Number.check(Schema.isInt()),
                enable_allowed_pm_users: Schema.Boolean,
                enable_defer: Schema.Boolean,
                enable_quoting: Schema.Boolean,
                external_links_in_new_tab: Schema.Boolean,
                hide_profile_and_presence: Schema.Boolean,
                homepage_id: Schema.NullOr(Schema.String),
                include_tl0_in_digests: Schema.Boolean,
                like_notification_frequency: Schema.Number.check(Schema.isInt()),
                mailing_list_mode: Schema.Boolean,
                mailing_list_mode_frequency: Schema.Number.check(Schema.isInt()),
                new_topic_duration_minutes: Schema.Number.check(Schema.isInt()),
                notification_level_when_replying: Schema.Number.check(Schema.isInt()),
                oldest_search_log_date: Schema.optionalKey(Schema.NullOr(Schema.String)),
                seen_popups: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
                sidebar_list_destination: Schema.optionalKey(Schema.String),
                skip_new_user_tips: Schema.Boolean,
                text_size: Schema.String,
                text_size_seq: Schema.Number.check(Schema.isInt()),
                theme_ids: Schema.Array(Schema.Unknown),
                theme_key_seq: Schema.Number.check(Schema.isInt()),
                timezone: Schema.NullOr(Schema.String),
                title_count_mode: Schema.String,
                user_id: Schema.Number.check(Schema.isInt()),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'allow_private_messages',
                    'auto_track_topics_after_msecs',
                    'automatically_unpin_topics',
                    'bookmark_auto_delete_preference',
                    'color_scheme_id',
                    'dark_scheme_id',
                    'default_calendar',
                    'digest_after_minutes',
                    'dynamic_favicon',
                    'email_digests',
                    'email_in_reply_to',
                    'email_level',
                    'email_messages_level',
                    'email_previous_replies',
                    'enable_allowed_pm_users',
                    'enable_defer',
                    'enable_quoting',
                    'external_links_in_new_tab',
                    'hide_profile_and_presence',
                    'homepage_id',
                    'include_tl0_in_digests',
                    'like_notification_frequency',
                    'mailing_list_mode',
                    'mailing_list_mode_frequency',
                    'new_topic_duration_minutes',
                    'notification_level_when_replying',
                    'oldest_search_log_date',
                    'seen_popups',
                    'sidebar_list_destination',
                    'skip_new_user_tips',
                    'text_size',
                    'text_size_seq',
                    'theme_ids',
                    'theme_key_seq',
                    'timezone',
                    'title_count_mode',
                    'user_id',
                  ].includes(key),
                ),
              ),
            ),
            username: Schema.String,
            watched_category_ids: Schema.Array(Schema.Unknown),
            watched_first_post_category_ids: Schema.Array(Schema.Unknown),
            watched_tags: Schema.Array(Schema.Unknown),
            watching_first_post_tags: Schema.Array(Schema.Unknown),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'admin',
                'allowed_pm_usernames',
                'avatar_template',
                'badge_count',
                'can_be_deleted',
                'can_change_bio',
                'can_change_location',
                'can_change_tracking_preferences',
                'can_change_website',
                'can_delete_all_posts',
                'can_edit',
                'can_edit_email',
                'can_edit_name',
                'can_edit_username',
                'can_ignore_user',
                'can_mute_user',
                'can_send_private_message_to_user',
                'can_send_private_messages',
                'can_upload_profile_header',
                'can_upload_user_card_background',
                'created_at',
                'custom_fields',
                'featured_topic',
                'featured_user_badge_ids',
                'flair_bg_color',
                'flair_color',
                'flair_group_id',
                'flair_name',
                'flair_url',
                'group_users',
                'groups',
                'has_title_badges',
                'id',
                'ignored',
                'ignored_usernames',
                'invited_by',
                'last_posted_at',
                'last_seen_at',
                'locale',
                'mailing_list_posts_per_day',
                'moderator',
                'muted',
                'muted_category_ids',
                'muted_tags',
                'muted_usernames',
                'name',
                'pending_count',
                'pending_posts_count',
                'post_count',
                'primary_group_id',
                'primary_group_name',
                'profile_view_count',
                'recent_time_read',
                'regular_category_ids',
                'second_factor_backup_enabled',
                'second_factor_enabled',
                'staged',
                'system_avatar_template',
                'system_avatar_upload_id',
                'time_read',
                'title',
                'tracked_category_ids',
                'tracked_tags',
                'trust_level',
                'uploaded_avatar_id',
                'use_logo_small_as_avatar',
                'user_api_keys',
                'user_auth_tokens',
                'user_fields',
                'user_notification_schedule',
                'user_option',
                'username',
                'watched_category_ids',
                'watched_first_post_category_ids',
                'watched_tags',
                'watching_first_post_tags',
              ].includes(key),
            ),
          ),
        ),
        user_badges: Schema.Array(Schema.Unknown),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['user', 'user_badges'].includes(key)),
      ),
    ),
  ),
})

export const getUUsernameJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        user: Schema.StructWithRest(
          Schema.Struct({
            admin: Schema.Boolean,
            allowed_pm_usernames: Schema.Array(Schema.Unknown),
            avatar_template: Schema.String,
            badge_count: Schema.Number.check(Schema.isInt()),
            can_be_deleted: Schema.Boolean,
            can_change_bio: Schema.Boolean,
            can_change_location: Schema.Boolean,
            can_change_tracking_preferences: Schema.Boolean,
            can_change_website: Schema.Boolean,
            can_delete_all_posts: Schema.Boolean,
            can_edit: Schema.Boolean,
            can_edit_email: Schema.Boolean,
            can_edit_name: Schema.Boolean,
            can_edit_username: Schema.Boolean,
            can_ignore_user: Schema.Boolean,
            can_mute_user: Schema.Boolean,
            can_send_private_message_to_user: Schema.Boolean,
            can_send_private_messages: Schema.Boolean,
            can_upload_profile_header: Schema.Boolean,
            can_upload_user_card_background: Schema.Boolean,
            created_at: Schema.String,
            custom_fields: Schema.StructWithRest(
              Schema.Struct({ first_name: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['first_name'].includes(key)),
              ),
            ),
            featured_topic: Schema.NullOr(Schema.String),
            featured_user_badge_ids: Schema.Array(Schema.Unknown),
            flair_bg_color: Schema.NullOr(Schema.String),
            flair_color: Schema.NullOr(Schema.String),
            flair_group_id: Schema.NullOr(Schema.String),
            flair_name: Schema.NullOr(Schema.String),
            flair_url: Schema.NullOr(Schema.String),
            group_users: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  group_id: Schema.Number.check(Schema.isInt()),
                  notification_level: Schema.Number.check(Schema.isInt()),
                  owner: Schema.optionalKey(Schema.Boolean),
                  user_id: Schema.Number.check(Schema.isInt()),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['group_id', 'notification_level', 'owner', 'user_id'].includes(key),
                  ),
                ),
              ),
            ),
            groups: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  allow_membership_requests: Schema.Boolean,
                  automatic: Schema.Boolean,
                  bio_cooked: Schema.NullOr(Schema.String),
                  bio_excerpt: Schema.NullOr(Schema.String),
                  bio_raw: Schema.NullOr(Schema.String),
                  can_admin_group: Schema.Boolean,
                  can_see_members: Schema.Boolean,
                  default_notification_level: Schema.Number.check(Schema.isInt()),
                  display_name: Schema.String,
                  flair_bg_color: Schema.NullOr(Schema.String),
                  flair_color: Schema.NullOr(Schema.String),
                  flair_url: Schema.NullOr(Schema.String),
                  full_name: Schema.NullOr(Schema.String),
                  grant_trust_level: Schema.NullOr(Schema.String),
                  has_messages: Schema.Boolean,
                  id: Schema.Number.check(Schema.isInt()),
                  incoming_email: Schema.NullOr(Schema.String),
                  members_visibility_level: Schema.Number.check(Schema.isInt()),
                  membership_request_template: Schema.NullOr(Schema.String),
                  mentionable_level: Schema.Number.check(Schema.isInt()),
                  messageable_level: Schema.Number.check(Schema.isInt()),
                  name: Schema.String,
                  primary_group: Schema.Boolean,
                  public_admission: Schema.Boolean,
                  public_exit: Schema.Boolean,
                  publish_read_state: Schema.Boolean,
                  title: Schema.NullOr(Schema.String),
                  user_count: Schema.Number.check(Schema.isInt()),
                  visibility_level: Schema.Number.check(Schema.isInt()),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'allow_membership_requests',
                      'automatic',
                      'bio_cooked',
                      'bio_excerpt',
                      'bio_raw',
                      'can_admin_group',
                      'can_see_members',
                      'default_notification_level',
                      'display_name',
                      'flair_bg_color',
                      'flair_color',
                      'flair_url',
                      'full_name',
                      'grant_trust_level',
                      'has_messages',
                      'id',
                      'incoming_email',
                      'members_visibility_level',
                      'membership_request_template',
                      'mentionable_level',
                      'messageable_level',
                      'name',
                      'primary_group',
                      'public_admission',
                      'public_exit',
                      'publish_read_state',
                      'title',
                      'user_count',
                      'visibility_level',
                    ].includes(key),
                  ),
                ),
              ),
            ),
            has_title_badges: Schema.Boolean,
            id: Schema.Number.check(Schema.isInt()),
            ignored: Schema.Boolean,
            ignored_usernames: Schema.Array(Schema.Unknown),
            invited_by: Schema.NullOr(Schema.String),
            last_posted_at: Schema.NullOr(Schema.String),
            last_seen_at: Schema.NullOr(Schema.String),
            locale: Schema.NullOr(Schema.String),
            mailing_list_posts_per_day: Schema.Number.check(Schema.isInt()),
            moderator: Schema.Boolean,
            muted: Schema.Boolean,
            muted_category_ids: Schema.Array(Schema.Unknown),
            muted_tags: Schema.Array(Schema.Unknown),
            muted_usernames: Schema.Array(Schema.Unknown),
            name: Schema.String,
            pending_count: Schema.Number.check(Schema.isInt()),
            pending_posts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            post_count: Schema.Number.check(Schema.isInt()),
            primary_group_id: Schema.NullOr(Schema.String),
            primary_group_name: Schema.NullOr(Schema.String),
            profile_view_count: Schema.Number.check(Schema.isInt()),
            recent_time_read: Schema.Number.check(Schema.isInt()),
            regular_category_ids: Schema.Array(Schema.Unknown),
            second_factor_backup_enabled: Schema.optionalKey(Schema.Boolean),
            second_factor_enabled: Schema.Boolean,
            staged: Schema.Boolean,
            system_avatar_template: Schema.String,
            system_avatar_upload_id: Schema.NullOr(Schema.String),
            time_read: Schema.Number.check(Schema.isInt()),
            title: Schema.NullOr(Schema.String),
            tracked_category_ids: Schema.Array(Schema.Unknown),
            tracked_tags: Schema.Array(Schema.Unknown),
            trust_level: Schema.Number.check(Schema.isInt()),
            uploaded_avatar_id: Schema.NullOr(Schema.String),
            use_logo_small_as_avatar: Schema.Boolean,
            user_api_keys: Schema.NullOr(Schema.String),
            user_auth_tokens: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  browser: Schema.String,
                  client_ip: Schema.String,
                  created_at: Schema.String,
                  device: Schema.String,
                  icon: Schema.String,
                  id: Schema.Number.check(Schema.isInt()),
                  is_active: Schema.Boolean,
                  location: Schema.String,
                  os: Schema.String,
                  seen_at: Schema.String,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'browser',
                      'client_ip',
                      'created_at',
                      'device',
                      'icon',
                      'id',
                      'is_active',
                      'location',
                      'os',
                      'seen_at',
                    ].includes(key),
                  ),
                ),
              ),
            ),
            user_fields: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  '1': Schema.NullOr(Schema.String),
                  '2': Schema.NullOr(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['1', '2'].includes(key)),
                ),
              ),
            ),
            user_notification_schedule: Schema.StructWithRest(
              Schema.Struct({
                day_0_end_time: Schema.Number.check(Schema.isInt()),
                day_0_start_time: Schema.Number.check(Schema.isInt()),
                day_1_end_time: Schema.Number.check(Schema.isInt()),
                day_1_start_time: Schema.Number.check(Schema.isInt()),
                day_2_end_time: Schema.Number.check(Schema.isInt()),
                day_2_start_time: Schema.Number.check(Schema.isInt()),
                day_3_end_time: Schema.Number.check(Schema.isInt()),
                day_3_start_time: Schema.Number.check(Schema.isInt()),
                day_4_end_time: Schema.Number.check(Schema.isInt()),
                day_4_start_time: Schema.Number.check(Schema.isInt()),
                day_5_end_time: Schema.Number.check(Schema.isInt()),
                day_5_start_time: Schema.Number.check(Schema.isInt()),
                day_6_end_time: Schema.Number.check(Schema.isInt()),
                day_6_start_time: Schema.Number.check(Schema.isInt()),
                enabled: Schema.Boolean,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'day_0_end_time',
                    'day_0_start_time',
                    'day_1_end_time',
                    'day_1_start_time',
                    'day_2_end_time',
                    'day_2_start_time',
                    'day_3_end_time',
                    'day_3_start_time',
                    'day_4_end_time',
                    'day_4_start_time',
                    'day_5_end_time',
                    'day_5_start_time',
                    'day_6_end_time',
                    'day_6_start_time',
                    'enabled',
                  ].includes(key),
                ),
              ),
            ),
            user_option: Schema.StructWithRest(
              Schema.Struct({
                allow_private_messages: Schema.Boolean,
                auto_track_topics_after_msecs: Schema.Number.check(Schema.isInt()),
                automatically_unpin_topics: Schema.Boolean,
                bookmark_auto_delete_preference: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()),
                ),
                color_scheme_id: Schema.NullOr(Schema.String),
                dark_scheme_id: Schema.NullOr(Schema.String),
                default_calendar: Schema.optionalKey(Schema.String),
                digest_after_minutes: Schema.Number.check(Schema.isInt()),
                dynamic_favicon: Schema.Boolean,
                email_digests: Schema.Boolean,
                email_in_reply_to: Schema.Boolean,
                email_level: Schema.Number.check(Schema.isInt()),
                email_messages_level: Schema.Number.check(Schema.isInt()),
                email_previous_replies: Schema.Number.check(Schema.isInt()),
                enable_allowed_pm_users: Schema.Boolean,
                enable_defer: Schema.Boolean,
                enable_quoting: Schema.Boolean,
                external_links_in_new_tab: Schema.Boolean,
                hide_profile_and_presence: Schema.Boolean,
                homepage_id: Schema.NullOr(Schema.String),
                include_tl0_in_digests: Schema.Boolean,
                like_notification_frequency: Schema.Number.check(Schema.isInt()),
                mailing_list_mode: Schema.Boolean,
                mailing_list_mode_frequency: Schema.Number.check(Schema.isInt()),
                new_topic_duration_minutes: Schema.Number.check(Schema.isInt()),
                notification_level_when_replying: Schema.Number.check(Schema.isInt()),
                oldest_search_log_date: Schema.optionalKey(Schema.NullOr(Schema.String)),
                seen_popups: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
                sidebar_list_destination: Schema.optionalKey(Schema.String),
                skip_new_user_tips: Schema.Boolean,
                text_size: Schema.String,
                text_size_seq: Schema.Number.check(Schema.isInt()),
                theme_ids: Schema.Array(Schema.Unknown),
                theme_key_seq: Schema.Number.check(Schema.isInt()),
                timezone: Schema.NullOr(Schema.String),
                title_count_mode: Schema.String,
                user_id: Schema.Number.check(Schema.isInt()),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'allow_private_messages',
                    'auto_track_topics_after_msecs',
                    'automatically_unpin_topics',
                    'bookmark_auto_delete_preference',
                    'color_scheme_id',
                    'dark_scheme_id',
                    'default_calendar',
                    'digest_after_minutes',
                    'dynamic_favicon',
                    'email_digests',
                    'email_in_reply_to',
                    'email_level',
                    'email_messages_level',
                    'email_previous_replies',
                    'enable_allowed_pm_users',
                    'enable_defer',
                    'enable_quoting',
                    'external_links_in_new_tab',
                    'hide_profile_and_presence',
                    'homepage_id',
                    'include_tl0_in_digests',
                    'like_notification_frequency',
                    'mailing_list_mode',
                    'mailing_list_mode_frequency',
                    'new_topic_duration_minutes',
                    'notification_level_when_replying',
                    'oldest_search_log_date',
                    'seen_popups',
                    'sidebar_list_destination',
                    'skip_new_user_tips',
                    'text_size',
                    'text_size_seq',
                    'theme_ids',
                    'theme_key_seq',
                    'timezone',
                    'title_count_mode',
                    'user_id',
                  ].includes(key),
                ),
              ),
            ),
            username: Schema.String,
            watched_category_ids: Schema.Array(Schema.Unknown),
            watched_first_post_category_ids: Schema.Array(Schema.Unknown),
            watched_tags: Schema.Array(Schema.Unknown),
            watching_first_post_tags: Schema.Array(Schema.Unknown),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'admin',
                'allowed_pm_usernames',
                'avatar_template',
                'badge_count',
                'can_be_deleted',
                'can_change_bio',
                'can_change_location',
                'can_change_tracking_preferences',
                'can_change_website',
                'can_delete_all_posts',
                'can_edit',
                'can_edit_email',
                'can_edit_name',
                'can_edit_username',
                'can_ignore_user',
                'can_mute_user',
                'can_send_private_message_to_user',
                'can_send_private_messages',
                'can_upload_profile_header',
                'can_upload_user_card_background',
                'created_at',
                'custom_fields',
                'featured_topic',
                'featured_user_badge_ids',
                'flair_bg_color',
                'flair_color',
                'flair_group_id',
                'flair_name',
                'flair_url',
                'group_users',
                'groups',
                'has_title_badges',
                'id',
                'ignored',
                'ignored_usernames',
                'invited_by',
                'last_posted_at',
                'last_seen_at',
                'locale',
                'mailing_list_posts_per_day',
                'moderator',
                'muted',
                'muted_category_ids',
                'muted_tags',
                'muted_usernames',
                'name',
                'pending_count',
                'pending_posts_count',
                'post_count',
                'primary_group_id',
                'primary_group_name',
                'profile_view_count',
                'recent_time_read',
                'regular_category_ids',
                'second_factor_backup_enabled',
                'second_factor_enabled',
                'staged',
                'system_avatar_template',
                'system_avatar_upload_id',
                'time_read',
                'title',
                'tracked_category_ids',
                'tracked_tags',
                'trust_level',
                'uploaded_avatar_id',
                'use_logo_small_as_avatar',
                'user_api_keys',
                'user_auth_tokens',
                'user_fields',
                'user_notification_schedule',
                'user_option',
                'username',
                'watched_category_ids',
                'watched_first_post_category_ids',
                'watched_tags',
                'watching_first_post_tags',
              ].includes(key),
            ),
          ),
        ),
        user_badges: Schema.Array(Schema.Unknown),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['user', 'user_badges'].includes(key)),
      ),
    ),
  ),
})

export const putUUsernameJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        email: Schema.optionalKey(Schema.String),
        external_ids: Schema.optionalKey(Schema.Struct({})),
        name: Schema.optionalKey(Schema.String),
        password: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['email', 'external_ids', 'name', 'password'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ success: Schema.String, user: Schema.Struct({}) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['success', 'user'].includes(key)),
      ),
    ),
  ),
})

export const getUUsernameEmailsJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        associated_accounts: Schema.Array(Schema.Unknown),
        email: Schema.String,
        secondary_emails: Schema.Array(Schema.Unknown),
        unconfirmed_emails: Schema.Array(Schema.Unknown),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['associated_accounts', 'email', 'secondary_emails', 'unconfirmed_emails'].includes(key),
        ),
      ),
    ),
  ),
})

export const putUUsernamePreferencesAvatarPickJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        type: Schema.Literals(['uploaded', 'custom', 'gravatar', 'system']),
        upload_id: Schema.Number.check(Schema.isInt()),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['type', 'upload_id'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ success: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['success'].includes(key))),
    ),
  ),
})

export const putUUsernamePreferencesEmailJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        email: Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['email'].includes(key))),
    ),
  ),
})

export const putUUsernamePreferencesUsernameJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ new_username: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['new_username'].includes(key)),
      ),
    ),
  ),
})

export const postUploadsJsonHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        file: Schema.optionalKey(Schema.Unknown),
        synchronous: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ description: 'Use this flag to return an id and url' }),
        ),
        type: Schema.Literals([
          'avatar',
          'profile_background',
          'card_background',
          'custom_emoji',
          'composer',
        ]),
        user_id: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'required if uploading an avatar' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['file', 'synchronous', 'type', 'user_id'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        dominant_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
        extension: Schema.String,
        filesize: Schema.Number.check(Schema.isInt()),
        height: Schema.Number.check(Schema.isInt()),
        human_filesize: Schema.String,
        id: Schema.Number.check(Schema.isInt()),
        original_filename: Schema.String,
        retain_hours: Schema.NullOr(Schema.String),
        short_path: Schema.String,
        short_url: Schema.String,
        thumbnail_height: Schema.Number.check(Schema.isInt()),
        thumbnail_width: Schema.Number.check(Schema.isInt()),
        url: Schema.String,
        width: Schema.Number.check(Schema.isInt()),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'dominant_color',
            'extension',
            'filesize',
            'height',
            'human_filesize',
            'id',
            'original_filename',
            'retain_hours',
            'short_path',
            'short_url',
            'thumbnail_height',
            'thumbnail_width',
            'url',
            'width',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const postUploadsAbortMultipartJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        external_upload_identifier: Schema.String.annotate({
          description:
            'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
          jsonSchemaExamples: [
            '84x83tmxy398t3y._Q_z8CoJYVr69bE6D7f8J6Oo0434QquLFoYdGVerWFx9X5HDEI_TP_95c34n853495x35345394.d.ghQ',
          ],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['external_upload_identifier'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ success: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['success'].includes(key))),
    ),
  ),
})

export const postUploadsBatchPresignMultipartPartsJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        part_numbers: Schema.Array(Schema.Unknown).annotate({
          description:
            'The part numbers to generate the presigned URLs for,\nmust be between 1 and 10000.',
          jsonSchemaExamples: [[1, 2, 3]],
        }),
        unique_identifier: Schema.String.annotate({
          description: 'The unique identifier returned in the original /create-multipart\nrequest.',
          jsonSchemaExamples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['part_numbers', 'unique_identifier'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        presigned_urls: Schema.Struct({}).annotate({
          description:
            'The presigned URLs for each part number, which has\nthe part numbers as keys.',
          jsonSchemaExamples: [
            {
              '1': 'https://discourse-martin-uploads-test.s3.us-east-2.amazonaws.com/temp/uploads/default/123abc/123abc.jpg?partNumber=1&uploadId=123456abcd&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=test&X-Amz-Date=20211222T012336Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=abc123',
            },
          ],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['presigned_urls'].includes(key)),
      ),
    ),
  ),
})

export const postUploadsCompleteExternalUploadJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        for_private_message: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Optionally set this to true if the upload is for a\nprivate message.',
            jsonSchemaExamples: ['true'],
          }),
        ),
        for_site_setting: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Optionally set this to true if the upload is for a\nsite setting.',
            jsonSchemaExamples: ['true'],
          }),
        ),
        pasted: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Optionally set this to true if the upload was pasted\ninto the upload area. This will convert PNG files to JPEG.',
            jsonSchemaExamples: ['true'],
          }),
        ),
        unique_identifier: Schema.String.annotate({
          description:
            'The unique identifier returned in the original /generate-presigned-put\nrequest.',
          jsonSchemaExamples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['for_private_message', 'for_site_setting', 'pasted', 'unique_identifier'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        dominant_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
        extension: Schema.String,
        filesize: Schema.Number.check(Schema.isInt()),
        height: Schema.Number.check(Schema.isInt()),
        human_filesize: Schema.String,
        id: Schema.Number.check(Schema.isInt()),
        original_filename: Schema.String,
        retain_hours: Schema.NullOr(Schema.String),
        short_path: Schema.String,
        short_url: Schema.String,
        thumbnail_height: Schema.Number.check(Schema.isInt()),
        thumbnail_width: Schema.Number.check(Schema.isInt()),
        url: Schema.String,
        width: Schema.Number.check(Schema.isInt()),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'dominant_color',
            'extension',
            'filesize',
            'height',
            'human_filesize',
            'id',
            'original_filename',
            'retain_hours',
            'short_path',
            'short_url',
            'thumbnail_height',
            'thumbnail_width',
            'url',
            'width',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const postUploadsCompleteMultipartJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        parts: Schema.Array(Schema.Unknown).annotate({
          description:
            'All of the part numbers and their corresponding ETags\nthat have been uploaded must be provided.',
          jsonSchemaExamples: [
            [
              { etag: '0c376dcfcc2606f4335bbc732de93344', part_number: 1 },
              { etag: '09ert8cfcc2606f4335bbc732de91122', part_number: 2 },
            ],
          ],
        }),
        unique_identifier: Schema.String.annotate({
          description: 'The unique identifier returned in the original /create-multipart\nrequest.',
          jsonSchemaExamples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['parts', 'unique_identifier'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        dominant_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
        extension: Schema.String,
        filesize: Schema.Number.check(Schema.isInt()),
        height: Schema.Number.check(Schema.isInt()),
        human_filesize: Schema.String,
        id: Schema.Number.check(Schema.isInt()),
        original_filename: Schema.String,
        retain_hours: Schema.NullOr(Schema.String),
        short_path: Schema.String,
        short_url: Schema.String,
        thumbnail_height: Schema.Number.check(Schema.isInt()),
        thumbnail_width: Schema.Number.check(Schema.isInt()),
        url: Schema.String,
        width: Schema.Number.check(Schema.isInt()),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'dominant_color',
            'extension',
            'filesize',
            'height',
            'human_filesize',
            'id',
            'original_filename',
            'retain_hours',
            'short_path',
            'short_url',
            'thumbnail_height',
            'thumbnail_width',
            'url',
            'width',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const postUploadsCreateMultipartJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        file_name: Schema.String.annotate({ jsonSchemaExamples: ['IMG_2021.jpeg'] }),
        file_size: Schema.Number.check(Schema.isInt()).annotate({
          description: 'File size should be represented in bytes.',
          jsonSchemaExamples: [4096],
        }),
        metadata: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              'sha1-checksum': Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['sha1-checksum'].includes(key)),
            ),
          ),
        ),
        upload_type: Schema.Literals([
          'avatar',
          'profile_background',
          'card_background',
          'custom_emoji',
          'composer',
        ]),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['file_name', 'file_size', 'metadata', 'upload_type'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        external_upload_identifier: Schema.String.annotate({
          description:
            'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
          jsonSchemaExamples: [
            '84x83tmxy398t3y._Q_z8CoJYVr69bE6D7f8J6Oo0434QquLFoYdGVerWFx9X5HDEI_TP_95c34n853495x35345394.d.ghQ',
          ],
        }),
        key: Schema.String.annotate({
          description: 'The path of the temporary file on the external storage\nservice.',
          jsonSchemaExamples: ['temp/site/uploads/default/12345/67890.jpg'],
        }),
        unique_identifier: Schema.String.annotate({
          description:
            'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-multipart\nand /batch-presign-multipart-parts endpoints.',
          jsonSchemaExamples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['external_upload_identifier', 'key', 'unique_identifier'].includes(key),
        ),
      ),
    ),
  ),
})

export const postUploadsGeneratePresignedPutJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        file_name: Schema.String.annotate({ jsonSchemaExamples: ['IMG_2021.jpeg'] }),
        file_size: Schema.Number.check(Schema.isInt()).annotate({
          description: 'File size should be represented in bytes.',
          jsonSchemaExamples: [4096],
        }),
        metadata: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              'sha1-checksum': Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['sha1-checksum'].includes(key)),
            ),
          ),
        ),
        type: Schema.Literals([
          'avatar',
          'profile_background',
          'card_background',
          'custom_emoji',
          'composer',
        ]),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['file_name', 'file_size', 'metadata', 'type'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        key: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The path of the temporary file on the external storage\nservice.',
            jsonSchemaExamples: ['temp/site/uploads/default/12345/67890.jpg'],
          }),
        ),
        unique_identifier: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-external-upload\nendpoint to complete the direct upload.',
            jsonSchemaExamples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
          }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A presigned PUT URL which must be used to upload\nthe file binary blob to.',
            jsonSchemaExamples: [
              'https://file-uploads.s3.us-west-2.amazonaws.com/temp/site/uploads/default/123/456.jpg?x-amz-acl=private&x-amz-meta-sha1-checksum=sha1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AAAAus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20211221T011246Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=12345678',
            ],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['key', 'unique_identifier', 'url'].includes(key)),
      ),
    ),
  ),
})

export const getUserBadgesUsernameJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        badge_types: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.Number.check(Schema.isInt()),
                name: Schema.String,
                sort_order: Schema.Number.check(Schema.isInt()),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['id', 'name', 'sort_order'].includes(key)),
              ),
            ),
          ),
        ),
        badges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                allow_title: Schema.Boolean,
                badge_grouping_id: Schema.Number.check(Schema.isInt()),
                badge_type_id: Schema.Number.check(Schema.isInt()),
                description: Schema.String,
                enabled: Schema.Boolean,
                grant_count: Schema.Number.check(Schema.isInt()),
                icon: Schema.String,
                id: Schema.Number.check(Schema.isInt()),
                image_url: Schema.NullOr(Schema.String),
                listable: Schema.Boolean,
                manually_grantable: Schema.Boolean,
                multiple_grant: Schema.Boolean,
                name: Schema.String,
                slug: Schema.String,
                system: Schema.Boolean,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'allow_title',
                    'badge_grouping_id',
                    'badge_type_id',
                    'description',
                    'enabled',
                    'grant_count',
                    'icon',
                    'id',
                    'image_url',
                    'listable',
                    'manually_grantable',
                    'multiple_grant',
                    'name',
                    'slug',
                    'system',
                  ].includes(key),
                ),
              ),
            ),
          ),
        ),
        granted_bies: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                admin: Schema.Boolean,
                avatar_template: Schema.String,
                flair_name: Schema.NullOr(Schema.String),
                id: Schema.Number.check(Schema.isInt()),
                moderator: Schema.Boolean,
                name: Schema.String,
                trust_level: Schema.Number.check(Schema.isInt()),
                username: Schema.String,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'admin',
                    'avatar_template',
                    'flair_name',
                    'id',
                    'moderator',
                    'name',
                    'trust_level',
                    'username',
                  ].includes(key),
                ),
              ),
            ),
          ),
        ),
        user_badges: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              badge_id: Schema.Number.check(Schema.isInt()),
              can_favorite: Schema.Boolean,
              granted_at: Schema.String,
              granted_by_id: Schema.Number.check(Schema.isInt()),
              grouping_position: Schema.Number.check(Schema.isInt()),
              id: Schema.Number.check(Schema.isInt()),
              is_favorite: Schema.NullOr(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'badge_id',
                  'can_favorite',
                  'granted_at',
                  'granted_by_id',
                  'grouping_position',
                  'id',
                  'is_favorite',
                ].includes(key),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['badge_types', 'badges', 'granted_bies', 'user_badges'].includes(key),
        ),
      ),
    ),
  ),
})

export const getUserActionsJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      username: Schema.String,
      filter: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        user_actions: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              acting_avatar_template: Schema.String,
              acting_name: Schema.NullOr(Schema.String),
              acting_user_id: Schema.Number.check(Schema.isInt()),
              acting_username: Schema.String,
              action_code: Schema.NullOr(Schema.String),
              action_type: Schema.Number.check(Schema.isInt()),
              archived: Schema.Boolean,
              avatar_template: Schema.String,
              category_id: Schema.Number.check(Schema.isInt()),
              closed: Schema.Boolean,
              created_at: Schema.String,
              deleted: Schema.Boolean,
              excerpt: Schema.String,
              hidden: Schema.NullOr(Schema.String),
              name: Schema.NullOr(Schema.String),
              post_id: Schema.NullOr(Schema.String),
              post_number: Schema.Number.check(Schema.isInt()),
              post_type: Schema.NullOr(Schema.String),
              slug: Schema.String,
              target_name: Schema.NullOr(Schema.String),
              target_user_id: Schema.Number.check(Schema.isInt()),
              target_username: Schema.String,
              title: Schema.String,
              topic_id: Schema.Number.check(Schema.isInt()),
              user_id: Schema.Number.check(Schema.isInt()),
              username: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'acting_avatar_template',
                  'acting_name',
                  'acting_user_id',
                  'acting_username',
                  'action_code',
                  'action_type',
                  'archived',
                  'avatar_template',
                  'category_id',
                  'closed',
                  'created_at',
                  'deleted',
                  'excerpt',
                  'hidden',
                  'name',
                  'post_id',
                  'post_number',
                  'post_type',
                  'slug',
                  'target_name',
                  'target_user_id',
                  'target_username',
                  'title',
                  'topic_id',
                  'user_id',
                  'username',
                ].includes(key),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['user_actions'].includes(key)),
      ),
    ),
  ),
})

export const postUserAvatarUsernameRefreshGravatarJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        gravatar_avatar_template: Schema.NullOr(Schema.String),
        gravatar_upload_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['gravatar_avatar_template', 'gravatar_upload_id'].includes(key),
        ),
      ),
    ),
  ),
})

export const postUsersJsonHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        active: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'This param requires an api key in the request header\nor it will be ignored',
          }),
        ),
        approved: Schema.optionalKey(Schema.Boolean),
        email: Schema.String,
        external_ids: Schema.optionalKey(Schema.Struct({})),
        name: Schema.String,
        password: Schema.String,
        'user_fields[1]': Schema.optionalKey(Schema.Boolean),
        username: Schema.String,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'active',
            'approved',
            'email',
            'external_ids',
            'name',
            'password',
            'user_fields[1]',
            'username',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        active: Schema.Boolean,
        message: Schema.String,
        success: Schema.Boolean,
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['active', 'message', 'success', 'user_id'].includes(key),
        ),
      ),
    ),
  ),
})

export const putUsersPasswordResetTokenJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ password: Schema.String, username: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['password', 'username'].includes(key)),
      ),
    ),
  ),
})
