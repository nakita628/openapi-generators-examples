import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const getSuggestedFollowsAllHandler = new Hono().get(
  '/get_suggested_follows_all',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              usersFromOnboard: {
                value: {
                  count: 59,
                  next: 2,
                  previous: null,
                  success: true,
                  users: [
                    {
                      bio: 'Example bio',
                      name: 'John Smith',
                      photo_url:
                        'https://clubhouseprod.s3.amazonaws.com:443/<user_id>_<guid>_thumbnail_250x250',
                      twitter: 'johnsmith',
                      user_id: 1234,
                      username: 'rohan',
                    },
                  ],
                },
              },
            },
          },
        },
        description: 'a list of users to follow. bios truncated to 80 chars.',
      },
    },
    summary: 'gets suggested follows during signup',
  }),
  validator(
    'query',
    z.object({
      in_onboarding: z.stringbool().exactOptional(),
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
