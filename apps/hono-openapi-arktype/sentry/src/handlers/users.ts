import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const usersHandler = new Hono().get(
  '/users/:user_id/',
  describeRoute({
    operationId: 'retrieveUserDetails',
    description:
      "Return the authenticated user's account details, including email addresses,\ntwo-factor authenticators, SSO identities and preferences. Use `me` as the\n`user_id`.\n\nAny personal auth token or OAuth application token can call this endpoint for its\nown user, and no scope is required. Tokens can't read other users: requesting\nanother user's ID returns 403. Org auth tokens and integration tokens have no user\nand can't call it.",
    summary: "Retrieve a User's Details",
    tags: ['Users'],
    security: [{ auth_token: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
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
                avatarUrl: type('string').describe('Gravatar URL for the primary email address'),
                isActive: type('boolean').describe('Whether the account is active'),
                isSuspended: type('boolean').describe(
                  "Whether the account is suspended. Suspended users can't sign in",
                ),
                hasPasswordAuth: type('boolean').describe('Whether the user has a password set'),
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
                    is_verified: type('boolean').describe('Whether the email address is verified'),
                  }),
                )
                  .array()
                  .describe(
                    'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                  ),
                permissions: type('string[]').describe(
                  'Sentry staff permissions granted to the user, such as users.admin. Empty for most users',
                ),
                'options?': type({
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
                  timezone: type('string').describe('Time zone for displayed dates, such as `UTC`'),
                  clock24Hours: type('boolean').describe(
                    'Whether times are shown in 24-hour format',
                  ),
                  prefersIssueDetailsStreamlinedUI: type('boolean | null').describe(
                    "Whether the user prefers the streamlined issue details UI, or null if they haven't chosen",
                  ),
                }).describe("The user's preferences. Only included for the requesting user"),
                'flags?': type({
                  newsletter_consent_prompt: type('boolean').describe(
                    'Whether to ask the user for newsletter consent',
                  ),
                }).describe('Account flags. Only included for the requesting user'),
              }),
            ),
            examples: {
              RetrieveYourUserDetails: {
                value: {
                  id: '1',
                  name: 'Jane Doe',
                  username: 'jane@example.com',
                  email: 'jane@example.com',
                  avatarUrl:
                    'https://gravatar.com/avatar/0123456789abcdef0123456789abcdef?s=32&d=mm',
                  isActive: true,
                  isSuspended: false,
                  hasPasswordAuth: true,
                  isManaged: false,
                  dateJoined: '2023-03-01T17:42:12.547383Z',
                  lastLogin: '2024-07-16T15:36:46.048343Z',
                  has2fa: true,
                  lastActive: '2024-07-17T09:12:44.104915Z',
                  isSuperuser: false,
                  isStaff: false,
                  experiments: {},
                  emails: [{ id: '1', email: 'jane@example.com', is_verified: true }],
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
                  authenticators: [
                    {
                      id: '1',
                      type: 'totp',
                      name: 'Authenticator App',
                      dateCreated: '2023-03-01T17:45:01.120941Z',
                      dateUsed: '2024-07-16T15:36:40.501876Z',
                    },
                  ],
                  permissions: [],
                },
                summary: 'Retrieve your user details',
              },
            },
          },
        },
        description: '',
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
      '404': { description: 'Not Found' },
    },
  }),
  validator('param', type({ user_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
