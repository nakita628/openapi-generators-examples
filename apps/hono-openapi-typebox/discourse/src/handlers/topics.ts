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

export const topicsHandler = new Hono()
  .get(
    '/topics/private-messages/:username.json',
    describeRoute({
      summary: 'Get a list of private messages for a user',
      tags: ['Private Messages'],
      operationId: 'listUserPrivateMessages',
      responses: {
        '200': {
          description: 'private messages',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    users: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          username: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          avatar_template: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    primary_groups: Type.Optional(Type.Array(Type.Any())),
                    topic_list: Type.Optional(
                      Type.Object({
                        can_create_topic: Type.Optional(Type.Boolean()),
                        draft: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        draft_key: Type.Optional(Type.String()),
                        draft_sequence: Type.Optional(Type.Integer()),
                        per_page: Type.Optional(Type.Integer()),
                        topics: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Integer()),
                              title: Type.Optional(Type.String()),
                              fancy_title: Type.Optional(Type.String()),
                              slug: Type.Optional(Type.String()),
                              posts_count: Type.Optional(Type.Integer()),
                              reply_count: Type.Optional(Type.Integer()),
                              highest_post_number: Type.Optional(Type.Integer()),
                              image_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              created_at: Type.Optional(Type.String()),
                              last_posted_at: Type.Optional(Type.String()),
                              bumped: Type.Optional(Type.Boolean()),
                              bumped_at: Type.Optional(Type.String()),
                              archetype: Type.Optional(Type.String()),
                              unseen: Type.Optional(Type.Boolean()),
                              last_read_post_number: Type.Optional(Type.Integer()),
                              unread_posts: Type.Optional(Type.Integer()),
                              pinned: Type.Optional(Type.Boolean()),
                              unpinned: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              visible: Type.Optional(Type.Boolean()),
                              closed: Type.Optional(Type.Boolean()),
                              archived: Type.Optional(Type.Boolean()),
                              notification_level: Type.Optional(Type.Integer()),
                              bookmarked: Type.Optional(Type.Boolean()),
                              liked: Type.Optional(Type.Boolean()),
                              views: Type.Optional(Type.Integer()),
                              like_count: Type.Optional(Type.Integer()),
                              has_summary: Type.Optional(Type.Boolean()),
                              last_poster_username: Type.Optional(Type.String()),
                              category_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              pinned_globally: Type.Optional(Type.Boolean()),
                              featured_link: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              allowed_user_count: Type.Optional(Type.Integer()),
                              posters: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    extras: Type.Optional(Type.String()),
                                    description: Type.Optional(Type.String()),
                                    user_id: Type.Optional(Type.Integer()),
                                    primary_group_id: Type.Optional(
                                      Type.Union([Type.Integer(), Type.Null()]),
                                    ),
                                  }),
                                ),
                              ),
                              participants: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    extras: Type.Optional(Type.String()),
                                    description: Type.Optional(
                                      Type.Union([Type.String(), Type.Null()]),
                                    ),
                                    user_id: Type.Optional(Type.Integer()),
                                    primary_group_id: Type.Optional(
                                      Type.Union([Type.Integer(), Type.Null()]),
                                    ),
                                  }),
                                ),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/topics/private-messages-sent/:username.json',
    describeRoute({
      summary: 'Get a list of private messages sent for a user',
      tags: ['Private Messages'],
      operationId: 'getUserSentPrivateMessages',
      responses: {
        '200': {
          description: 'private messages',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    users: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          username: Type.Optional(Type.String()),
                          name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          avatar_template: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    primary_groups: Type.Optional(Type.Array(Type.Any())),
                    topic_list: Type.Optional(
                      Type.Object({
                        can_create_topic: Type.Optional(Type.Boolean()),
                        draft: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        draft_key: Type.Optional(Type.String()),
                        draft_sequence: Type.Optional(Type.Integer()),
                        per_page: Type.Optional(Type.Integer()),
                        topics: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Integer()),
                              title: Type.Optional(Type.String()),
                              fancy_title: Type.Optional(Type.String()),
                              slug: Type.Optional(Type.String()),
                              posts_count: Type.Optional(Type.Integer()),
                              reply_count: Type.Optional(Type.Integer()),
                              highest_post_number: Type.Optional(Type.Integer()),
                              image_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              created_at: Type.Optional(Type.String()),
                              last_posted_at: Type.Optional(Type.String()),
                              bumped: Type.Optional(Type.Boolean()),
                              bumped_at: Type.Optional(Type.String()),
                              archetype: Type.Optional(Type.String()),
                              unseen: Type.Optional(Type.Boolean()),
                              last_read_post_number: Type.Optional(Type.Integer()),
                              unread_posts: Type.Optional(Type.Integer()),
                              pinned: Type.Optional(Type.Boolean()),
                              unpinned: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              visible: Type.Optional(Type.Boolean()),
                              closed: Type.Optional(Type.Boolean()),
                              archived: Type.Optional(Type.Boolean()),
                              notification_level: Type.Optional(Type.Integer()),
                              bookmarked: Type.Optional(Type.Boolean()),
                              liked: Type.Optional(Type.Boolean()),
                              views: Type.Optional(Type.Integer()),
                              like_count: Type.Optional(Type.Integer()),
                              has_summary: Type.Optional(Type.Boolean()),
                              last_poster_username: Type.Optional(Type.String()),
                              category_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              pinned_globally: Type.Optional(Type.Boolean()),
                              featured_link: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              allowed_user_count: Type.Optional(Type.Integer()),
                              posters: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    extras: Type.Optional(Type.String()),
                                    description: Type.Optional(Type.String()),
                                    user_id: Type.Optional(Type.Integer()),
                                    primary_group_id: Type.Optional(
                                      Type.Union([Type.Integer(), Type.Null()]),
                                    ),
                                  }),
                                ),
                              ),
                              participants: Type.Optional(Type.Array(Type.Any())),
                            }),
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
