import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  LogTypeSchema,
  LogstreamEndpointConfigurationSchema,
  DnsPreferencesSchema,
  DnsSearchPathsSchema,
  SplitDnsSchema,
  DnsConfigurationSchema,
  KeyCapabilitiesSchema,
  PostureIntegrationSchema,
  ProviderTypeSchema,
  SubscriptionsSchema,
  TailnetSettingsSchema,
  VIPServiceInfoPutSchema,
  NameSchema,
  DescriptionSchema,
  RedirectURIsSchema,
  ScopesSchema,
  AllowedNodeAttributesSchema,
} from '../components'

export const tailnetHandler = new Hono()
  .get(
    '/tailnet/:tailnet/devices',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('default')], { examples: ['all'] }),
        ),
        '<field>=<value> filters': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tailnet/:tailnet',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tailnet/:tailnet/device-attributes',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    tbValidator(
      'json',
      Type.Object(
        {
          nodes: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Record(
                Type.String(),
                Type.Union(
                  [
                    Type.Object({
                      value: Type.Union([Type.String(), Type.Number(), Type.Boolean()], {
                        description: 'Attribute value.\n',
                      }),
                      expiry: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description:
                            'Optional expiry time for the attribute.\nIf set, Tailscale automatically removes the attribute within\na few minutes after the specified time.\n',
                        }),
                      ),
                    }),
                    Type.Null(),
                  ],
                  {
                    description:
                      'Attribute configuration with value and optional expiry, or `null` to delete the attribute.\n',
                  },
                ),
                {
                  description:
                    'A mapping of attribute name → attribute configuration for this device.\n',
                },
              ),
              { description: 'A mapping of deviceId → posture attributes.\n' },
            ),
          ),
          comment: Type.Optional(
            Type.String({
              maxLength: 200,
              description:
                'An optional comment indicating why attributes are being set,\nwhich will be added to the audit log.\n',
            }),
          ),
        },
        {
          examples: [
            {
              nodes: {
                nPM2KNuedB21DEVEL: { 'custom:myattr': { value: 'my_value' } },
                nPpz3VEKzX11DEVEL: {
                  'custom:flag': { value: true, expiry: '2025-09-19T15:00:00Z' },
                },
              },
              comment: 'bulk posture attribute update',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/user-invites',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/user-invites',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          role: Type.Optional(
            Type.Union(
              [
                Type.Literal('member'),
                Type.Literal('admin'),
                Type.Literal('it-admin'),
                Type.Literal('network-admin'),
                Type.Literal('billing-admin'),
                Type.Literal('auditor'),
              ],
              {
                description: 'Optionally specifies a user role to assign the invited user.\n',
                examples: ['admin'],
                default: 'member',
              },
            ),
          ),
          email: Type.Optional(
            Type.String({
              description:
                'Optionally specifies the email to send the created invite.\nIf not set, the endpoint generates and returns an invite URL, but does not email it out.\n',
              examples: ['user@example.com'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/logging/configuration',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    tbValidator(
      'query',
      Type.Object({
        start: Type.String({ examples: ['2023-12-19T16:39:57-08:00'] }),
        end: Type.String({ examples: ['2023-12-22T02:15:23-08:00'] }),
        actor: Type.Optional(
          Type.Array(Type.String(), { examples: [['uc4p8fRHvJ11DEVEL', '~bob']] }),
        ),
        target: Type.Optional(
          Type.Array(Type.String(), { examples: [['mytarget1', 'sometarget2']] }),
        ),
        event: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ADMIN_CONSOLE.LOGIN'),
              Type.Literal('ADMIN_CONSOLE.LOGOUT'),
              Type.Literal('API_KEY.CREATE'),
              Type.Literal('API_KEY.EXPIRED'),
              Type.Literal('API_KEY.REVOKE'),
              Type.Literal('BILLING.CANCEL.SUBSCRIPTION'),
              Type.Literal('BILLING.CREATE.SUBSCRIPTION'),
              Type.Literal('BILLING.UPDATE.ADDRESS'),
              Type.Literal('BILLING.UPDATE.BILLING_OWNER'),
              Type.Literal('BILLING.UPDATE.EMAIL'),
              Type.Literal('BILLING.UPDATE.PAYMENT_INFO'),
              Type.Literal('BILLING.UPDATE.STRIPE_CUSTOMER_ID'),
              Type.Literal('BILLING.UPDATE.SUBSCRIPTION'),
              Type.Literal('FAILED_REQUEST.UPDATE'),
              Type.Literal('GROUP.PUSH_GROUP.ATTRIBUTES'),
              Type.Literal('GROUP.UPDATE.USER_ROLE'),
              Type.Literal('INVITE.ACCEPT.FEATURE'),
              Type.Literal('INVITE.ACCEPT.NODE_SHARE'),
              Type.Literal('INVITE.ACCEPT.TAILNET_INVITE'),
              Type.Literal('INVITE.CREATE.FEATURE'),
              Type.Literal('INVITE.CREATE.NODE_SHARE'),
              Type.Literal('INVITE.CREATE.TAILNET_INVITE'),
              Type.Literal('INVITE.DELETE.NODE_SHARE'),
              Type.Literal('INVITE.DELETE.TAILNET_INVITE'),
              Type.Literal('INVITE.RESEND.NODE_SHARE'),
              Type.Literal('INVITE.RESEND.TAILNET_INVITE'),
              Type.Literal('NODE.APPROVE'),
              Type.Literal('NODE.CREATE'),
              Type.Literal('NODE.CREATE.ATTRIBUTES'),
              Type.Literal('NODE.DELETE'),
              Type.Literal('NODE.DELETE.ATTRIBUTES'),
              Type.Literal('NODE.DISABLE.KEY_EXPIRY'),
              Type.Literal('NODE.DISCONNECT_NODE.CLIENT_LOG'),
              Type.Literal('NODE.ENABLE.KEY_EXPIRY'),
              Type.Literal('NODE.EXPIRED.KEY_EXPIRY_TIME'),
              Type.Literal('NODE.LOGIN'),
              Type.Literal('NODE.LOGOUT'),
              Type.Literal('NODE.REVOKE'),
              Type.Literal('NODE.UPDATE.ACL_TAGS'),
              Type.Literal('NODE.UPDATE.ALLOWED_IPS'),
              Type.Literal('NODE.UPDATE.ATTRIBUTES'),
              Type.Literal('NODE.UPDATE.AUTO_APPROVED_ROUTES'),
              Type.Literal('NODE.UPDATE.EXIT_NODE'),
              Type.Literal('NODE.UPDATE.KEY_EXPIRY_TIME'),
              Type.Literal('NODE.UPDATE.MACHINE_NAME'),
              Type.Literal('NODE.UPDATE.POSTURE_IDENTITY'),
              Type.Literal('NODE.UPDATE.TKA'),
              Type.Literal('SHARE.CREATE'),
              Type.Literal('SHARE.DELETE'),
              Type.Literal('SHARE.UPDATE'),
              Type.Literal('TAILNET.ACCEPT.FEATURE'),
              Type.Literal('TAILNET.CREATE'),
              Type.Literal('TAILNET.CREATE.LOGSTREAM_ENDPOINT'),
              Type.Literal('TAILNET.CREATE.POSTURE_INTEGRATION'),
              Type.Literal('TAILNET.CREATE.TKA'),
              Type.Literal('TAILNET.DELETE.LOGSTREAM_ENDPOINT'),
              Type.Literal('TAILNET.DELETE.POSTURE_INTEGRATION'),
              Type.Literal('TAILNET.DELETE.TKA'),
              Type.Literal('TAILNET.DISABLE.COLLECT_POSTURE_IDENTITY'),
              Type.Literal('TAILNET.DISABLE.COLLECT_SERVICES'),
              Type.Literal('TAILNET.DISABLE.FILE_SHARING'),
              Type.Literal('TAILNET.DISABLE.GEOSTEERING'),
              Type.Literal('TAILNET.DISABLE.HTTPS'),
              Type.Literal('TAILNET.DISABLE.LOG_EXIT_FLOWS'),
              Type.Literal('TAILNET.DISABLE.MACHINE_APPROVAL_NEEDED'),
              Type.Literal('TAILNET.DISABLE.MAGIC_DNS'),
              Type.Literal('TAILNET.DISABLE.MULLVAD_VPN'),
              Type.Literal('TAILNET.DISABLE.NETWORK_FLOW_LOGGING'),
              Type.Literal('TAILNET.DISABLE.SCIM'),
              Type.Literal('TAILNET.DISABLE.TKA'),
              Type.Literal('TAILNET.DISABLE.USER_APPROVAL_REQUIRED'),
              Type.Literal('TAILNET.ENABLE.COLLECT_POSTURE_IDENTITY'),
              Type.Literal('TAILNET.ENABLE.COLLECT_SERVICES'),
              Type.Literal('TAILNET.ENABLE.FILE_SHARING'),
              Type.Literal('TAILNET.ENABLE.GEOSTEERING'),
              Type.Literal('TAILNET.ENABLE.HTTPS'),
              Type.Literal('TAILNET.ENABLE.LOG_EXIT_FLOWS'),
              Type.Literal('TAILNET.ENABLE.MACHINE_APPROVAL_NEEDED'),
              Type.Literal('TAILNET.ENABLE.MAGIC_DNS'),
              Type.Literal('TAILNET.ENABLE.MULLVAD_VPN'),
              Type.Literal('TAILNET.ENABLE.NETWORK_FLOW_LOGGING'),
              Type.Literal('TAILNET.ENABLE.SCIM'),
              Type.Literal('TAILNET.ENABLE.TKA'),
              Type.Literal('TAILNET.ENABLE.USER_APPROVAL_REQUIRED'),
              Type.Literal('TAILNET.JOIN'),
              Type.Literal('TAILNET.JOIN_WAITLIST.FEATURE'),
              Type.Literal('TAILNET.LEAVE'),
              Type.Literal('TAILNET.UPDATE.ACCOUNT_EMAIL'),
              Type.Literal('TAILNET.UPDATE.ACL'),
              Type.Literal('TAILNET.UPDATE.DNS_CONFIG'),
              Type.Literal('TAILNET.UPDATE.LOGSTREAM_ENDPOINT'),
              Type.Literal('TAILNET.UPDATE.MAX_KEY_DURATION'),
              Type.Literal('TAILNET.UPDATE.POSTURE_INTEGRATION'),
              Type.Literal('TAILNET.UPDATE.ROUTE_SELECTION'),
              Type.Literal('TAILNET.UPDATE.SECURITY_EMAIL'),
              Type.Literal('TAILNET.UPDATE.SUPPORT_EMAIL'),
              Type.Literal('TAILNET.UPDATE.TCD'),
              Type.Literal('TAILNET.UPDATE.TKA'),
              Type.Literal('TAILNET.VERIFY.ACCOUNT_EMAIL'),
              Type.Literal('TAILNET.VERIFY.SECURITY_EMAIL'),
              Type.Literal('TAILNET.VERIFY.SUPPORT_EMAIL'),
              Type.Literal('USER.APPROVE'),
              Type.Literal('USER.CREATE'),
              Type.Literal('USER.DELETE'),
              Type.Literal('USER.INVITE'),
              Type.Literal('USER.PUSH_USER.ATTRIBUTES'),
              Type.Literal('USER.RESEND.TAILNET_INVITE'),
              Type.Literal('USER.RESTORE'),
              Type.Literal('USER.RESTORE_GLOBAL'),
              Type.Literal('USER.SUSPEND'),
              Type.Literal('USER.SUSPEND_GLOBAL'),
              Type.Literal('USER.UPDATE.USER_ROLE'),
              Type.Literal('WEBHOOK_ENDPOINT.CREATE'),
              Type.Literal('WEBHOOK_ENDPOINT.DELETE'),
              Type.Literal('WEBHOOK_ENDPOINT.UPDATE.SECRET'),
              Type.Literal('WEBHOOK_ENDPOINT.UPDATE.SUBSCRIBED_EVENTS'),
              Type.Literal('WEB_INTERFACE.LOGIN'),
              Type.Literal('WEB_INTERFACE.LOGOUT'),
              Type.Literal('PAM_CONNECTOR.CREATE'),
              Type.Literal('PAM_CONNECTOR.CREATE.ACCESS_TOKEN'),
              Type.Literal('PAM_CONNECTOR.DELETE'),
              Type.Literal('PAM_CONNECTOR.DISABLE.ACCESS_TOKEN'),
              Type.Literal('PAM_CONNECTOR.UPDATE'),
              Type.Literal('PAM_SERVICE.CREATE'),
              Type.Literal('PAM_SERVICE.DELETE'),
              Type.Literal('PAM_SERVICE.UPDATE'),
              Type.Literal('PAM_SERVICE_ACCOUNT.CREATE'),
              Type.Literal('PAM_SERVICE_ACCOUNT.CREATE.ACCESS_TOKEN'),
              Type.Literal('PAM_SERVICE_ACCOUNT.DELETE'),
              Type.Literal('PAM_SERVICE_ACCOUNT.UPDATE'),
              Type.Literal('PAM_SETTINGS.CREATE.CUSTOM_DOMAIN'),
              Type.Literal('PAM_SETTINGS.CREATE.NOTIFICATION'),
              Type.Literal('PAM_SETTINGS.CREATE.RECORDING_STORAGE'),
              Type.Literal('PAM_SETTINGS.DELETE.CUSTOM_DOMAIN'),
              Type.Literal('PAM_SETTINGS.DELETE.NOTIFICATION'),
              Type.Literal('PAM_SETTINGS.DELETE.RECORDING_STORAGE'),
              Type.Literal('PAM_SETTINGS.UPDATE'),
              Type.Literal('PAM_SETTINGS.UPDATE.CUSTOM_DOMAIN'),
              Type.Literal('PAM_SETTINGS.UPDATE.NOTIFICATION'),
              Type.Literal('PAM_SETTINGS.UPDATE.SETUP_WIZARD'),
            ]),
            { examples: [['USER.CREATE', 'NODE.CREATE']] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/logging/network',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    tbValidator(
      'query',
      Type.Object({
        start: Type.String({ examples: ['2023-12-19T16:39:57-08:00'] }),
        end: Type.String({ examples: ['2023-12-22T02:15:23-08:00'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/logging/:logType/stream/status',
    tbValidator(
      'param',
      Type.Object({ tailnet: Type.String({ examples: ['example.com'] }), logType: LogTypeSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/logging/:logType/stream',
    tbValidator(
      'param',
      Type.Object({ tailnet: Type.String({ examples: ['example.com'] }), logType: LogTypeSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tailnet/:tailnet/logging/:logType/stream',
    tbValidator(
      'param',
      Type.Object({ tailnet: Type.String({ examples: ['example.com'] }), logType: LogTypeSchema }),
    ),
    tbValidator('json', LogstreamEndpointConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tailnet/:tailnet/logging/:logType/stream',
    tbValidator(
      'param',
      Type.Object({ tailnet: Type.String({ examples: ['example.com'] }), logType: LogTypeSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/aws-external-id',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    tbValidator(
      'json',
      Type.Object({
        reusable: Type.Optional(
          Type.Boolean({
            description:
              'If set to true, this same AWS external id will be returned on future calls to this endpoint, if and only if those calls also mark `reusable` as true, and the ID has not yet been linked with an AWS account.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/aws-external-id/:id/validate-aws-trust-policy',
    tbValidator(
      'param',
      Type.Object({ tailnet: Type.String({ examples: ['example.com'] }), id: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          roleArn: Type.Optional(
            Type.String({
              description: 'ARN of the AWS IAM role to validate with this external ID.',
            }),
          ),
        },
        { examples: [{ roleArn: 'arn:aws:iam::000000000000:role/tailscale-log-writer' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/dns/nameservers',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/dns/nameservers',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    tbValidator(
      'json',
      Type.Object({
        dns: Type.Optional(
          Type.Array(Type.String(), {
            description: 'DNS nameservers.\n',
            examples: [['8.8.8.8', '1.2.3.4']],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/dns/preferences',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/dns/preferences',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    tbValidator('json', DnsPreferencesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/dns/searchpaths',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/dns/searchpaths',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    tbValidator('json', DnsSearchPathsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/dns/split-dns',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tailnet/:tailnet/dns/split-dns',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    tbValidator('json', SplitDnsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tailnet/:tailnet/dns/split-dns',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    tbValidator('json', SplitDnsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/dns/configuration',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/dns/configuration',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    tbValidator('json', DnsConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/keys',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    tbValidator(
      'query',
      Type.Object({
        all: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/keys',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    tbValidator(
      'json',
      Type.Object({
        keyType: Type.Optional(
          Type.Union([Type.Literal('auth'), Type.Literal('client'), Type.Literal('federated')], {
            description: 'The type of key to create. Defaults to "auth" if omitted.\n',
          }),
        ),
        description: Type.Optional(
          Type.String({
            description:
              'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
            examples: ['dev access'],
          }),
        ),
        capabilities: Type.Optional(KeyCapabilitiesSchema),
        expirySeconds: Type.Optional(
          Type.Integer({
            description:
              'Specifies the duration in seconds until the key expires. Defaults to 90 days if not supplied.\n\nOnly applies to auth keys.\n',
            examples: [86400],
          }),
        ),
        scopes: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'A list of scopes to grant to the key. At least one scope is required for OAuth clients and federated identities.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n\nOnly applies to OAuth clients and federated identities.\n',
            examples: [['all:read']],
          }),
        ),
        tags: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n\nOnly applies to OAuth clients and federated identities.\n',
            examples: [['tag:example']],
          }),
        ),
        issuer: Type.Optional(
          Type.String({
            format: 'uri',
            description:
              'The issuer of the OIDC identity token used in the token exchange. Must be a valid and publicly reachable https:// URL.\n\nOnly applies to federated identities.\n',
            examples: ['https://example.com'],
          }),
        ),
        subject: Type.Optional(
          Type.String({
            description:
              'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
            examples: ['my-example-subject-*'],
          }),
        ),
        audience: Type.Optional(
          Type.String({
            description:
              'The value used when matching against the `aud` claim from an OIDC identity token.\n\nSpecifying the audience is optional as Tailscale will generate a secure audience at creation time by default.\nIt is recommended to let Tailscale generate the audience unless the identity provider you are integrating with\nrequires a specific audience format.\n\nOnly applies to federated identities.\n',
            examples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'],
          }),
        ),
        customClaimRules: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description:
              'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
            examples: [
              {
                exampleAdditionalClaim: 'valueToMatch',
                otherAdditionalClaim: 'valueWithWildcard*',
              },
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/keys/:keyId',
    tbValidator(
      'param',
      Type.Object({
        tailnet: Type.String({ examples: ['example.com'] }),
        keyId: Type.String({ examples: ['k123456CNTRL'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tailnet/:tailnet/keys/:keyId',
    tbValidator(
      'param',
      Type.Object({
        tailnet: Type.String({ examples: ['example.com'] }),
        keyId: Type.String({ examples: ['k123456CNTRL'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        keyType: Type.Optional(
          Type.Union([Type.Literal('client'), Type.Literal('federated')], {
            description: 'The type of the key being updated.\n',
          }),
        ),
        description: Type.Optional(
          Type.String({
            description:
              'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
            examples: ['dev access'],
          }),
        ),
        scopes: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'A list of scopes to grant to the key. At least one scope is required.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n',
            examples: [['all:read']],
          }),
        ),
        tags: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n',
            examples: [['tag:example']],
          }),
        ),
        issuer: Type.Optional(
          Type.String({
            format: 'uri',
            description:
              'The issuer of the OIDC identity token used in the token exchange. Must be a valid https:// URL.\n\nOnly applies to federated identities.\n',
            examples: ['https://example.com'],
          }),
        ),
        subject: Type.Optional(
          Type.String({
            description:
              'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
            examples: ['my-example-subject-*'],
          }),
        ),
        audience: Type.Optional(
          Type.String({
            description:
              'The value used when matching against the `aud` claim from an OIDC identity token.\n\nOnly applies to federated identities.\n',
            examples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'],
          }),
        ),
        customClaimRules: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description:
              'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
            examples: [
              {
                exampleAdditionalClaim: 'valueToMatch',
                otherAdditionalClaim: 'valueWithWildcard*',
              },
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tailnet/:tailnet/keys/:keyId',
    tbValidator(
      'param',
      Type.Object({
        tailnet: Type.String({ examples: ['example.com'] }),
        keyId: Type.String({ examples: ['k123456CNTRL'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/acl',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    tbValidator(
      'query',
      Type.Object({
        details: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/acl',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String()),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/acl/preview',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Union([Type.Literal('user'), Type.Literal('ipport')], { examples: ['user'] }),
        previewFor: Type.String({ examples: ['10.0.0.1:80'] }),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/acl/validate',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    tbValidator(
      'json',
      Type.Union([
        Type.Array(
          Type.Object({
            src: Type.String({
              description:
                "Specifies the user identity to test, which can be \na [user's email address](https://tailscale.com/docs/reference/syntax/policy-file#reference-users),\na [group](https://tailscale.com/docs/reference/syntax/policy-file#groups),\na [tag](https://tailscale.com/docs/features/tags),\nor a [host](https://tailscale.com/docs/reference/syntax/policy-file#hosts) that maps to an IP address.\nThe test case runs from the perspective of a device authenticated with the provided identity.\n",
              examples: ['dave@example.com'],
            }),
            srcPostureAttrs: Type.Optional(
              Type.Record(
                Type.String(),
                Type.Union([Type.String(), Type.Number(), Type.Boolean()]),
                {
                  description:
                    'Specifies the [device posture attributes](https://tailscale.com/docs/reference/syntax/policy-file#proto-1)\nas key-value pairs to use when evaluating posture conditions in access rules.\nYou only need to use this field if the access rules contain \n[device posture conditions](https://tailscale.com/docs/features/device-posture#device-posture-conditions).\n',
                  examples: [{ 'node:os': 'windows' }],
                },
              ),
            ),
            proto: Type.Optional(
              Type.String({
                description:
                  'Specifies the IP protocol for `accept` and `deny` rules,\nsimilar to the `proto` field in [ACL rules](https://tailscale.com/docs/reference/syntax/policy-file#acls).\nWhen omitted, the test checks for either TCP or UDP access.\n',
                examples: ['tcp'],
              }),
            ),
            accept: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'Specifies destinations to accept. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, an `accept` destination cannot be `tags:*`.\n',
              }),
            ),
            deny: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'Specifies destinations to deny. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, a `deny` destination cannot be `tags:*`.\n',
              }),
            ),
          }),
          { description: 'Array of ACL tests.\n' },
        ),
        Type.String({ description: 'The JSON representation of the policy file.\n' }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/posture/integrations',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/posture/integrations',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    tbValidator('json', PostureIntegrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/users',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([Type.Literal('member'), Type.Literal('shared'), Type.Literal('all')], {
            examples: ['member'],
            default: 'member',
          }),
        ),
        role: Type.Optional(
          Type.Union(
            [
              Type.Literal('owner'),
              Type.Literal('member'),
              Type.Literal('admin'),
              Type.Literal('it-admin'),
              Type.Literal('network-admin'),
              Type.Literal('billing-admin'),
              Type.Literal('auditor'),
              Type.Literal('all'),
            ],
            { examples: ['all'], default: 'all' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/contacts',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tailnet/:tailnet/contacts/:contactType',
    tbValidator(
      'param',
      Type.Object({
        tailnet: Type.String({ examples: ['example.com'] }),
        contactType: Type.Union(
          [Type.Literal('account'), Type.Literal('support'), Type.Literal('security')],
          { examples: ['account'] },
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        email: Type.String({
          description: "The contact's email address.",
          examples: ['newuser@example.com'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/contacts/:contactType/resend-verification-email',
    tbValidator(
      'param',
      Type.Object({
        tailnet: Type.String({ examples: ['example.com'] }),
        contactType: Type.Union(
          [Type.Literal('account'), Type.Literal('support'), Type.Literal('security')],
          { examples: ['account'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/webhooks',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/webhooks',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    tbValidator(
      'json',
      Type.Object({
        endpointUrl: Type.String({
          description: 'The endpoint that events are sent to from Tailscale via POST requests.\n',
          examples: ['https://example.com/endpoint'],
        }),
        providerType: Type.Optional(ProviderTypeSchema),
        subscriptions: SubscriptionsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/settings',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tailnet/:tailnet/settings',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    tbValidator('json', TailnetSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/services',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/services/:serviceName',
    tbValidator(
      'param',
      Type.Object({
        tailnet: Type.String({ examples: ['example.com'] }),
        serviceName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tailnet/:tailnet/services/:serviceName',
    tbValidator(
      'param',
      Type.Object({
        tailnet: Type.String({ examples: ['example.com'] }),
        serviceName: Type.String(),
      }),
    ),
    tbValidator('json', VIPServiceInfoPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tailnet/:tailnet/services/:serviceName',
    tbValidator(
      'param',
      Type.Object({
        tailnet: Type.String({ examples: ['example.com'] }),
        serviceName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/services/:serviceName/devices',
    tbValidator(
      'param',
      Type.Object({
        tailnet: Type.String({ examples: ['example.com'] }),
        serviceName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/services/:serviceName/device/:deviceId/approved',
    tbValidator(
      'param',
      Type.Object({
        tailnet: Type.String({ examples: ['example.com'] }),
        serviceName: Type.String(),
        deviceId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/services/:serviceName/device/:deviceId/approved',
    tbValidator(
      'param',
      Type.Object({
        tailnet: Type.String({ examples: ['example.com'] }),
        serviceName: Type.String(),
        deviceId: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        approved: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether to approve or revoke approval for the Service on the device.\n',
            examples: [true],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/oauth-apps',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/oauth-apps',
    tbValidator('param', Type.Object({ tailnet: Type.String({ examples: ['example.com'] }) })),
    tbValidator(
      'json',
      Type.Object({
        name: NameSchema,
        description: Type.Optional(DescriptionSchema),
        redirectURIs: RedirectURIsSchema,
        scopes: ScopesSchema,
        allowedNodeAttributes: Type.Optional(AllowedNodeAttributesSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/oauth-apps/:appId',
    tbValidator(
      'param',
      Type.Object({
        tailnet: Type.String({ examples: ['example.com'] }),
        appId: Type.String({ examples: ['a123456CNTRL'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tailnet/:tailnet/oauth-apps/:appId',
    tbValidator(
      'param',
      Type.Object({
        tailnet: Type.String({ examples: ['example.com'] }),
        appId: Type.String({ examples: ['a123456CNTRL'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: NameSchema,
        description: Type.Optional(DescriptionSchema),
        redirectURIs: RedirectURIsSchema,
        scopes: ScopesSchema,
        allowedNodeAttributes: Type.Optional(AllowedNodeAttributesSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tailnet/:tailnet/oauth-apps/:appId',
    tbValidator(
      'param',
      Type.Object({
        tailnet: Type.String({ examples: ['example.com'] }),
        appId: Type.String({ examples: ['a123456CNTRL'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
