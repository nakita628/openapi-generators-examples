import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
                toStandardSchemaV1(
                  Type.Object({
                    action_link: Type.Optional(Type.String({ format: 'uri' })),
                    email_otp: Type.Optional(Type.String()),
                    hashed_token: Type.Optional(Type.String()),
                    verification_type: Type.Optional(Type.String()),
                    redirect_to: Type.Optional(Type.String({ format: 'uri' })),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
        '422': {
          description:
            'Has multiple meanings:\n  - User already exists\n  - Provided password does not meet minimum criteria\n  - Secure email change not enabled\n',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Union([
            Type.Literal('magiclink'),
            Type.Literal('signup'),
            Type.Literal('recovery'),
            Type.Literal('email_change_current'),
            Type.Literal('email_change_new'),
          ]),
          email: Type.String({ format: 'email' }),
          new_email: Type.Optional(Type.String({ format: 'email' })),
          password: Type.Optional(Type.String()),
          data: Type.Optional(Type.Object({})),
          redirect_to: Type.Optional(Type.String({ format: 'uri' })),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      id: Type.Optional(Type.String({ format: 'uuid' })),
                      payload: Type.Optional(
                        Type.Object({
                          actor_id: Type.Optional(Type.String()),
                          actor_via_sso: Type.Optional(
                            Type.Boolean({
                              description:
                                'Whether the actor used a SSO protocol (like SAML 2.0 or OIDC) to authenticate.',
                            }),
                          ),
                          actor_username: Type.Optional(Type.String()),
                          actor_name: Type.Optional(Type.String()),
                          traits: Type.Optional(Type.Object({})),
                          action: Type.Optional(
                            Type.String({
                              description:
                                'Usually one of these values:\n- login\n- logout\n- invite_accepted\n- user_signedup\n- user_invited\n- user_deleted\n- user_modified\n- user_recovery_requested\n- user_reauthenticate_requested\n- user_confirmation_requested\n- user_repeated_signup\n- user_updated_password\n- token_revoked\n- token_refreshed\n- factor_in_progress\n- factor_unenrolled\n- challenge_created\n- verification_attempted\n- factor_deleted\n- factor_updated\n- identity_linked\n- identity_unlinked\n- passkey_created\n- passkey_updated\n- passkey_deleted\n- recovery_codes_generated\n- recovery_codes_verified\n- recovery_codes_regenerated\n- recovery_codes_deleted',
                            }),
                          ),
                          log_type: Type.Optional(
                            Type.String({
                              description:
                                'Usually one of these values:\n- account\n- team\n- token\n- user\n- factor',
                            }),
                          ),
                        }),
                      ),
                      created_at: Type.Optional(Type.String({ format: 'date-time' })),
                      ip_address: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    aud: Type.Optional(Type.String({ deprecated: true })),
                    users: Type.Optional(Type.Array(UserSchemaSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserSchemaSchema)) },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'There is no such user.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String({ format: 'uuid' }) })),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserSchemaSchema)) },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'There is no such user.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(UserSchemaSchema)),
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
                toStandardSchemaV1(
                  Type.Object({}, { additionalProperties: false, examples: [{}] }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'There is no such user.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          should_soft_delete: Type.Optional(
            Type.Boolean({
              description: 'Soft delete the user instead of permanently deleting their account.',
              default: false,
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(MFAFactorSchemaSchema))),
            },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'There is no such user.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String({ format: 'uuid' }) })),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MFAFactorSchemaSchema)) },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'There is no such user and/or factor.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.String({ format: 'uuid' }),
          factorId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({}))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MFAFactorSchemaSchema)) },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'There is no such user and/or factor.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.String({ format: 'uuid' }),
          factorId: Type.String({ format: 'uuid' }),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ items: Type.Optional(Type.Array(SSOProviderSchemaSchema)) }),
                ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SSOProviderSchemaSchema)) },
          },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Literal('saml'),
          metadata_url: Type.Optional(Type.String({ format: 'uri' })),
          metadata_xml: Type.Optional(Type.String()),
          domains: Type.Optional(Type.Array(Type.String())),
          attribute_mapping: Type.Optional(SAMLAttributeMappingSchemaSchema),
          dedicated_scope: Type.Optional(
            Type.Boolean({
              description:
                "When `true`, this provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in this project. The same signing key is still used. This cannot be changed once the provider is created.\n",
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SSOProviderSchemaSchema)) },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'A provider with this UUID does not exist.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ssoProviderId: Type.String({ format: 'uuid' }) })),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SSOProviderSchemaSchema)) },
          },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'A provider with this UUID does not exist.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ssoProviderId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          metadata_url: Type.Optional(Type.String({ format: 'uri' })),
          metadata_xml: Type.Optional(Type.String()),
          domains: Type.Optional(
            Type.Array(Type.String({ pattern: '[a-z0-9-]+([.][a-z0-9-]+)*' })),
          ),
          attribute_mapping: Type.Optional(SAMLAttributeMappingSchemaSchema),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SSOProviderSchemaSchema)) },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'A provider with this UUID does not exist.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ssoProviderId: Type.String({ format: 'uuid' }) })),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ clients: Type.Optional(Type.Array(OAuthClientSchemaSchema)) }),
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
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuthClientSchemaSchema)) },
          },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          client_name: Type.String({
            description: 'Human-readable name of the client application',
          }),
          client_uri: Type.Optional(
            Type.String({ format: 'uri', description: "URL of the client application's homepage" }),
          ),
          logo_uri: Type.Optional(
            Type.String({ format: 'uri', description: "URL of the client application's logo" }),
          ),
          redirect_uris: Type.Array(Type.String({ format: 'uri' }), {
            description: 'Array of redirect URIs used by the client (maximum 10)',
          }),
          client_type: Type.Optional(
            Type.Union([Type.Literal('public'), Type.Literal('confidential')], {
              description:
                "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
            }),
          ),
          token_endpoint_auth_method: Type.Optional(
            Type.Union(
              [
                Type.Literal('none'),
                Type.Literal('client_secret_basic'),
                Type.Literal('client_secret_post'),
              ],
              {
                description:
                  "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
              },
            ),
          ),
          grant_types: Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('authorization_code'), Type.Literal('refresh_token')]),
              {
                description:
                  'OAuth grant types the client will use (defaults to both if not specified)',
              },
            ),
          ),
          response_types: Type.Optional(
            Type.Array(Type.Literal('code'), {
              description: 'OAuth response types the client can use',
            }),
          ),
          scope: Type.Optional(
            Type.String({ description: 'Space-separated list of scope values' }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuthClientSchemaSchema)) },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'OAuth client not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ client_id: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuthClientSchemaSchema)) },
          },
        },
        '400': {
          description: 'Bad request - validation failed or no fields provided for update',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'OAuth client not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ client_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          client_name: Type.Optional(
            Type.String({ description: 'Human-readable name of the client application' }),
          ),
          client_uri: Type.Optional(
            Type.String({ format: 'uri', description: "URL of the client application's homepage" }),
          ),
          logo_uri: Type.Optional(
            Type.String({ format: 'uri', description: "URL of the client application's logo" }),
          ),
          redirect_uris: Type.Optional(
            Type.Array(Type.String({ format: 'uri' }), {
              description: 'Array of redirect URIs used by the client',
            }),
          ),
          grant_types: Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('authorization_code'), Type.Literal('refresh_token')]),
              { description: 'OAuth grant types the client is authorized to use' },
            ),
          ),
          token_endpoint_auth_method: Type.Optional(
            Type.Union(
              [
                Type.Literal('none'),
                Type.Literal('client_secret_basic'),
                Type.Literal('client_secret_post'),
              ],
              {
                description:
                  "Authentication method for the token endpoint. Must be compatible with the client's current client_type. Confidential clients can use 'client_secret_basic' or 'client_secret_post'. Public clients can only use 'none'.\n",
              },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ client_id: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuthClientSchemaSchema)) },
          },
        },
        '400': {
          description: 'Bad request - cannot regenerate secret for public client',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'OAuth client not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ client_id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    providers: Type.Optional(Type.Array(CustomOAuthProviderSchemaSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid type parameter',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(Type.Union([Type.Literal('oauth2'), Type.Literal('oidc')])),
        }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CustomOAuthProviderSchemaSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request - validation failed, provider exists, or quota exceeded',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          provider_type: Type.Union([Type.Literal('oauth2'), Type.Literal('oidc')], {
            description: 'Type of OAuth provider',
          }),
          identifier: Type.String({
            pattern: '^[a-zA-Z0-9_-]+$',
            description:
              "Unique identifier (will be prefixed with 'custom:' automatically). Cannot use reserved provider names.",
            examples: ['mycompany'],
          }),
          name: Type.String({
            description: 'Human-readable display name',
            examples: ['My Company SSO'],
          }),
          client_id: Type.String({ description: 'OAuth client ID from the provider' }),
          client_secret: Type.Optional(
            Type.String({
              description:
                "OAuth client secret (will be encrypted at rest). Required when client_auth_method is 'client_secret', and must not be set when it is 'private_key_jwt'.",
            }),
          ),
          client_auth_method: Type.Optional(
            Type.Union([Type.Literal('client_secret'), Type.Literal('private_key_jwt')], {
              description:
                "How the server authenticates to the provider's token endpoint. 'private_key_jwt' sends a signed client assertion (RFC 7523) instead of a client secret. It is currently only available for OIDC providers, and only when client assertions are enabled on the server; otherwise the request is rejected with 400.\n",
              default: 'client_secret',
            }),
          ),
          client_assertion_audience: Type.Optional(
            Type.String({
              maxLength: 2048,
              description:
                "Overrides the aud claim of client assertions, which defaults to the provider's issuer. Only allowed with client_auth_method 'private_key_jwt'.",
            }),
          ),
          acceptable_client_ids: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Additional acceptable client IDs for token validation',
            }),
          ),
          scopes: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "OAuth scopes to request (OIDC providers will automatically include 'openid')",
              examples: [['email', 'profile']],
            }),
          ),
          pkce_enabled: Type.Optional(
            Type.Boolean({
              description: 'Enable PKCE (Proof Key for Code Exchange)',
              default: true,
            }),
          ),
          attribute_mapping: Type.Optional(
            Type.Any({
              description:
                'Map provider claims to user attributes (cannot map to protected system fields)',
              examples: [{ email: 'user_email', name: 'full_name' }],
            }),
          ),
          custom_claims_allowlist: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
              examples: [['groups', 'org_id']],
            }),
          ),
          authorization_params: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description:
                'Additional authorization request parameters as string key-value pairs (cannot override reserved OAuth parameters)',
              examples: [{ prompt: 'consent' }],
            }),
          ),
          enabled: Type.Optional(
            Type.Boolean({ description: 'Whether the provider is enabled', default: true }),
          ),
          email_optional: Type.Optional(
            Type.Boolean({
              description: 'Whether email is optional for users from this provider',
              default: false,
            }),
          ),
          issuer: Type.Optional(
            Type.String({
              format: 'uri',
              description: 'OIDC issuer URL (required for provider_type: oidc)',
              examples: ['https://accounts.google.com'],
            }),
          ),
          discovery_url: Type.Optional(
            Type.String({
              format: 'uri',
              description:
                'OIDC discovery URL (optional for OIDC, defaults to {issuer}/.well-known/openid-configuration)',
            }),
          ),
          skip_nonce_check: Type.Optional(
            Type.Boolean({
              description: 'Skip nonce validation for OIDC (not recommended for production)',
              default: false,
            }),
          ),
          authorization_url: Type.Optional(
            Type.String({
              format: 'uri',
              description: 'OAuth 2.0 authorization endpoint (required for provider_type: oauth2)',
              examples: ['https://provider.com/oauth/authorize'],
            }),
          ),
          token_url: Type.Optional(
            Type.String({
              format: 'uri',
              description: 'OAuth 2.0 token endpoint (required for provider_type: oauth2)',
              examples: ['https://provider.com/oauth/token'],
            }),
          ),
          userinfo_url: Type.Optional(
            Type.String({
              format: 'uri',
              description: 'OAuth 2.0 userinfo endpoint (required for provider_type: oauth2)',
              examples: ['https://provider.com/oauth/userinfo'],
            }),
          ),
          jwks_uri: Type.Optional(
            Type.String({
              format: 'uri',
              description: 'JWKS URI for token validation (optional for OAuth2)',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CustomOAuthProviderSchemaSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid identifier format',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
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
      toStandardSchemaV1(
        Type.Object({ identifier: Type.String({ pattern: '^custom:[a-zA-Z0-9_-]+$' }) }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CustomOAuthProviderSchemaSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid identifier, validation failed, or OIDC discovery validation failed',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ identifier: Type.String({ pattern: '^custom:[a-zA-Z0-9_-]+$' }) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String({ description: 'Human-readable display name' })),
          client_id: Type.Optional(Type.String({ description: 'OAuth client ID' })),
          client_secret: Type.Optional(
            Type.String({
              description:
                "OAuth client secret (only provide if changing, will be encrypted). Required when switching client_auth_method to 'client_secret', and must not be set for 'private_key_jwt' providers.",
            }),
          ),
          client_auth_method: Type.Optional(
            Type.Union([Type.Literal('client_secret'), Type.Literal('private_key_jwt')], {
              description:
                "How the server authenticates to the provider's token endpoint. Switching to 'private_key_jwt' clears the stored client secret, and switching to 'client_secret' clears client_assertion_audience. 'private_key_jwt' is currently only available for OIDC providers, and only when client assertions are enabled on the server.\n",
            }),
          ),
          client_assertion_audience: Type.Optional(
            Type.String({
              maxLength: 2048,
              description:
                "Overrides the aud claim of client assertions. An empty string clears the override. Only allowed for 'private_key_jwt' providers.",
            }),
          ),
          acceptable_client_ids: Type.Optional(
            Type.Array(Type.String(), { description: 'Additional acceptable client IDs' }),
          ),
          scopes: Type.Optional(
            Type.Array(Type.String(), { description: 'OAuth scopes to request' }),
          ),
          pkce_enabled: Type.Optional(Type.Boolean({ description: 'Enable PKCE' })),
          attribute_mapping: Type.Optional(
            Type.Any({ description: 'Map provider claims to user attributes' }),
          ),
          custom_claims_allowlist: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
            }),
          ),
          authorization_params: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description: 'Additional authorization request parameters as string key-value pairs',
            }),
          ),
          enabled: Type.Optional(Type.Boolean({ description: 'Whether the provider is enabled' })),
          email_optional: Type.Optional(Type.Boolean({ description: 'Whether email is optional' })),
          issuer: Type.Optional(
            Type.String({ format: 'uri', description: 'OIDC issuer URL (for OIDC providers)' }),
          ),
          discovery_url: Type.Optional(
            Type.String({ format: 'uri', description: 'OIDC discovery URL (for OIDC providers)' }),
          ),
          skip_nonce_check: Type.Optional(
            Type.Boolean({ description: 'Skip nonce validation for OIDC' }),
          ),
          authorization_url: Type.Optional(
            Type.String({
              format: 'uri',
              description: 'OAuth 2.0 authorization endpoint (for OAuth2 providers)',
            }),
          ),
          token_url: Type.Optional(
            Type.String({
              format: 'uri',
              description: 'OAuth 2.0 token endpoint (for OAuth2 providers)',
            }),
          ),
          userinfo_url: Type.Optional(
            Type.String({
              format: 'uri',
              description: 'OAuth 2.0 userinfo endpoint (for OAuth2 providers)',
            }),
          ),
          jwks_uri: Type.Optional(
            Type.String({
              format: 'uri',
              description: 'JWKS URI for token validation (for OAuth2 providers)',
            }),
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
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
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
      toStandardSchemaV1(
        Type.Object({ identifier: Type.String({ pattern: '^custom:[a-zA-Z0-9_-]+$' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
