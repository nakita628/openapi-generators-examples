import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const checkForUpdateHandler = new Hono().get(
  '/check_for_update',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              hasUpdate: {
                value: {
                  app_build: 262,
                  app_url: 'https://apps.apple.com/us/app/id1503133294',
                  app_version: '0.1.24',
                  has_update: true,
                  is_mandatory: true,
                  success: true,
                },
              },
              noUpdate: { value: { has_update: false, success: true } },
            },
          },
        },
        description: 'successful response',
      },
    },
    summary:
      'Clubhouse uses this to check for updates when app is not installed from App Store (eg TestFlight)',
  }),
  validator(
    'query',
    type({
      'is_testflight?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
