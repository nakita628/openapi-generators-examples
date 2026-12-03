import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.strictObject({
                  client_id: z.string(),
                  client_secret: z.string().exactOptional(),
                  client_id_issued_at: z.number(),
                  client_secret_expires_at: z.number(),
                  redirect_uris: z.array(z.url()),
                  client_name: z.string().exactOptional(),
                  client_uri: z.url().exactOptional(),
                  logo_uri: z.url().exactOptional(),
                  scope: z.string(),
                  grant_types: z
                    .array(
                      z.enum([
                        'urn:ietf:params:oauth:grant-type:token-exchange',
                        'urn:ietf:params:oauth:grant-type:device_code',
                        'authorization_code',
                        'refresh_token',
                      ]),
                    )
                    .meta({ readOnly: true }),
                  contacts: z.array(z.string()).exactOptional(),
                  token_endpoint_auth_method: z
                    .enum(['client_secret_basic', 'none', 'client_secret_post'])
                    .exactOptional(),
                  software_id: z.string().exactOptional(),
                  software_version: z.string().exactOptional(),
                }),
              ),
            },
          },
          description: 'Details of the OAuth app that was created',
        },
      },
    }),
    validator(
      'json',
      z.object({
        redirect_uris: z.array(z.url()).exactOptional(),
        client_name: z.string().exactOptional(),
        client_uri: z.url().exactOptional(),
        logo_uri: z.url().exactOptional(),
        scope: z.string().exactOptional(),
        contacts: z.array(z.string()).exactOptional(),
        token_endpoint_auth_method: z
          .enum(['client_secret_basic', 'none', 'client_secret_post'])
          .exactOptional(),
        software_id: z.string().exactOptional(),
        software_version: z.string().exactOptional(),
      }),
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
                z.strictObject({
                  device_code: z.string(),
                  user_code: z.string(),
                  verification_uri: z.string(),
                  expires_in: z.number(),
                }),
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
      z
        .object({ client_id: z.string(), scope: z.string().exactOptional() })
        .meta({
          description:
            'Initiate device authorization as per https://datatracker.ietf.org/doc/html/rfc8628#section-3.1',
        }),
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
                z.strictObject({
                  sub: z.string().meta({ description: 'ID of the user' }),
                  name: z.string().meta({ description: 'Full name of the user' }).exactOptional(),
                  preferred_username: z
                    .string()
                    .meta({ description: 'Username of the user' })
                    .exactOptional(),
                  profile: z.url().meta({ description: 'Profile URL of the user' }).exactOptional(),
                  picture: z.url().meta({ description: 'Avatar URL of the user' }).exactOptional(),
                  website: z.url().meta({ description: 'Website of the user' }).exactOptional(),
                  email: z.string().meta({ description: 'Email of the user' }).exactOptional(),
                  email_verified: z
                    .boolean()
                    .meta({ description: 'Whether the email is verified' })
                    .exactOptional(),
                  hardwareItems: z
                    .array(
                      z.strictObject({
                        sku: z
                          .tuple([z.string(), z.string(), z.string()])
                          .meta({ description: 'Hardware SKU as [type, vendor, model]' }),
                        mem: z.number().meta({ description: 'Memory in GB' }),
                        num: z.number().meta({ description: 'Number of units' }),
                        isPrimary: z.literal(true).exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        "The user's hardware items, if the `profile` scope is granted and the user did not set them as private",
                    })
                    .exactOptional(),
                  isPro: z.boolean().meta({ description: 'Whether the user is a Pro user' }),
                  canPay: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the user has access to billing. You should check `canPay` first.',
                    })
                    .exactOptional(),
                  billingMode: z
                    .enum(['prepaid', 'postpaid'])
                    .meta({ description: 'Whether the user is on prepaid or postpaid billing' })
                    .exactOptional(),
                  groups: z
                    .array(z.string())
                    .meta({
                      description:
                        'Names of the organizations the user belongs to, as a list of strings for OIDC clients syncing groups from a claim',
                    }),
                  orgs: z.array(
                    z.strictObject({
                      sub: z.string().meta({ description: 'ID of the organization' }),
                      name: z.string().meta({ description: 'Name of the organization' }),
                      picture: z.url().meta({ description: 'Avatar URL of the organization' }),
                      preferred_username: z
                        .string()
                        .meta({ description: 'Username of the organization' }),
                      plan: z.enum(['team', 'enterprise', 'plus', 'academia']).exactOptional(),
                      canPay: z.boolean().exactOptional(),
                      billingMode: z.enum(['prepaid', 'postpaid']).exactOptional(),
                      roleInOrg: z
                        .enum(['admin', 'write', 'contributor', 'read', 'no_access'])
                        .exactOptional(),
                      securityRestrictions: z
                        .array(z.enum(['mfa', 'token-policy', 'token-revoked', 'sso', 'ip']))
                        .meta({
                          description:
                            'Current security restrictions for accessing data in this organization with current authentication method',
                        })
                        .exactOptional(),
                      resourceGroups: z
                        .array(
                          z.strictObject({
                            sub: z.string(),
                            name: z.string(),
                            role: z.enum(['admin', 'write', 'contributor', 'read', 'no_access']),
                          }),
                        )
                        .exactOptional(),
                    }),
                  ),
                }),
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
                z.strictObject({
                  sub: z.string().meta({ description: 'ID of the user' }),
                  name: z.string().meta({ description: 'Full name of the user' }).exactOptional(),
                  preferred_username: z
                    .string()
                    .meta({ description: 'Username of the user' })
                    .exactOptional(),
                  profile: z.url().meta({ description: 'Profile URL of the user' }).exactOptional(),
                  picture: z.url().meta({ description: 'Avatar URL of the user' }).exactOptional(),
                  website: z.url().meta({ description: 'Website of the user' }).exactOptional(),
                  email: z.string().meta({ description: 'Email of the user' }).exactOptional(),
                  email_verified: z
                    .boolean()
                    .meta({ description: 'Whether the email is verified' })
                    .exactOptional(),
                  hardwareItems: z
                    .array(
                      z.strictObject({
                        sku: z
                          .tuple([z.string(), z.string(), z.string()])
                          .meta({ description: 'Hardware SKU as [type, vendor, model]' }),
                        mem: z.number().meta({ description: 'Memory in GB' }),
                        num: z.number().meta({ description: 'Number of units' }),
                        isPrimary: z.literal(true).exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        "The user's hardware items, if the `profile` scope is granted and the user did not set them as private",
                    })
                    .exactOptional(),
                  isPro: z.boolean().meta({ description: 'Whether the user is a Pro user' }),
                  canPay: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the user has access to billing. You should check `canPay` first.',
                    })
                    .exactOptional(),
                  billingMode: z
                    .enum(['prepaid', 'postpaid'])
                    .meta({ description: 'Whether the user is on prepaid or postpaid billing' })
                    .exactOptional(),
                  groups: z
                    .array(z.string())
                    .meta({
                      description:
                        'Names of the organizations the user belongs to, as a list of strings for OIDC clients syncing groups from a claim',
                    }),
                  orgs: z.array(
                    z.strictObject({
                      sub: z.string().meta({ description: 'ID of the organization' }),
                      name: z.string().meta({ description: 'Name of the organization' }),
                      picture: z.url().meta({ description: 'Avatar URL of the organization' }),
                      preferred_username: z
                        .string()
                        .meta({ description: 'Username of the organization' }),
                      plan: z.enum(['team', 'enterprise', 'plus', 'academia']).exactOptional(),
                      canPay: z.boolean().exactOptional(),
                      billingMode: z.enum(['prepaid', 'postpaid']).exactOptional(),
                      roleInOrg: z
                        .enum(['admin', 'write', 'contributor', 'read', 'no_access'])
                        .exactOptional(),
                      securityRestrictions: z
                        .array(z.enum(['mfa', 'token-policy', 'token-revoked', 'sso', 'ip']))
                        .meta({
                          description:
                            'Current security restrictions for accessing data in this organization with current authentication method',
                        })
                        .exactOptional(),
                      resourceGroups: z
                        .array(
                          z.strictObject({
                            sub: z.string(),
                            name: z.string(),
                            role: z.enum(['admin', 'write', 'contributor', 'read', 'no_access']),
                          }),
                        )
                        .exactOptional(),
                    }),
                  ),
                }),
              ),
            },
          },
          description: 'User info',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
