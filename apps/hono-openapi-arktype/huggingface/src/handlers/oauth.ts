import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  client_id: 'string',
                  'client_secret?': 'string',
                  client_id_issued_at: 'number',
                  client_secret_expires_at: 'number',
                  redirect_uris: 'string.url[]',
                  'client_name?': 'string',
                  'client_uri?': 'string.url',
                  'logo_uri?': 'string.url',
                  scope: 'string',
                  grant_types: type(
                    "'urn:ietf:params:oauth:grant-type:token-exchange' | 'urn:ietf:params:oauth:grant-type:device_code' | 'authorization_code' | 'refresh_token'",
                  ).array(),
                  'contacts?': 'string[]',
                  'token_endpoint_auth_method?':
                    "'client_secret_basic' | 'none' | 'client_secret_post'",
                  'software_id?': 'string',
                  'software_version?': 'string',
                  '+': 'reject',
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
      type({
        'redirect_uris?': 'string.url[]',
        'client_name?': 'string',
        'client_uri?': 'string.url',
        'logo_uri?': 'string.url',
        'scope?': 'string',
        'contacts?': 'string[]',
        'token_endpoint_auth_method?': "'client_secret_basic' | 'none' | 'client_secret_post'",
        'software_id?': 'string',
        'software_version?': 'string',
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
                type({
                  device_code: 'string',
                  user_code: 'string',
                  verification_uri: 'string',
                  expires_in: 'number',
                  '+': 'reject',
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
      type({ client_id: 'string', 'scope?': 'string' }).describe(
        'Initiate device authorization as per https://datatracker.ietf.org/doc/html/rfc8628#section-3.1',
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
                type({
                  sub: type('string').describe('ID of the user'),
                  'name?': type('string').describe('Full name of the user'),
                  'preferred_username?': type('string').describe('Username of the user'),
                  'profile?': type('string.url').describe('Profile URL of the user'),
                  'picture?': type('string.url').describe('Avatar URL of the user'),
                  'website?': type('string.url').describe('Website of the user'),
                  'email?': type('string').describe('Email of the user'),
                  'email_verified?': type('boolean').describe('Whether the email is verified'),
                  'hardwareItems?': type(
                    type({
                      sku: type(['string', 'string', 'string']).describe(
                        'Hardware SKU as [type, vendor, model]',
                      ),
                      mem: type('number').describe('Memory in GB'),
                      num: type('number').describe('Number of units'),
                      'isPrimary?': 'true',
                      '+': 'reject',
                    }),
                  )
                    .array()
                    .describe(
                      "The user's hardware items, if the `profile` scope is granted and the user did not set them as private",
                    ),
                  isPro: type('boolean').describe('Whether the user is a Pro user'),
                  'canPay?': type('boolean').describe(
                    'Whether the user has access to billing. You should check `canPay` first.',
                  ),
                  'billingMode?': type("'prepaid' | 'postpaid'").describe(
                    'Whether the user is on prepaid or postpaid billing',
                  ),
                  groups: type('string[]').describe(
                    'Names of the organizations the user belongs to, as a list of strings for OIDC clients syncing groups from a claim',
                  ),
                  orgs: type(
                    type({
                      sub: type('string').describe('ID of the organization'),
                      name: type('string').describe('Name of the organization'),
                      picture: type('string.url').describe('Avatar URL of the organization'),
                      preferred_username: type('string').describe('Username of the organization'),
                      'plan?': "'team' | 'enterprise' | 'plus' | 'academia'",
                      'canPay?': 'boolean',
                      'billingMode?': "'prepaid' | 'postpaid'",
                      'roleInOrg?': "'admin' | 'write' | 'contributor' | 'read' | 'no_access'",
                      'securityRestrictions?': type(
                        "'mfa' | 'token-policy' | 'token-revoked' | 'sso' | 'ip'",
                      )
                        .array()
                        .describe(
                          'Current security restrictions for accessing data in this organization with current authentication method',
                        ),
                      'resourceGroups?': type(
                        type({
                          sub: 'string',
                          name: 'string',
                          role: "'admin' | 'write' | 'contributor' | 'read' | 'no_access'",
                          '+': 'reject',
                        }),
                      ).array(),
                      '+': 'reject',
                    }),
                  ).array(),
                  '+': 'reject',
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
                type({
                  sub: type('string').describe('ID of the user'),
                  'name?': type('string').describe('Full name of the user'),
                  'preferred_username?': type('string').describe('Username of the user'),
                  'profile?': type('string.url').describe('Profile URL of the user'),
                  'picture?': type('string.url').describe('Avatar URL of the user'),
                  'website?': type('string.url').describe('Website of the user'),
                  'email?': type('string').describe('Email of the user'),
                  'email_verified?': type('boolean').describe('Whether the email is verified'),
                  'hardwareItems?': type(
                    type({
                      sku: type(['string', 'string', 'string']).describe(
                        'Hardware SKU as [type, vendor, model]',
                      ),
                      mem: type('number').describe('Memory in GB'),
                      num: type('number').describe('Number of units'),
                      'isPrimary?': 'true',
                      '+': 'reject',
                    }),
                  )
                    .array()
                    .describe(
                      "The user's hardware items, if the `profile` scope is granted and the user did not set them as private",
                    ),
                  isPro: type('boolean').describe('Whether the user is a Pro user'),
                  'canPay?': type('boolean').describe(
                    'Whether the user has access to billing. You should check `canPay` first.',
                  ),
                  'billingMode?': type("'prepaid' | 'postpaid'").describe(
                    'Whether the user is on prepaid or postpaid billing',
                  ),
                  groups: type('string[]').describe(
                    'Names of the organizations the user belongs to, as a list of strings for OIDC clients syncing groups from a claim',
                  ),
                  orgs: type(
                    type({
                      sub: type('string').describe('ID of the organization'),
                      name: type('string').describe('Name of the organization'),
                      picture: type('string.url').describe('Avatar URL of the organization'),
                      preferred_username: type('string').describe('Username of the organization'),
                      'plan?': "'team' | 'enterprise' | 'plus' | 'academia'",
                      'canPay?': 'boolean',
                      'billingMode?': "'prepaid' | 'postpaid'",
                      'roleInOrg?': "'admin' | 'write' | 'contributor' | 'read' | 'no_access'",
                      'securityRestrictions?': type(
                        "'mfa' | 'token-policy' | 'token-revoked' | 'sso' | 'ip'",
                      )
                        .array()
                        .describe(
                          'Current security restrictions for accessing data in this organization with current authentication method',
                        ),
                      'resourceGroups?': type(
                        type({
                          sub: 'string',
                          name: 'string',
                          role: "'admin' | 'write' | 'contributor' | 'read' | 'no_access'",
                          '+': 'reject',
                        }),
                      ).array(),
                      '+': 'reject',
                    }),
                  ).array(),
                  '+': 'reject',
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
