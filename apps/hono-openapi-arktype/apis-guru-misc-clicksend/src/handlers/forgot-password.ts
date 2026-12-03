import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const forgotPasswordHandler = new Hono()
  .put(
    '/forgot-password',
    describeRoute({
      description: '',
      operationId: 'Forgot Password',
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
      summary: 'Forgot Password',
      tags: ['Forgot Account'],
    }),
    validator('json', type({ username: type('string').describe('Your username.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/forgot-password/verify',
    describeRoute({
      description: '',
      operationId: 'Verify Forgot Password',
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
                    response_msg: 'Your password has been updated.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Verify Forgot Password',
      tags: ['Forgot Account'],
    }),
    validator(
      'json',
      type({
        activation_token: type('string').describe('Your email activation token.'),
        password: type('string').describe('Your new password.'),
        subaccount_id: type('number').describe('Your subaccount id.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
