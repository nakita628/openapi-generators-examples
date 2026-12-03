import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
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
                          watching_first_post_tags: Schema.optionalKey(
                            Schema.Array(Schema.Unknown),
                          ),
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
              ),
            },
          },
          description: 'success response',
        },
      },
      summary: 'Get a group',
      tags: ['Groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['OK'] }),
                    ),
                  }),
                ),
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
  .get(
    '/groups/:id/members.json',
    describeRoute({
      operationId: 'listGroupMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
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
                          Object.keys(input).every((key) =>
                            ['limit', 'offset', 'total'].includes(key),
                          ),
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
                      Object.keys(input).every((key) =>
                        ['members', 'meta', 'owners'].includes(key),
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
      summary: 'List group members',
      tags: ['Groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      emails: Schema.Array(Schema.Unknown),
                      success: Schema.String,
                      usernames: Schema.Array(Schema.Unknown),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['emails', 'success', 'usernames'].includes(key),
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
      summary: 'Add group members',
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['usernames'].includes(key)),
          ),
        ),
      ),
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
                Schema.toStandardSchemaV1(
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
            usernames: Schema.optionalKey(
              Schema.String.annotate({
                description: 'comma separated list',
                jsonSchemaExamples: ['username1,username2'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['usernames'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
