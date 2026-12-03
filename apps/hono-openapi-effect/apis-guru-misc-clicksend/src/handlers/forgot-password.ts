import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ description: 'Your username.' }),
        }).annotate({ jsonSchemaExamples: [{ username: '0F6pKiiuca' }] }),
      ),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activation_token: Schema.String.annotate({ description: 'Your email activation token.' }),
          password: Schema.String.annotate({ description: 'Your new password.' }),
          subaccount_id: Schema.Number.annotate({ description: 'Your subaccount id.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              activation_token: '9C648BAD-EB7F-4E7E-96BC-B433140C4F1F',
              password: '0F6pKiiuca',
              subaccount_id: 54,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
