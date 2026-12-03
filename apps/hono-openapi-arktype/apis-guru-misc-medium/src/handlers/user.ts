import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({ 'id?': type('string').describe('Unique hash id of the user.') }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get User ID',
      tags: ['User'],
    }),
    validator('param', type({ username: 'string' })),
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
                type({
                  'allow_notes?': 'boolean',
                  'bio?': 'string',
                  'followers_count?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'following_count?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'fullname?': 'string',
                  'has_list?': 'boolean',
                  'id?': 'string',
                  'image_url?': 'string',
                  'is_book_author?': 'boolean',
                  'is_suspended?': 'boolean',
                  'is_writer_program_enrolled?': 'boolean',
                  'medium_member_at?': 'string',
                  'top_writer_in?': 'string[]',
                  'twitter_username?': 'string',
                  'username?': 'string',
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
    validator('param', type({ user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/articles',
    describeRoute({
      description: 'Returns the list of articles (`article_ids`) written by the user.\n',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ 'associated_articles?': 'string[]' })) },
          },
          description: 'OK',
        },
      },
      summary: "Get User's Articles",
      tags: ['User'],
    }),
    validator('param', type({ user_id: 'string' })),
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
              schema: resolver(type({ 'followers?': 'string[]', 'id?': 'string' })),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get User Followers',
      tags: ['User'],
    }),
    validator('param', type({ user_id: 'string' })),
    validator(
      'query',
      type({
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
              schema: resolver(type({ 'following?': 'string[]', 'id?': 'string' })),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get User Following',
      tags: ['User'],
    }),
    validator('param', type({ user_id: 'string' })),
    validator(
      'query',
      type({
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
            'application/json': { schema: resolver(type({ 'tags_followed?': 'string[]' })) },
          },
          description: 'OK',
        },
      },
      summary: "Get User's Interests",
      tags: ['User'],
    }),
    validator('param', type({ user_id: 'string' })),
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
              schema: resolver(type({ 'lists?': 'string[]', 'user_id?': 'string' })),
            },
          },
          description: 'OK',
        },
      },
      summary: "Get User's Lists",
      tags: ['User'],
    }),
    validator('param', type({ user_id: 'string' })),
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
              schema: resolver(type({ 'publications?': 'string[]', 'user_id?': 'string' })),
            },
          },
          description: 'OK',
        },
      },
      summary: "Get User's Publications",
      tags: ['User'],
    }),
    validator('param', type({ user_id: 'string' })),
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
            'application/json': { schema: resolver(type({ 'associated_articles?': 'string[]' })) },
          },
          description: 'OK',
        },
      },
      summary: "Get User's Top Articles",
      tags: ['User'],
    }),
    validator('param', type({ user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
