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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      latest_posts: Type.Array(
                        Type.Object(
                          {
                            id: Type.Integer(),
                            name: Type.Union([Type.String(), Type.Null()]),
                            username: Type.String(),
                            avatar_template: Type.String(),
                            created_at: Type.String(),
                            cooked: Type.String(),
                            post_number: Type.Integer(),
                            post_type: Type.Integer(),
                            posts_count: Type.Integer(),
                            updated_at: Type.String(),
                            reply_count: Type.Integer(),
                            reply_to_post_number: Type.Union([Type.String(), Type.Null()]),
                            quote_count: Type.Integer(),
                            incoming_link_count: Type.Integer(),
                            reads: Type.Integer(),
                            readers_count: Type.Integer(),
                            score: Type.Number(),
                            yours: Type.Boolean(),
                            topic_id: Type.Integer(),
                            topic_slug: Type.String(),
                            topic_title: Type.String(),
                            topic_html_title: Type.String(),
                            category_id: Type.Integer(),
                            display_username: Type.Union([Type.String(), Type.Null()]),
                            primary_group_name: Type.Union([Type.String(), Type.Null()]),
                            flair_name: Type.Union([Type.String(), Type.Null()]),
                            flair_url: Type.Union([Type.String(), Type.Null()]),
                            flair_bg_color: Type.Union([Type.String(), Type.Null()]),
                            flair_color: Type.Union([Type.String(), Type.Null()]),
                            flair_group_id: Type.Union([Type.String(), Type.Null()]),
                            badges_granted: Type.Array(Type.Any()),
                            version: Type.Integer(),
                            can_edit: Type.Boolean(),
                            can_delete: Type.Boolean(),
                            can_recover: Type.Boolean(),
                            can_see_hidden_post: Type.Boolean(),
                            can_wiki: Type.Boolean(),
                            user_title: Type.Union([Type.String(), Type.Null()]),
                            bookmarked: Type.Boolean(),
                            raw: Type.String(),
                            actions_summary: Type.Array(
                              Type.Object(
                                { id: Type.Integer(), can_act: Type.Boolean() },
                                { additionalProperties: false },
                              ),
                            ),
                            moderator: Type.Boolean(),
                            admin: Type.Boolean(),
                            staff: Type.Boolean(),
                            user_id: Type.Integer(),
                            hidden: Type.Boolean(),
                            trust_level: Type.Integer(),
                            deleted_at: Type.Union([Type.String(), Type.Null()]),
                            user_deleted: Type.Boolean(),
                            edit_reason: Type.Union([Type.String(), Type.Null()]),
                            can_view_edit_history: Type.Boolean(),
                            wiki: Type.Boolean(),
                            excerpt: Type.String(),
                            truncated: Type.Boolean(),
                            reviewable_id: Type.Union([Type.String(), Type.Null()]),
                            reviewable_score_count: Type.Integer(),
                            reviewable_score_pending_count: Type.Integer(),
                            post_url: Type.String(),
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
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          before: Type.Optional(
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.Integer(),
                      name: Type.Union([Type.String(), Type.Null()]),
                      username: Type.String(),
                      avatar_template: Type.String(),
                      created_at: Type.String(),
                      raw: Type.Optional(Type.String()),
                      cooked: Type.String(),
                      post_number: Type.Integer(),
                      post_type: Type.Integer(),
                      posts_count: Type.Integer(),
                      updated_at: Type.String(),
                      reply_count: Type.Integer(),
                      reply_to_post_number: Type.Union([Type.String(), Type.Null()]),
                      quote_count: Type.Integer(),
                      incoming_link_count: Type.Integer(),
                      reads: Type.Integer(),
                      readers_count: Type.Integer(),
                      score: Type.Number(),
                      yours: Type.Boolean(),
                      topic_id: Type.Integer(),
                      topic_slug: Type.String(),
                      display_username: Type.Union([Type.String(), Type.Null()]),
                      primary_group_name: Type.Union([Type.String(), Type.Null()]),
                      flair_name: Type.Union([Type.String(), Type.Null()]),
                      flair_url: Type.Union([Type.String(), Type.Null()]),
                      flair_bg_color: Type.Union([Type.String(), Type.Null()]),
                      flair_color: Type.Union([Type.String(), Type.Null()]),
                      flair_group_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                      badges_granted: Type.Optional(Type.Array(Type.Any())),
                      version: Type.Integer(),
                      can_edit: Type.Boolean(),
                      can_delete: Type.Boolean(),
                      can_recover: Type.Boolean(),
                      can_see_hidden_post: Type.Optional(Type.Boolean()),
                      can_wiki: Type.Boolean(),
                      user_title: Type.Union([Type.String(), Type.Null()]),
                      bookmarked: Type.Boolean(),
                      actions_summary: Type.Array(
                        Type.Object(
                          { id: Type.Integer(), can_act: Type.Boolean() },
                          { additionalProperties: false },
                        ),
                      ),
                      moderator: Type.Boolean(),
                      admin: Type.Boolean(),
                      staff: Type.Boolean(),
                      user_id: Type.Integer(),
                      draft_sequence: Type.Integer(),
                      hidden: Type.Boolean(),
                      trust_level: Type.Integer(),
                      deleted_at: Type.Union([Type.String(), Type.Null()]),
                      user_deleted: Type.Boolean(),
                      edit_reason: Type.Union([Type.String(), Type.Null()]),
                      can_view_edit_history: Type.Boolean(),
                      wiki: Type.Boolean(),
                      reviewable_id: Type.Union([Type.Integer(), Type.Null()]),
                      reviewable_score_count: Type.Integer(),
                      reviewable_score_pending_count: Type.Integer(),
                      post_url: Type.String(),
                      post_localizations: Type.Optional(Type.Array(Type.Any())),
                      mentioned_users: Type.Optional(Type.Array(Type.Any())),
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
            title: Type.Optional(
              Type.String({
                description: 'Required if creating a new topic or new private message.',
              }),
            ),
            raw: Type.String(),
            topic_id: Type.Optional(
              Type.Integer({ description: 'Required if creating a new post.' }),
            ),
            category: Type.Optional(
              Type.Integer({
                description:
                  'Optional if creating a new topic, and ignored if creating\na new post.',
              }),
            ),
            target_recipients: Type.Optional(
              Type.String({
                description: 'Required for private message, comma separated.',
                examples: ['blake,sam'],
              }),
            ),
            target_usernames: Type.Optional(
              Type.String({
                description: 'Deprecated. Use target_recipients instead.',
                deprecated: true,
              }),
            ),
            archetype: Type.Optional(
              Type.String({
                description: 'Required for new private message.',
                examples: ['private_message'],
              }),
            ),
            created_at: Type.Optional(Type.String()),
            reply_to_post_number: Type.Optional(
              Type.Integer({
                description: 'Optional, the post number to reply to inside a topic.',
              }),
            ),
            embed_url: Type.Optional(
              Type.String({
                description:
                  'Provide a URL from a remote system to associate a forum\ntopic with that URL, typically for using Discourse as a comments\nsystem for an external blog.',
              }),
            ),
            external_id: Type.Optional(
              Type.String({
                description:
                  'Provide an external_id from a remote system to associate\na forum topic with that id.',
              }),
            ),
            auto_track: Type.Optional(
              Type.Boolean({
                description:
                  'If false, the user will not track the topic. By default,\nthe user will track the topic.',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
