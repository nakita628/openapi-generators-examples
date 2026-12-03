import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  retrieveApiIndexResponse200: t.Object({
    version: t.String({ description: 'API version. Always "0"' }),
    auth: t.Union([
      t.Object(
        {
          scopes: t.Array(t.String(), {
            description: 'Scopes stored on the token or API key that authenticated the request',
          }),
        },
        {
          description:
            'The credentials that authenticated the request, or null for session and anonymous requests',
        },
      ),
      t.Null(),
    ]),
    user: t.Union([
      t.Object(
        {
          identities: t.Optional(
            t.Array(
              t.Object({
                id: t.String({ description: 'SSO identity ID' }),
                name: t.String({ description: "User's identifier at the auth provider" }),
                organization: t.Object(
                  {
                    slug: t.String({ description: 'Organization slug' }),
                    name: t.String({ description: 'Organization name' }),
                  },
                  { description: 'Organization the auth provider belongs to' },
                ),
                provider: t.Object(
                  {
                    id: t.String({ description: 'Auth provider key, such as google or saml2' }),
                    name: t.String({ description: 'Display name of the auth provider' }),
                  },
                  { description: 'Auth provider of the identity' },
                ),
                dateVerified: t.Date({
                  description:
                    'When the identity was last verified by signing in through the auth provider',
                }),
                dateSynced: t.Date({
                  description: 'When the identity was last synced from the auth provider',
                }),
              }),
              {
                description:
                  'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
              },
            ),
          ),
          avatar: t.Optional(
            t.Object(
              {
                avatarType: t.Optional(
                  t.UnionEnum(['letter_avatar', 'upload', 'gravatar'], {
                    description: 'Avatar type',
                    default: undefined,
                  }),
                ),
                avatarUuid: t.Optional(
                  t.Union([
                    t.String({
                      pattern: '^[0-9a-f]{32}$',
                      description: 'ID of the uploaded avatar image, or null',
                    }),
                    t.Null(),
                  ]),
                ),
                avatarUrl: t.Optional(
                  t.Union([
                    t.String({ description: 'URL of the avatar image, or null if none is set' }),
                    t.Null(),
                  ]),
                ),
              },
              { description: 'User avatar' },
            ),
          ),
          authenticators: t.Optional(
            t.Array(
              t.Object({
                id: t.String({ description: 'Authenticator ID' }),
                type: t.String({
                  description: 'Authenticator type, such as totp, sms, u2f or recovery',
                }),
                name: t.String({ description: 'Display name of the authenticator type' }),
                dateCreated: t.Date({ description: 'When the authenticator was added' }),
                dateUsed: t.Union([
                  t.Date({ description: 'When the authenticator was last used, or null' }),
                  t.Null(),
                ]),
              }),
              {
                description:
                  'Two-factor authenticators of the user, without backup methods such as recovery codes',
              },
            ),
          ),
          canReset2fa: t.Optional(
            t.Boolean({
              description:
                "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
            }),
          ),
          id: t.String({ pattern: '^[0-9]+$', description: 'User ID' }),
          name: t.String({
            description:
              "Display name: the user's name, or their email or username if no name is set",
          }),
          username: t.String({ description: 'Username' }),
          email: t.String({ description: 'Primary email address' }),
          avatarUrl: t.String({ description: 'Gravatar URL for the primary email address' }),
          isActive: t.Boolean({ description: 'Whether the account is active' }),
          isSuspended: t.Boolean({
            description: "Whether the account is suspended. Suspended users can't sign in",
          }),
          hasPasswordAuth: t.Boolean({ description: 'Whether the user has a password set' }),
          isManaged: t.Boolean({
            description:
              'Whether the account is managed, which stops the user from changing their username, password and similar details',
          }),
          dateJoined: t.Date({ description: 'When the account was created' }),
          lastLogin: t.Union([
            t.Date({ description: 'When the user last signed in, or null' }),
            t.Null(),
          ]),
          has2fa: t.Boolean({
            description: 'Whether the user has two-factor authentication enabled',
          }),
          lastActive: t.Union([
            t.Date({ description: 'When the user was last active, or null' }),
            t.Null(),
          ]),
          isSuperuser: t.Boolean({ description: 'Whether the user is a superuser' }),
          isStaff: t.Boolean({ description: 'Whether the user has staff status' }),
          experiments: t.Record(t.String(), t.String(), {
            description: 'Deprecated. Always an empty object',
          }),
          emails: t.Array(
            t.Object({
              id: t.String({ description: 'Email ID' }),
              email: t.String({ description: 'Email address' }),
              is_verified: t.Boolean({ description: 'Whether the email address is verified' }),
            }),
            {
              description:
                'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
            },
          ),
          options: t.Object(
            {
              theme: t.String({
                description: 'UI theme: "light", "dark" or "system". Defaults to "system"',
              }),
              language: t.String({ description: 'UI language code, such as `en`' }),
              stacktraceOrder: t.UnionEnum([-1, 1, 2], {
                description:
                  'Stack trace frame order: -1 for the default (most recent first), 1 for most recent last, 2 for most recent first',
                default: undefined,
              }),
              defaultIssueEvent: t.String({
                description:
                  'Event shown by default on issue details: "recommended", "latest" or "oldest"',
              }),
              timezone: t.String({ description: 'Time zone for displayed dates, such as `UTC`' }),
              clock24Hours: t.Boolean({ description: 'Whether times are shown in 24-hour format' }),
              prefersIssueDetailsStreamlinedUI: t.Union([
                t.Boolean({
                  description:
                    "Whether the user prefers the streamlined issue details UI, or null if they haven't chosen",
                }),
                t.Null(),
              ]),
            },
            { description: 'Preferences of the user' },
          ),
          flags: t.Object(
            {
              newsletter_consent_prompt: t.Boolean({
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
      t.Null(),
    ]),
  }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
