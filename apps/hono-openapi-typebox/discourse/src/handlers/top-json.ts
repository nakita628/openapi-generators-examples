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

export const topJsonHandler = new Hono().get(
  '/top.json',
  describeRoute({
    summary: 'Get the top topics filtered by period',
    tags: ['Topics'],
    operationId: 'listTopTopics',
    responses: {
      '200': {
        description: 'response',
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
                      for_period: Type.Optional(Type.String()),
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
                            unpinned: Type.Optional(Type.Boolean()),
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
                            category_id: Type.Optional(Type.Integer()),
                            op_like_count: Type.Optional(Type.Integer()),
                            pinned_globally: Type.Optional(Type.Boolean()),
                            featured_link: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            posters: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  extras: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                  description: Type.Optional(Type.String()),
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
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        period: Type.Optional(Type.String()),
        per_page: Type.Optional(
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
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
