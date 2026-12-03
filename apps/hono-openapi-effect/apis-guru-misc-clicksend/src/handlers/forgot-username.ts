import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        country: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
          }),
        ),
        email: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Your email. This is required if phone_number is not present.',
          }),
        ),
        phone_number: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Your phone number. This is required if email is not present.',
          }),
        ),
      }).annotate({ jsonSchemaExamples: [{ country: 'US', phone_number: '3108147982' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
