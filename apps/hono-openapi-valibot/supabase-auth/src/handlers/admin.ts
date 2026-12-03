import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.looseObject({
                    action_link: v.pipe(v.string(), v.url()),
                    email_otp: v.string(),
                    hashed_token: v.string(),
                    verification_type: v.string(),
                    redirect_to: v.pipe(v.string(), v.url()),
                  }),
                ),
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
      v.object({
        type: v.picklist([
          'magiclink',
          'signup',
          'recovery',
          'email_change_current',
          'email_change_new',
        ]),
        email: v.pipe(v.string(), v.email()),
        new_email: v.optional(v.pipe(v.string(), v.email())),
        password: v.optional(v.string()),
        data: v.optional(v.object({})),
        redirect_to: v.optional(v.pipe(v.string(), v.url())),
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
                v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      payload: v.partial(
                        v.object({
                          actor_id: v.string(),
                          actor_via_sso: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the actor used a SSO protocol (like SAML 2.0 or OIDC) to authenticate.',
                            ),
                          ),
                          actor_username: v.string(),
                          actor_name: v.string(),
                          traits: v.object({}),
                          action: v.pipe(
                            v.string(),
                            v.description(
                              'Usually one of these values:\n- login\n- logout\n- invite_accepted\n- user_signedup\n- user_invited\n- user_deleted\n- user_modified\n- user_recovery_requested\n- user_reauthenticate_requested\n- user_confirmation_requested\n- user_repeated_signup\n- user_updated_password\n- token_revoked\n- token_refreshed\n- factor_in_progress\n- factor_unenrolled\n- challenge_created\n- verification_attempted\n- factor_deleted\n- factor_updated\n- identity_linked\n- identity_unlinked\n- passkey_created\n- passkey_updated\n- passkey_deleted\n- recovery_codes_generated\n- recovery_codes_verified\n- recovery_codes_regenerated\n- recovery_codes_deleted',
                            ),
                          ),
                          log_type: v.pipe(
                            v.string(),
                            v.description(
                              'Usually one of these values:\n- account\n- team\n- token\n- user\n- factor',
                            ),
                          ),
                        }),
                      ),
                      created_at: v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      ip_address: v.string(),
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
    validator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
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
                v.partial(
                  v.object({
                    aud: v.pipe(v.string(), v.metadata({ deprecated: true })),
                    users: v.array(UserSchemaSchema),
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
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
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
            'application/json': {
              schema: resolver(
                v.pipe(v.partial(v.strictObject({})), v.metadata({ examples: [{}] })),
              ),
            },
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
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        should_soft_delete: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Soft delete the user instead of permanently deleting their account.'),
        ),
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
          content: { 'application/json': { schema: resolver(v.array(MFAFactorSchemaSchema)) } },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'There is no such user.',
          content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        factorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', v.object({})),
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
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        factorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
              schema: resolver(v.partial(v.object({ items: v.array(SSOProviderSchemaSchema) }))),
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
      v.object({
        type: v.literal('saml'),
        metadata_url: v.optional(v.pipe(v.string(), v.url())),
        metadata_xml: v.optional(v.string()),
        domains: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
              ),
            ),
          ),
        ),
        attribute_mapping: v.optional(SAMLAttributeMappingSchemaSchema),
        dedicated_scope: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When `true`, this provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in this project. The same signing key is still used. This cannot be changed once the provider is created.\n",
            ),
          ),
        ),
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
    validator(
      'param',
      v.object({
        ssoProviderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        ssoProviderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          metadata_url: v.pipe(v.string(), v.url()),
          metadata_xml: v.string(),
          domains: v.array(v.pipe(v.string(), v.regex(/[a-z0-9-]+([.][a-z0-9-]+)*/))),
          attribute_mapping: SAMLAttributeMappingSchemaSchema,
        }),
      ),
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
    validator(
      'param',
      v.object({
        ssoProviderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
              schema: resolver(v.partial(v.object({ clients: v.array(OAuthClientSchemaSchema) }))),
            },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
      },
    }),
    validator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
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
      v.object({
        client_name: v.pipe(
          v.string(),
          v.description('Human-readable name of the client application'),
        ),
        client_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description("URL of the client application's homepage"),
          ),
        ),
        logo_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description("URL of the client application's logo"),
          ),
        ),
        redirect_uris: v.pipe(
          v.array(v.pipe(v.string(), v.url())),
          v.description('Array of redirect URIs used by the client (maximum 10)'),
        ),
        client_type: v.optional(
          v.pipe(
            v.picklist(['public', 'confidential']),
            v.description(
              "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
            ),
          ),
        ),
        token_endpoint_auth_method: v.optional(
          v.pipe(
            v.picklist(['none', 'client_secret_basic', 'client_secret_post']),
            v.description(
              "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
            ),
          ),
        ),
        grant_types: v.optional(
          v.pipe(
            v.array(v.picklist(['authorization_code', 'refresh_token'])),
            v.description(
              'OAuth grant types the client will use (defaults to both if not specified)',
            ),
          ),
        ),
        response_types: v.optional(
          v.pipe(
            v.array(v.literal('code')),
            v.description('OAuth response types the client can use'),
          ),
        ),
        scope: v.optional(
          v.pipe(v.string(), v.description('Space-separated list of scope values')),
        ),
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
    validator('param', v.object({ client_id: v.string() })),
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
    validator('param', v.object({ client_id: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          client_name: v.pipe(
            v.string(),
            v.description('Human-readable name of the client application'),
          ),
          client_uri: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description("URL of the client application's homepage"),
          ),
          logo_uri: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description("URL of the client application's logo"),
          ),
          redirect_uris: v.pipe(
            v.array(v.pipe(v.string(), v.url())),
            v.description('Array of redirect URIs used by the client'),
          ),
          grant_types: v.pipe(
            v.array(v.picklist(['authorization_code', 'refresh_token'])),
            v.description('OAuth grant types the client is authorized to use'),
          ),
          token_endpoint_auth_method: v.pipe(
            v.picklist(['none', 'client_secret_basic', 'client_secret_post']),
            v.description(
              "Authentication method for the token endpoint. Must be compatible with the client's current client_type. Confidential clients can use 'client_secret_basic' or 'client_secret_post'. Public clients can only use 'none'.\n",
            ),
          ),
        }),
      ),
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
    validator('param', v.object({ client_id: v.string() })),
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
    validator('param', v.object({ client_id: v.string() })),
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
                v.partial(v.object({ providers: v.array(CustomOAuthProviderSchemaSchema) })),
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
    validator('query', v.partial(v.object({ type: v.picklist(['oauth2', 'oidc']) }))),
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
      v.object({
        provider_type: v.pipe(
          v.picklist(['oauth2', 'oidc']),
          v.description('Type of OAuth provider'),
        ),
        identifier: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/)),
          v.description(
            "Unique identifier (will be prefixed with 'custom:' automatically). Cannot use reserved provider names.",
          ),
          v.metadata({ examples: ['mycompany'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Human-readable display name'),
          v.metadata({ examples: ['My Company SSO'] }),
        ),
        client_id: v.pipe(v.string(), v.description('OAuth client ID from the provider')),
        client_secret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "OAuth client secret (will be encrypted at rest). Required when client_auth_method is 'client_secret', and must not be set when it is 'private_key_jwt'.",
            ),
          ),
        ),
        client_auth_method: v.pipe(
          v.optional(v.picklist(['client_secret', 'private_key_jwt']), 'client_secret'),
          v.description(
            "How the server authenticates to the provider's token endpoint. 'private_key_jwt' sends a signed client assertion (RFC 7523) instead of a client secret. It is currently only available for OIDC providers, and only when client assertions are enabled on the server; otherwise the request is rejected with 400.\n",
          ),
        ),
        client_assertion_audience: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description(
              "Overrides the aud claim of client assertions, which defaults to the provider's issuer. Only allowed with client_auth_method 'private_key_jwt'.",
            ),
          ),
        ),
        acceptable_client_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Additional acceptable client IDs for token validation'),
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "OAuth scopes to request (OIDC providers will automatically include 'openid')",
            ),
            v.metadata({ examples: [['email', 'profile']] }),
          ),
        ),
        pkce_enabled: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Enable PKCE (Proof Key for Code Exchange)'),
        ),
        attribute_mapping: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Map provider claims to user attributes (cannot map to protected system fields)',
            ),
            v.metadata({ examples: [{ email: 'user_email', name: 'full_name' }] }),
          ),
        ),
        custom_claims_allowlist: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
            ),
            v.metadata({ examples: [['groups', 'org_id']] }),
          ),
        ),
        authorization_params: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional authorization request parameters as string key-value pairs (cannot override reserved OAuth parameters)',
            ),
            v.metadata({ examples: [{ prompt: 'consent' }] }),
          ),
        ),
        enabled: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether the provider is enabled'),
        ),
        email_optional: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether email is optional for users from this provider'),
        ),
        issuer: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OIDC issuer URL (required for provider_type: oidc)'),
            v.metadata({ examples: ['https://accounts.google.com'] }),
          ),
        ),
        discovery_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'OIDC discovery URL (optional for OIDC, defaults to {issuer}/.well-known/openid-configuration)',
            ),
          ),
        ),
        skip_nonce_check: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Skip nonce validation for OIDC (not recommended for production)'),
        ),
        authorization_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OAuth 2.0 authorization endpoint (required for provider_type: oauth2)'),
            v.metadata({ examples: ['https://provider.com/oauth/authorize'] }),
          ),
        ),
        token_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OAuth 2.0 token endpoint (required for provider_type: oauth2)'),
            v.metadata({ examples: ['https://provider.com/oauth/token'] }),
          ),
        ),
        userinfo_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OAuth 2.0 userinfo endpoint (required for provider_type: oauth2)'),
            v.metadata({ examples: ['https://provider.com/oauth/userinfo'] }),
          ),
        ),
        jwks_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('JWKS URI for token validation (optional for OAuth2)'),
          ),
        ),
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
    validator(
      'param',
      v.object({ identifier: v.pipe(v.string(), v.regex(/^custom:[a-zA-Z0-9_-]+$/)) }),
    ),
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
    validator(
      'param',
      v.object({ identifier: v.pipe(v.string(), v.regex(/^custom:[a-zA-Z0-9_-]+$/)) }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Human-readable display name')),
          client_id: v.pipe(v.string(), v.description('OAuth client ID')),
          client_secret: v.pipe(
            v.string(),
            v.description(
              "OAuth client secret (only provide if changing, will be encrypted). Required when switching client_auth_method to 'client_secret', and must not be set for 'private_key_jwt' providers.",
            ),
          ),
          client_auth_method: v.pipe(
            v.picklist(['client_secret', 'private_key_jwt']),
            v.description(
              "How the server authenticates to the provider's token endpoint. Switching to 'private_key_jwt' clears the stored client secret, and switching to 'client_secret' clears client_assertion_audience. 'private_key_jwt' is currently only available for OIDC providers, and only when client assertions are enabled on the server.\n",
            ),
          ),
          client_assertion_audience: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description(
              "Overrides the aud claim of client assertions. An empty string clears the override. Only allowed for 'private_key_jwt' providers.",
            ),
          ),
          acceptable_client_ids: v.pipe(
            v.array(v.string()),
            v.description('Additional acceptable client IDs'),
          ),
          scopes: v.pipe(v.array(v.string()), v.description('OAuth scopes to request')),
          pkce_enabled: v.pipe(v.boolean(), v.description('Enable PKCE')),
          attribute_mapping: v.pipe(
            v.any(),
            v.description('Map provider claims to user attributes'),
          ),
          custom_claims_allowlist: v.pipe(
            v.array(v.string()),
            v.description(
              "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
            ),
          ),
          authorization_params: v.pipe(
            v.record(v.string(), v.string()),
            v.description('Additional authorization request parameters as string key-value pairs'),
          ),
          enabled: v.pipe(v.boolean(), v.description('Whether the provider is enabled')),
          email_optional: v.pipe(v.boolean(), v.description('Whether email is optional')),
          issuer: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OIDC issuer URL (for OIDC providers)'),
          ),
          discovery_url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OIDC discovery URL (for OIDC providers)'),
          ),
          skip_nonce_check: v.pipe(v.boolean(), v.description('Skip nonce validation for OIDC')),
          authorization_url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OAuth 2.0 authorization endpoint (for OAuth2 providers)'),
          ),
          token_url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OAuth 2.0 token endpoint (for OAuth2 providers)'),
          ),
          userinfo_url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OAuth 2.0 userinfo endpoint (for OAuth2 providers)'),
          ),
          jwks_uri: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('JWKS URI for token validation (for OAuth2 providers)'),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({ identifier: v.pipe(v.string(), v.regex(/^custom:[a-zA-Z0-9_-]+$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
