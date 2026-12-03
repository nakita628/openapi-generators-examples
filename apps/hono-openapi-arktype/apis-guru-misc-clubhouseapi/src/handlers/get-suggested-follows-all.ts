import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
    type({
      'in_onboarding?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
