import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorSchemaSchema,
  UserSchemaSchema,
  SAMLAttributeMappingSchemaSchema,
  SSOProviderSchemaSchema,
  MFAFactorSchemaSchema,
  OAuthClientSchemaSchema,
  CustomOAuthProviderSchemaSchema,
  BadRequestResponseResponse,
  UnauthorizedResponseResponse,
  ForbiddenResponseResponse,
} from '../components'

export const adminHandler = new Hono()
  .post(
    '/admin/generate_link',
    describeRoute({
      summary: 'Generate a link to send in an email message.',
      tags: ['admin'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '200': {
          description: 'User profile and generated link information.',
          content: {
            'application/json': {
              schema: resolver(
                z.looseObject({
                  action_link: z.url().exactOptional(),
                  email_otp: z.string().exactOptional(),
                  hashed_token: z.string().exactOptional(),
                  verification_type: z.string().exactOptional(),
                  redirect_to: z.url().exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'There is no such user.',
          content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
        },
        '422': {
          description:
            'Has multiple meanings:\n  - User already exists\n  - Provided password does not meet minimum criteria\n  - Secure email change not enabled\n',
          content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
        },
      },
    }),
    validator(
      'json',
      z.object({
        type: z.enum([
          'magiclink',
          'signup',
          'recovery',
          'email_change_current',
          'email_change_new',
        ]),
        email: z.email(),
        new_email: z.email().exactOptional(),
        password: z.string().exactOptional(),
        data: z.object({}).exactOptional(),
        redirect_to: z.url().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/audit',
    describeRoute({
      summary: 'Fetch audit log events.',
      tags: ['admin'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '200': {
          description: 'List of audit logs.',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    id: z.uuid().exactOptional(),
                    payload: z
                      .object({
                        actor_id: z.string().exactOptional(),
                        actor_via_sso: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the actor used a SSO protocol (like SAML 2.0 or OIDC) to authenticate.',
                          })
                          .exactOptional(),
                        actor_username: z.string().exactOptional(),
                        actor_name: z.string().exactOptional(),
                        traits: z.object({}).exactOptional(),
                        action: z
                          .string()
                          .meta({
                            description:
                              'Usually one of these values:\n- login\n- logout\n- invite_accepted\n- user_signedup\n- user_invited\n- user_deleted\n- user_modified\n- user_recovery_requested\n- user_reauthenticate_requested\n- user_confirmation_requested\n- user_repeated_signup\n- user_updated_password\n- token_revoked\n- token_refreshed\n- factor_in_progress\n- factor_unenrolled\n- challenge_created\n- verification_attempted\n- factor_deleted\n- factor_updated\n- identity_linked\n- identity_unlinked\n- passkey_created\n- passkey_updated\n- passkey_deleted\n- recovery_codes_generated\n- recovery_codes_verified\n- recovery_codes_regenerated\n- recovery_codes_deleted',
                          })
                          .exactOptional(),
                        log_type: z
                          .string()
                          .meta({
                            description:
                              'Usually one of these values:\n- account\n- team\n- token\n- user\n- factor',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    created_at: z.iso.datetime({ offset: true }).exactOptional(),
                    ip_address: z.string().exactOptional(),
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
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users',
    describeRoute({
      summary: 'Fetch a listing of users.',
      tags: ['admin'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '200': {
          description: 'A page of users.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  aud: z.string().meta({ deprecated: true }).exactOptional(),
                  users: z.array(UserSchemaSchema).exactOptional(),
                }),
              ),
            },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:userId',
    describeRoute({
      summary: 'Fetch user account data for a user.',
      tags: ['admin'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '200': {
          description: "User's account data.",
          content: { 'application/json': { schema: resolver(UserSchemaSchema) } },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'There is no such user.',
          content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
        },
      },
    }),
    validator('param', z.object({ userId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:userId',
    describeRoute({
      summary: "Update user's account data.",
      tags: ['admin'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '200': {
          description: "User's account data was updated.",
          content: { 'application/json': { schema: resolver(UserSchemaSchema) } },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'There is no such user.',
          content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
        },
      },
    }),
    validator('param', z.object({ userId: z.uuid() })),
    validator('json', UserSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:userId',
    describeRoute({
      summary: 'Delete a user.',
      tags: ['admin'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '200': {
          description: 'Empty JSON object. No user data is returned after hard or soft deletion.',
          content: {
            'application/json': { schema: resolver(z.strictObject({}).meta({ examples: [{}] })) },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'There is no such user.',
          content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
        },
      },
    }),
    validator('param', z.object({ userId: z.uuid() })),
    validator(
      'json',
      z.object({
        should_soft_delete: z
          .boolean()
          .default(false)
          .meta({
            description: 'Soft delete the user instead of permanently deleting their account.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:userId/factors',
    describeRoute({
      summary: 'List all of the MFA factors for a user.',
      tags: ['admin'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '200': {
          description: "User's MFA factors.",
          content: { 'application/json': { schema: resolver(z.array(MFAFactorSchemaSchema)) } },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'There is no such user.',
          content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
        },
      },
    }),
    validator('param', z.object({ userId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:userId/factors/:factorId',
    describeRoute({
      summary: "Update a user's MFA factor.",
      tags: ['admin'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '200': {
          description: "User's MFA factor.",
          content: { 'application/json': { schema: resolver(MFAFactorSchemaSchema) } },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'There is no such user and/or factor.',
          content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
        },
      },
    }),
    validator('param', z.object({ userId: z.uuid(), factorId: z.uuid() })),
    validator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:userId/factors/:factorId',
    describeRoute({
      summary: "Remove a user's MFA factor.",
      tags: ['admin'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '200': {
          description: "User's MFA factor.",
          content: { 'application/json': { schema: resolver(MFAFactorSchemaSchema) } },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'There is no such user and/or factor.',
          content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
        },
      },
    }),
    validator('param', z.object({ userId: z.uuid(), factorId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/sso/providers',
    describeRoute({
      summary: 'Fetch a list of all registered SSO providers.',
      tags: ['admin'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '200': {
          description: 'A list of all providers.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ items: z.array(SSOProviderSchemaSchema).exactOptional() }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/sso/providers',
    describeRoute({
      summary: 'Register a new SSO provider.',
      tags: ['admin'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '200': {
          description: 'SSO provider was created.',
          content: { 'application/json': { schema: resolver(SSOProviderSchemaSchema) } },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
      },
    }),
    validator(
      'json',
      z.object({
        type: z.literal('saml'),
        metadata_url: z.url().exactOptional(),
        metadata_xml: z.string().exactOptional(),
        domains: z.array(z.hostname()).exactOptional(),
        attribute_mapping: SAMLAttributeMappingSchemaSchema.exactOptional(),
        dedicated_scope: z
          .boolean()
          .meta({
            description:
              "When `true`, this provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in this project. The same signing key is still used. This cannot be changed once the provider is created.\n",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/sso/providers/:ssoProviderId',
    describeRoute({
      summary: 'Fetch SSO provider details.',
      tags: ['admin'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '200': {
          description: 'SSO provider exists with these details.',
          content: { 'application/json': { schema: resolver(SSOProviderSchemaSchema) } },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'A provider with this UUID does not exist.',
          content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
        },
      },
    }),
    validator('param', z.object({ ssoProviderId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/sso/providers/:ssoProviderId',
    describeRoute({
      summary: 'Update details about a SSO provider.',
      description:
        'You can only update only one of `metadata_url` or `metadata_xml` at once. The SAML Metadata represented by these updates must advertize the same Identity Provider EntityID. Do not include the `domains` or `attribute_mapping` property to keep the existing database values. `dedicated_scope` cannot be changed once the provider is created, and this request fails if it is included.\n',
      tags: ['admin'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '200': {
          description: 'SSO provider details were updated.',
          content: { 'application/json': { schema: resolver(SSOProviderSchemaSchema) } },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'A provider with this UUID does not exist.',
          content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
        },
      },
    }),
    validator('param', z.object({ ssoProviderId: z.uuid() })),
    validator(
      'json',
      z.object({
        metadata_url: z.url().exactOptional(),
        metadata_xml: z.string().exactOptional(),
        domains: z.array(z.string().regex(/[a-z0-9-]+([.][a-z0-9-]+)*/)).exactOptional(),
        attribute_mapping: SAMLAttributeMappingSchemaSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/sso/providers/:ssoProviderId',
    describeRoute({
      summary: 'Remove an SSO provider.',
      tags: ['admin'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '200': {
          description: 'SSO provider was removed.',
          content: { 'application/json': { schema: resolver(SSOProviderSchemaSchema) } },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'A provider with this UUID does not exist.',
          content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
        },
      },
    }),
    validator('param', z.object({ ssoProviderId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth/clients',
    describeRoute({
      summary: 'List OAuth clients (admin)',
      description:
        'Retrieves a list of all registered OAuth clients. Only available when OAuth server is enabled.\n',
      tags: ['admin', 'oauth-server'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '200': {
          description: 'List of OAuth clients',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ clients: z.array(OAuthClientSchemaSchema).exactOptional() }),
              ),
            },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/oauth/clients',
    describeRoute({
      summary: 'Register OAuth client (admin)',
      description:
        'Manually register a new OAuth client (admin endpoint). Only available when OAuth server is enabled.\n',
      tags: ['admin', 'oauth-server'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '201': {
          description: 'OAuth client created',
          content: { 'application/json': { schema: resolver(OAuthClientSchemaSchema) } },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
      },
    }),
    validator(
      'json',
      z.object({
        client_name: z
          .string()
          .meta({ description: 'Human-readable name of the client application' }),
        client_uri: z
          .url()
          .meta({ description: "URL of the client application's homepage" })
          .exactOptional(),
        logo_uri: z
          .url()
          .meta({ description: "URL of the client application's logo" })
          .exactOptional(),
        redirect_uris: z
          .array(z.url())
          .meta({ description: 'Array of redirect URIs used by the client (maximum 10)' }),
        client_type: z
          .enum(['public', 'confidential'])
          .meta({
            description:
              "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
          })
          .exactOptional(),
        token_endpoint_auth_method: z
          .enum(['none', 'client_secret_basic', 'client_secret_post'])
          .meta({
            description:
              "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
          })
          .exactOptional(),
        grant_types: z
          .array(z.enum(['authorization_code', 'refresh_token']))
          .meta({
            description:
              'OAuth grant types the client will use (defaults to both if not specified)',
          })
          .exactOptional(),
        response_types: z
          .array(z.literal('code'))
          .meta({ description: 'OAuth response types the client can use' })
          .exactOptional(),
        scope: z
          .string()
          .meta({ description: 'Space-separated list of scope values' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth/clients/:client_id',
    describeRoute({
      summary: 'Get OAuth client details (admin)',
      description:
        'Retrieves details of a specific OAuth client. Only available when OAuth server is enabled.\n',
      tags: ['admin', 'oauth-server'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '200': {
          description: 'OAuth client details',
          content: { 'application/json': { schema: resolver(OAuthClientSchemaSchema) } },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'OAuth client not found',
          content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
        },
      },
    }),
    validator('param', z.object({ client_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth/clients/:client_id',
    describeRoute({
      summary: 'Update OAuth client (admin)',
      description:
        'Updates an existing OAuth client registration. Only the provided fields will be updated. Only available when OAuth server is enabled.\n',
      tags: ['admin', 'oauth-server'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '200': {
          description: 'OAuth client updated successfully',
          content: { 'application/json': { schema: resolver(OAuthClientSchemaSchema) } },
        },
        '400': {
          description: 'Bad request - validation failed or no fields provided for update',
          content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'OAuth client not found',
          content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
        },
      },
    }),
    validator('param', z.object({ client_id: z.string() })),
    validator(
      'json',
      z.object({
        client_name: z
          .string()
          .meta({ description: 'Human-readable name of the client application' })
          .exactOptional(),
        client_uri: z
          .url()
          .meta({ description: "URL of the client application's homepage" })
          .exactOptional(),
        logo_uri: z
          .url()
          .meta({ description: "URL of the client application's logo" })
          .exactOptional(),
        redirect_uris: z
          .array(z.url())
          .meta({ description: 'Array of redirect URIs used by the client' })
          .exactOptional(),
        grant_types: z
          .array(z.enum(['authorization_code', 'refresh_token']))
          .meta({ description: 'OAuth grant types the client is authorized to use' })
          .exactOptional(),
        token_endpoint_auth_method: z
          .enum(['none', 'client_secret_basic', 'client_secret_post'])
          .meta({
            description:
              "Authentication method for the token endpoint. Must be compatible with the client's current client_type. Confidential clients can use 'client_secret_basic' or 'client_secret_post'. Public clients can only use 'none'.\n",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/oauth/clients/:client_id',
    describeRoute({
      summary: 'Delete OAuth client (admin)',
      description:
        'Removes an OAuth client registration. Only available when OAuth server is enabled.\n',
      tags: ['admin', 'oauth-server'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '204': { description: 'OAuth client deleted' },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'OAuth client not found',
          content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
        },
      },
    }),
    validator('param', z.object({ client_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/oauth/clients/:client_id/regenerate_secret',
    describeRoute({
      summary: 'Regenerate OAuth client secret (admin)',
      description:
        'Regenerates the client secret for a confidential OAuth client. Only available when OAuth server is enabled. This endpoint can only be used for confidential clients, not public clients.\n',
      tags: ['admin', 'oauth-server'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '200': {
          description: 'OAuth client secret regenerated successfully',
          content: { 'application/json': { schema: resolver(OAuthClientSchemaSchema) } },
        },
        '400': {
          description: 'Bad request - cannot regenerate secret for public client',
          content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'OAuth client not found',
          content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
        },
      },
    }),
    validator('param', z.object({ client_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/custom-providers',
    describeRoute({
      summary: 'List all custom OIDC/OAuth providers',
      description:
        'Retrieves a list of all custom OAuth 2.0 and OIDC provider configurations. Optionally filter by provider type. Only available when custom OIDC/OAuth providers are enabled (set `GOTRUE_CUSTOM_OAUTH_ENABLED=true` for self-hosted or enable in Supabase Dashboard).\n',
      tags: ['admin', 'oauth-client'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '200': {
          description: 'List of custom OIDC/OAuth providers',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ providers: z.array(CustomOAuthProviderSchemaSchema).exactOptional() }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid type parameter',
          content: {
            'application/json': {
              schema: resolver(ErrorSchemaSchema),
              examples: {
                invalid_type: {
                  summary: 'validation_failed',
                  value: {
                    error_code: 'validation_failed',
                    msg: "type must be either 'oauth2' or 'oidc'",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
      },
    }),
    validator('query', z.object({ type: z.enum(['oauth2', 'oidc']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/custom-providers',
    describeRoute({
      summary: 'Create a new custom OIDC/OAuth provider',
      description:
        "Creates a new custom OAuth 2.0 or OIDC provider configuration. Required fields differ based on provider_type. Only available when custom OIDC/OAuth providers are enabled. For OIDC providers, the server fetches and validates the OpenID Connect discovery document from the issuer's well-known endpoint (or the provided discovery_url) at creation time. This ensures the issuer is reachable and correctly configured before the provider is stored.\n",
      tags: ['admin', 'oauth-client'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '201': {
          description: 'Custom OIDC/OAuth provider created successfully',
          content: { 'application/json': { schema: resolver(CustomOAuthProviderSchemaSchema) } },
        },
        '400': {
          description: 'Bad request - validation failed, provider exists, or quota exceeded',
          content: {
            'application/json': {
              schema: resolver(ErrorSchemaSchema),
              examples: {
                validation_failed: {
                  summary: 'validation_failed',
                  value: {
                    error_code: 'validation_failed',
                    msg: 'issuer is required for OIDC providers',
                  },
                },
                provider_exists: {
                  summary: 'conflict',
                  value: {
                    error_code: 'conflict',
                    msg: 'A custom OAuth provider with this identifier already exists',
                  },
                },
                quota_exceeded: {
                  summary: 'over_custom_provider_quota',
                  value: {
                    error_code: 'over_custom_provider_quota',
                    msg: 'Maximum number of custom OIDC/OAuth providers reached',
                  },
                },
                reserved_name: {
                  summary: 'validation_failed',
                  value: {
                    error_code: 'validation_failed',
                    msg: 'Cannot use reserved provider name: google. This provider is already built into Supabase Auth.',
                  },
                },
                discovery_fetch_failed: {
                  summary: 'OIDC discovery fetch failed',
                  value: {
                    error_code: 'validation_failed',
                    msg: 'Failed to fetch OIDC discovery document from "https://example.com/.well-known/openid-configuration"',
                  },
                },
                discovery_invalid: {
                  summary: 'OIDC discovery missing required fields',
                  value: {
                    error_code: 'validation_failed',
                    msg: 'OIDC discovery document is missing required fields: jwks_uri',
                  },
                },
                discovery_issuer_mismatch: {
                  summary: 'OIDC discovery issuer mismatch',
                  value: {
                    error_code: 'validation_failed',
                    msg: 'OIDC discovery issuer mismatch: discovery document reports "https://other.example.com" but expected "https://example.com"',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
      },
    }),
    validator(
      'json',
      z.object({
        provider_type: z.enum(['oauth2', 'oidc']).meta({ description: 'Type of OAuth provider' }),
        identifier: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .meta({
            description:
              "Unique identifier (will be prefixed with 'custom:' automatically). Cannot use reserved provider names.",
            examples: ['mycompany'],
          }),
        name: z
          .string()
          .meta({ description: 'Human-readable display name', examples: ['My Company SSO'] }),
        client_id: z.string().meta({ description: 'OAuth client ID from the provider' }),
        client_secret: z
          .string()
          .meta({
            description:
              "OAuth client secret (will be encrypted at rest). Required when client_auth_method is 'client_secret', and must not be set when it is 'private_key_jwt'.",
          })
          .exactOptional(),
        client_auth_method: z
          .enum(['client_secret', 'private_key_jwt'])
          .default('client_secret')
          .meta({
            description:
              "How the server authenticates to the provider's token endpoint. 'private_key_jwt' sends a signed client assertion (RFC 7523) instead of a client secret. It is currently only available for OIDC providers, and only when client assertions are enabled on the server; otherwise the request is rejected with 400.\n",
          })
          .exactOptional(),
        client_assertion_audience: z
          .string()
          .max(2048)
          .meta({
            description:
              "Overrides the aud claim of client assertions, which defaults to the provider's issuer. Only allowed with client_auth_method 'private_key_jwt'.",
          })
          .exactOptional(),
        acceptable_client_ids: z
          .array(z.string())
          .meta({ description: 'Additional acceptable client IDs for token validation' })
          .exactOptional(),
        scopes: z
          .array(z.string())
          .meta({
            description:
              "OAuth scopes to request (OIDC providers will automatically include 'openid')",
            examples: [['email', 'profile']],
          })
          .exactOptional(),
        pkce_enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'Enable PKCE (Proof Key for Code Exchange)' })
          .exactOptional(),
        attribute_mapping: z
          .any()
          .meta({
            description:
              'Map provider claims to user attributes (cannot map to protected system fields)',
            examples: [{ email: 'user_email', name: 'full_name' }],
          })
          .exactOptional(),
        custom_claims_allowlist: z
          .array(z.string())
          .meta({
            description:
              "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
            examples: [['groups', 'org_id']],
          })
          .exactOptional(),
        authorization_params: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional authorization request parameters as string key-value pairs (cannot override reserved OAuth parameters)',
            examples: [{ prompt: 'consent' }],
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether the provider is enabled' })
          .exactOptional(),
        email_optional: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether email is optional for users from this provider' })
          .exactOptional(),
        issuer: z
          .url()
          .meta({
            description: 'OIDC issuer URL (required for provider_type: oidc)',
            examples: ['https://accounts.google.com'],
          })
          .exactOptional(),
        discovery_url: z
          .url()
          .meta({
            description:
              'OIDC discovery URL (optional for OIDC, defaults to {issuer}/.well-known/openid-configuration)',
          })
          .exactOptional(),
        skip_nonce_check: z
          .boolean()
          .default(false)
          .meta({ description: 'Skip nonce validation for OIDC (not recommended for production)' })
          .exactOptional(),
        authorization_url: z
          .url()
          .meta({
            description: 'OAuth 2.0 authorization endpoint (required for provider_type: oauth2)',
            examples: ['https://provider.com/oauth/authorize'],
          })
          .exactOptional(),
        token_url: z
          .url()
          .meta({
            description: 'OAuth 2.0 token endpoint (required for provider_type: oauth2)',
            examples: ['https://provider.com/oauth/token'],
          })
          .exactOptional(),
        userinfo_url: z
          .url()
          .meta({
            description: 'OAuth 2.0 userinfo endpoint (required for provider_type: oauth2)',
            examples: ['https://provider.com/oauth/userinfo'],
          })
          .exactOptional(),
        jwks_uri: z
          .url()
          .meta({ description: 'JWKS URI for token validation (optional for OAuth2)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/custom-providers/:identifier',
    describeRoute({
      summary: 'Get custom OIDC/OAuth provider details',
      description:
        'Retrieves details of a specific custom OIDC/OAuth provider. Only available when custom OIDC/OAuth providers are enabled.\n',
      tags: ['admin', 'oauth-client'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '200': {
          description: 'Custom OIDC/OAuth provider details',
          content: { 'application/json': { schema: resolver(CustomOAuthProviderSchemaSchema) } },
        },
        '400': {
          description: 'Invalid identifier format',
          content: {
            'application/json': {
              schema: resolver(ErrorSchemaSchema),
              examples: {
                validation_failed: {
                  summary: 'validation_failed',
                  value: {
                    error_code: 'validation_failed',
                    msg: "identifier must start with 'custom:' prefix",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'Provider not found',
          content: {
            'application/json': {
              schema: resolver(ErrorSchemaSchema),
              examples: {
                not_found: {
                  summary: 'custom_provider_not_found',
                  value: {
                    error_code: 'custom_provider_not_found',
                    msg: 'Custom OAuth provider not found',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ identifier: z.string().regex(/^custom:[a-zA-Z0-9_-]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/custom-providers/:identifier',
    describeRoute({
      summary: 'Update custom OIDC/OAuth provider',
      description:
        'Updates an existing custom OIDC/OAuth provider. All fields are optional. Only provided fields will be updated. Only available when custom OIDC/OAuth providers are enabled. When `issuer` or `discovery_url` is changed on an OIDC provider, the server re-fetches and validates the discovery document before persisting.\n',
      tags: ['admin', 'oauth-client'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '200': {
          description: 'Custom OIDC/OAuth provider updated successfully',
          content: { 'application/json': { schema: resolver(CustomOAuthProviderSchemaSchema) } },
        },
        '400': {
          description: 'Invalid identifier, validation failed, or OIDC discovery validation failed',
          content: {
            'application/json': {
              schema: resolver(ErrorSchemaSchema),
              examples: {
                validation_failed: {
                  summary: 'validation_failed',
                  value: {
                    error_code: 'validation_failed',
                    msg: "identifier must start with 'custom:' prefix",
                  },
                },
                discovery_fetch_failed: {
                  summary: 'OIDC discovery fetch failed',
                  value: {
                    error_code: 'validation_failed',
                    msg: 'Failed to fetch OIDC discovery document from "https://example.com/.well-known/openid-configuration"',
                  },
                },
                discovery_issuer_mismatch: {
                  summary: 'OIDC discovery issuer mismatch',
                  value: {
                    error_code: 'validation_failed',
                    msg: 'OIDC discovery issuer mismatch: discovery document reports "https://other.example.com" but expected "https://example.com"',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'Provider not found',
          content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
        },
      },
    }),
    validator('param', z.object({ identifier: z.string().regex(/^custom:[a-zA-Z0-9_-]+$/) })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Human-readable display name' }).exactOptional(),
        client_id: z.string().meta({ description: 'OAuth client ID' }).exactOptional(),
        client_secret: z
          .string()
          .meta({
            description:
              "OAuth client secret (only provide if changing, will be encrypted). Required when switching client_auth_method to 'client_secret', and must not be set for 'private_key_jwt' providers.",
          })
          .exactOptional(),
        client_auth_method: z
          .enum(['client_secret', 'private_key_jwt'])
          .meta({
            description:
              "How the server authenticates to the provider's token endpoint. Switching to 'private_key_jwt' clears the stored client secret, and switching to 'client_secret' clears client_assertion_audience. 'private_key_jwt' is currently only available for OIDC providers, and only when client assertions are enabled on the server.\n",
          })
          .exactOptional(),
        client_assertion_audience: z
          .string()
          .max(2048)
          .meta({
            description:
              "Overrides the aud claim of client assertions. An empty string clears the override. Only allowed for 'private_key_jwt' providers.",
          })
          .exactOptional(),
        acceptable_client_ids: z
          .array(z.string())
          .meta({ description: 'Additional acceptable client IDs' })
          .exactOptional(),
        scopes: z
          .array(z.string())
          .meta({ description: 'OAuth scopes to request' })
          .exactOptional(),
        pkce_enabled: z.boolean().meta({ description: 'Enable PKCE' }).exactOptional(),
        attribute_mapping: z
          .any()
          .meta({ description: 'Map provider claims to user attributes' })
          .exactOptional(),
        custom_claims_allowlist: z
          .array(z.string())
          .meta({
            description:
              "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
          })
          .exactOptional(),
        authorization_params: z
          .record(z.string(), z.string())
          .meta({
            description: 'Additional authorization request parameters as string key-value pairs',
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'Whether the provider is enabled' })
          .exactOptional(),
        email_optional: z
          .boolean()
          .meta({ description: 'Whether email is optional' })
          .exactOptional(),
        issuer: z
          .url()
          .meta({ description: 'OIDC issuer URL (for OIDC providers)' })
          .exactOptional(),
        discovery_url: z
          .url()
          .meta({ description: 'OIDC discovery URL (for OIDC providers)' })
          .exactOptional(),
        skip_nonce_check: z
          .boolean()
          .meta({ description: 'Skip nonce validation for OIDC' })
          .exactOptional(),
        authorization_url: z
          .url()
          .meta({ description: 'OAuth 2.0 authorization endpoint (for OAuth2 providers)' })
          .exactOptional(),
        token_url: z
          .url()
          .meta({ description: 'OAuth 2.0 token endpoint (for OAuth2 providers)' })
          .exactOptional(),
        userinfo_url: z
          .url()
          .meta({ description: 'OAuth 2.0 userinfo endpoint (for OAuth2 providers)' })
          .exactOptional(),
        jwks_uri: z
          .url()
          .meta({ description: 'JWKS URI for token validation (for OAuth2 providers)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/custom-providers/:identifier',
    describeRoute({
      summary: 'Delete custom OIDC/OAuth provider',
      description:
        'Permanently removes a custom OIDC/OAuth provider configuration. Only available when custom OIDC/OAuth providers are enabled.\n',
      tags: ['admin', 'oauth-client'],
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
      responses: {
        '204': { description: 'Custom OIDC/OAuth provider deleted successfully (no content)' },
        '400': {
          description: 'Invalid identifier format',
          content: {
            'application/json': {
              schema: resolver(ErrorSchemaSchema),
              examples: {
                validation_failed: {
                  summary: 'validation_failed',
                  value: {
                    error_code: 'validation_failed',
                    msg: "identifier must start with 'custom:' prefix",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'Provider not found',
          content: {
            'application/json': {
              schema: resolver(ErrorSchemaSchema),
              examples: {
                not_found: {
                  summary: 'custom_provider_not_found',
                  value: {
                    error_code: 'custom_provider_not_found',
                    msg: 'Custom OAuth provider not found',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ identifier: z.string().regex(/^custom:[a-zA-Z0-9_-]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
