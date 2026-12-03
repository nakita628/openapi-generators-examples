import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const authHandler = new Hono().post(
  '/auth/oauth/token',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value:
                  '{\n  access_token: "cN31b7gClnImuQg8OeMGsUWYGsA0we"\n  token_type: "Bearer"\n  scope: "email"\n}',
              },
            },
          },
        },
        description: 'Success: Everything worked as expected.',
      },
      '400': {
        description: 'Bad Request: The request was unacceptable due to wrong parameter(s).',
      },
      '401': { description: 'Unauthorized: Invalid access_token used.' },
      '402': { description: 'Request Failed.' },
      '500': { description: 'Server Error: Something went wrong on our end.' },
    },
    summary: 'Send client credentials and get an access token.',
    tags: ['auth'],
  }),
  validator(
    'form',
    v.object({
      client_id: v.pipe(v.string(), v.description("Your app's client_id. Get from API dashboard.")),
      client_secret: v.pipe(
        v.string(),
        v.description("Your app's client_secret. Get from API dashboard."),
      ),
      grant_type: v.pipe(
        v.optional(v.string(), 'client_credentials'),
        v.description('Grant Type.'),
      ),
      scope: v.pipe(
        v.optional(v.string(), 'verse chapter'),
        v.description('The resources that you would like to access.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
