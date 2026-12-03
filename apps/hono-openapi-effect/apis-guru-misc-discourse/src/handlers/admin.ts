import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      filename: Schema.String,
                      last_modified: Schema.String,
                      size: Schema.Number.check(Schema.isInt()),
                    }),
                  ).check(Schema.isMinLength(1), Schema.isUnique()),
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
          description: 'success response',
        },
      },
      summary: 'Create backup',
      tags: ['Backups'],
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
      operationId: 'downloadBackup',
      responses: { '200': { description: 'success response' } },
      summary: 'Download backup',
      tags: ['Backups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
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
                Schema.toStandardSchemaV1(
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
                            Object.keys(input).every((key) =>
                              ['id', 'name', 'sort_order'].includes(key),
                            ),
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
                Schema.toStandardSchemaV1(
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
                            Object.keys(input).every((key) =>
                              ['id', 'name', 'sort_order'].includes(key),
                            ),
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
      Schema.toStandardSchemaV1(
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
                Schema.toStandardSchemaV1(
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
                            Object.keys(input).every((key) =>
                              ['id', 'name', 'sort_order'].includes(key),
                            ),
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
      operationId: 'createGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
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
      Schema.toStandardSchemaV1(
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
          description: 'response',
        },
      },
      summary: 'Delete a group',
      tags: ['Groups'],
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
    '/admin/users/list/:flag.json',
    describeRoute({
      operationId: 'adminListUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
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
                Schema.toStandardSchemaV1(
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
                            Object.keys(input).every((key) =>
                              ['silenced', 'suspended'].includes(key),
                            ),
                          ),
                        ),
                      ),
                      post_count: Schema.Number.check(Schema.isInt()),
                      post_edits_count: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())),
                      ),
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
      operationId: 'deleteUser',
      responses: {
        '200': {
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
          description: 'response',
        },
      },
      summary: 'Delete a user',
      tags: ['Users', 'Admin'],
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
          description: 'response',
        },
      },
      summary: 'Anonymize a user',
      tags: ['Users', 'Admin'],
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
    '/admin/users/:id/log_out.json',
    describeRoute({
      operationId: 'logOutUser',
      responses: {
        '200': {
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
          description: 'response',
        },
      },
      summary: 'Log a user out',
      tags: ['Users', 'Admin'],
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
    '/admin/users/:id/silence.json',
    describeRoute({
      operationId: 'silenceUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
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
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['silence'].includes(key)),
                    ),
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
            message: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Will send an email with this message when present',
              }),
            ),
            post_action: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['delete'] }),
            ),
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
                Schema.toStandardSchemaV1(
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
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['suspension'].includes(key)),
                    ),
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
            message: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Will send an email with this message when present',
              }),
            ),
            post_action: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['delete'] }),
            ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
