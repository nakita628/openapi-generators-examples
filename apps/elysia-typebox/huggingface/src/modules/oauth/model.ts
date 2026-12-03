import { t, type UnwrapSchema } from 'elysia'

export const OauthModel = {
  postOauthRegisterBody: t.Object({
    redirect_uris: t.Optional(t.Array(t.String({ format: 'uri' }))),
    client_name: t.Optional(t.String()),
    client_uri: t.Optional(t.String({ format: 'uri' })),
    logo_uri: t.Optional(t.String({ format: 'uri' })),
    scope: t.Optional(t.String()),
    contacts: t.Optional(t.Array(t.String())),
    token_endpoint_auth_method: t.Optional(
      t.UnionEnum(['client_secret_basic', 'none', 'client_secret_post'], { default: undefined }),
    ),
    software_id: t.Optional(t.String()),
    software_version: t.Optional(t.String()),
  }),
  postOauthRegisterResponse201: t.Object(
    {
      client_id: t.String(),
      client_secret: t.Optional(t.String()),
      client_id_issued_at: t.Number(),
      client_secret_expires_at: t.Number(),
      redirect_uris: t.Array(t.String({ format: 'uri' })),
      client_name: t.Optional(t.String()),
      client_uri: t.Optional(t.String({ format: 'uri' })),
      logo_uri: t.Optional(t.String({ format: 'uri' })),
      scope: t.String(),
      grant_types: t.Readonly(
        t.Array(
          t.UnionEnum(
            [
              'urn:ietf:params:oauth:grant-type:token-exchange',
              'urn:ietf:params:oauth:grant-type:device_code',
              'authorization_code',
              'refresh_token',
            ],
            { default: undefined },
          ),
          { readOnly: true },
        ),
      ),
      contacts: t.Optional(t.Array(t.String())),
      token_endpoint_auth_method: t.Optional(
        t.UnionEnum(['client_secret_basic', 'none', 'client_secret_post'], { default: undefined }),
      ),
      software_id: t.Optional(t.String()),
      software_version: t.Optional(t.String()),
    },
    { additionalProperties: false },
  ),
  postOauthDeviceBody: t.Object(
    { client_id: t.String(), scope: t.Optional(t.String()) },
    {
      description:
        'Initiate device authorization as per https://datatracker.ietf.org/doc/html/rfc8628#section-3.1',
    },
  ),
  postOauthDeviceResponse200: t.Object(
    {
      device_code: t.String(),
      user_code: t.String(),
      verification_uri: t.String(),
      expires_in: t.Number(),
    },
    { additionalProperties: false },
  ),
  getOauthUserinfoResponse200: t.Object(
    {
      sub: t.String({ description: 'ID of the user' }),
      name: t.Optional(t.String({ description: 'Full name of the user' })),
      preferred_username: t.Optional(t.String({ description: 'Username of the user' })),
      profile: t.Optional(t.String({ format: 'uri', description: 'Profile URL of the user' })),
      picture: t.Optional(t.String({ format: 'uri', description: 'Avatar URL of the user' })),
      website: t.Optional(t.String({ format: 'uri', description: 'Website of the user' })),
      email: t.Optional(t.String({ description: 'Email of the user' })),
      email_verified: t.Optional(t.Boolean({ description: 'Whether the email is verified' })),
      hardwareItems: t.Optional(
        t.Array(
          t.Object(
            {
              sku: t.Tuple([t.String(), t.String(), t.String()]),
              mem: t.Number({ description: 'Memory in GB' }),
              num: t.Number({ description: 'Number of units' }),
              isPrimary: t.Optional(t.Literal(true)),
            },
            { additionalProperties: false },
          ),
          {
            description:
              "The user's hardware items, if the `profile` scope is granted and the user did not set them as private",
          },
        ),
      ),
      isPro: t.Boolean({ description: 'Whether the user is a Pro user' }),
      canPay: t.Optional(
        t.Boolean({
          description: 'Whether the user has access to billing. You should check `canPay` first.',
        }),
      ),
      billingMode: t.Optional(
        t.UnionEnum(['prepaid', 'postpaid'], {
          description: 'Whether the user is on prepaid or postpaid billing',
          default: undefined,
        }),
      ),
      groups: t.Array(t.String(), {
        description:
          'Names of the organizations the user belongs to, as a list of strings for OIDC clients syncing groups from a claim',
      }),
      orgs: t.Array(
        t.Object(
          {
            sub: t.String({ description: 'ID of the organization' }),
            name: t.String({ description: 'Name of the organization' }),
            picture: t.String({ format: 'uri', description: 'Avatar URL of the organization' }),
            preferred_username: t.String({ description: 'Username of the organization' }),
            plan: t.Optional(
              t.UnionEnum(['team', 'enterprise', 'plus', 'academia'], { default: undefined }),
            ),
            canPay: t.Optional(t.Boolean()),
            billingMode: t.Optional(t.UnionEnum(['prepaid', 'postpaid'], { default: undefined })),
            roleInOrg: t.Optional(
              t.UnionEnum(['admin', 'write', 'contributor', 'read', 'no_access'], {
                default: undefined,
              }),
            ),
            securityRestrictions: t.Optional(
              t.Array(
                t.UnionEnum(['mfa', 'token-policy', 'token-revoked', 'sso', 'ip'], {
                  default: undefined,
                }),
                {
                  description:
                    'Current security restrictions for accessing data in this organization with current authentication method',
                },
              ),
            ),
            resourceGroups: t.Optional(
              t.Array(
                t.Object(
                  {
                    sub: t.String(),
                    name: t.String(),
                    role: t.UnionEnum(['admin', 'write', 'contributor', 'read', 'no_access'], {
                      default: undefined,
                    }),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  postOauthUserinfoResponse200: t.Object(
    {
      sub: t.String({ description: 'ID of the user' }),
      name: t.Optional(t.String({ description: 'Full name of the user' })),
      preferred_username: t.Optional(t.String({ description: 'Username of the user' })),
      profile: t.Optional(t.String({ format: 'uri', description: 'Profile URL of the user' })),
      picture: t.Optional(t.String({ format: 'uri', description: 'Avatar URL of the user' })),
      website: t.Optional(t.String({ format: 'uri', description: 'Website of the user' })),
      email: t.Optional(t.String({ description: 'Email of the user' })),
      email_verified: t.Optional(t.Boolean({ description: 'Whether the email is verified' })),
      hardwareItems: t.Optional(
        t.Array(
          t.Object(
            {
              sku: t.Tuple([t.String(), t.String(), t.String()]),
              mem: t.Number({ description: 'Memory in GB' }),
              num: t.Number({ description: 'Number of units' }),
              isPrimary: t.Optional(t.Literal(true)),
            },
            { additionalProperties: false },
          ),
          {
            description:
              "The user's hardware items, if the `profile` scope is granted and the user did not set them as private",
          },
        ),
      ),
      isPro: t.Boolean({ description: 'Whether the user is a Pro user' }),
      canPay: t.Optional(
        t.Boolean({
          description: 'Whether the user has access to billing. You should check `canPay` first.',
        }),
      ),
      billingMode: t.Optional(
        t.UnionEnum(['prepaid', 'postpaid'], {
          description: 'Whether the user is on prepaid or postpaid billing',
          default: undefined,
        }),
      ),
      groups: t.Array(t.String(), {
        description:
          'Names of the organizations the user belongs to, as a list of strings for OIDC clients syncing groups from a claim',
      }),
      orgs: t.Array(
        t.Object(
          {
            sub: t.String({ description: 'ID of the organization' }),
            name: t.String({ description: 'Name of the organization' }),
            picture: t.String({ format: 'uri', description: 'Avatar URL of the organization' }),
            preferred_username: t.String({ description: 'Username of the organization' }),
            plan: t.Optional(
              t.UnionEnum(['team', 'enterprise', 'plus', 'academia'], { default: undefined }),
            ),
            canPay: t.Optional(t.Boolean()),
            billingMode: t.Optional(t.UnionEnum(['prepaid', 'postpaid'], { default: undefined })),
            roleInOrg: t.Optional(
              t.UnionEnum(['admin', 'write', 'contributor', 'read', 'no_access'], {
                default: undefined,
              }),
            ),
            securityRestrictions: t.Optional(
              t.Array(
                t.UnionEnum(['mfa', 'token-policy', 'token-revoked', 'sso', 'ip'], {
                  default: undefined,
                }),
                {
                  description:
                    'Current security restrictions for accessing data in this organization with current authentication method',
                },
              ),
            ),
            resourceGroups: t.Optional(
              t.Array(
                t.Object(
                  {
                    sub: t.String(),
                    name: t.String(),
                    role: t.UnionEnum(['admin', 'write', 'contributor', 'read', 'no_access'], {
                      default: undefined,
                    }),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    },
    { additionalProperties: false },
  ),
} as const

export type OauthModel = { [k in keyof typeof OauthModel]: UnwrapSchema<(typeof OauthModel)[k]> }
