import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { JsonSuccessBaseSchema } from '../components'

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

export const serverSettingsHandler = new Hono().get(
  '/server_settings',
  describeRoute({
    operationId: 'get-server-settings',
    summary: 'Get server settings',
    tags: ['server_and_organizations'],
    description:
      "Fetch global settings for a Zulip server.\n\n**Note:** this endpoint does not require any authentication at all, and you can use it to check:\n\n- If this is a Zulip server, and if so, what version of Zulip it's running.\n- What a Zulip client (e.g. a mobile app or\n  [zulip-terminal](https://github.com/zulip/zulip-terminal/)) needs to\n  know in order to display a login prompt for the server (e.g. what\n  authentication methods are available).\n",
    responses: {
      '200': {
        description: 'Success.',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  JsonSuccessBaseSchema,
                  Type.Object(
                    {
                      result: Type.Optional(Type.Any()),
                      msg: Type.Optional(Type.Any()),
                      ignored_parameters_unsupported: Type.Optional(Type.Any()),
                      authentication_methods: Type.Optional(
                        Type.Object(
                          {
                            password: Type.Optional(
                              Type.Boolean({
                                description: 'Whether the user can authenticate using password.\n',
                              }),
                            ),
                            dev: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Whether the user can authenticate using development API key.\n',
                              }),
                            ),
                            email: Type.Optional(
                              Type.Boolean({
                                description: 'Whether the user can authenticate using email.\n',
                              }),
                            ),
                            ldap: Type.Optional(
                              Type.Boolean({
                                description: 'Whether the user can authenticate using LDAP.\n',
                              }),
                            ),
                            remoteuser: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Whether the user can authenticate using REMOTE_USER.\n',
                              }),
                            ),
                            github: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Whether the user can authenticate using their GitHub account.\n',
                              }),
                            ),
                            azuread: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Whether the user can authenticate using their Microsoft Entra ID account.\n',
                              }),
                            ),
                            gitlab: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Whether the user can authenticate using their GitLab account.\n\n**Changes**: New in Zulip 3.0 (feature level 1).\n',
                              }),
                            ),
                            apple: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Whether the user can authenticate using their Apple account.\n',
                              }),
                            ),
                            google: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Whether the user can authenticate using their Google account.\n',
                              }),
                            ),
                            saml: Type.Optional(
                              Type.Boolean({
                                description: 'Whether the user can authenticate using SAML.\n',
                              }),
                            ),
                            'openid connect': Type.Optional(
                              Type.Boolean({
                                description:
                                  'Whether the user can authenticate using OpenID Connect.\n',
                              }),
                            ),
                            discord: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Whether the user can authenticate using their Discord account.\n\n**Changes**: New in Zulip 12.0 (feature level 488).\n',
                              }),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description:
                              'Each key-value pair in the object indicates whether the authentication\nmethod is enabled on this server.\n\n**Changes**: Deprecated in Zulip 2.1.0, in favor of the more expressive\n`external_authentication_methods`.\n',
                            deprecated: true,
                          },
                        ),
                      ),
                      external_authentication_methods: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              name: Type.Optional(
                                Type.String({
                                  description:
                                    'A unique, table, machine-readable name for the authentication method,\nintended to be used by clients with special behavior for specific\nauthentication methods to correctly identify the method.\n',
                                }),
                              ),
                              display_name: Type.Optional(
                                Type.String({
                                  description:
                                    'Display name of the authentication method, to be used in all buttons\nfor the authentication method.\n',
                                }),
                              ),
                              display_icon: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    description:
                                      "URL for an image to be displayed as an icon in all buttons for\nthe external authentication method. This URL should be resolved\nrelative to the server's base URL.\n\nWhen `null`, no icon should be displayed.\n",
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              login_url: Type.Optional(
                                Type.String({
                                  description:
                                    'URL to be used to initiate authentication using this method.\n',
                                }),
                              ),
                              signup_url: Type.Optional(
                                Type.String({
                                  description:
                                    'URL to be used to initiate account registration using this method.\n',
                                }),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          {
                            description:
                              'A list of dictionaries describing the available external\nauthentication methods (E.g. Google, GitHub, or SAML)\nenabled for this organization.\n\nThe list is sorted in the order in which these\nauthentication methods should be displayed.\n\n**Changes**: New in Zulip 2.1.0.\n',
                          },
                        ),
                      ),
                      zulip_feature_level: Type.Optional(
                        Type.Integer({
                          description:
                            'An integer indicating what features are\navailable on the server. The feature level increases monotonically;\na value of N means the server supports all API features introduced\nbefore feature level N. This is designed to provide a simple way\nfor client apps to decide whether the server supports a given\nfeature or API change. See the [changelog](/api/changelog) for\ndetails on what each feature level means.\n\n**Changes**: New in Zulip 3.0 (feature level 1). We recommend using an\nimplied value of 0 for Zulip servers that do not send this field.\n',
                        }),
                      ),
                      zulip_version: Type.Optional(
                        Type.String({
                          description:
                            "The server's version number. This is often a release version number,\nlike `2.1.7`. But for a server running a [version from Git][git-release],\nit will be a Git reference to the commit, like `5.0-dev-1650-gc3fd37755f`.\n\n[git-release]: https://zulip.readthedocs.io/en/latest/overview/release-lifecycle.html#git-versions\n",
                        }),
                      ),
                      zulip_merge_base: Type.Optional(
                        Type.String({
                          description:
                            'The `git merge-base` between `zulip_version` and official branches\nin the public\n[Zulip server and web app repository](https://github.com/zulip/zulip),\nin the same format as `zulip_version`. This will equal\n`zulip_version` if the server is not running a fork of the Zulip server.\n\nThis will be `""` if unavailable.\n\n**Changes**: New in Zulip 5.0 (feature level 88).\n',
                        }),
                      ),
                      push_notifications_enabled: Type.Optional(
                        Type.Boolean({
                          description: 'Whether mobile/push notifications are configured.\n',
                        }),
                      ),
                      is_incompatible: Type.Optional(
                        Type.Boolean({
                          description:
                            'Whether the Zulip client that has sent a request to this endpoint is\ndeemed incompatible with the server.\n',
                        }),
                      ),
                      email_auth_enabled: Type.Optional(
                        Type.Boolean({
                          description:
                            'Setting for allowing users authenticate with an email-password\ncombination.\n',
                        }),
                      ),
                      require_email_format_usernames: Type.Optional(
                        Type.Boolean({
                          description:
                            'Whether all valid usernames for authentication to this\norganization will be email addresses. This is important\nfor clients to know whether to do client side validation\nof email address format in a login prompt.\n\nThis value will be false if the server has [LDAP\nauthentication][ldap-auth] enabled with a username and\npassword combination.\n\n[ldap-auth]: https://zulip.readthedocs.io/en/latest/production/authentication-methods.html#ldap-including-active-directory\n',
                        }),
                      ),
                      realm_uri: Type.Optional(
                        Type.String({
                          description:
                            'The organization\'s canonical URL. Alias of `realm_url`.\n\n**Changes**: Deprecated in Zulip 9.0 (feature level 257). The term\n"URI" is deprecated in [web standards](https://url.spec.whatwg.org/#goals).\n',
                          deprecated: true,
                        }),
                      ),
                      realm_url: Type.Optional(
                        Type.String({
                          description:
                            "The organization's canonical URL.\n\n**Changes**: New in Zulip 9.0 (feature level 257), replacing the\ndeprecated `realm_uri`.\n",
                        }),
                      ),
                      realm_name: Type.Optional(
                        Type.String({
                          description: "The organization's name (for display purposes).\n",
                        }),
                      ),
                      realm_icon: Type.Optional(
                        Type.String({
                          description:
                            "The URL for the organization's logo formatted as a square image,\nused for identifying the organization in small locations in the\nmobile and desktop apps.\n",
                        }),
                      ),
                      realm_description: Type.Optional(
                        Type.String({
                          description:
                            'HTML description of the organization, as configured by the [organization\nprofile](/help/create-your-organization-profile).\n',
                        }),
                      ),
                      realm_web_public_access_enabled: Type.Optional(
                        Type.Boolean({
                          description:
                            'Whether the organization has enabled the creation of\n[web-public channels](/help/public-access-option) and\nat least one web-public channel on the server currently\nexists. Clients that support viewing content\nin web-public channels without an account can\nuse this to determine whether to offer that\nfeature on the login page for an organization.\n\n**Changes**: New in Zulip 5.0 (feature level 116).\n',
                        }),
                      ),
                    },
                    {
                      additionalProperties: false,
                      examples: [
                        {
                          authentication_methods: {
                            password: true,
                            dev: true,
                            email: true,
                            ldap: false,
                            remoteuser: false,
                            github: true,
                            azuread: false,
                            google: true,
                            saml: true,
                          },
                          zulip_version: '5.0-dev-1650-gc3fd37755f',
                          zulip_merge_base: '5.0-dev-1646-gea6b21cd8c',
                          push_notifications_enabled: false,
                          msg: '',
                          is_incompatible: false,
                          email_auth_enabled: true,
                          require_email_format_usernames: true,
                          realm_uri: 'http://localhost:9991',
                          realm_url: 'http://localhost:9991',
                          realm_name: 'Zulip Dev',
                          realm_icon:
                            'https://secure.gravatar.com/avatar/62429d594b6ffc712f54aee976a18b44?d=identicon',
                          realm_description:
                            "<p>The Zulip development environment default organization.  It's great for testing!</p>",
                          realm_web_public_access_enabled: false,
                          result: 'success',
                          external_authentication_methods: [
                            {
                              name: 'saml:idp_name',
                              display_name: 'SAML',
                              display_icon: null,
                              login_url: '/accounts/login/social/saml/idp_name',
                              signup_url: '/accounts/register/social/saml/idp_name',
                            },
                            {
                              name: 'google',
                              display_name: 'Google',
                              display_icon:
                                '/static/images/authentication_backends/googl_e-icon.png',
                              login_url: '/accounts/login/social/google',
                              signup_url: '/accounts/register/social/google',
                            },
                            {
                              name: 'github',
                              display_name: 'GitHub',
                              display_icon:
                                '/static/images/authentication_backends/github-icon.png',
                              login_url: '/accounts/login/social/github',
                              signup_url: '/accounts/register/social/github',
                            },
                          ],
                        },
                      ],
                    },
                  ),
                ]),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
