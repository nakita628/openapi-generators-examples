import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      filename: Schema.String,
                      size: Schema.Number.check(Schema.isInt()),
                      last_modified: Schema.String,
                    }),
                  ).check(Schema.isMinLength(1), Schema.isUnique()),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      success: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['success'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ with_uploads: Schema.Boolean }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['with_uploads'].includes(key)),
          ),
        ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      badges: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            id: Schema.Number.check(Schema.isInt()),
                            name: Schema.String,
                            description: Schema.String,
                            grant_count: Schema.Number.check(Schema.isInt()),
                            allow_title: Schema.Boolean,
                            multiple_grant: Schema.Boolean,
                            icon: Schema.String,
                            image_url: Schema.NullOr(Schema.String),
                            listable: Schema.Boolean,
                            enabled: Schema.Boolean,
                            badge_grouping_id: Schema.Number.check(Schema.isInt()),
                            system: Schema.Boolean,
                            long_description: Schema.String,
                            slug: Schema.String,
                            manually_grantable: Schema.Boolean,
                            query: Schema.NullOr(Schema.String),
                            trigger: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                            target_posts: Schema.Boolean,
                            auto_revoke: Schema.Boolean,
                            show_posts: Schema.Boolean,
                            i18n_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            image_upload_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                            badge_type_id: Schema.Number.check(Schema.isInt()),
                            show_in_post_header: Schema.Boolean,
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'id',
                                'name',
                                'description',
                                'grant_count',
                                'allow_title',
                                'multiple_grant',
                                'icon',
                                'image_url',
                                'listable',
                                'enabled',
                                'badge_grouping_id',
                                'system',
                                'long_description',
                                'slug',
                                'manually_grantable',
                                'query',
                                'trigger',
                                'target_posts',
                                'auto_revoke',
                                'show_posts',
                                'i18n_name',
                                'image_upload_id',
                                'badge_type_id',
                                'show_in_post_header',
                              ].includes(key),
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
                            Object.keys(input).every((key) =>
                              ['id', 'name', 'sort_order'].includes(key),
                            ),
                          ),
                        ),
                      ),
                      badge_groupings: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            id: Schema.Number.check(Schema.isInt()),
                            name: Schema.String,
                            description: Schema.NullOr(Schema.String),
                            position: Schema.Number.check(Schema.isInt()),
                            system: Schema.Boolean,
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['id', 'name', 'description', 'position', 'system'].includes(key),
                            ),
                          ),
                        ),
                      ),
                      admin_badges: Schema.StructWithRest(
                        Schema.Struct({
                          protected_system_fields: Schema.Array(Schema.Unknown),
                          triggers: Schema.StructWithRest(
                            Schema.Struct({
                              user_change: Schema.Number.check(Schema.isInt()),
                              none: Schema.Number.check(Schema.isInt()),
                              post_revision: Schema.Number.check(Schema.isInt()),
                              trust_level_change: Schema.Number.check(Schema.isInt()),
                              post_action: Schema.Number.check(Schema.isInt()),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'user_change',
                                  'none',
                                  'post_revision',
                                  'trust_level_change',
                                  'post_action',
                                ].includes(key),
                              ),
                            ),
                          ),
                          badge_ids: Schema.Array(Schema.Unknown),
                          badge_grouping_ids: Schema.Array(Schema.Unknown),
                          badge_type_ids: Schema.Array(Schema.Unknown),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'protected_system_fields',
                              'triggers',
                              'badge_ids',
                              'badge_grouping_ids',
                              'badge_type_ids',
                            ].includes(key),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['badges', 'badge_types', 'badge_groupings', 'admin_badges'].includes(key),
                      ),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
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
                            Object.keys(input).every((key) =>
                              ['id', 'name', 'sort_order'].includes(key),
                            ),
                          ),
                        ),
                      ),
                      badge: Schema.StructWithRest(
                        Schema.Struct({
                          id: Schema.Number.check(Schema.isInt()),
                          name: Schema.String,
                          description: Schema.String,
                          grant_count: Schema.Number.check(Schema.isInt()),
                          allow_title: Schema.Boolean,
                          multiple_grant: Schema.Boolean,
                          icon: Schema.String,
                          image_url: Schema.NullOr(Schema.String),
                          image_upload_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                          listable: Schema.Boolean,
                          enabled: Schema.Boolean,
                          badge_grouping_id: Schema.Number.check(Schema.isInt()),
                          system: Schema.Boolean,
                          long_description: Schema.String,
                          slug: Schema.String,
                          manually_grantable: Schema.Boolean,
                          query: Schema.NullOr(Schema.String),
                          trigger: Schema.NullOr(Schema.String),
                          target_posts: Schema.Boolean,
                          auto_revoke: Schema.Boolean,
                          show_posts: Schema.Boolean,
                          badge_type_id: Schema.Number.check(Schema.isInt()),
                          show_in_post_header: Schema.Boolean,
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'id',
                              'name',
                              'description',
                              'grant_count',
                              'allow_title',
                              'multiple_grant',
                              'icon',
                              'image_url',
                              'image_upload_id',
                              'listable',
                              'enabled',
                              'badge_grouping_id',
                              'system',
                              'long_description',
                              'slug',
                              'manually_grantable',
                              'query',
                              'trigger',
                              'target_posts',
                              'auto_revoke',
                              'show_posts',
                              'badge_type_id',
                              'show_in_post_header',
                            ].includes(key),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['badge_types', 'badge'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.String.annotate({ description: 'The name for the new badge.' }),
            badge_type_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['name', 'badge_type_id'].includes(key)),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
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
                            Object.keys(input).every((key) =>
                              ['id', 'name', 'sort_order'].includes(key),
                            ),
                          ),
                        ),
                      ),
                      badge: Schema.StructWithRest(
                        Schema.Struct({
                          id: Schema.Number.check(Schema.isInt()),
                          name: Schema.String,
                          description: Schema.String,
                          grant_count: Schema.Number.check(Schema.isInt()),
                          allow_title: Schema.Boolean,
                          multiple_grant: Schema.Boolean,
                          icon: Schema.String,
                          image_url: Schema.NullOr(Schema.String),
                          image_upload_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                          listable: Schema.Boolean,
                          enabled: Schema.Boolean,
                          badge_grouping_id: Schema.Number.check(Schema.isInt()),
                          system: Schema.Boolean,
                          long_description: Schema.String,
                          slug: Schema.String,
                          manually_grantable: Schema.Boolean,
                          query: Schema.NullOr(Schema.String),
                          trigger: Schema.NullOr(Schema.String),
                          target_posts: Schema.Boolean,
                          auto_revoke: Schema.Boolean,
                          show_posts: Schema.Boolean,
                          badge_type_id: Schema.Number.check(Schema.isInt()),
                          show_in_post_header: Schema.Boolean,
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'id',
                              'name',
                              'description',
                              'grant_count',
                              'allow_title',
                              'multiple_grant',
                              'icon',
                              'image_url',
                              'image_upload_id',
                              'listable',
                              'enabled',
                              'badge_grouping_id',
                              'system',
                              'long_description',
                              'slug',
                              'manually_grantable',
                              'query',
                              'trigger',
                              'target_posts',
                              'auto_revoke',
                              'show_posts',
                              'badge_type_id',
                              'show_in_post_header',
                            ].includes(key),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['badge_types', 'badge'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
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
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.String.annotate({ description: 'The name for the new badge.' }),
            badge_type_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['name', 'badge_type_id'].includes(key)),
          ),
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
      Schema.toStandardSchemaV1(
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      basic_group: Schema.StructWithRest(
                        Schema.Struct({
                          id: Schema.Number.check(Schema.isInt()),
                          automatic: Schema.Boolean,
                          name: Schema.String,
                          user_count: Schema.Number.check(Schema.isInt()),
                          mentionable_level: Schema.Number.check(Schema.isInt()),
                          messageable_level: Schema.Number.check(Schema.isInt()),
                          visibility_level: Schema.Number.check(Schema.isInt()),
                          primary_group: Schema.Boolean,
                          title: Schema.NullOr(Schema.String),
                          grant_trust_level: Schema.NullOr(Schema.String),
                          incoming_email: Schema.NullOr(Schema.String),
                          has_messages: Schema.Boolean,
                          flair_url: Schema.NullOr(Schema.String),
                          flair_bg_color: Schema.NullOr(Schema.String),
                          flair_color: Schema.NullOr(Schema.String),
                          bio_raw: Schema.NullOr(Schema.String),
                          bio_cooked: Schema.NullOr(Schema.String),
                          bio_excerpt: Schema.NullOr(Schema.String),
                          public_admission: Schema.Boolean,
                          public_exit: Schema.Boolean,
                          allow_membership_requests: Schema.Boolean,
                          full_name: Schema.NullOr(Schema.String),
                          default_notification_level: Schema.Number.check(Schema.isInt()),
                          membership_request_template: Schema.NullOr(Schema.String),
                          members_visibility_level: Schema.Number.check(Schema.isInt()),
                          can_see_members: Schema.Boolean,
                          can_admin_group: Schema.Boolean,
                          can_edit_group: Schema.optionalKey(Schema.Boolean),
                          publish_read_state: Schema.Boolean,
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'id',
                              'automatic',
                              'name',
                              'user_count',
                              'mentionable_level',
                              'messageable_level',
                              'visibility_level',
                              'primary_group',
                              'title',
                              'grant_trust_level',
                              'incoming_email',
                              'has_messages',
                              'flair_url',
                              'flair_bg_color',
                              'flair_color',
                              'bio_raw',
                              'bio_cooked',
                              'bio_excerpt',
                              'public_admission',
                              'public_exit',
                              'allow_membership_requests',
                              'full_name',
                              'default_notification_level',
                              'membership_request_template',
                              'members_visibility_level',
                              'can_see_members',
                              'can_admin_group',
                              'can_edit_group',
                              'publish_read_state',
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
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            group: Schema.StructWithRest(
              Schema.Struct({
                name: Schema.String,
                full_name: Schema.optionalKey(Schema.String),
                bio_raw: Schema.optionalKey(Schema.String.annotate({ description: 'About Group' })),
                usernames: Schema.optionalKey(
                  Schema.String.annotate({ description: 'comma,separated' }),
                ),
                owner_usernames: Schema.optionalKey(
                  Schema.String.annotate({ description: 'comma,separated' }),
                ),
                automatic_membership_email_domains: Schema.optionalKey(
                  Schema.String.annotate({ description: 'pipe|separated' }),
                ),
                visibility_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                primary_group: Schema.optionalKey(Schema.Boolean),
                flair_icon: Schema.optionalKey(Schema.String),
                flair_upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                flair_bg_color: Schema.optionalKey(Schema.String),
                public_admission: Schema.optionalKey(Schema.Boolean),
                public_exit: Schema.optionalKey(Schema.Boolean),
                default_notification_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                muted_category_ids: Schema.optionalKey(
                  Schema.Array(Schema.Number.check(Schema.isInt())),
                ),
                regular_category_ids: Schema.optionalKey(
                  Schema.Array(Schema.Number.check(Schema.isInt())),
                ),
                watching_category_ids: Schema.optionalKey(
                  Schema.Array(Schema.Number.check(Schema.isInt())),
                ),
                tracking_category_ids: Schema.optionalKey(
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
                    'name',
                    'full_name',
                    'bio_raw',
                    'usernames',
                    'owner_usernames',
                    'automatic_membership_email_domains',
                    'visibility_level',
                    'primary_group',
                    'flair_icon',
                    'flair_upload_id',
                    'flair_bg_color',
                    'public_admission',
                    'public_exit',
                    'default_notification_level',
                    'muted_category_ids',
                    'regular_category_ids',
                    'watching_category_ids',
                    'tracking_category_ids',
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      success: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['success'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.Number.check(Schema.isInt()),
                      username: Schema.String,
                      name: Schema.NullOr(Schema.String),
                      avatar_template: Schema.String,
                      active: Schema.Boolean,
                      admin: Schema.Boolean,
                      interactive_bot: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether the bot is interactive. Only present for\nbot users.',
                        }),
                      ),
                      moderator: Schema.Boolean,
                      last_seen_at: Schema.NullOr(Schema.String),
                      last_emailed_at: Schema.NullOr(Schema.String),
                      created_at: Schema.String,
                      last_seen_age: Schema.NullOr(Schema.Number),
                      last_emailed_age: Schema.NullOr(Schema.Number),
                      created_at_age: Schema.NullOr(Schema.Number),
                      trust_level: Schema.Number.check(Schema.isInt()),
                      manual_locked_trust_level: Schema.NullOr(Schema.String),
                      title: Schema.NullOr(Schema.String),
                      time_read: Schema.Number.check(Schema.isInt()),
                      staged: Schema.Boolean,
                      days_visited: Schema.Number.check(Schema.isInt()),
                      posts_read_count: Schema.Number.check(Schema.isInt()),
                      topics_entered: Schema.Number.check(Schema.isInt()),
                      post_count: Schema.Number.check(Schema.isInt()),
                      associated_accounts: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                      can_send_activation_email: Schema.Boolean,
                      can_activate: Schema.Boolean,
                      can_deactivate: Schema.Boolean,
                      can_change_trust_level: Schema.optionalKey(Schema.Boolean),
                      ip_address: Schema.String,
                      registration_ip_address: Schema.NullOr(Schema.String),
                      can_grant_admin: Schema.Boolean,
                      can_revoke_admin: Schema.Boolean,
                      can_grant_moderation: Schema.Boolean,
                      can_revoke_moderation: Schema.Boolean,
                      can_impersonate: Schema.Boolean,
                      like_count: Schema.Number.check(Schema.isInt()),
                      like_given_count: Schema.Number.check(Schema.isInt()),
                      topic_count: Schema.Number.check(Schema.isInt()),
                      flags_given_count: Schema.Number.check(Schema.isInt()),
                      flags_received_count: Schema.Number.check(Schema.isInt()),
                      private_topics_count: Schema.Number.check(Schema.isInt()),
                      can_delete_all_posts: Schema.Boolean,
                      can_be_deleted: Schema.optionalKey(Schema.Boolean),
                      can_be_anonymized: Schema.Boolean,
                      can_be_merged: Schema.Boolean,
                      full_suspend_reason: Schema.NullOr(Schema.String),
                      latest_export: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
                      full_silence_reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      silence_reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      post_edits_count: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())),
                      ),
                      primary_group_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                      badge_count: Schema.Number.check(Schema.isInt()),
                      warnings_received_count: Schema.Number.check(Schema.isInt()),
                      bounce_score: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                      reset_bounce_score_after: Schema.NullOr(Schema.String),
                      can_view_action_logs: Schema.Boolean,
                      can_disable_second_factor: Schema.Boolean,
                      can_delete_sso_record: Schema.Boolean,
                      api_key_count: Schema.Number.check(Schema.isInt()),
                      similar_users_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      single_sign_on_record: Schema.NullOr(Schema.String),
                      approved_by: Schema.NullOr(
                        Schema.StructWithRest(
                          Schema.Struct({
                            id: Schema.Number.check(Schema.isInt()),
                            username: Schema.String,
                            name: Schema.String,
                            avatar_template: Schema.String,
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['id', 'username', 'name', 'avatar_template'].includes(key),
                            ),
                          ),
                        ),
                      ),
                      suspended_by: Schema.NullOr(Schema.String),
                      silenced_by: Schema.NullOr(Schema.String),
                      penalty_counts: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            silenced: Schema.Number.check(Schema.isInt()),
                            suspended: Schema.Number.check(Schema.isInt()),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['silenced', 'suspended'].includes(key),
                            ),
                          ),
                        ),
                      ),
                      next_penalty: Schema.optionalKey(Schema.String),
                      tl3_requirements: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            time_period: Schema.Number.check(Schema.isInt()),
                            requirements_met: Schema.Boolean,
                            requirements_lost: Schema.Boolean,
                            trust_level_locked: Schema.Boolean,
                            on_grace_period: Schema.Boolean,
                            days_visited: Schema.Number.check(Schema.isInt()),
                            min_days_visited: Schema.Number.check(Schema.isInt()),
                            num_topics_replied_to: Schema.Number.check(Schema.isInt()),
                            min_topics_replied_to: Schema.Number.check(Schema.isInt()),
                            topics_viewed: Schema.Number.check(Schema.isInt()),
                            min_topics_viewed: Schema.Number.check(Schema.isInt()),
                            posts_read: Schema.Number.check(Schema.isInt()),
                            min_posts_read: Schema.Number.check(Schema.isInt()),
                            topics_viewed_all_time: Schema.Number.check(Schema.isInt()),
                            min_topics_viewed_all_time: Schema.Number.check(Schema.isInt()),
                            posts_read_all_time: Schema.Number.check(Schema.isInt()),
                            min_posts_read_all_time: Schema.Number.check(Schema.isInt()),
                            num_flagged_posts: Schema.Number.check(Schema.isInt()),
                            max_flagged_posts: Schema.Number.check(Schema.isInt()),
                            num_flagged_by_users: Schema.Number.check(Schema.isInt()),
                            max_flagged_by_users: Schema.Number.check(Schema.isInt()),
                            num_likes_given: Schema.Number.check(Schema.isInt()),
                            min_likes_given: Schema.Number.check(Schema.isInt()),
                            num_likes_received: Schema.Number.check(Schema.isInt()),
                            min_likes_received: Schema.Number.check(Schema.isInt()),
                            num_likes_received_days: Schema.Number.check(Schema.isInt()),
                            min_likes_received_days: Schema.Number.check(Schema.isInt()),
                            num_likes_received_users: Schema.Number.check(Schema.isInt()),
                            min_likes_received_users: Schema.Number.check(Schema.isInt()),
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
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'time_period',
                                'requirements_met',
                                'requirements_lost',
                                'trust_level_locked',
                                'on_grace_period',
                                'days_visited',
                                'min_days_visited',
                                'num_topics_replied_to',
                                'min_topics_replied_to',
                                'topics_viewed',
                                'min_topics_viewed',
                                'posts_read',
                                'min_posts_read',
                                'topics_viewed_all_time',
                                'min_topics_viewed_all_time',
                                'posts_read_all_time',
                                'min_posts_read_all_time',
                                'num_flagged_posts',
                                'max_flagged_posts',
                                'num_flagged_by_users',
                                'max_flagged_by_users',
                                'num_likes_given',
                                'min_likes_given',
                                'num_likes_received',
                                'min_likes_received',
                                'num_likes_received_days',
                                'min_likes_received_days',
                                'num_likes_received_users',
                                'min_likes_received_users',
                                'penalty_counts',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      groups: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            id: Schema.Number.check(Schema.isInt()),
                            automatic: Schema.Boolean,
                            name: Schema.String,
                            display_name: Schema.String,
                            user_count: Schema.Number.check(Schema.isInt()),
                            mentionable_level: Schema.Number.check(Schema.isInt()),
                            messageable_level: Schema.Number.check(Schema.isInt()),
                            visibility_level: Schema.Number.check(Schema.isInt()),
                            primary_group: Schema.Boolean,
                            title: Schema.NullOr(Schema.String),
                            grant_trust_level: Schema.NullOr(Schema.String),
                            incoming_email: Schema.NullOr(Schema.String),
                            has_messages: Schema.Boolean,
                            flair_url: Schema.NullOr(Schema.String),
                            flair_bg_color: Schema.NullOr(Schema.String),
                            flair_color: Schema.NullOr(Schema.String),
                            flair_group_id: Schema.optionalKey(
                              Schema.NullOr(Schema.Number.check(Schema.isInt())),
                            ),
                            bio_raw: Schema.NullOr(Schema.String),
                            bio_cooked: Schema.NullOr(Schema.String),
                            bio_excerpt: Schema.NullOr(Schema.String),
                            public_admission: Schema.Boolean,
                            public_exit: Schema.Boolean,
                            allow_membership_requests: Schema.Boolean,
                            full_name: Schema.NullOr(Schema.String),
                            default_notification_level: Schema.Number.check(Schema.isInt()),
                            membership_request_template: Schema.NullOr(Schema.String),
                            members_visibility_level: Schema.Number.check(Schema.isInt()),
                            can_see_members: Schema.Boolean,
                            can_admin_group: Schema.Boolean,
                            publish_read_state: Schema.Boolean,
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'id',
                                'automatic',
                                'name',
                                'display_name',
                                'user_count',
                                'mentionable_level',
                                'messageable_level',
                                'visibility_level',
                                'primary_group',
                                'title',
                                'grant_trust_level',
                                'incoming_email',
                                'has_messages',
                                'flair_url',
                                'flair_bg_color',
                                'flair_color',
                                'flair_group_id',
                                'bio_raw',
                                'bio_cooked',
                                'bio_excerpt',
                                'public_admission',
                                'public_exit',
                                'allow_membership_requests',
                                'full_name',
                                'default_notification_level',
                                'membership_request_template',
                                'members_visibility_level',
                                'can_see_members',
                                'can_admin_group',
                                'publish_read_state',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      external_ids: Schema.Struct({}),
                      include_ip: Schema.Boolean,
                      upcoming_changes_stats: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              name: Schema.String,
                              humanized_name: Schema.String,
                              description: Schema.String,
                              enabled: Schema.Boolean,
                              specific_groups: Schema.Array(Schema.String),
                              reason: Schema.Literals([
                                'enabled_for_everyone',
                                'enabled_for_no_one',
                                'in_specific_groups',
                                'not_in_specific_groups',
                              ]),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'name',
                                  'humanized_name',
                                  'description',
                                  'enabled',
                                  'specific_groups',
                                  'reason',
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
                          'id',
                          'username',
                          'name',
                          'avatar_template',
                          'active',
                          'admin',
                          'interactive_bot',
                          'moderator',
                          'last_seen_at',
                          'last_emailed_at',
                          'created_at',
                          'last_seen_age',
                          'last_emailed_age',
                          'created_at_age',
                          'trust_level',
                          'manual_locked_trust_level',
                          'title',
                          'time_read',
                          'staged',
                          'days_visited',
                          'posts_read_count',
                          'topics_entered',
                          'post_count',
                          'associated_accounts',
                          'can_send_activation_email',
                          'can_activate',
                          'can_deactivate',
                          'can_change_trust_level',
                          'ip_address',
                          'registration_ip_address',
                          'can_grant_admin',
                          'can_revoke_admin',
                          'can_grant_moderation',
                          'can_revoke_moderation',
                          'can_impersonate',
                          'like_count',
                          'like_given_count',
                          'topic_count',
                          'flags_given_count',
                          'flags_received_count',
                          'private_topics_count',
                          'can_delete_all_posts',
                          'can_be_deleted',
                          'can_be_anonymized',
                          'can_be_merged',
                          'full_suspend_reason',
                          'latest_export',
                          'full_silence_reason',
                          'silence_reason',
                          'post_edits_count',
                          'primary_group_id',
                          'badge_count',
                          'warnings_received_count',
                          'bounce_score',
                          'reset_bounce_score_after',
                          'can_view_action_logs',
                          'can_disable_second_factor',
                          'can_delete_sso_record',
                          'api_key_count',
                          'similar_users_count',
                          'single_sign_on_record',
                          'approved_by',
                          'suspended_by',
                          'silenced_by',
                          'penalty_counts',
                          'next_penalty',
                          'tl3_requirements',
                          'groups',
                          'external_ids',
                          'include_ip',
                          'upcoming_changes_stats',
                        ].includes(key),
                      ),
                    ),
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
      Schema.toStandardSchemaV1(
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ deleted: Schema.Boolean }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['deleted'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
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
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            delete_posts: Schema.optionalKey(Schema.Boolean),
            block_email: Schema.optionalKey(Schema.Boolean),
            block_urls: Schema.optionalKey(Schema.Boolean),
            block_ip: Schema.optionalKey(Schema.Boolean),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['delete_posts', 'block_email', 'block_urls', 'block_ip'].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      success: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['success'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      success: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['success'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      suspension: Schema.StructWithRest(
                        Schema.Struct({
                          suspend_reason: Schema.String,
                          full_suspend_reason: Schema.String,
                          suspended_till: Schema.String,
                          suspended_at: Schema.String,
                          suspended_by: Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.Number.check(Schema.isInt()),
                              username: Schema.String,
                              name: Schema.String,
                              avatar_template: Schema.String,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['id', 'username', 'name', 'avatar_template'].includes(key),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'suspend_reason',
                              'full_suspend_reason',
                              'suspended_till',
                              'suspended_at',
                              'suspended_by',
                            ].includes(key),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['suspension'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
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
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            suspend_until: Schema.String.annotate({ jsonSchemaExamples: ['2121-02-22'] }),
            reason: Schema.String,
            message: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Will send an email with this message when present',
              }),
            ),
            post_action: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['delete'] }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['suspend_until', 'reason', 'message', 'post_action'].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      silence: Schema.StructWithRest(
                        Schema.Struct({
                          silenced: Schema.Boolean,
                          silence_reason: Schema.String,
                          full_silence_reason: Schema.String,
                          silenced_till: Schema.String,
                          silenced_at: Schema.String,
                          silenced_by: Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.Number.check(Schema.isInt()),
                              username: Schema.String,
                              name: Schema.String,
                              avatar_template: Schema.String,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['id', 'username', 'name', 'avatar_template'].includes(key),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'silenced',
                              'silence_reason',
                              'full_silence_reason',
                              'silenced_till',
                              'silenced_at',
                              'silenced_by',
                            ].includes(key),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['silence'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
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
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            silenced_till: Schema.String.annotate({
              jsonSchemaExamples: ['2022-06-01T08:00:00.000Z'],
            }),
            reason: Schema.String,
            message: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Will send an email with this message when present',
              }),
            ),
            post_action: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['delete'] }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['silenced_till', 'reason', 'message', 'post_action'].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({ success: Schema.String, username: Schema.String }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['success', 'username'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      success: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['success'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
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
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            target_username: Schema.String.annotate({
              description: 'Username of the user to merge into',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['target_username'].includes(key)),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      success: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['success'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.Number.check(Schema.isInt()),
                      username: Schema.String,
                      name: Schema.NullOr(Schema.String),
                      avatar_template: Schema.String,
                      email: Schema.optionalKey(Schema.String),
                      secondary_emails: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                      active: Schema.Boolean,
                      admin: Schema.Boolean,
                      moderator: Schema.Boolean,
                      last_seen_at: Schema.NullOr(Schema.String),
                      last_emailed_at: Schema.NullOr(Schema.String),
                      created_at: Schema.String,
                      last_seen_age: Schema.NullOr(Schema.Number),
                      last_emailed_age: Schema.NullOr(Schema.Number),
                      created_at_age: Schema.NullOr(Schema.Number),
                      trust_level: Schema.Number.check(Schema.isInt()),
                      manual_locked_trust_level: Schema.NullOr(Schema.String),
                      title: Schema.NullOr(Schema.String),
                      time_read: Schema.Number.check(Schema.isInt()),
                      staged: Schema.Boolean,
                      days_visited: Schema.Number.check(Schema.isInt()),
                      posts_read_count: Schema.Number.check(Schema.isInt()),
                      topics_entered: Schema.Number.check(Schema.isInt()),
                      post_count: Schema.Number.check(Schema.isInt()),
                    }),
                  ).check(Schema.isMinLength(1), Schema.isUnique()),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          stats: Schema.optionalKey(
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
          email: Schema.optionalKey(Schema.String),
          ip: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.Number.check(Schema.isInt()),
                      username: Schema.String,
                      name: Schema.NullOr(Schema.String),
                      avatar_template: Schema.String,
                      email: Schema.optionalKey(Schema.String),
                      secondary_emails: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                      active: Schema.Boolean,
                      admin: Schema.Boolean,
                      moderator: Schema.Boolean,
                      last_seen_at: Schema.NullOr(Schema.String),
                      last_emailed_at: Schema.NullOr(Schema.String),
                      created_at: Schema.String,
                      last_seen_age: Schema.NullOr(Schema.Number),
                      last_emailed_age: Schema.NullOr(Schema.Number),
                      created_at_age: Schema.NullOr(Schema.Number),
                      trust_level: Schema.Number.check(Schema.isInt()),
                      manual_locked_trust_level: Schema.NullOr(Schema.String),
                      title: Schema.NullOr(Schema.String),
                      time_read: Schema.Number.check(Schema.isInt()),
                      staged: Schema.Boolean,
                      days_visited: Schema.Number.check(Schema.isInt()),
                      posts_read_count: Schema.Number.check(Schema.isInt()),
                      topics_entered: Schema.Number.check(Schema.isInt()),
                      post_count: Schema.Number.check(Schema.isInt()),
                    }),
                  ).check(Schema.isMinLength(1), Schema.isUnique()),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flag: Schema.Literals(['active', 'new', 'staff', 'suspended', 'blocked', 'suspect']),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          stats: Schema.optionalKey(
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
          email: Schema.optionalKey(Schema.String),
          ip: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
