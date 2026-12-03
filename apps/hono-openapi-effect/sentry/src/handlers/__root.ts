import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    operationId: 'retrieveApiIndex',
    description:
      "Return the API version, the scopes of the token that authenticated the request,\nand the authenticated user. Use it to check which scopes a token has.\n\nAuthentication is optional. `auth` is null unless the request uses a token or API\nkey. `user` is null for anonymous requests and for credentials that don't belong\nto a user, such as API keys and organization auth tokens.",
    summary: 'Retrieve the Current Credentials',
    tags: ['Users'],
    security: [{ auth_token: [] }, {}],
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  version: Schema.String.annotate({ description: 'API version. Always "0"' }),
                  auth: Schema.NullOr(
                    Schema.Struct({
                      scopes: Schema.Array(Schema.String).annotate({
                        description:
                          'Scopes stored on the token or API key that authenticated the request',
                      }),
                    }),
                  ).annotate({
                    description:
                      'The credentials that authenticated the request, or null for session and anonymous requests',
                  }),
                  user: Schema.NullOr(
                    Schema.Struct({
                      identities: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.String.annotate({ description: 'SSO identity ID' }),
                            name: Schema.String.annotate({
                              description: "User's identifier at the auth provider",
                            }),
                            organization: Schema.Struct({
                              slug: Schema.String.annotate({ description: 'Organization slug' }),
                              name: Schema.String.annotate({ description: 'Organization name' }),
                            }).annotate({
                              description: 'Organization the auth provider belongs to',
                            }),
                            provider: Schema.Struct({
                              id: Schema.String.annotate({
                                description: 'Auth provider key, such as google or saml2',
                              }),
                              name: Schema.String.annotate({
                                description: 'Display name of the auth provider',
                              }),
                            }).annotate({ description: 'Auth provider of the identity' }),
                            dateVerified: Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'When the identity was last verified by signing in through the auth provider',
                            }),
                            dateSynced: Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'When the identity was last synced from the auth provider',
                            }),
                          }),
                        ).annotate({
                          description:
                            'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                        }),
                      ),
                      avatar: Schema.optionalKey(
                        Schema.Struct({
                          avatarType: Schema.optionalKey(
                            Schema.Literals(['letter_avatar', 'upload', 'gravatar']).annotate({
                              description: 'Avatar type',
                            }),
                          ),
                          avatarUuid: Schema.optionalKey(
                            Schema.NullOr(
                              Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
                            ).annotate({ description: 'ID of the uploaded avatar image, or null' }),
                          ),
                          avatarUrl: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'URL of the avatar image, or null if none is set',
                            }),
                          ),
                        }).annotate({ description: 'User avatar' }),
                      ),
                      authenticators: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.String.annotate({ description: 'Authenticator ID' }),
                            type: Schema.String.annotate({
                              description: 'Authenticator type, such as totp, sms, u2f or recovery',
                            }),
                            name: Schema.String.annotate({
                              description: 'Display name of the authenticator type',
                            }),
                            dateCreated: Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({ description: 'When the authenticator was added' }),
                            dateUsed: Schema.NullOr(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ).annotate({
                              description: 'When the authenticator was last used, or null',
                            }),
                          }),
                        ).annotate({
                          description:
                            'Two-factor authenticators of the user, without backup methods such as recovery codes',
                        }),
                      ),
                      canReset2fa: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                        }),
                      ),
                      id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                        description: 'User ID',
                      }),
                      name: Schema.String.annotate({
                        description:
                          "Display name: the user's name, or their email or username if no name is set",
                      }),
                      username: Schema.String.annotate({ description: 'Username' }),
                      email: Schema.String.annotate({ description: 'Primary email address' }),
                      avatarUrl: Schema.String.annotate({
                        description: 'Gravatar URL for the primary email address',
                      }),
                      isActive: Schema.Boolean.annotate({
                        description: 'Whether the account is active',
                      }),
                      isSuspended: Schema.Boolean.annotate({
                        description:
                          "Whether the account is suspended. Suspended users can't sign in",
                      }),
                      hasPasswordAuth: Schema.Boolean.annotate({
                        description: 'Whether the user has a password set',
                      }),
                      isManaged: Schema.Boolean.annotate({
                        description:
                          'Whether the account is managed, which stops the user from changing their username, password and similar details',
                      }),
                      dateJoined: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'When the account was created' }),
                      lastLogin: Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ).annotate({ description: 'When the user last signed in, or null' }),
                      has2fa: Schema.Boolean.annotate({
                        description: 'Whether the user has two-factor authentication enabled',
                      }),
                      lastActive: Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ).annotate({ description: 'When the user was last active, or null' }),
                      isSuperuser: Schema.Boolean.annotate({
                        description: 'Whether the user is a superuser',
                      }),
                      isStaff: Schema.Boolean.annotate({
                        description: 'Whether the user has staff status',
                      }),
                      experiments: Schema.Record(Schema.String, Schema.String).annotate({
                        description: 'Deprecated. Always an empty object',
                      }),
                      emails: Schema.Array(
                        Schema.Struct({
                          id: Schema.String.annotate({ description: 'Email ID' }),
                          email: Schema.String.annotate({ description: 'Email address' }),
                          is_verified: Schema.Boolean.annotate({
                            description: 'Whether the email address is verified',
                          }),
                        }),
                      ).annotate({
                        description:
                          'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                      }),
                      options: Schema.Struct({
                        theme: Schema.String.annotate({
                          description:
                            'UI theme: "light", "dark" or "system". Defaults to "system"',
                        }),
                        language: Schema.String.annotate({
                          description: 'UI language code, such as `en`',
                        }),
                        stacktraceOrder: Schema.Literals([-1, 1, 2]).annotate({
                          description:
                            'Stack trace frame order: -1 for the default (most recent first), 1 for most recent last, 2 for most recent first',
                        }),
                        defaultIssueEvent: Schema.String.annotate({
                          description:
                            'Event shown by default on issue details: "recommended", "latest" or "oldest"',
                        }),
                        timezone: Schema.String.annotate({
                          description: 'Time zone for displayed dates, such as `UTC`',
                        }),
                        clock24Hours: Schema.Boolean.annotate({
                          description: 'Whether times are shown in 24-hour format',
                        }),
                        prefersIssueDetailsStreamlinedUI: Schema.NullOr(Schema.Boolean).annotate({
                          description:
                            "Whether the user prefers the streamlined issue details UI, or null if they haven't chosen",
                        }),
                      }).annotate({ description: 'Preferences of the user' }),
                      flags: Schema.Struct({
                        newsletter_consent_prompt: Schema.Boolean.annotate({
                          description: 'Whether to ask the user for newsletter consent',
                        }),
                      }).annotate({ description: 'Account flags of the user' }),
                    }),
                  ).annotate({
                    description:
                      'The authenticated user, or null for anonymous requests and requests made with an API key or organization auth token',
                  }),
                }),
              ),
            ),
            examples: {
              RetrieveTheCurrentCredentials: {
                value: {
                  version: '0',
                  auth: { scopes: ['org:read', 'project:read'] },
                  user: {
                    id: '1',
                    name: 'Jane Bloggs',
                    username: 'jane@example.com',
                    email: 'jane@example.com',
                    avatarUrl: 'https://gravatar.com/avatar/1d4e7f2c9b3a?s=32&d=mm',
                    isActive: true,
                    isSuspended: false,
                    hasPasswordAuth: true,
                    isManaged: false,
                    dateJoined: '2023-03-01T18:12:42.000000Z',
                    lastLogin: '2026-11-02T09:31:05.000000Z',
                    has2fa: true,
                    lastActive: '2026-11-07T15:20:11.000000Z',
                    isSuperuser: false,
                    isStaff: false,
                    emails: [{ id: '1', email: 'jane@example.com', is_verified: true }],
                    experiments: {},
                    options: {
                      theme: 'system',
                      language: 'en',
                      stacktraceOrder: -1,
                      defaultIssueEvent: 'recommended',
                      timezone: 'UTC',
                      clock24Hours: false,
                      prefersIssueDetailsStreamlinedUI: null,
                    },
                    flags: { newsletter_consent_prompt: false },
                    avatar: { avatarType: 'letter_avatar', avatarUuid: null, avatarUrl: null },
                    identities: [],
                  },
                },
                summary: 'Retrieve the current credentials',
              },
            },
          },
        },
        description: '',
      },
      '401': { description: 'Unauthorized' },
      '429': { description: 'Too Many Requests' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
