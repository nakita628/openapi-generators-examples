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

export const oauthHandler = new Hono()
  .post(
    '/oauth/register',
    describeRoute({
      summary: 'Register OAuth app',
      tags: ['oauth'],
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      client_id: Type.String(),
                      client_secret: Type.Optional(Type.String()),
                      client_id_issued_at: Type.Number(),
                      client_secret_expires_at: Type.Number(),
                      redirect_uris: Type.Array(Type.String({ format: 'uri' })),
                      client_name: Type.Optional(Type.String()),
                      client_uri: Type.Optional(Type.String({ format: 'uri' })),
                      logo_uri: Type.Optional(Type.String({ format: 'uri' })),
                      scope: Type.String(),
                      grant_types: Type.Array(
                        Type.Union([
                          Type.Literal('urn:ietf:params:oauth:grant-type:token-exchange'),
                          Type.Literal('urn:ietf:params:oauth:grant-type:device_code'),
                          Type.Literal('authorization_code'),
                          Type.Literal('refresh_token'),
                        ]),
                        { readOnly: true },
                      ),
                      contacts: Type.Optional(Type.Array(Type.String())),
                      token_endpoint_auth_method: Type.Optional(
                        Type.Union([
                          Type.Literal('client_secret_basic'),
                          Type.Literal('none'),
                          Type.Literal('client_secret_post'),
                        ]),
                      ),
                      software_id: Type.Optional(Type.String()),
                      software_version: Type.Optional(Type.String()),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
          description: 'Details of the OAuth app that was created',
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          redirect_uris: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
          client_name: Type.Optional(Type.String()),
          client_uri: Type.Optional(Type.String({ format: 'uri' })),
          logo_uri: Type.Optional(Type.String({ format: 'uri' })),
          scope: Type.Optional(Type.String()),
          contacts: Type.Optional(Type.Array(Type.String())),
          token_endpoint_auth_method: Type.Optional(
            Type.Union([
              Type.Literal('client_secret_basic'),
              Type.Literal('none'),
              Type.Literal('client_secret_post'),
            ]),
          ),
          software_id: Type.Optional(Type.String()),
          software_version: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/device',
    describeRoute({
      summary: 'Initiate device authorization',
      tags: ['oauth'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      device_code: Type.String(),
                      user_code: Type.String(),
                      verification_uri: Type.String(),
                      expires_in: Type.Number(),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
          description:
            'Details of the device code that was created as per https://datatracker.ietf.org/doc/html/rfc8628#section-3.2',
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { client_id: Type.String(), scope: Type.Optional(Type.String()) },
          {
            description:
              'Initiate device authorization as per https://datatracker.ietf.org/doc/html/rfc8628#section-3.1',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/userinfo',
    describeRoute({
      description:
        'Get information about the user. Only available through oauth access tokens. Information varies depending on the scope of the oauth app and what permissions the user granted to the oauth app.',
      summary: 'Get user info',
      tags: ['oauth'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      sub: Type.String({ description: 'ID of the user' }),
                      name: Type.Optional(Type.String({ description: 'Full name of the user' })),
                      preferred_username: Type.Optional(
                        Type.String({ description: 'Username of the user' }),
                      ),
                      profile: Type.Optional(
                        Type.String({ format: 'uri', description: 'Profile URL of the user' }),
                      ),
                      picture: Type.Optional(
                        Type.String({ format: 'uri', description: 'Avatar URL of the user' }),
                      ),
                      website: Type.Optional(
                        Type.String({ format: 'uri', description: 'Website of the user' }),
                      ),
                      email: Type.Optional(Type.String({ description: 'Email of the user' })),
                      email_verified: Type.Optional(
                        Type.Boolean({ description: 'Whether the email is verified' }),
                      ),
                      hardwareItems: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              sku: Type.Tuple([Type.String(), Type.String(), Type.String()], {
                                description: 'Hardware SKU as [type, vendor, model]',
                              }),
                              mem: Type.Number({ description: 'Memory in GB' }),
                              num: Type.Number({ description: 'Number of units' }),
                              isPrimary: Type.Optional(Type.Literal(true)),
                            },
                            { additionalProperties: false },
                          ),
                          {
                            description:
                              "The user's hardware items, if the `profile` scope is granted and the user did not set them as private",
                          },
                        ),
                      ),
                      isPro: Type.Boolean({ description: 'Whether the user is a Pro user' }),
                      canPay: Type.Optional(
                        Type.Boolean({
                          description:
                            'Whether the user has access to billing. You should check `canPay` first.',
                        }),
                      ),
                      billingMode: Type.Optional(
                        Type.Union([Type.Literal('prepaid'), Type.Literal('postpaid')], {
                          description: 'Whether the user is on prepaid or postpaid billing',
                        }),
                      ),
                      groups: Type.Array(Type.String(), {
                        description:
                          'Names of the organizations the user belongs to, as a list of strings for OIDC clients syncing groups from a claim',
                      }),
                      orgs: Type.Array(
                        Type.Object(
                          {
                            sub: Type.String({ description: 'ID of the organization' }),
                            name: Type.String({ description: 'Name of the organization' }),
                            picture: Type.String({
                              format: 'uri',
                              description: 'Avatar URL of the organization',
                            }),
                            preferred_username: Type.String({
                              description: 'Username of the organization',
                            }),
                            plan: Type.Optional(
                              Type.Union([
                                Type.Literal('team'),
                                Type.Literal('enterprise'),
                                Type.Literal('plus'),
                                Type.Literal('academia'),
                              ]),
                            ),
                            canPay: Type.Optional(Type.Boolean()),
                            billingMode: Type.Optional(
                              Type.Union([Type.Literal('prepaid'), Type.Literal('postpaid')]),
                            ),
                            roleInOrg: Type.Optional(
                              Type.Union([
                                Type.Literal('admin'),
                                Type.Literal('write'),
                                Type.Literal('contributor'),
                                Type.Literal('read'),
                                Type.Literal('no_access'),
                              ]),
                            ),
                            securityRestrictions: Type.Optional(
                              Type.Array(
                                Type.Union([
                                  Type.Literal('mfa'),
                                  Type.Literal('token-policy'),
                                  Type.Literal('token-revoked'),
                                  Type.Literal('sso'),
                                  Type.Literal('ip'),
                                ]),
                                {
                                  description:
                                    'Current security restrictions for accessing data in this organization with current authentication method',
                                },
                              ),
                            ),
                            resourceGroups: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    sub: Type.String(),
                                    name: Type.String(),
                                    role: Type.Union([
                                      Type.Literal('admin'),
                                      Type.Literal('write'),
                                      Type.Literal('contributor'),
                                      Type.Literal('read'),
                                      Type.Literal('no_access'),
                                    ]),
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
                ),
              ),
            },
          },
          description: 'User info',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/userinfo',
    describeRoute({
      description:
        'Get information about the user. Only available through oauth access tokens. Information varies depending on the scope of the oauth app and what permissions the user granted to the oauth app.',
      summary: 'Get user info',
      tags: ['oauth'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      sub: Type.String({ description: 'ID of the user' }),
                      name: Type.Optional(Type.String({ description: 'Full name of the user' })),
                      preferred_username: Type.Optional(
                        Type.String({ description: 'Username of the user' }),
                      ),
                      profile: Type.Optional(
                        Type.String({ format: 'uri', description: 'Profile URL of the user' }),
                      ),
                      picture: Type.Optional(
                        Type.String({ format: 'uri', description: 'Avatar URL of the user' }),
                      ),
                      website: Type.Optional(
                        Type.String({ format: 'uri', description: 'Website of the user' }),
                      ),
                      email: Type.Optional(Type.String({ description: 'Email of the user' })),
                      email_verified: Type.Optional(
                        Type.Boolean({ description: 'Whether the email is verified' }),
                      ),
                      hardwareItems: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              sku: Type.Tuple([Type.String(), Type.String(), Type.String()], {
                                description: 'Hardware SKU as [type, vendor, model]',
                              }),
                              mem: Type.Number({ description: 'Memory in GB' }),
                              num: Type.Number({ description: 'Number of units' }),
                              isPrimary: Type.Optional(Type.Literal(true)),
                            },
                            { additionalProperties: false },
                          ),
                          {
                            description:
                              "The user's hardware items, if the `profile` scope is granted and the user did not set them as private",
                          },
                        ),
                      ),
                      isPro: Type.Boolean({ description: 'Whether the user is a Pro user' }),
                      canPay: Type.Optional(
                        Type.Boolean({
                          description:
                            'Whether the user has access to billing. You should check `canPay` first.',
                        }),
                      ),
                      billingMode: Type.Optional(
                        Type.Union([Type.Literal('prepaid'), Type.Literal('postpaid')], {
                          description: 'Whether the user is on prepaid or postpaid billing',
                        }),
                      ),
                      groups: Type.Array(Type.String(), {
                        description:
                          'Names of the organizations the user belongs to, as a list of strings for OIDC clients syncing groups from a claim',
                      }),
                      orgs: Type.Array(
                        Type.Object(
                          {
                            sub: Type.String({ description: 'ID of the organization' }),
                            name: Type.String({ description: 'Name of the organization' }),
                            picture: Type.String({
                              format: 'uri',
                              description: 'Avatar URL of the organization',
                            }),
                            preferred_username: Type.String({
                              description: 'Username of the organization',
                            }),
                            plan: Type.Optional(
                              Type.Union([
                                Type.Literal('team'),
                                Type.Literal('enterprise'),
                                Type.Literal('plus'),
                                Type.Literal('academia'),
                              ]),
                            ),
                            canPay: Type.Optional(Type.Boolean()),
                            billingMode: Type.Optional(
                              Type.Union([Type.Literal('prepaid'), Type.Literal('postpaid')]),
                            ),
                            roleInOrg: Type.Optional(
                              Type.Union([
                                Type.Literal('admin'),
                                Type.Literal('write'),
                                Type.Literal('contributor'),
                                Type.Literal('read'),
                                Type.Literal('no_access'),
                              ]),
                            ),
                            securityRestrictions: Type.Optional(
                              Type.Array(
                                Type.Union([
                                  Type.Literal('mfa'),
                                  Type.Literal('token-policy'),
                                  Type.Literal('token-revoked'),
                                  Type.Literal('sso'),
                                  Type.Literal('ip'),
                                ]),
                                {
                                  description:
                                    'Current security restrictions for accessing data in this organization with current authentication method',
                                },
                              ),
                            ),
                            resourceGroups: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    sub: Type.String(),
                                    name: Type.String(),
                                    role: Type.Union([
                                      Type.Literal('admin'),
                                      Type.Literal('write'),
                                      Type.Literal('contributor'),
                                      Type.Literal('read'),
                                      Type.Literal('no_access'),
                                    ]),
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
                ),
              ),
            },
          },
          description: 'User info',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
