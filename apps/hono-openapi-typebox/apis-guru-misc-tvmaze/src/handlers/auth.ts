import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    apikey: Type.Optional(Type.String({ description: "The user's API key" })),
                    username: Type.Optional(Type.String({ description: "The user's username" })),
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
    validator('json', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    confirm_url: Type.Optional(
                      Type.String({
                        description: 'URL where the user can confirm the authentication request',
                      }),
                    ),
                    token: Type.Optional(
                      Type.String({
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
      toStandardSchemaV1(
        Type.Object({
          email: Type.Optional(Type.String({ description: "The user's email address" })),
          email_confirmation: Type.Optional(
            Type.Boolean({
              description: 'Whether to email the user a confirmation link',
              default: true,
            }),
          ),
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
                toStandardSchemaV1(
                  Type.Object({
                    premium: Type.Optional(
                      Type.Integer({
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
