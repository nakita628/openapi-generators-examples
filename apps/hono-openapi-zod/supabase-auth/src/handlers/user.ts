import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(UserSchemaSchema) } },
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
          content: { 'application/json': { schema: resolver(UserSchemaSchema) } },
        },
        '400': BadRequestResponseResponse,
        '429': RateLimitResponseResponse,
      },
    }),
    validator(
      'json',
      z.object({
        email: z.email().exactOptional(),
        phone: z.string().exactOptional(),
        password: z.string().exactOptional(),
        nonce: z.string().exactOptional(),
        data: z.object({}).exactOptional(),
        app_metadata: z.object({}).exactOptional(),
        channel: z.enum(['sms', 'whatsapp']).exactOptional(),
      }),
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
      z.object({
        provider: z.string().regex(/^[a-zA-Z0-9]+$/),
        scopes: z.string().regex(/[^ ]+( +[^ ]+)*/),
        redirect_to: z.url().exactOptional(),
        code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(z.object({})) } },
        },
        '401': {
          description: 'The user is not authenticated.',
          content: {
            'application/json': {
              schema: resolver(ErrorSchemaSchema),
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
              schema: resolver(ErrorSchemaSchema),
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
              schema: resolver(ErrorSchemaSchema),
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
              schema: resolver(ErrorSchemaSchema),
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
    validator('param', z.object({ identityId: z.uuid() })),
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
                z.array(
                  z.object({
                    client: z
                      .object({
                        id: z
                          .uuid()
                          .meta({ description: 'Unique client identifier' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Human-readable name of the client application' })
                          .exactOptional(),
                        uri: z
                          .url()
                          .meta({ description: "URL of the client application's homepage" })
                          .exactOptional(),
                        logo_uri: z
                          .url()
                          .meta({ description: "URL of the client application's logo" })
                          .exactOptional(),
                      })
                      .meta({ description: 'OAuth client details' })
                      .exactOptional(),
                    scopes: z
                      .array(z.string())
                      .meta({ description: 'List of scopes granted to this client' })
                      .exactOptional(),
                    granted_at: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Timestamp when grant was authorized' })
                      .exactOptional(),
                  }),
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
              schema: resolver(ErrorSchemaSchema),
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
              schema: resolver(ErrorSchemaSchema),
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
    validator('query', z.object({ client_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
