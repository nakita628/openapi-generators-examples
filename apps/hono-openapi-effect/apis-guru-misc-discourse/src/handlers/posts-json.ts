import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const postsJsonHandler = new Hono()
  .get(
    '/posts.json',
    describeRoute({
      operationId: 'listPosts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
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
                          incoming_link_count: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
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
                          reviewable_score_count: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          reviewable_score_pending_count: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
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
              ),
            },
          },
          description: 'latest posts',
        },
      },
      summary: 'List latest posts across topics',
      tags: ['Posts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ before: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/posts.json',
    describeRoute({
      operationId: 'createTopicPostPM',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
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
              ),
            },
          },
          description: 'post created',
        },
      },
      summary: 'Creates a new topic, a new post, or a private message',
      tags: ['Posts', 'Topics', 'Private Messages'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
                description:
                  'Optional if creating a new topic, and ignored if creating\na new post.',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
