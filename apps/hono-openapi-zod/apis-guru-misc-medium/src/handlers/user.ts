import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'Unique hash id of the user.',
                      examples: ['1985b61817c3'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get User ID',
      tags: ['User'],
    }),
    validator('param', z.object({ username: z.string().meta({ examples: ['nishu-jain'] }) })),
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
                z.object({
                  allow_notes: z.boolean().exactOptional(),
                  bio: z
                    .string()
                    .meta({
                      examples: [
                        'Obsessed with Tech Biz Arts &amp; Words; Does NOT dumb down the writing; Skilled Wordsmith; Delivers the best',
                      ],
                    })
                    .exactOptional(),
                  followers_count: z
                    .int32()
                    .meta({ examples: [450] })
                    .exactOptional(),
                  following_count: z
                    .int32()
                    .meta({ examples: [4] })
                    .exactOptional(),
                  fullname: z
                    .string()
                    .meta({ examples: ['Nishu Jain'] })
                    .exactOptional(),
                  has_list: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({ examples: ['1985b61817c3'] })
                    .exactOptional(),
                  image_url: z
                    .string()
                    .meta({ examples: ['https://miro.medium.com/1*C92Hx7k9nRM7TPlrmhgW9w.jpeg'] })
                    .exactOptional(),
                  is_book_author: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  is_suspended: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  is_writer_program_enrolled: z.boolean().exactOptional(),
                  medium_member_at: z
                    .string()
                    .meta({ examples: ['2020-06-24 16:05:46'] })
                    .exactOptional(),
                  top_writer_in: z
                    .array(z.string().meta({ examples: ['programming'] }))
                    .exactOptional(),
                  twitter_username: z
                    .string()
                    .meta({ examples: ['one_anachronism'] })
                    .exactOptional(),
                  username: z
                    .string()
                    .meta({ examples: ['nishu-jain'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get User Info',
      tags: ['User'],
    }),
    validator('param', z.object({ user_id: z.string().meta({ examples: ['1985b61817c3'] }) })),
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
                z.object({
                  associated_articles: z
                    .array(z.string().meta({ examples: ['562c5821b5f0'] }))
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Get User's Articles",
      tags: ['User'],
    }),
    validator('param', z.object({ user_id: z.string().meta({ examples: ['1985b61817c3'] }) })),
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
                z.object({
                  followers: z
                    .array(z.string().meta({ examples: ['105e6602fb79'] }))
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({ examples: ['14d5c41e0264'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get User Followers',
      tags: ['User'],
    }),
    validator('param', z.object({ user_id: z.string().meta({ examples: ['1985b61817c3'] }) })),
    validator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
      }),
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
                z.object({
                  following: z
                    .array(z.string().meta({ examples: ['c61f93eeb8a5'] }))
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({ examples: ['14d5c41e0264'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get User Following',
      tags: ['User'],
    }),
    validator('param', z.object({ user_id: z.string().meta({ examples: ['14d5c41e0264'] }) })),
    validator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
      }),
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
                z.object({
                  tags_followed: z
                    .array(z.string().meta({ examples: ['software-engineering'] }))
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Get User's Interests",
      tags: ['User'],
    }),
    validator('param', z.object({ user_id: z.string().meta({ examples: ['1985b61817c3'] }) })),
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
                z.object({
                  lists: z.array(z.string().meta({ examples: ['95b41261bee0'] })).exactOptional(),
                  user_id: z
                    .string()
                    .meta({ examples: ['5142451174a3'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Get User's Lists",
      tags: ['User'],
    }),
    validator('param', z.object({ user_id: z.string().meta({ examples: ['5142451174a3'] }) })),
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
                z.object({
                  publications: z
                    .array(z.string().meta({ examples: ['bff2346ccdf1'] }))
                    .exactOptional(),
                  user_id: z
                    .string()
                    .meta({ examples: ['14d5c41e0264'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Get User's Publications",
      tags: ['User'],
    }),
    validator('param', z.object({ user_id: z.string().meta({ examples: ['14d5c41e0264'] }) })),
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
                z.object({
                  associated_articles: z
                    .array(z.string().meta({ examples: ['562c5821b5f0'] }))
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Get User's Top Articles",
      tags: ['User'],
    }),
    validator('param', z.object({ user_id: z.string().meta({ examples: ['1985b61817c3'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
