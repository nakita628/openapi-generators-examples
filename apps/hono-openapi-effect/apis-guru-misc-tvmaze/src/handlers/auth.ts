import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const authHandler = new Hono()
  .post(
    '/auth/poll',
    describeRoute({
      description:
        "Using the token acquired in the `start` endpoint, you can start polling this endpoint once every 10 seconds.\n\nWhen the user has confirmed the authentication request on their end, this endpoint will return the user's API key that you can use in subsequent authenticated endpoints. Note that it'll do so only once, subsequent requests after the initial 200 response will return a 404.\n\nFor as long as the user did not yet confirm their authentication request, this endpoint will return a 403.\n",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    apikey: Schema.optionalKey(
                      Schema.String.annotate({ description: "The user's API key" }),
                    ),
                    username: Schema.optionalKey(
                      Schema.String.annotate({ description: "The user's username" }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The user confirmed the authentication request',
        },
        '403': { description: 'The authentication request was not confirmed yet' },
        '404': { description: 'The authentication request was not found' },
        '429': { description: 'You are polling too quickly, please back off' },
      },
      summary: 'Poll whether an authentication request was confirmed',
      tags: ['auth'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/start',
    describeRoute({
      description:
        "If you want to access the TVmaze API on behalf of a user without querying them for their password, use this endpoint.\n\nTo get started, send a POST request containing the user's email address. The response will contain a `token`, which you can use as input to the `poll` endpoint. The user will receive an email prompting them to confirm the authentication request.\n\nAlternatively, if you expect the user to be logged in to TVmaze on the device they are currently interacting with, you can set `email_confirmation` to false and redirect them to the `confirm_url` URL. If they are logged in to TVmaze, they will be able to confirm the authentication request instantly.\n",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    confirm_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'URL where the user can confirm the authentication request',
                      }),
                    ),
                    token: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Authentication token to use in the `poll` endpoint',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The authentication request was succesfully started',
        },
        '401': { description: 'The email address was found, but not confirmed' },
        '404': { description: 'The email address was not found' },
        '429': {
          description: 'You are starting authentication requests too quickly, please back off',
        },
      },
      summary: 'Start an authentication request',
      tags: ['auth'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's email address" }),
          ),
          email_confirmation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Whether to email the user a confirmation link' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/validate',
    describeRoute({
      description:
        "If the credentials supplied as HTTP basic are valid, the user's level of premium - if any - is returned.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    premium: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          "The user's premium level; 1 for Bronze, 2 for Silver, 3 for Gold; or 0 for none",
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The supplied credentials are valid',
        },
        '401': { description: 'The supplied credentials are not valid' },
      },
      summary: 'Validate your authentication credentials',
      tags: ['auth'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
