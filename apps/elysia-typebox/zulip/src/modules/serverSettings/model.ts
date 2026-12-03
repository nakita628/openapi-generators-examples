import { t, type UnwrapSchema } from 'elysia'
import { JsonSuccessBaseSchema } from '../../components/schemas'

export const ServerSettingsModel = {
  getServerSettingsResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        authentication_methods: t.Optional(
          t.Object(
            {
              password: t.Optional(
                t.Boolean({ description: 'Whether the user can authenticate using password.\n' }),
              ),
              dev: t.Optional(
                t.Boolean({
                  description: 'Whether the user can authenticate using development API key.\n',
                }),
              ),
              email: t.Optional(
                t.Boolean({ description: 'Whether the user can authenticate using email.\n' }),
              ),
              ldap: t.Optional(
                t.Boolean({ description: 'Whether the user can authenticate using LDAP.\n' }),
              ),
              remoteuser: t.Optional(
                t.Boolean({
                  description: 'Whether the user can authenticate using REMOTE_USER.\n',
                }),
              ),
              github: t.Optional(
                t.Boolean({
                  description: 'Whether the user can authenticate using their GitHub account.\n',
                }),
              ),
              azuread: t.Optional(
                t.Boolean({
                  description:
                    'Whether the user can authenticate using their Microsoft Entra ID account.\n',
                }),
              ),
              gitlab: t.Optional(
                t.Boolean({
                  description:
                    'Whether the user can authenticate using their GitLab account.\n\n**Changes**: New in Zulip 3.0 (feature level 1).\n',
                }),
              ),
              apple: t.Optional(
                t.Boolean({
                  description: 'Whether the user can authenticate using their Apple account.\n',
                }),
              ),
              google: t.Optional(
                t.Boolean({
                  description: 'Whether the user can authenticate using their Google account.\n',
                }),
              ),
              saml: t.Optional(
                t.Boolean({ description: 'Whether the user can authenticate using SAML.\n' }),
              ),
              'openid connect': t.Optional(
                t.Boolean({
                  description: 'Whether the user can authenticate using OpenID Connect.\n',
                }),
              ),
              discord: t.Optional(
                t.Boolean({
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
        external_authentication_methods: t.Optional(
          t.Array(
            t.Object(
              {
                name: t.Optional(
                  t.String({
                    description:
                      'A unique, table, machine-readable name for the authentication method,\nintended to be used by clients with special behavior for specific\nauthentication methods to correctly identify the method.\n',
                  }),
                ),
                display_name: t.Optional(
                  t.String({
                    description:
                      'Display name of the authentication method, to be used in all buttons\nfor the authentication method.\n',
                  }),
                ),
                display_icon: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        "URL for an image to be displayed as an icon in all buttons for\nthe external authentication method. This URL should be resolved\nrelative to the server's base URL.\n\nWhen `null`, no icon should be displayed.\n",
                    }),
                    t.Null(),
                  ]),
                ),
                login_url: t.Optional(
                  t.String({
                    description: 'URL to be used to initiate authentication using this method.\n',
                  }),
                ),
                signup_url: t.Optional(
                  t.String({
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
        zulip_feature_level: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'An integer indicating what features are\navailable on the server. The feature level increases monotonically;\na value of N means the server supports all API features introduced\nbefore feature level N. This is designed to provide a simple way\nfor client apps to decide whether the server supports a given\nfeature or API change. See the [changelog](/api/changelog) for\ndetails on what each feature level means.\n\n**Changes**: New in Zulip 3.0 (feature level 1). We recommend using an\nimplied value of 0 for Zulip servers that do not send this field.\n',
          }),
        ),
        zulip_version: t.Optional(
          t.String({
            description:
              "The server's version number. This is often a release version number,\nlike `2.1.7`. But for a server running a [version from Git][git-release],\nit will be a Git reference to the commit, like `5.0-dev-1650-gc3fd37755f`.\n\n[git-release]: https://zulip.readthedocs.io/en/latest/overview/release-lifecycle.html#git-versions\n",
          }),
        ),
        zulip_merge_base: t.Optional(
          t.String({
            description:
              'The `git merge-base` between `zulip_version` and official branches\nin the public\n[Zulip server and web app repository](https://github.com/zulip/zulip),\nin the same format as `zulip_version`. This will equal\n`zulip_version` if the server is not running a fork of the Zulip server.\n\nThis will be `""` if unavailable.\n\n**Changes**: New in Zulip 5.0 (feature level 88).\n',
          }),
        ),
        push_notifications_enabled: t.Optional(
          t.Boolean({ description: 'Whether mobile/push notifications are configured.\n' }),
        ),
        is_incompatible: t.Optional(
          t.Boolean({
            description:
              'Whether the Zulip client that has sent a request to this endpoint is\ndeemed incompatible with the server.\n',
          }),
        ),
        email_auth_enabled: t.Optional(
          t.Boolean({
            description:
              'Setting for allowing users authenticate with an email-password\ncombination.\n',
          }),
        ),
        require_email_format_usernames: t.Optional(
          t.Boolean({
            description:
              'Whether all valid usernames for authentication to this\norganization will be email addresses. This is important\nfor clients to know whether to do client side validation\nof email address format in a login prompt.\n\nThis value will be false if the server has [LDAP\nauthentication][ldap-auth] enabled with a username and\npassword combination.\n\n[ldap-auth]: https://zulip.readthedocs.io/en/latest/production/authentication-methods.html#ldap-including-active-directory\n',
          }),
        ),
        realm_uri: t.Optional(
          t.String({
            description:
              'The organization\'s canonical URL. Alias of `realm_url`.\n\n**Changes**: Deprecated in Zulip 9.0 (feature level 257). The term\n"URI" is deprecated in [web standards](https://url.spec.whatwg.org/#goals).\n',
            deprecated: true,
          }),
        ),
        realm_url: t.Optional(
          t.String({
            description:
              "The organization's canonical URL.\n\n**Changes**: New in Zulip 9.0 (feature level 257), replacing the\ndeprecated `realm_uri`.\n",
          }),
        ),
        realm_name: t.Optional(
          t.String({ description: "The organization's name (for display purposes).\n" }),
        ),
        realm_icon: t.Optional(
          t.String({
            description:
              "The URL for the organization's logo formatted as a square image,\nused for identifying the organization in small locations in the\nmobile and desktop apps.\n",
          }),
        ),
        realm_description: t.Optional(
          t.String({
            description:
              'HTML description of the organization, as configured by the [organization\nprofile](/help/create-your-organization-profile).\n',
          }),
        ),
        realm_web_public_access_enabled: t.Optional(
          t.Boolean({
            description:
              'Whether the organization has enabled the creation of\n[web-public channels](/help/public-access-option) and\nat least one web-public channel on the server currently\nexists. Clients that support viewing content\nin web-public channels without an account can\nuse this to determine whether to offer that\nfeature on the login page for an organization.\n\n**Changes**: New in Zulip 5.0 (feature level 116).\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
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
              display_icon: '/static/images/authentication_backends/googl_e-icon.png',
              login_url: '/accounts/login/social/google',
              signup_url: '/accounts/register/social/google',
            },
            {
              name: 'github',
              display_name: 'GitHub',
              display_icon: '/static/images/authentication_backends/github-icon.png',
              login_url: '/accounts/login/social/github',
              signup_url: '/accounts/register/social/github',
            },
          ],
        },
      },
    ),
  ]),
} as const

export type ServerSettingsModel = {
  [k in keyof typeof ServerSettingsModel]: UnwrapSchema<(typeof ServerSettingsModel)[k]>
}
