import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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
      operationId: 'listPosts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    latest_posts: Type.Optional(
                      Type.Array(
                        Type.Object({
                          actions_summary: Type.Optional(
                            Type.Array(
                              Type.Object({
                                can_act: Type.Optional(Type.Boolean()),
                                id: Type.Optional(Type.Integer()),
                              }),
                            ),
                          ),
                          admin: Type.Optional(Type.Boolean()),
                          avatar_template: Type.Optional(Type.String()),
                          can_delete: Type.Optional(Type.Boolean()),
                          can_edit: Type.Optional(Type.Boolean()),
                          can_recover: Type.Optional(Type.Boolean()),
                          can_view_edit_history: Type.Optional(Type.Boolean()),
                          can_wiki: Type.Optional(Type.Boolean()),
                          category_id: Type.Optional(Type.Integer()),
                          cooked: Type.Optional(Type.String()),
                          created_at: Type.Optional(Type.String()),
                          deleted_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          display_username: Type.Optional(Type.String()),
                          edit_reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          flair_bg_color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          flair_color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          flair_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          flair_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          hidden: Type.Optional(Type.Boolean()),
                          id: Type.Optional(Type.Integer()),
                          incoming_link_count: Type.Optional(Type.Integer()),
                          moderator: Type.Optional(Type.Boolean()),
                          name: Type.Optional(Type.String()),
                          post_number: Type.Optional(Type.Integer()),
                          post_type: Type.Optional(Type.Integer()),
                          primary_group_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          quote_count: Type.Optional(Type.Integer()),
                          raw: Type.Optional(Type.String()),
                          readers_count: Type.Optional(Type.Integer()),
                          reads: Type.Optional(Type.Integer()),
                          reply_count: Type.Optional(Type.Integer()),
                          reply_to_post_number: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          reviewable_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          reviewable_score_count: Type.Optional(Type.Integer()),
                          reviewable_score_pending_count: Type.Optional(Type.Integer()),
                          score: Type.Optional(Type.Number()),
                          staff: Type.Optional(Type.Boolean()),
                          topic_html_title: Type.Optional(Type.String()),
                          topic_id: Type.Optional(Type.Integer()),
                          topic_slug: Type.Optional(Type.String()),
                          topic_title: Type.Optional(Type.String()),
                          trust_level: Type.Optional(Type.Integer()),
                          updated_at: Type.Optional(Type.String()),
                          user_deleted: Type.Optional(Type.Boolean()),
                          user_id: Type.Optional(Type.Integer()),
                          user_title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          username: Type.Optional(Type.String()),
                          version: Type.Optional(Type.Integer()),
                          wiki: Type.Optional(Type.Boolean()),
                          yours: Type.Optional(Type.Boolean()),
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
    validator('query', toStandardSchemaV1(Type.Object({ before: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      actions_summary: Type.Array(
                        Type.Object(
                          { can_act: Type.Boolean(), id: Type.Integer() },
                          { additionalProperties: false },
                        ),
                      ),
                      admin: Type.Boolean(),
                      avatar_template: Type.String(),
                      bookmarked: Type.Boolean(),
                      can_delete: Type.Boolean(),
                      can_edit: Type.Boolean(),
                      can_recover: Type.Boolean(),
                      can_view_edit_history: Type.Boolean(),
                      can_wiki: Type.Boolean(),
                      cooked: Type.String(),
                      created_at: Type.String(),
                      deleted_at: Type.Union([Type.String(), Type.Null()]),
                      display_username: Type.Union([Type.String(), Type.Null()]),
                      draft_sequence: Type.Integer(),
                      edit_reason: Type.Union([Type.String(), Type.Null()]),
                      flair_bg_color: Type.Union([Type.String(), Type.Null()]),
                      flair_color: Type.Union([Type.String(), Type.Null()]),
                      flair_name: Type.Union([Type.String(), Type.Null()]),
                      flair_url: Type.Union([Type.String(), Type.Null()]),
                      hidden: Type.Boolean(),
                      id: Type.Integer(),
                      incoming_link_count: Type.Integer(),
                      mentioned_users: Type.Optional(Type.Array(Type.Any())),
                      moderator: Type.Boolean(),
                      name: Type.Union([Type.String(), Type.Null()]),
                      post_number: Type.Integer(),
                      post_type: Type.Integer(),
                      primary_group_name: Type.Union([Type.String(), Type.Null()]),
                      quote_count: Type.Integer(),
                      raw: Type.Optional(Type.String()),
                      readers_count: Type.Integer(),
                      reads: Type.Integer(),
                      reply_count: Type.Integer(),
                      reply_to_post_number: Type.Union([Type.String(), Type.Null()]),
                      reviewable_id: Type.Union([Type.String(), Type.Null()]),
                      reviewable_score_count: Type.Integer(),
                      reviewable_score_pending_count: Type.Integer(),
                      score: Type.Integer(),
                      staff: Type.Boolean(),
                      topic_id: Type.Integer(),
                      topic_slug: Type.String(),
                      trust_level: Type.Integer(),
                      updated_at: Type.String(),
                      user_deleted: Type.Boolean(),
                      user_id: Type.Integer(),
                      user_title: Type.Union([Type.String(), Type.Null()]),
                      username: Type.String(),
                      version: Type.Integer(),
                      wiki: Type.Boolean(),
                      yours: Type.Boolean(),
                    },
                    { additionalProperties: false },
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
      toStandardSchemaV1(
        Type.Object(
          {
            archetype: Type.Optional(
              Type.String({
                description: 'Required for new private message.',
                examples: ['private_message'],
              }),
            ),
            category: Type.Optional(
              Type.Integer({
                description:
                  'Optional if creating a new topic, and ignored if creating\na new post.',
              }),
            ),
            created_at: Type.Optional(Type.String()),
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
            raw: Type.String(),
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
            title: Type.Optional(
              Type.String({
                description: 'Required if creating a new topic or new private message.',
              }),
            ),
            topic_id: Type.Optional(
              Type.Integer({ description: 'Required if creating a new post.' }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
