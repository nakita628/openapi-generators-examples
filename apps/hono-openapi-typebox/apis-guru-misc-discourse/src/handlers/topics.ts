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
    '/topics/private-messages-sent/:username.json',
    describeRoute({
      operationId: 'getUserSentPrivateMessages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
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
                              allowed_user_count: Type.Optional(Type.Integer()),
                              archetype: Type.Optional(Type.String()),
                              archived: Type.Optional(Type.Boolean()),
                              bookmarked: Type.Optional(Type.Boolean()),
                              bumped: Type.Optional(Type.Boolean()),
                              bumped_at: Type.Optional(Type.String()),
                              category_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              closed: Type.Optional(Type.Boolean()),
                              created_at: Type.Optional(Type.String()),
                              fancy_title: Type.Optional(Type.String()),
                              featured_link: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              has_summary: Type.Optional(Type.Boolean()),
                              highest_post_number: Type.Optional(Type.Integer()),
                              id: Type.Optional(Type.Integer()),
                              image_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              last_posted_at: Type.Optional(Type.String()),
                              last_poster_username: Type.Optional(Type.String()),
                              last_read_post_number: Type.Optional(Type.Integer()),
                              like_count: Type.Optional(Type.Integer()),
                              liked: Type.Optional(Type.Boolean()),
                              notification_level: Type.Optional(Type.Integer()),
                              participants: Type.Optional(Type.Array(Type.Any())),
                              pinned: Type.Optional(Type.Boolean()),
                              pinned_globally: Type.Optional(Type.Boolean()),
                              posters: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    description: Type.Optional(Type.String()),
                                    extras: Type.Optional(Type.String()),
                                    primary_group_id: Type.Optional(
                                      Type.Union([Type.String(), Type.Null()]),
                                    ),
                                    user_id: Type.Optional(Type.Integer()),
                                  }),
                                ),
                              ),
                              posts_count: Type.Optional(Type.Integer()),
                              reply_count: Type.Optional(Type.Integer()),
                              slug: Type.Optional(Type.String()),
                              title: Type.Optional(Type.String()),
                              unpinned: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              unread_posts: Type.Optional(Type.Integer()),
                              unseen: Type.Optional(Type.Boolean()),
                              views: Type.Optional(Type.Integer()),
                              visible: Type.Optional(Type.Boolean()),
                            }),
                          ),
                        ),
                      }),
                    ),
                    users: Type.Optional(
                      Type.Array(
                        Type.Object({
                          avatar_template: Type.Optional(Type.String()),
                          id: Type.Optional(Type.Integer()),
                          name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          username: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'private messages',
        },
      },
      summary: 'Get a list of private messages sent for a user',
      tags: ['Private Messages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/topics/private-messages/:username.json',
    describeRoute({
      operationId: 'listUserPrivateMessages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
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
                              allowed_user_count: Type.Optional(Type.Integer()),
                              archetype: Type.Optional(Type.String()),
                              archived: Type.Optional(Type.Boolean()),
                              bookmarked: Type.Optional(Type.Boolean()),
                              bumped: Type.Optional(Type.Boolean()),
                              bumped_at: Type.Optional(Type.String()),
                              category_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              closed: Type.Optional(Type.Boolean()),
                              created_at: Type.Optional(Type.String()),
                              fancy_title: Type.Optional(Type.String()),
                              featured_link: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              has_summary: Type.Optional(Type.Boolean()),
                              highest_post_number: Type.Optional(Type.Integer()),
                              id: Type.Optional(Type.Integer()),
                              image_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              last_posted_at: Type.Optional(Type.String()),
                              last_poster_username: Type.Optional(Type.String()),
                              last_read_post_number: Type.Optional(Type.Integer()),
                              like_count: Type.Optional(Type.Integer()),
                              liked: Type.Optional(Type.Boolean()),
                              notification_level: Type.Optional(Type.Integer()),
                              participants: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    description: Type.Optional(
                                      Type.Union([Type.String(), Type.Null()]),
                                    ),
                                    extras: Type.Optional(Type.String()),
                                    primary_group_id: Type.Optional(
                                      Type.Union([Type.String(), Type.Null()]),
                                    ),
                                    user_id: Type.Optional(Type.Integer()),
                                  }),
                                ),
                              ),
                              pinned: Type.Optional(Type.Boolean()),
                              pinned_globally: Type.Optional(Type.Boolean()),
                              posters: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    description: Type.Optional(Type.String()),
                                    extras: Type.Optional(Type.String()),
                                    primary_group_id: Type.Optional(
                                      Type.Union([Type.String(), Type.Null()]),
                                    ),
                                    user_id: Type.Optional(Type.Integer()),
                                  }),
                                ),
                              ),
                              posts_count: Type.Optional(Type.Integer()),
                              reply_count: Type.Optional(Type.Integer()),
                              slug: Type.Optional(Type.String()),
                              title: Type.Optional(Type.String()),
                              unpinned: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              unread_posts: Type.Optional(Type.Integer()),
                              unseen: Type.Optional(Type.Boolean()),
                              views: Type.Optional(Type.Integer()),
                              visible: Type.Optional(Type.Boolean()),
                            }),
                          ),
                        ),
                      }),
                    ),
                    users: Type.Optional(
                      Type.Array(
                        Type.Object({
                          avatar_template: Type.Optional(Type.String()),
                          id: Type.Optional(Type.Integer()),
                          name: Type.Optional(Type.String()),
                          username: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'private messages',
        },
      },
      summary: 'Get a list of private messages for a user',
      tags: ['Private Messages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
