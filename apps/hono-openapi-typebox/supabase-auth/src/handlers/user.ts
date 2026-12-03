import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchemaSchema,
  UserSchemaSchema,
  OAuthAuthorizeRedirectResponseResponse,
  RateLimitResponseResponse,
  BadRequestResponseResponse,
  UnauthorizedResponseResponse,
  ForbiddenResponseResponse,
} from '../components'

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

export const userHandler = new Hono()
  .get(
    '/user',
    describeRoute({
      summary: 'Fetch the latest user account information.',
      tags: ['user'],
      security: [{ APIKeyAuth: [], UserAuth: [] }],
      responses: {
        '200': {
          description: "User's account information.",
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserSchemaSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user',
    describeRoute({
      summary: 'Update certain properties of the current user account.',
      tags: ['user'],
      security: [{ APIKeyAuth: [], UserAuth: [] }],
      responses: {
        '200': {
          description: "User's updated account information.",
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserSchemaSchema)) },
          },
        },
        '400': BadRequestResponseResponse,
        '429': RateLimitResponseResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          email: Type.Optional(Type.String({ format: 'email' })),
          phone: Type.Optional(Type.String()),
          password: Type.Optional(Type.String()),
          nonce: Type.Optional(Type.String()),
          data: Type.Optional(Type.Object({})),
          app_metadata: Type.Optional(Type.Object({})),
          channel: Type.Optional(Type.Union([Type.Literal('sms'), Type.Literal('whatsapp')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/identities/authorize',
    describeRoute({
      summary:
        'Links an OAuth identity to an existing user. Redirects to an external OAuth provider.',
      tags: ['user'],
      security: [{ APIKeyAuth: [], UserAuth: [] }],
      responses: { '302': OAuthAuthorizeRedirectResponseResponse },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          provider: Type.String({ pattern: '^[a-zA-Z0-9]+$' }),
          scopes: Type.String({ pattern: '[^ ]+( +[^ ]+)*' }),
          redirect_to: Type.Optional(Type.String({ format: 'uri' })),
          code_challenge_method: Type.Optional(
            Type.Union([Type.Literal('plain'), Type.Literal('s256')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/identities/:identityId',
    describeRoute({
      summary: 'Unlinks an identity from the current user.',
      tags: ['user'],
      security: [{ APIKeyAuth: [], UserAuth: [] }],
      responses: {
        '200': {
          description: "User's account data.",
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
        '401': {
          description: 'The user is not authenticated.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
              examples: {
                example: { summary: 'no_authorization', value: { error_code: 'no_authorization' } },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden error',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
              examples: {
                example: { summary: 'bad_jwt', value: { error_code: 'bad_jwt' } },
                example1: {
                  summary: 'unexpected_audience',
                  value: { error_code: 'unexpected_audience' },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found error',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
              examples: {
                example: {
                  summary: 'manual_linking_disabled',
                  value: { error_code: 'manual_linking_disabled' },
                },
                example1: {
                  summary: 'validation_failed',
                  value: { error_code: 'validation_failed' },
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
              examples: {
                example: {
                  summary: 'single_identity_not_deletable',
                  value: { error_code: 'single_identity_not_deletable' },
                },
                example1: {
                  summary: 'identity_already_exists',
                  value: { error_code: 'identity_already_exists' },
                },
                example2: {
                  summary: 'identity_not_found',
                  value: { error_code: 'identity_not_found' },
                },
                example3: {
                  summary: 'email_conflict_identity_not_deletable',
                  value: { error_code: 'email_conflict_identity_not_deletable' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ identityId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/oauth/grants',
    describeRoute({
      summary: 'List OAuth grants',
      description:
        'Retrieves a list of all OAuth grants that the authenticated user has authorized. Only available when OAuth server is enabled.\n',
      tags: ['user', 'oauth-server'],
      security: [{ APIKeyAuth: [], UserAuth: [] }],
      responses: {
        '200': {
          description: "List of user's OAuth grants",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      client: Type.Optional(
                        Type.Object(
                          {
                            id: Type.Optional(
                              Type.String({
                                format: 'uuid',
                                description: 'Unique client identifier',
                              }),
                            ),
                            name: Type.Optional(
                              Type.String({
                                description: 'Human-readable name of the client application',
                              }),
                            ),
                            uri: Type.Optional(
                              Type.String({
                                format: 'uri',
                                description: "URL of the client application's homepage",
                              }),
                            ),
                            logo_uri: Type.Optional(
                              Type.String({
                                format: 'uri',
                                description: "URL of the client application's logo",
                              }),
                            ),
                          },
                          { description: 'OAuth client details' },
                        ),
                      ),
                      scopes: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'List of scopes granted to this client',
                        }),
                      ),
                      granted_at: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'Timestamp when grant was authorized',
                        }),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/oauth/grants',
    describeRoute({
      summary: 'Revoke OAuth grant',
      description:
        "Revokes the user's OAuth grant for a specific client. This will: - Mark the consent as revoked - Delete all active sessions associated with this OAuth client - Invalidate all refresh tokens for those sessions\nOnly available when OAuth server is enabled.\n",
      tags: ['user', 'oauth-server'],
      security: [{ APIKeyAuth: [], UserAuth: [] }],
      responses: {
        '204': { description: 'Grant successfully revoked' },
        '400': {
          description: 'Missing or invalid client_id parameter',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
              examples: {
                validation_failed: {
                  summary: 'validation_failed',
                  value: {
                    error_code: 'validation_failed',
                    msg: 'client_id query parameter is required',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'No active grant found for this client',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
              examples: {
                oauth_consent_not_found: {
                  summary: 'oauth_consent_not_found',
                  value: {
                    error_code: 'oauth_consent_not_found',
                    msg: 'No active grant found for this client',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ client_id: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
