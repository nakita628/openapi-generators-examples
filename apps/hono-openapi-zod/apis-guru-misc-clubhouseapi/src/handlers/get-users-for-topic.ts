import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    z.object({
      topic_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
