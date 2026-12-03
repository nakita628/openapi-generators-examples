import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                version: type('string').describe('API version. Always "0"'),
                auth: type(
                  type({
                    scopes: type('string[]').describe(
                      'Scopes stored on the token or API key that authenticated the request',
                    ),
                  }),
                )
                  .or('null')
                  .describe(
                    'The credentials that authenticated the request, or null for session and anonymous requests',
                  ),
                user: type(
                  type({
                    'identities?': type(
                      type({
                        id: type('string').describe('SSO identity ID'),
                        name: type('string').describe("User's identifier at the auth provider"),
                        organization: type({
                          slug: type('string').describe('Organization slug'),
                          name: type('string').describe('Organization name'),
                        }).describe('Organization the auth provider belongs to'),
                        provider: type({
                          id: type('string').describe('Auth provider key, such as google or saml2'),
                          name: type('string').describe('Display name of the auth provider'),
                        }).describe('Auth provider of the identity'),
                        dateVerified: type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ).describe(
                          'When the identity was last verified by signing in through the auth provider',
                        ),
                        dateSynced: type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ).describe('When the identity was last synced from the auth provider'),
                      }),
                    )
                      .array()
                      .describe(
                        'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                      ),
                    'avatar?': type({
                      'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe(
                        'Avatar type',
                      ),
                      'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
                        .or('null')
                        .describe('ID of the uploaded avatar image, or null'),
                      'avatarUrl?': type('string | null').describe(
                        'URL of the avatar image, or null if none is set',
                      ),
                    }).describe('User avatar'),
                    'authenticators?': type(
                      type({
                        id: type('string').describe('Authenticator ID'),
                        type: type('string').describe(
                          'Authenticator type, such as totp, sms, u2f or recovery',
                        ),
                        name: type('string').describe('Display name of the authenticator type'),
                        dateCreated: type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ).describe('When the authenticator was added'),
                        dateUsed: type(
                          type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        )
                          .or('null')
                          .describe('When the authenticator was last used, or null'),
                      }),
                    )
                      .array()
                      .describe(
                        'Two-factor authenticators of the user, without backup methods such as recovery codes',
                      ),
                    'canReset2fa?': type('boolean').describe(
                      "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                    ),
                    id: type('string')
                      .and(/^[0-9]+$/)
                      .describe('User ID'),
                    name: type('string').describe(
                      "Display name: the user's name, or their email or username if no name is set",
                    ),
                    username: type('string').describe('Username'),
                    email: type('string').describe('Primary email address'),
                    avatarUrl: type('string').describe(
                      'Gravatar URL for the primary email address',
                    ),
                    isActive: type('boolean').describe('Whether the account is active'),
                    isSuspended: type('boolean').describe(
                      "Whether the account is suspended. Suspended users can't sign in",
                    ),
                    hasPasswordAuth: type('boolean').describe(
                      'Whether the user has a password set',
                    ),
                    isManaged: type('boolean').describe(
                      'Whether the account is managed, which stops the user from changing their username, password and similar details',
                    ),
                    dateJoined: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('When the account was created'),
                    lastLogin: type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    )
                      .or('null')
                      .describe('When the user last signed in, or null'),
                    has2fa: type('boolean').describe(
                      'Whether the user has two-factor authentication enabled',
                    ),
                    lastActive: type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    )
                      .or('null')
                      .describe('When the user was last active, or null'),
                    isSuperuser: type('boolean').describe('Whether the user is a superuser'),
                    isStaff: type('boolean').describe('Whether the user has staff status'),
                    experiments: type({ '[string]': 'string' }).describe(
                      'Deprecated. Always an empty object',
                    ),
                    emails: type(
                      type({
                        id: type('string').describe('Email ID'),
                        email: type('string').describe('Email address'),
                        is_verified: type('boolean').describe(
                          'Whether the email address is verified',
                        ),
                      }),
                    )
                      .array()
                      .describe(
                        'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                      ),
                    options: type({
                      theme: type('string').describe(
                        'UI theme: "light", "dark" or "system". Defaults to "system"',
                      ),
                      language: type('string').describe('UI language code, such as `en`'),
                      stacktraceOrder: type('-1 | 1 | 2').describe(
                        'Stack trace frame order: -1 for the default (most recent first), 1 for most recent last, 2 for most recent first',
                      ),
                      defaultIssueEvent: type('string').describe(
                        'Event shown by default on issue details: "recommended", "latest" or "oldest"',
                      ),
                      timezone: type('string').describe(
                        'Time zone for displayed dates, such as `UTC`',
                      ),
                      clock24Hours: type('boolean').describe(
                        'Whether times are shown in 24-hour format',
                      ),
                      prefersIssueDetailsStreamlinedUI: type('boolean | null').describe(
                        "Whether the user prefers the streamlined issue details UI, or null if they haven't chosen",
                      ),
                    }).describe('Preferences of the user'),
                    flags: type({
                      newsletter_consent_prompt: type('boolean').describe(
                        'Whether to ask the user for newsletter consent',
                      ),
                    }).describe('Account flags of the user'),
                  }),
                )
                  .or('null')
                  .describe(
                    'The authenticated user, or null for anonymous requests and requests made with an API key or organization auth token',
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
