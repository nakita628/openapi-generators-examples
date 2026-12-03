import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                identities: z
                  .array(
                    z.object({
                      id: z.string().meta({ description: 'SSO identity ID' }),
                      name: z
                        .string()
                        .meta({ description: "User's identifier at the auth provider" }),
                      organization: z
                        .object({
                          slug: z.string().meta({ description: 'Organization slug' }),
                          name: z.string().meta({ description: 'Organization name' }),
                        })
                        .meta({ description: 'Organization the auth provider belongs to' }),
                      provider: z
                        .object({
                          id: z
                            .string()
                            .meta({ description: 'Auth provider key, such as google or saml2' }),
                          name: z
                            .string()
                            .meta({ description: 'Display name of the auth provider' }),
                        })
                        .meta({ description: 'Auth provider of the identity' }),
                      dateVerified: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description:
                            'When the identity was last verified by signing in through the auth provider',
                        }),
                      dateSynced: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description: 'When the identity was last synced from the auth provider',
                        }),
                    }),
                  )
                  .meta({
                    description:
                      'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                  })
                  .exactOptional(),
                avatar: z
                  .object({
                    avatarType: z
                      .enum(['letter_avatar', 'upload', 'gravatar'])
                      .meta({ description: 'Avatar type' })
                      .exactOptional(),
                    avatarUuid: z
                      .string()
                      .regex(/^[0-9a-f]{32}$/)
                      .nullable()
                      .meta({ description: 'ID of the uploaded avatar image, or null' })
                      .exactOptional(),
                    avatarUrl: z
                      .string()
                      .nullable()
                      .meta({ description: 'URL of the avatar image, or null if none is set' })
                      .exactOptional(),
                  })
                  .meta({ description: 'User avatar' })
                  .exactOptional(),
                authenticators: z
                  .array(
                    z.object({
                      id: z.string().meta({ description: 'Authenticator ID' }),
                      type: z
                        .string()
                        .meta({
                          description: 'Authenticator type, such as totp, sms, u2f or recovery',
                        }),
                      name: z
                        .string()
                        .meta({ description: 'Display name of the authenticator type' }),
                      dateCreated: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'When the authenticator was added' }),
                      dateUsed: z.iso
                        .datetime({ offset: true })
                        .nullable()
                        .meta({ description: 'When the authenticator was last used, or null' }),
                    }),
                  )
                  .meta({
                    description:
                      'Two-factor authenticators of the user, without backup methods such as recovery codes',
                  })
                  .exactOptional(),
                canReset2fa: z
                  .boolean()
                  .meta({
                    description:
                      "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                  })
                  .exactOptional(),
                id: z
                  .string()
                  .regex(/^[0-9]+$/)
                  .meta({ description: 'User ID' }),
                name: z
                  .string()
                  .meta({
                    description:
                      "Display name: the user's name, or their email or username if no name is set",
                  }),
                username: z.string().meta({ description: 'Username' }),
                email: z.string().meta({ description: 'Primary email address' }),
                avatarUrl: z
                  .string()
                  .meta({ description: 'Gravatar URL for the primary email address' }),
                isActive: z.boolean().meta({ description: 'Whether the account is active' }),
                isSuspended: z
                  .boolean()
                  .meta({
                    description: "Whether the account is suspended. Suspended users can't sign in",
                  }),
                hasPasswordAuth: z
                  .boolean()
                  .meta({ description: 'Whether the user has a password set' }),
                isManaged: z
                  .boolean()
                  .meta({
                    description:
                      'Whether the account is managed, which stops the user from changing their username, password and similar details',
                  }),
                dateJoined: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'When the account was created' }),
                lastLogin: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: 'When the user last signed in, or null' }),
                has2fa: z
                  .boolean()
                  .meta({ description: 'Whether the user has two-factor authentication enabled' }),
                lastActive: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: 'When the user was last active, or null' }),
                isSuperuser: z.boolean().meta({ description: 'Whether the user is a superuser' }),
                isStaff: z.boolean().meta({ description: 'Whether the user has staff status' }),
                experiments: z
                  .record(z.string(), z.string())
                  .meta({ description: 'Deprecated. Always an empty object' }),
                emails: z
                  .array(
                    z.object({
                      id: z.string().meta({ description: 'Email ID' }),
                      email: z.string().meta({ description: 'Email address' }),
                      is_verified: z
                        .boolean()
                        .meta({ description: 'Whether the email address is verified' }),
                    }),
                  )
                  .meta({
                    description:
                      'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                  }),
                permissions: z
                  .array(z.string())
                  .meta({
                    description:
                      'Sentry staff permissions granted to the user, such as users.admin. Empty for most users',
                  }),
                options: z
                  .object({
                    theme: z
                      .string()
                      .meta({
                        description: 'UI theme: "light", "dark" or "system". Defaults to "system"',
                      }),
                    language: z.string().meta({ description: 'UI language code, such as `en`' }),
                    stacktraceOrder: z
                      .union([z.literal(-1), z.literal(1), z.literal(2)])
                      .meta({
                        description:
                          'Stack trace frame order: -1 for the default (most recent first), 1 for most recent last, 2 for most recent first',
                      }),
                    defaultIssueEvent: z
                      .string()
                      .meta({
                        description:
                          'Event shown by default on issue details: "recommended", "latest" or "oldest"',
                      }),
                    timezone: z
                      .string()
                      .meta({ description: 'Time zone for displayed dates, such as `UTC`' }),
                    clock24Hours: z
                      .boolean()
                      .meta({ description: 'Whether times are shown in 24-hour format' }),
                    prefersIssueDetailsStreamlinedUI: z
                      .boolean()
                      .nullable()
                      .meta({
                        description:
                          "Whether the user prefers the streamlined issue details UI, or null if they haven't chosen",
                      }),
                  })
                  .meta({
                    description: "The user's preferences. Only included for the requesting user",
                  })
                  .exactOptional(),
                flags: z
                  .object({
                    newsletter_consent_prompt: z
                      .boolean()
                      .meta({ description: 'Whether to ask the user for newsletter consent' }),
                  })
                  .meta({ description: 'Account flags. Only included for the requesting user' })
                  .exactOptional(),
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
  validator('param', z.object({ user_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
