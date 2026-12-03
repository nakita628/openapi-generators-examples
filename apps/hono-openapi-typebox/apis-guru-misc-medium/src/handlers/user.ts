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

export const userHandler = new Hono()
  .get(
    '/user/id_for/:username',
    describeRoute({
      description:
        "Returns the unique `user_id` for the given `username`.\n\n**Note:** You can find the `username` from the user's/author's profile page URL. \n- **username**.medium.com\n- medium.com/@**username**\n",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({
                        description: 'Unique hash id of the user.',
                        examples: ['1985b61817c3'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get User ID',
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ username: Type.String({ examples: ['nishu-jain'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id',
    describeRoute({
      description:
        "Returns user related information like *Full name, Bio, Followers count, Following count, Twitter username, Profile-image URL, User ID, etc...* \n\nIt takes `user_id` as the path parameter.\n\n**Note:** If you don't know the `user_id`, then you can get it from the endpoint\\\n'/user/id_for/{`username`}'.\n",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    allow_notes: Type.Optional(Type.Boolean()),
                    bio: Type.Optional(
                      Type.String({
                        examples: [
                          'Obsessed with Tech Biz Arts &amp; Words; Does NOT dumb down the writing; Skilled Wordsmith; Delivers the best',
                        ],
                      }),
                    ),
                    followers_count: Type.Optional(Type.Integer({ examples: [450] })),
                    following_count: Type.Optional(Type.Integer({ examples: [4] })),
                    fullname: Type.Optional(Type.String({ examples: ['Nishu Jain'] })),
                    has_list: Type.Optional(Type.Boolean({ examples: [true] })),
                    id: Type.Optional(Type.String({ examples: ['1985b61817c3'] })),
                    image_url: Type.Optional(
                      Type.String({
                        examples: ['https://miro.medium.com/1*C92Hx7k9nRM7TPlrmhgW9w.jpeg'],
                      }),
                    ),
                    is_book_author: Type.Optional(Type.Boolean({ examples: [false] })),
                    is_suspended: Type.Optional(Type.Boolean({ examples: [false] })),
                    is_writer_program_enrolled: Type.Optional(Type.Boolean()),
                    medium_member_at: Type.Optional(
                      Type.String({ examples: ['2020-06-24 16:05:46'] }),
                    ),
                    top_writer_in: Type.Optional(
                      Type.Array(Type.String({ examples: ['programming'] })),
                    ),
                    twitter_username: Type.Optional(Type.String({ examples: ['one_anachronism'] })),
                    username: Type.Optional(Type.String({ examples: ['nishu-jain'] })),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get User Info',
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ user_id: Type.String({ examples: ['1985b61817c3'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/articles',
    describeRoute({
      description: 'Returns the list of articles (`article_ids`) written by the user.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    associated_articles: Type.Optional(
                      Type.Array(Type.String({ examples: ['562c5821b5f0'] })),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Get User's Articles",
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ user_id: Type.String({ examples: ['1985b61817c3'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/followers',
    describeRoute({
      description:
        "Returns the list of `user_ids` of the user's followers.\n\n**Note:** The length of this followers' list might be different from what you get in  the \"Get User Info\" Endpoint. It's because, this list doesn't include Medium Users who  left the platform.\nIf you really need the exact followers' count, use this endpoint to get the followers'  list and take its length as the exact followers' count\n",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    followers: Type.Optional(
                      Type.Array(Type.String({ examples: ['105e6602fb79'] })),
                    ),
                    id: Type.Optional(Type.String({ examples: ['14d5c41e0264'] })),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get User Followers',
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ user_id: Type.String({ examples: ['1985b61817c3'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          count: Type.Optional(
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
  .get(
    '/user/:user_id/following',
    describeRoute({
      description:
        "Returns the list of `user_ids` of the user's followings.\n\n**Note:** Currently, this list does not contain the `publication_ids` of the publications that the user is following.\n",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    following: Type.Optional(
                      Type.Array(Type.String({ examples: ['c61f93eeb8a5'] })),
                    ),
                    id: Type.Optional(Type.String({ examples: ['14d5c41e0264'] })),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get User Following',
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ user_id: Type.String({ examples: ['14d5c41e0264'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          count: Type.Optional(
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
  .get(
    '/user/:user_id/interests',
    describeRoute({
      description: 'Returns a list of tags that the given user follows.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    tags_followed: Type.Optional(
                      Type.Array(Type.String({ examples: ['software-engineering'] })),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Get User's Interests",
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ user_id: Type.String({ examples: ['1985b61817c3'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/lists',
    describeRoute({
      description:
        'Returns an array of `list_ids` created by the user.\n\n**Note:** You can check whether the use has created lists or not beforehand. Check the  `has_list` attribute in the "Article Info" endpoint.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    lists: Type.Optional(Type.Array(Type.String({ examples: ['95b41261bee0'] }))),
                    user_id: Type.Optional(Type.String({ examples: ['5142451174a3'] })),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Get User's Lists",
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ user_id: Type.String({ examples: ['5142451174a3'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/publications',
    describeRoute({
      description:
        'Returns a list of `publication_ids` where the user is the editor and/or creator.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    publications: Type.Optional(
                      Type.Array(Type.String({ examples: ['bff2346ccdf1'] })),
                    ),
                    user_id: Type.Optional(Type.String({ examples: ['14d5c41e0264'] })),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Get User's Publications",
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ user_id: Type.String({ examples: ['14d5c41e0264'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/top_articles',
    describeRoute({
      description:
        "Returns a list of `article_ids` of the top 10 articles on the user's profile, for a given `user_id`.\n",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    associated_articles: Type.Optional(
                      Type.Array(Type.String({ examples: ['562c5821b5f0'] })),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Get User's Top Articles",
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ user_id: Type.String({ examples: ['1985b61817c3'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
