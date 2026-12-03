import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    v.partial(
      v.object({
        in_onboarding: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
