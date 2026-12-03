import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const postsJsonHandler = new Hono()
  .get(
    '/posts.json',
    describeRoute({
      summary: 'List latest posts across topics',
      tags: ['Posts'],
      operationId: 'listPosts',
      responses: {
        '200': {
          description: 'latest posts',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      latest_posts: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            id: Schema.Number.check(Schema.isInt()),
                            name: Schema.NullOr(Schema.String),
                            username: Schema.String,
                            avatar_template: Schema.String,
                            created_at: Schema.String,
                            cooked: Schema.String,
                            post_number: Schema.Number.check(Schema.isInt()),
                            post_type: Schema.Number.check(Schema.isInt()),
                            posts_count: Schema.Number.check(Schema.isInt()),
                            updated_at: Schema.String,
                            reply_count: Schema.Number.check(Schema.isInt()),
                            reply_to_post_number: Schema.NullOr(Schema.String),
                            quote_count: Schema.Number.check(Schema.isInt()),
                            incoming_link_count: Schema.Number.check(Schema.isInt()),
                            reads: Schema.Number.check(Schema.isInt()),
                            readers_count: Schema.Number.check(Schema.isInt()),
                            score: Schema.Number,
                            yours: Schema.Boolean,
                            topic_id: Schema.Number.check(Schema.isInt()),
                            topic_slug: Schema.String,
                            topic_title: Schema.String,
                            topic_html_title: Schema.String,
                            category_id: Schema.Number.check(Schema.isInt()),
                            display_username: Schema.NullOr(Schema.String),
                            primary_group_name: Schema.NullOr(Schema.String),
                            flair_name: Schema.NullOr(Schema.String),
                            flair_url: Schema.NullOr(Schema.String),
                            flair_bg_color: Schema.NullOr(Schema.String),
                            flair_color: Schema.NullOr(Schema.String),
                            flair_group_id: Schema.NullOr(Schema.String),
                            badges_granted: Schema.Array(Schema.Unknown),
                            version: Schema.Number.check(Schema.isInt()),
                            can_edit: Schema.Boolean,
                            can_delete: Schema.Boolean,
                            can_recover: Schema.Boolean,
                            can_see_hidden_post: Schema.Boolean,
                            can_wiki: Schema.Boolean,
                            user_title: Schema.NullOr(Schema.String),
                            bookmarked: Schema.Boolean,
                            raw: Schema.String,
                            actions_summary: Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.Number.check(Schema.isInt()),
                                  can_act: Schema.Boolean,
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['id', 'can_act'].includes(key),
                                  ),
                                ),
                              ),
                            ),
                            moderator: Schema.Boolean,
                            admin: Schema.Boolean,
                            staff: Schema.Boolean,
                            user_id: Schema.Number.check(Schema.isInt()),
                            hidden: Schema.Boolean,
                            trust_level: Schema.Number.check(Schema.isInt()),
                            deleted_at: Schema.NullOr(Schema.String),
                            user_deleted: Schema.Boolean,
                            edit_reason: Schema.NullOr(Schema.String),
                            can_view_edit_history: Schema.Boolean,
                            wiki: Schema.Boolean,
                            excerpt: Schema.String,
                            truncated: Schema.Boolean,
                            reviewable_id: Schema.NullOr(Schema.String),
                            reviewable_score_count: Schema.Number.check(Schema.isInt()),
                            reviewable_score_pending_count: Schema.Number.check(Schema.isInt()),
                            post_url: Schema.String,
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'id',
                                'name',
                                'username',
                                'avatar_template',
                                'created_at',
                                'cooked',
                                'post_number',
                                'post_type',
                                'posts_count',
                                'updated_at',
                                'reply_count',
                                'reply_to_post_number',
                                'quote_count',
                                'incoming_link_count',
                                'reads',
                                'readers_count',
                                'score',
                                'yours',
                                'topic_id',
                                'topic_slug',
                                'topic_title',
                                'topic_html_title',
                                'category_id',
                                'display_username',
                                'primary_group_name',
                                'flair_name',
                                'flair_url',
                                'flair_bg_color',
                                'flair_color',
                                'flair_group_id',
                                'badges_granted',
                                'version',
                                'can_edit',
                                'can_delete',
                                'can_recover',
                                'can_see_hidden_post',
                                'can_wiki',
                                'user_title',
                                'bookmarked',
                                'raw',
                                'actions_summary',
                                'moderator',
                                'admin',
                                'staff',
                                'user_id',
                                'hidden',
                                'trust_level',
                                'deleted_at',
                                'user_deleted',
                                'edit_reason',
                                'can_view_edit_history',
                                'wiki',
                                'excerpt',
                                'truncated',
                                'reviewable_id',
                                'reviewable_score_count',
                                'reviewable_score_pending_count',
                                'post_url',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['latest_posts'].includes(key)),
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          before: Schema.optionalKey(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/posts.json',
    describeRoute({
      summary: 'Creates a new topic, a new post, or a private message',
      tags: ['Posts', 'Topics', 'Private Messages'],
      operationId: 'createTopicPostPM',
      responses: {
        '200': {
          description: 'post created',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.Number.check(Schema.isInt()),
                      name: Schema.NullOr(Schema.String),
                      username: Schema.String,
                      avatar_template: Schema.String,
                      created_at: Schema.String,
                      raw: Schema.optionalKey(Schema.String),
                      cooked: Schema.String,
                      post_number: Schema.Number.check(Schema.isInt()),
                      post_type: Schema.Number.check(Schema.isInt()),
                      posts_count: Schema.Number.check(Schema.isInt()),
                      updated_at: Schema.String,
                      reply_count: Schema.Number.check(Schema.isInt()),
                      reply_to_post_number: Schema.NullOr(Schema.String),
                      quote_count: Schema.Number.check(Schema.isInt()),
                      incoming_link_count: Schema.Number.check(Schema.isInt()),
                      reads: Schema.Number.check(Schema.isInt()),
                      readers_count: Schema.Number.check(Schema.isInt()),
                      score: Schema.Number,
                      yours: Schema.Boolean,
                      topic_id: Schema.Number.check(Schema.isInt()),
                      topic_slug: Schema.String,
                      display_username: Schema.NullOr(Schema.String),
                      primary_group_name: Schema.NullOr(Schema.String),
                      flair_name: Schema.NullOr(Schema.String),
                      flair_url: Schema.NullOr(Schema.String),
                      flair_bg_color: Schema.NullOr(Schema.String),
                      flair_color: Schema.NullOr(Schema.String),
                      flair_group_id: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())),
                      ),
                      badges_granted: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                      version: Schema.Number.check(Schema.isInt()),
                      can_edit: Schema.Boolean,
                      can_delete: Schema.Boolean,
                      can_recover: Schema.Boolean,
                      can_see_hidden_post: Schema.optionalKey(Schema.Boolean),
                      can_wiki: Schema.Boolean,
                      user_title: Schema.NullOr(Schema.String),
                      bookmarked: Schema.Boolean,
                      actions_summary: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            id: Schema.Number.check(Schema.isInt()),
                            can_act: Schema.Boolean,
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['id', 'can_act'].includes(key)),
                          ),
                        ),
                      ),
                      moderator: Schema.Boolean,
                      admin: Schema.Boolean,
                      staff: Schema.Boolean,
                      user_id: Schema.Number.check(Schema.isInt()),
                      draft_sequence: Schema.Number.check(Schema.isInt()),
                      hidden: Schema.Boolean,
                      trust_level: Schema.Number.check(Schema.isInt()),
                      deleted_at: Schema.NullOr(Schema.String),
                      user_deleted: Schema.Boolean,
                      edit_reason: Schema.NullOr(Schema.String),
                      can_view_edit_history: Schema.Boolean,
                      wiki: Schema.Boolean,
                      reviewable_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                      reviewable_score_count: Schema.Number.check(Schema.isInt()),
                      reviewable_score_pending_count: Schema.Number.check(Schema.isInt()),
                      post_url: Schema.String,
                      post_localizations: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                      mentioned_users: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'id',
                          'name',
                          'username',
                          'avatar_template',
                          'created_at',
                          'raw',
                          'cooked',
                          'post_number',
                          'post_type',
                          'posts_count',
                          'updated_at',
                          'reply_count',
                          'reply_to_post_number',
                          'quote_count',
                          'incoming_link_count',
                          'reads',
                          'readers_count',
                          'score',
                          'yours',
                          'topic_id',
                          'topic_slug',
                          'display_username',
                          'primary_group_name',
                          'flair_name',
                          'flair_url',
                          'flair_bg_color',
                          'flair_color',
                          'flair_group_id',
                          'badges_granted',
                          'version',
                          'can_edit',
                          'can_delete',
                          'can_recover',
                          'can_see_hidden_post',
                          'can_wiki',
                          'user_title',
                          'bookmarked',
                          'actions_summary',
                          'moderator',
                          'admin',
                          'staff',
                          'user_id',
                          'draft_sequence',
                          'hidden',
                          'trust_level',
                          'deleted_at',
                          'user_deleted',
                          'edit_reason',
                          'can_view_edit_history',
                          'wiki',
                          'reviewable_id',
                          'reviewable_score_count',
                          'reviewable_score_pending_count',
                          'post_url',
                          'post_localizations',
                          'mentioned_users',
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
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            title: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Required if creating a new topic or new private message.',
              }),
            ),
            raw: Schema.String,
            topic_id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Required if creating a new post.',
              }),
            ),
            category: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Optional if creating a new topic, and ignored if creating\na new post.',
              }),
            ),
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
            archetype: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Required for new private message.',
                jsonSchemaExamples: ['private_message'],
              }),
            ),
            created_at: Schema.optionalKey(Schema.String),
            reply_to_post_number: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Optional, the post number to reply to inside a topic.',
              }),
            ),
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
            auto_track: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If false, the user will not track the topic. By default,\nthe user will track the topic.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'title',
                'raw',
                'topic_id',
                'category',
                'target_recipients',
                'target_usernames',
                'archetype',
                'created_at',
                'reply_to_post_number',
                'embed_url',
                'external_id',
                'auto_track',
              ].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
