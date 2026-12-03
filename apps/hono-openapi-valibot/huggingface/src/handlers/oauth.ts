import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.strictObject({
                  client_id: v.string(),
                  client_secret: v.optional(v.string()),
                  client_id_issued_at: v.number(),
                  client_secret_expires_at: v.number(),
                  redirect_uris: v.array(v.pipe(v.string(), v.url())),
                  client_name: v.optional(v.string()),
                  client_uri: v.optional(v.pipe(v.string(), v.url())),
                  logo_uri: v.optional(v.pipe(v.string(), v.url())),
                  scope: v.string(),
                  grant_types: v.pipe(
                    v.array(
                      v.picklist([
                        'urn:ietf:params:oauth:grant-type:token-exchange',
                        'urn:ietf:params:oauth:grant-type:device_code',
                        'authorization_code',
                        'refresh_token',
                      ]),
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  contacts: v.optional(v.array(v.string())),
                  token_endpoint_auth_method: v.optional(
                    v.picklist(['client_secret_basic', 'none', 'client_secret_post']),
                  ),
                  software_id: v.optional(v.string()),
                  software_version: v.optional(v.string()),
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
      v.partial(
        v.object({
          redirect_uris: v.array(v.pipe(v.string(), v.url())),
          client_name: v.string(),
          client_uri: v.pipe(v.string(), v.url()),
          logo_uri: v.pipe(v.string(), v.url()),
          scope: v.string(),
          contacts: v.array(v.string()),
          token_endpoint_auth_method: v.picklist([
            'client_secret_basic',
            'none',
            'client_secret_post',
          ]),
          software_id: v.string(),
          software_version: v.string(),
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
                v.strictObject({
                  device_code: v.string(),
                  user_code: v.string(),
                  verification_uri: v.string(),
                  expires_in: v.number(),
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
      v.pipe(
        v.object({ client_id: v.string(), scope: v.optional(v.string()) }),
        v.description(
          'Initiate device authorization as per https://datatracker.ietf.org/doc/html/rfc8628#section-3.1',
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
                v.strictObject({
                  sub: v.pipe(v.string(), v.description('ID of the user')),
                  name: v.optional(v.pipe(v.string(), v.description('Full name of the user'))),
                  preferred_username: v.optional(
                    v.pipe(v.string(), v.description('Username of the user')),
                  ),
                  profile: v.optional(
                    v.pipe(v.pipe(v.string(), v.url()), v.description('Profile URL of the user')),
                  ),
                  picture: v.optional(
                    v.pipe(v.pipe(v.string(), v.url()), v.description('Avatar URL of the user')),
                  ),
                  website: v.optional(
                    v.pipe(v.pipe(v.string(), v.url()), v.description('Website of the user')),
                  ),
                  email: v.optional(v.pipe(v.string(), v.description('Email of the user'))),
                  email_verified: v.optional(
                    v.pipe(v.boolean(), v.description('Whether the email is verified')),
                  ),
                  hardwareItems: v.optional(
                    v.pipe(
                      v.array(
                        v.strictObject({
                          sku: v.pipe(
                            v.tuple([v.string(), v.string(), v.string()]),
                            v.description('Hardware SKU as [type, vendor, model]'),
                          ),
                          mem: v.pipe(v.number(), v.description('Memory in GB')),
                          num: v.pipe(v.number(), v.description('Number of units')),
                          isPrimary: v.optional(v.literal(true)),
                        }),
                      ),
                      v.description(
                        "The user's hardware items, if the `profile` scope is granted and the user did not set them as private",
                      ),
                    ),
                  ),
                  isPro: v.pipe(v.boolean(), v.description('Whether the user is a Pro user')),
                  canPay: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the user has access to billing. You should check `canPay` first.',
                      ),
                    ),
                  ),
                  billingMode: v.optional(
                    v.pipe(
                      v.picklist(['prepaid', 'postpaid']),
                      v.description('Whether the user is on prepaid or postpaid billing'),
                    ),
                  ),
                  groups: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Names of the organizations the user belongs to, as a list of strings for OIDC clients syncing groups from a claim',
                    ),
                  ),
                  orgs: v.array(
                    v.strictObject({
                      sub: v.pipe(v.string(), v.description('ID of the organization')),
                      name: v.pipe(v.string(), v.description('Name of the organization')),
                      picture: v.pipe(
                        v.pipe(v.string(), v.url()),
                        v.description('Avatar URL of the organization'),
                      ),
                      preferred_username: v.pipe(
                        v.string(),
                        v.description('Username of the organization'),
                      ),
                      plan: v.optional(v.picklist(['team', 'enterprise', 'plus', 'academia'])),
                      canPay: v.optional(v.boolean()),
                      billingMode: v.optional(v.picklist(['prepaid', 'postpaid'])),
                      roleInOrg: v.optional(
                        v.picklist(['admin', 'write', 'contributor', 'read', 'no_access']),
                      ),
                      securityRestrictions: v.optional(
                        v.pipe(
                          v.array(
                            v.picklist(['mfa', 'token-policy', 'token-revoked', 'sso', 'ip']),
                          ),
                          v.description(
                            'Current security restrictions for accessing data in this organization with current authentication method',
                          ),
                        ),
                      ),
                      resourceGroups: v.optional(
                        v.array(
                          v.strictObject({
                            sub: v.string(),
                            name: v.string(),
                            role: v.picklist([
                              'admin',
                              'write',
                              'contributor',
                              'read',
                              'no_access',
                            ]),
                          }),
                        ),
                      ),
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
                v.strictObject({
                  sub: v.pipe(v.string(), v.description('ID of the user')),
                  name: v.optional(v.pipe(v.string(), v.description('Full name of the user'))),
                  preferred_username: v.optional(
                    v.pipe(v.string(), v.description('Username of the user')),
                  ),
                  profile: v.optional(
                    v.pipe(v.pipe(v.string(), v.url()), v.description('Profile URL of the user')),
                  ),
                  picture: v.optional(
                    v.pipe(v.pipe(v.string(), v.url()), v.description('Avatar URL of the user')),
                  ),
                  website: v.optional(
                    v.pipe(v.pipe(v.string(), v.url()), v.description('Website of the user')),
                  ),
                  email: v.optional(v.pipe(v.string(), v.description('Email of the user'))),
                  email_verified: v.optional(
                    v.pipe(v.boolean(), v.description('Whether the email is verified')),
                  ),
                  hardwareItems: v.optional(
                    v.pipe(
                      v.array(
                        v.strictObject({
                          sku: v.pipe(
                            v.tuple([v.string(), v.string(), v.string()]),
                            v.description('Hardware SKU as [type, vendor, model]'),
                          ),
                          mem: v.pipe(v.number(), v.description('Memory in GB')),
                          num: v.pipe(v.number(), v.description('Number of units')),
                          isPrimary: v.optional(v.literal(true)),
                        }),
                      ),
                      v.description(
                        "The user's hardware items, if the `profile` scope is granted and the user did not set them as private",
                      ),
                    ),
                  ),
                  isPro: v.pipe(v.boolean(), v.description('Whether the user is a Pro user')),
                  canPay: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the user has access to billing. You should check `canPay` first.',
                      ),
                    ),
                  ),
                  billingMode: v.optional(
                    v.pipe(
                      v.picklist(['prepaid', 'postpaid']),
                      v.description('Whether the user is on prepaid or postpaid billing'),
                    ),
                  ),
                  groups: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Names of the organizations the user belongs to, as a list of strings for OIDC clients syncing groups from a claim',
                    ),
                  ),
                  orgs: v.array(
                    v.strictObject({
                      sub: v.pipe(v.string(), v.description('ID of the organization')),
                      name: v.pipe(v.string(), v.description('Name of the organization')),
                      picture: v.pipe(
                        v.pipe(v.string(), v.url()),
                        v.description('Avatar URL of the organization'),
                      ),
                      preferred_username: v.pipe(
                        v.string(),
                        v.description('Username of the organization'),
                      ),
                      plan: v.optional(v.picklist(['team', 'enterprise', 'plus', 'academia'])),
                      canPay: v.optional(v.boolean()),
                      billingMode: v.optional(v.picklist(['prepaid', 'postpaid'])),
                      roleInOrg: v.optional(
                        v.picklist(['admin', 'write', 'contributor', 'read', 'no_access']),
                      ),
                      securityRestrictions: v.optional(
                        v.pipe(
                          v.array(
                            v.picklist(['mfa', 'token-policy', 'token-revoked', 'sso', 'ip']),
                          ),
                          v.description(
                            'Current security restrictions for accessing data in this organization with current authentication method',
                          ),
                        ),
                      ),
                      resourceGroups: v.optional(
                        v.array(
                          v.strictObject({
                            sub: v.string(),
                            name: v.string(),
                            role: v.picklist([
                              'admin',
                              'write',
                              'contributor',
                              'read',
                              'no_access',
                            ]),
                          }),
                        ),
                      ),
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
