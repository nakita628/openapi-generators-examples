import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const forgotUsernameHandler = new Hono().put(
  '/forgot-username',
  describeRoute({
    description: '',
    operationId: 'Forgot Username',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  data: [],
                  http_code: 200,
                  response_code: 'SUCCESS',
                  response_msg: 'An email notification has been sent.',
                },
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Forgot Username',
    tags: ['Forgot Account'],
  }),
  validator(
    'json',
    type({
      'country?': type('string').describe(
        'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
      ),
      'email?': type('string').describe(
        'Your email. This is required if phone_number is not present.',
      ),
      'phone_number?': type('number').describe(
        'Your phone number. This is required if email is not present.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
