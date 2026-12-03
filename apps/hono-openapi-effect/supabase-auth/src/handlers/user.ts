import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ErrorSchemaSchema,
  UserSchemaSchema,
  OAuthAuthorizeRedirectResponseResponse,
  RateLimitResponseResponse,
  BadRequestResponseResponse,
  UnauthorizedResponseResponse,
  ForbiddenResponseResponse,
} from '../components'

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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchemaSchema)) },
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchemaSchema)) },
          },
        },
        '400': BadRequestResponseResponse,
        '429': RateLimitResponseResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ),
          phone: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          nonce: Schema.optionalKey(Schema.String),
          data: Schema.optionalKey(Schema.Struct({})),
          app_metadata: Schema.optionalKey(Schema.Struct({})),
          channel: Schema.optionalKey(Schema.Literals(['sms', 'whatsapp'])),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]+$/)),
          scopes: Schema.String.check(Schema.isPattern(/[^ ]+( +[^ ]+)*/)),
          redirect_to: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          code_challenge_method: Schema.optionalKey(Schema.Literals(['plain', 's256'])),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
        '401': {
          description: 'The user is not authenticated.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ identityId: Schema.String.check(Schema.isUUID()) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      client: Schema.optionalKey(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.check(Schema.isUUID()).annotate({
                              description: 'Unique client identifier',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Human-readable name of the client application',
                            }),
                          ),
                          uri: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({ description: "URL of the client application's homepage" }),
                          ),
                          logo_uri: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({ description: "URL of the client application's logo" }),
                          ),
                        }).annotate({ description: 'OAuth client details' }),
                      ),
                      scopes: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description: 'List of scopes granted to this client',
                        }),
                      ),
                      granted_at: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ description: 'Timestamp when grant was authorized' }),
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
