import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action_link: Schema.optionalKey(
                      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                    ),
                    email_otp: Schema.optionalKey(Schema.String),
                    hashed_token: Schema.optionalKey(Schema.String),
                    verification_type: Schema.optionalKey(Schema.String),
                    redirect_to: Schema.optionalKey(
                      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
        '422': {
          description:
            'Has multiple meanings:\n  - User already exists\n  - Provided password does not meet minimum criteria\n  - Secure email change not enabled\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals([
            'magiclink',
            'signup',
            'recovery',
            'email_change_current',
            'email_change_new',
          ]),
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
          new_email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ),
          password: Schema.optionalKey(Schema.String),
          data: Schema.optionalKey(Schema.Struct({})),
          redirect_to: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
                      payload: Schema.optionalKey(
                        Schema.Struct({
                          actor_id: Schema.optionalKey(Schema.String),
                          actor_via_sso: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Whether the actor used a SSO protocol (like SAML 2.0 or OIDC) to authenticate.',
                            }),
                          ),
                          actor_username: Schema.optionalKey(Schema.String),
                          actor_name: Schema.optionalKey(Schema.String),
                          traits: Schema.optionalKey(Schema.Struct({})),
                          action: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Usually one of these values:\n- login\n- logout\n- invite_accepted\n- user_signedup\n- user_invited\n- user_deleted\n- user_modified\n- user_recovery_requested\n- user_reauthenticate_requested\n- user_confirmation_requested\n- user_repeated_signup\n- user_updated_password\n- token_revoked\n- token_refreshed\n- factor_in_progress\n- factor_unenrolled\n- challenge_created\n- verification_attempted\n- factor_deleted\n- factor_updated\n- identity_linked\n- identity_unlinked\n- passkey_created\n- passkey_updated\n- passkey_deleted\n- recovery_codes_generated\n- recovery_codes_verified\n- recovery_codes_regenerated\n- recovery_codes_deleted',
                            }),
                          ),
                          log_type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Usually one of these values:\n- account\n- team\n- token\n- user\n- factor',
                            }),
                          ),
                        }),
                      ),
                      created_at: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      ip_address: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    aud: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
                    users: Schema.optionalKey(Schema.Array(UserSchemaSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchemaSchema)) },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'There is no such user.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchemaSchema)) },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'There is no such user.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(UserSchemaSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({}), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ])
                    .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
                    .annotate({ jsonSchemaExamples: [{}] }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          should_soft_delete: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Soft delete the user instead of permanently deleting their account.',
          }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MFAFactorSchemaSchema))),
            },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'There is no such user.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MFAFactorSchemaSchema)),
            },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'There is no such user and/or factor.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()),
          factorId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MFAFactorSchemaSchema)),
            },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'There is no such user and/or factor.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()),
          factorId: Schema.String.check(Schema.isUUID()),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    items: Schema.optionalKey(Schema.Array(SSOProviderSchemaSchema)),
                  }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SSOProviderSchemaSchema)),
            },
          },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literal('saml'),
          metadata_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          metadata_xml: Schema.optionalKey(Schema.String),
          domains: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
            ),
          ),
          attribute_mapping: Schema.optionalKey(SAMLAttributeMappingSchemaSchema),
          dedicated_scope: Schema.optionalKey(
            Schema.Boolean.annotate({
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SSOProviderSchemaSchema)),
            },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'A provider with this UUID does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ssoProviderId: Schema.String.check(Schema.isUUID()) }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SSOProviderSchemaSchema)),
            },
          },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'A provider with this UUID does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ssoProviderId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metadata_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          metadata_xml: Schema.optionalKey(Schema.String),
          domains: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/[a-z0-9-]+([.][a-z0-9-]+)*/))),
          ),
          attribute_mapping: Schema.optionalKey(SAMLAttributeMappingSchemaSchema),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SSOProviderSchemaSchema)),
            },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'A provider with this UUID does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ssoProviderId: Schema.String.check(Schema.isUUID()) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    clients: Schema.optionalKey(Schema.Array(OAuthClientSchemaSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OAuthClientSchemaSchema)),
            },
          },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_name: Schema.String.annotate({
            description: 'Human-readable name of the client application',
          }),
          client_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: "URL of the client application's homepage",
            }),
          ),
          logo_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: "URL of the client application's logo",
            }),
          ),
          redirect_uris: Schema.Array(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ).annotate({ description: 'Array of redirect URIs used by the client (maximum 10)' }),
          client_type: Schema.optionalKey(
            Schema.Literals(['public', 'confidential']).annotate({
              description:
                "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
            }),
          ),
          token_endpoint_auth_method: Schema.optionalKey(
            Schema.Literals(['none', 'client_secret_basic', 'client_secret_post']).annotate({
              description:
                "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
            }),
          ),
          grant_types: Schema.optionalKey(
            Schema.Array(Schema.Literals(['authorization_code', 'refresh_token'])).annotate({
              description:
                'OAuth grant types the client will use (defaults to both if not specified)',
            }),
          ),
          response_types: Schema.optionalKey(
            Schema.Array(Schema.Literal('code')).annotate({
              description: 'OAuth response types the client can use',
            }),
          ),
          scope: Schema.optionalKey(
            Schema.String.annotate({ description: 'Space-separated list of scope values' }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OAuthClientSchemaSchema)),
            },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'OAuth client not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OAuthClientSchemaSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request - validation failed or no fields provided for update',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'OAuth client not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Human-readable name of the client application',
            }),
          ),
          client_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: "URL of the client application's homepage",
            }),
          ),
          logo_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: "URL of the client application's logo",
            }),
          ),
          redirect_uris: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({ description: 'Array of redirect URIs used by the client' }),
          ),
          grant_types: Schema.optionalKey(
            Schema.Array(Schema.Literals(['authorization_code', 'refresh_token'])).annotate({
              description: 'OAuth grant types the client is authorized to use',
            }),
          ),
          token_endpoint_auth_method: Schema.optionalKey(
            Schema.Literals(['none', 'client_secret_basic', 'client_secret_post']).annotate({
              description:
                "Authentication method for the token endpoint. Must be compatible with the client's current client_type. Confidential clients can use 'client_secret_basic' or 'client_secret_post'. Public clients can only use 'none'.\n",
            }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OAuthClientSchemaSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request - cannot regenerate secret for public client',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'OAuth client not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    providers: Schema.optionalKey(Schema.Array(CustomOAuthProviderSchemaSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.optionalKey(Schema.Literals(['oauth2', 'oidc'])) }),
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
              schema: resolver(Schema.toStandardSchemaV1(CustomOAuthProviderSchemaSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request - validation failed, provider exists, or quota exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider_type: Schema.Literals(['oauth2', 'oidc']).annotate({
            description: 'Type of OAuth provider',
          }),
          identifier: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]+$/)).annotate({
            description:
              "Unique identifier (will be prefixed with 'custom:' automatically). Cannot use reserved provider names.",
            jsonSchemaExamples: ['mycompany'],
          }),
          name: Schema.String.annotate({
            description: 'Human-readable display name',
            jsonSchemaExamples: ['My Company SSO'],
          }),
          client_id: Schema.String.annotate({ description: 'OAuth client ID from the provider' }),
          client_secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "OAuth client secret (will be encrypted at rest). Required when client_auth_method is 'client_secret', and must not be set when it is 'private_key_jwt'.",
            }),
          ),
          client_auth_method: Schema.Literals(['client_secret', 'private_key_jwt'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('client_secret')))
            .annotate({
              description:
                "How the server authenticates to the provider's token endpoint. 'private_key_jwt' sends a signed client assertion (RFC 7523) instead of a client secret. It is currently only available for OIDC providers, and only when client assertions are enabled on the server; otherwise the request is rejected with 400.\n",
            }),
          client_assertion_audience: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                "Overrides the aud claim of client assertions, which defaults to the provider's issuer. Only allowed with client_auth_method 'private_key_jwt'.",
            }),
          ),
          acceptable_client_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Additional acceptable client IDs for token validation',
            }),
          ),
          scopes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "OAuth scopes to request (OIDC providers will automatically include 'openid')",
              jsonSchemaExamples: [['email', 'profile']],
            }),
          ),
          pkce_enabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Enable PKCE (Proof Key for Code Exchange)' }),
          attribute_mapping: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Map provider claims to user attributes (cannot map to protected system fields)',
              jsonSchemaExamples: [{ email: 'user_email', name: 'full_name' }],
            }),
          ),
          custom_claims_allowlist: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
              jsonSchemaExamples: [['groups', 'org_id']],
            }),
          ),
          authorization_params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional authorization request parameters as string key-value pairs (cannot override reserved OAuth parameters)',
              jsonSchemaExamples: [{ prompt: 'consent' }],
            }),
          ),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Whether the provider is enabled',
          }),
          email_optional: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether email is optional for users from this provider' }),
          issuer: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'OIDC issuer URL (required for provider_type: oidc)',
              jsonSchemaExamples: ['https://accounts.google.com'],
            }),
          ),
          discovery_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'OIDC discovery URL (optional for OIDC, defaults to {issuer}/.well-known/openid-configuration)',
            }),
          ),
          skip_nonce_check: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Skip nonce validation for OIDC (not recommended for production)',
          }),
          authorization_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'OAuth 2.0 authorization endpoint (required for provider_type: oauth2)',
              jsonSchemaExamples: ['https://provider.com/oauth/authorize'],
            }),
          ),
          token_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'OAuth 2.0 token endpoint (required for provider_type: oauth2)',
              jsonSchemaExamples: ['https://provider.com/oauth/token'],
            }),
          ),
          userinfo_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'OAuth 2.0 userinfo endpoint (required for provider_type: oauth2)',
              jsonSchemaExamples: ['https://provider.com/oauth/userinfo'],
            }),
          ),
          jwks_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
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
              schema: resolver(Schema.toStandardSchemaV1(CustomOAuthProviderSchemaSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid identifier format',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifier: Schema.String.check(Schema.isPattern(/^custom:[a-zA-Z0-9_-]+$/)),
        }),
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
              schema: resolver(Schema.toStandardSchemaV1(CustomOAuthProviderSchemaSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid identifier, validation failed, or OIDC discovery validation failed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifier: Schema.String.check(Schema.isPattern(/^custom:[a-zA-Z0-9_-]+$/)),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Human-readable display name' }),
          ),
          client_id: Schema.optionalKey(Schema.String.annotate({ description: 'OAuth client ID' })),
          client_secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "OAuth client secret (only provide if changing, will be encrypted). Required when switching client_auth_method to 'client_secret', and must not be set for 'private_key_jwt' providers.",
            }),
          ),
          client_auth_method: Schema.optionalKey(
            Schema.Literals(['client_secret', 'private_key_jwt']).annotate({
              description:
                "How the server authenticates to the provider's token endpoint. Switching to 'private_key_jwt' clears the stored client secret, and switching to 'client_secret' clears client_assertion_audience. 'private_key_jwt' is currently only available for OIDC providers, and only when client assertions are enabled on the server.\n",
            }),
          ),
          client_assertion_audience: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                "Overrides the aud claim of client assertions. An empty string clears the override. Only allowed for 'private_key_jwt' providers.",
            }),
          ),
          acceptable_client_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Additional acceptable client IDs',
            }),
          ),
          scopes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'OAuth scopes to request' }),
          ),
          pkce_enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enable PKCE' })),
          attribute_mapping: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Map provider claims to user attributes' }),
          ),
          custom_claims_allowlist: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
            }),
          ),
          authorization_params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Additional authorization request parameters as string key-value pairs',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the provider is enabled' }),
          ),
          email_optional: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether email is optional' }),
          ),
          issuer: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'OIDC issuer URL (for OIDC providers)',
            }),
          ),
          discovery_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'OIDC discovery URL (for OIDC providers)',
            }),
          ),
          skip_nonce_check: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Skip nonce validation for OIDC' }),
          ),
          authorization_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'OAuth 2.0 authorization endpoint (for OAuth2 providers)',
            }),
          ),
          token_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'OAuth 2.0 token endpoint (for OAuth2 providers)',
            }),
          ),
          userinfo_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'OAuth 2.0 userinfo endpoint (for OAuth2 providers)',
            }),
          ),
          jwks_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifier: Schema.String.check(Schema.isPattern(/^custom:[a-zA-Z0-9_-]+$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
