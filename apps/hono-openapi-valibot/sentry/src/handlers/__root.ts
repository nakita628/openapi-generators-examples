import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
              v.object({
                version: v.pipe(v.string(), v.description('API version. Always "0"')),
                auth: v.pipe(
                  v.nullable(
                    v.object({
                      scopes: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'Scopes stored on the token or API key that authenticated the request',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'The credentials that authenticated the request, or null for session and anonymous requests',
                  ),
                ),
                user: v.pipe(
                  v.nullable(
                    v.object({
                      identities: v.optional(
                        v.pipe(
                          v.array(
                            v.object({
                              id: v.pipe(v.string(), v.description('SSO identity ID')),
                              name: v.pipe(
                                v.string(),
                                v.description("User's identifier at the auth provider"),
                              ),
                              organization: v.pipe(
                                v.object({
                                  slug: v.pipe(v.string(), v.description('Organization slug')),
                                  name: v.pipe(v.string(), v.description('Organization name')),
                                }),
                                v.description('Organization the auth provider belongs to'),
                              ),
                              provider: v.pipe(
                                v.object({
                                  id: v.pipe(
                                    v.string(),
                                    v.description('Auth provider key, such as google or saml2'),
                                  ),
                                  name: v.pipe(
                                    v.string(),
                                    v.description('Display name of the auth provider'),
                                  ),
                                }),
                                v.description('Auth provider of the identity'),
                              ),
                              dateVerified: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description(
                                  'When the identity was last verified by signing in through the auth provider',
                                ),
                              ),
                              dateSynced: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description(
                                  'When the identity was last synced from the auth provider',
                                ),
                              ),
                            }),
                          ),
                          v.description(
                            'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                          ),
                        ),
                      ),
                      avatar: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              avatarType: v.pipe(
                                v.picklist(['letter_avatar', 'upload', 'gravatar']),
                                v.description('Avatar type'),
                              ),
                              avatarUuid: v.pipe(
                                v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                                v.description('ID of the uploaded avatar image, or null'),
                              ),
                              avatarUrl: v.pipe(
                                v.nullable(v.string()),
                                v.description('URL of the avatar image, or null if none is set'),
                              ),
                            }),
                          ),
                          v.description('User avatar'),
                        ),
                      ),
                      authenticators: v.optional(
                        v.pipe(
                          v.array(
                            v.object({
                              id: v.pipe(v.string(), v.description('Authenticator ID')),
                              type: v.pipe(
                                v.string(),
                                v.description(
                                  'Authenticator type, such as totp, sms, u2f or recovery',
                                ),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('Display name of the authenticator type'),
                              ),
                              dateCreated: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description('When the authenticator was added'),
                              ),
                              dateUsed: v.pipe(
                                v.nullable(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                ),
                                v.description('When the authenticator was last used, or null'),
                              ),
                            }),
                          ),
                          v.description(
                            'Two-factor authenticators of the user, without backup methods such as recovery codes',
                          ),
                        ),
                      ),
                      canReset2fa: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                          ),
                        ),
                      ),
                      id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('User ID')),
                      name: v.pipe(
                        v.string(),
                        v.description(
                          "Display name: the user's name, or their email or username if no name is set",
                        ),
                      ),
                      username: v.pipe(v.string(), v.description('Username')),
                      email: v.pipe(v.string(), v.description('Primary email address')),
                      avatarUrl: v.pipe(
                        v.string(),
                        v.description('Gravatar URL for the primary email address'),
                      ),
                      isActive: v.pipe(v.boolean(), v.description('Whether the account is active')),
                      isSuspended: v.pipe(
                        v.boolean(),
                        v.description(
                          "Whether the account is suspended. Suspended users can't sign in",
                        ),
                      ),
                      hasPasswordAuth: v.pipe(
                        v.boolean(),
                        v.description('Whether the user has a password set'),
                      ),
                      isManaged: v.pipe(
                        v.boolean(),
                        v.description(
                          'Whether the account is managed, which stops the user from changing their username, password and similar details',
                        ),
                      ),
                      dateJoined: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('When the account was created'),
                      ),
                      lastLogin: v.pipe(
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        v.description('When the user last signed in, or null'),
                      ),
                      has2fa: v.pipe(
                        v.boolean(),
                        v.description('Whether the user has two-factor authentication enabled'),
                      ),
                      lastActive: v.pipe(
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        v.description('When the user was last active, or null'),
                      ),
                      isSuperuser: v.pipe(
                        v.boolean(),
                        v.description('Whether the user is a superuser'),
                      ),
                      isStaff: v.pipe(
                        v.boolean(),
                        v.description('Whether the user has staff status'),
                      ),
                      experiments: v.pipe(
                        v.record(v.string(), v.string()),
                        v.description('Deprecated. Always an empty object'),
                      ),
                      emails: v.pipe(
                        v.array(
                          v.object({
                            id: v.pipe(v.string(), v.description('Email ID')),
                            email: v.pipe(v.string(), v.description('Email address')),
                            is_verified: v.pipe(
                              v.boolean(),
                              v.description('Whether the email address is verified'),
                            ),
                          }),
                        ),
                        v.description(
                          'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                        ),
                      ),
                      options: v.pipe(
                        v.object({
                          theme: v.pipe(
                            v.string(),
                            v.description(
                              'UI theme: "light", "dark" or "system". Defaults to "system"',
                            ),
                          ),
                          language: v.pipe(
                            v.string(),
                            v.description('UI language code, such as `en`'),
                          ),
                          stacktraceOrder: v.pipe(
                            v.union([v.literal(-1), v.literal(1), v.literal(2)]),
                            v.description(
                              'Stack trace frame order: -1 for the default (most recent first), 1 for most recent last, 2 for most recent first',
                            ),
                          ),
                          defaultIssueEvent: v.pipe(
                            v.string(),
                            v.description(
                              'Event shown by default on issue details: "recommended", "latest" or "oldest"',
                            ),
                          ),
                          timezone: v.pipe(
                            v.string(),
                            v.description('Time zone for displayed dates, such as `UTC`'),
                          ),
                          clock24Hours: v.pipe(
                            v.boolean(),
                            v.description('Whether times are shown in 24-hour format'),
                          ),
                          prefersIssueDetailsStreamlinedUI: v.pipe(
                            v.nullable(v.boolean()),
                            v.description(
                              "Whether the user prefers the streamlined issue details UI, or null if they haven't chosen",
                            ),
                          ),
                        }),
                        v.description('Preferences of the user'),
                      ),
                      flags: v.pipe(
                        v.object({
                          newsletter_consent_prompt: v.pipe(
                            v.boolean(),
                            v.description('Whether to ask the user for newsletter consent'),
                          ),
                        }),
                        v.description('Account flags of the user'),
                      ),
                    }),
                  ),
                  v.description(
                    'The authenticated user, or null for anonymous requests and requests made with an API key or organization auth token',
                  ),
                ),
              }),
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
