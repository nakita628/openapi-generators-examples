import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const getUsersForTopicHandler = new Hono().get(
  '/get_users_for_topic',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              users: {
                value: {
                  count: 1,
                  next: null,
                  previous: null,
                  success: true,
                  users: [
                    {
                      bio: 'John Example is an exemplary user object',
                      name: 'John Example',
                      photo_url:
                        'https://clubhouseprod.s3.amazonaws.com:443/<user_id>_<guid>_thumbnail_250x250',
                      twitter: 'john_example',
                      user_id: 1234,
                      username: 'john_example',
                    },
                  ],
                },
              },
            },
          },
        },
        description: 'returns list of users with pagination. Bios truncated to 80 chars.',
      },
    },
    summary: 'looks up users by topic.',
  }),
  validator(
    'query',
    v.partial(
      v.object({
        topic_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        page_size: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
