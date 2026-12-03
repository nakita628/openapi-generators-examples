import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        client_id: Schema.String.annotate({
          description: "Your app's client_id. Get from API dashboard.",
        }),
        client_secret: Schema.String.annotate({
          description: "Your app's client_secret. Get from API dashboard.",
        }),
        grant_type: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('client_credentials')),
        ).annotate({ description: 'Grant Type.' }),
        scope: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('verse chapter')),
        ).annotate({ description: 'The resources that you would like to access.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
