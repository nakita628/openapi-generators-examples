import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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
              toStandardSchemaV1(
                Type.Object({
                  version: Type.String({ description: 'API version. Always "0"' }),
                  auth: Type.Union([
                    Type.Object(
                      {
                        scopes: Type.Array(Type.String(), {
                          description:
                            'Scopes stored on the token or API key that authenticated the request',
                        }),
                      },
                      {
                        description:
                          'The credentials that authenticated the request, or null for session and anonymous requests',
                      },
                    ),
                    Type.Null(),
                  ]),
                  user: Type.Union([
                    Type.Object(
                      {
                        identities: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.String({ description: 'SSO identity ID' }),
                              name: Type.String({
                                description: "User's identifier at the auth provider",
                              }),
                              organization: Type.Object(
                                {
                                  slug: Type.String({ description: 'Organization slug' }),
                                  name: Type.String({ description: 'Organization name' }),
                                },
                                { description: 'Organization the auth provider belongs to' },
                              ),
                              provider: Type.Object(
                                {
                                  id: Type.String({
                                    description: 'Auth provider key, such as google or saml2',
                                  }),
                                  name: Type.String({
                                    description: 'Display name of the auth provider',
                                  }),
                                },
                                { description: 'Auth provider of the identity' },
                              ),
                              dateVerified: Type.String({
                                format: 'date-time',
                                description:
                                  'When the identity was last verified by signing in through the auth provider',
                              }),
                              dateSynced: Type.String({
                                format: 'date-time',
                                description:
                                  'When the identity was last synced from the auth provider',
                              }),
                            }),
                            {
                              description:
                                'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                            },
                          ),
                        ),
                        avatar: Type.Optional(
                          Type.Object(
                            {
                              avatarType: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('letter_avatar'),
                                    Type.Literal('upload'),
                                    Type.Literal('gravatar'),
                                  ],
                                  { description: 'Avatar type' },
                                ),
                              ),
                              avatarUuid: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    pattern: '^[0-9a-f]{32}$',
                                    description: 'ID of the uploaded avatar image, or null',
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              avatarUrl: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    description: 'URL of the avatar image, or null if none is set',
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                            },
                            { description: 'User avatar' },
                          ),
                        ),
                        authenticators: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.String({ description: 'Authenticator ID' }),
                              type: Type.String({
                                description:
                                  'Authenticator type, such as totp, sms, u2f or recovery',
                              }),
                              name: Type.String({
                                description: 'Display name of the authenticator type',
                              }),
                              dateCreated: Type.String({
                                format: 'date-time',
                                description: 'When the authenticator was added',
                              }),
                              dateUsed: Type.Union([
                                Type.String({
                                  format: 'date-time',
                                  description: 'When the authenticator was last used, or null',
                                }),
                                Type.Null(),
                              ]),
                            }),
                            {
                              description:
                                'Two-factor authenticators of the user, without backup methods such as recovery codes',
                            },
                          ),
                        ),
                        canReset2fa: Type.Optional(
                          Type.Boolean({
                            description:
                              "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                          }),
                        ),
                        id: Type.String({ pattern: '^[0-9]+$', description: 'User ID' }),
                        name: Type.String({
                          description:
                            "Display name: the user's name, or their email or username if no name is set",
                        }),
                        username: Type.String({ description: 'Username' }),
                        email: Type.String({ description: 'Primary email address' }),
                        avatarUrl: Type.String({
                          description: 'Gravatar URL for the primary email address',
                        }),
                        isActive: Type.Boolean({ description: 'Whether the account is active' }),
                        isSuspended: Type.Boolean({
                          description:
                            "Whether the account is suspended. Suspended users can't sign in",
                        }),
                        hasPasswordAuth: Type.Boolean({
                          description: 'Whether the user has a password set',
                        }),
                        isManaged: Type.Boolean({
                          description:
                            'Whether the account is managed, which stops the user from changing their username, password and similar details',
                        }),
                        dateJoined: Type.String({
                          format: 'date-time',
                          description: 'When the account was created',
                        }),
                        lastLogin: Type.Union([
                          Type.String({
                            format: 'date-time',
                            description: 'When the user last signed in, or null',
                          }),
                          Type.Null(),
                        ]),
                        has2fa: Type.Boolean({
                          description: 'Whether the user has two-factor authentication enabled',
                        }),
                        lastActive: Type.Union([
                          Type.String({
                            format: 'date-time',
                            description: 'When the user was last active, or null',
                          }),
                          Type.Null(),
                        ]),
                        isSuperuser: Type.Boolean({
                          description: 'Whether the user is a superuser',
                        }),
                        isStaff: Type.Boolean({ description: 'Whether the user has staff status' }),
                        experiments: Type.Record(Type.String(), Type.String(), {
                          description: 'Deprecated. Always an empty object',
                        }),
                        emails: Type.Array(
                          Type.Object({
                            id: Type.String({ description: 'Email ID' }),
                            email: Type.String({ description: 'Email address' }),
                            is_verified: Type.Boolean({
                              description: 'Whether the email address is verified',
                            }),
                          }),
                          {
                            description:
                              'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                          },
                        ),
                        options: Type.Object(
                          {
                            theme: Type.String({
                              description:
                                'UI theme: "light", "dark" or "system". Defaults to "system"',
                            }),
                            language: Type.String({
                              description: 'UI language code, such as `en`',
                            }),
                            stacktraceOrder: Type.Union(
                              [Type.Literal(-1), Type.Literal(1), Type.Literal(2)],
                              {
                                description:
                                  'Stack trace frame order: -1 for the default (most recent first), 1 for most recent last, 2 for most recent first',
                              },
                            ),
                            defaultIssueEvent: Type.String({
                              description:
                                'Event shown by default on issue details: "recommended", "latest" or "oldest"',
                            }),
                            timezone: Type.String({
                              description: 'Time zone for displayed dates, such as `UTC`',
                            }),
                            clock24Hours: Type.Boolean({
                              description: 'Whether times are shown in 24-hour format',
                            }),
                            prefersIssueDetailsStreamlinedUI: Type.Union([
                              Type.Boolean({
                                description:
                                  "Whether the user prefers the streamlined issue details UI, or null if they haven't chosen",
                              }),
                              Type.Null(),
                            ]),
                          },
                          { description: 'Preferences of the user' },
                        ),
                        flags: Type.Object(
                          {
                            newsletter_consent_prompt: Type.Boolean({
                              description: 'Whether to ask the user for newsletter consent',
                            }),
                          },
                          { description: 'Account flags of the user' },
                        ),
                      },
                      {
                        description:
                          'The authenticated user, or null for anonymous requests and requests made with an API key or organization auth token',
                      },
                    ),
                    Type.Null(),
                  ]),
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
