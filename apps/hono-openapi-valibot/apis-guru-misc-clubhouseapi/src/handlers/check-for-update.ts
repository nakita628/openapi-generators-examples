import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    v.partial(
      v.object({
        is_testflight: v.pipe(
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
