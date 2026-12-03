import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ tailnet: 'string' })),
    sValidator(
      'query',
      type({ 'fields?': "'all' | 'default'", '<field>=<value> filters?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/tailnet/:tailnet', sValidator('param', type({ tailnet: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/tailnet/:tailnet/device-attributes',
    sValidator('param', type({ tailnet: 'string' })),
    sValidator(
      'json',
      type({
        'nodes?': type({
          '[string]': type({
            '[string]': type(
              type({
                value: type('string | number | boolean').describe('Attribute value.\n'),
                'expiry?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'Optional expiry time for the attribute.\nIf set, Tailscale automatically removes the attribute within\na few minutes after the specified time.\n',
                ),
              }),
            )
              .or('null')
              .describe(
                'Attribute configuration with value and optional expiry, or `null` to delete the attribute.\n',
              ),
          }).describe('A mapping of attribute name → attribute configuration for this device.\n'),
        }).describe('A mapping of deviceId → posture attributes.\n'),
        'comment?': type('string')
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe(
            'An optional comment indicating why attributes are being set,\nwhich will be added to the audit log.\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/user-invites',
    sValidator('param', type({ tailnet: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/user-invites',
    sValidator('param', type({ tailnet: 'string' })),
    sValidator(
      'json',
      type(
        type({
          'role?': type(
            "'member' | 'admin' | 'it-admin' | 'network-admin' | 'billing-admin' | 'auditor'",
          ).describe('Optionally specifies a user role to assign the invited user.\n'),
          'email?': type('string').describe(
            'Optionally specifies the email to send the created invite.\nIf not set, the endpoint generates and returns an invite URL, but does not email it out.\n',
          ),
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/logging/configuration',
    sValidator('param', type({ tailnet: 'string' })),
    sValidator(
      'query',
      type({
        start: 'string',
        end: 'string',
        'actor?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'target?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'event?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'ADMIN_CONSOLE.LOGIN',
              'ADMIN_CONSOLE.LOGOUT',
              'API_KEY.CREATE',
              'API_KEY.EXPIRED',
              'API_KEY.REVOKE',
              'BILLING.CANCEL.SUBSCRIPTION',
              'BILLING.CREATE.SUBSCRIPTION',
              'BILLING.UPDATE.ADDRESS',
              'BILLING.UPDATE.BILLING_OWNER',
              'BILLING.UPDATE.EMAIL',
              'BILLING.UPDATE.PAYMENT_INFO',
              'BILLING.UPDATE.STRIPE_CUSTOMER_ID',
              'BILLING.UPDATE.SUBSCRIPTION',
              'FAILED_REQUEST.UPDATE',
              'GROUP.PUSH_GROUP.ATTRIBUTES',
              'GROUP.UPDATE.USER_ROLE',
              'INVITE.ACCEPT.FEATURE',
              'INVITE.ACCEPT.NODE_SHARE',
              'INVITE.ACCEPT.TAILNET_INVITE',
              'INVITE.CREATE.FEATURE',
              'INVITE.CREATE.NODE_SHARE',
              'INVITE.CREATE.TAILNET_INVITE',
              'INVITE.DELETE.NODE_SHARE',
              'INVITE.DELETE.TAILNET_INVITE',
              'INVITE.RESEND.NODE_SHARE',
              'INVITE.RESEND.TAILNET_INVITE',
              'NODE.APPROVE',
              'NODE.CREATE',
              'NODE.CREATE.ATTRIBUTES',
              'NODE.DELETE',
              'NODE.DELETE.ATTRIBUTES',
              'NODE.DISABLE.KEY_EXPIRY',
              'NODE.DISCONNECT_NODE.CLIENT_LOG',
              'NODE.ENABLE.KEY_EXPIRY',
              'NODE.EXPIRED.KEY_EXPIRY_TIME',
              'NODE.LOGIN',
              'NODE.LOGOUT',
              'NODE.REVOKE',
              'NODE.UPDATE.ACL_TAGS',
              'NODE.UPDATE.ALLOWED_IPS',
              'NODE.UPDATE.ATTRIBUTES',
              'NODE.UPDATE.AUTO_APPROVED_ROUTES',
              'NODE.UPDATE.EXIT_NODE',
              'NODE.UPDATE.KEY_EXPIRY_TIME',
              'NODE.UPDATE.MACHINE_NAME',
              'NODE.UPDATE.POSTURE_IDENTITY',
              'NODE.UPDATE.TKA',
              'SHARE.CREATE',
              'SHARE.DELETE',
              'SHARE.UPDATE',
              'TAILNET.ACCEPT.FEATURE',
              'TAILNET.CREATE',
              'TAILNET.CREATE.LOGSTREAM_ENDPOINT',
              'TAILNET.CREATE.POSTURE_INTEGRATION',
              'TAILNET.CREATE.TKA',
              'TAILNET.DELETE.LOGSTREAM_ENDPOINT',
              'TAILNET.DELETE.POSTURE_INTEGRATION',
              'TAILNET.DELETE.TKA',
              'TAILNET.DISABLE.COLLECT_POSTURE_IDENTITY',
              'TAILNET.DISABLE.COLLECT_SERVICES',
              'TAILNET.DISABLE.FILE_SHARING',
              'TAILNET.DISABLE.GEOSTEERING',
              'TAILNET.DISABLE.HTTPS',
              'TAILNET.DISABLE.LOG_EXIT_FLOWS',
              'TAILNET.DISABLE.MACHINE_APPROVAL_NEEDED',
              'TAILNET.DISABLE.MAGIC_DNS',
              'TAILNET.DISABLE.MULLVAD_VPN',
              'TAILNET.DISABLE.NETWORK_FLOW_LOGGING',
              'TAILNET.DISABLE.SCIM',
              'TAILNET.DISABLE.TKA',
              'TAILNET.DISABLE.USER_APPROVAL_REQUIRED',
              'TAILNET.ENABLE.COLLECT_POSTURE_IDENTITY',
              'TAILNET.ENABLE.COLLECT_SERVICES',
              'TAILNET.ENABLE.FILE_SHARING',
              'TAILNET.ENABLE.GEOSTEERING',
              'TAILNET.ENABLE.HTTPS',
              'TAILNET.ENABLE.LOG_EXIT_FLOWS',
              'TAILNET.ENABLE.MACHINE_APPROVAL_NEEDED',
              'TAILNET.ENABLE.MAGIC_DNS',
              'TAILNET.ENABLE.MULLVAD_VPN',
              'TAILNET.ENABLE.NETWORK_FLOW_LOGGING',
              'TAILNET.ENABLE.SCIM',
              'TAILNET.ENABLE.TKA',
              'TAILNET.ENABLE.USER_APPROVAL_REQUIRED',
              'TAILNET.JOIN',
              'TAILNET.JOIN_WAITLIST.FEATURE',
              'TAILNET.LEAVE',
              'TAILNET.UPDATE.ACCOUNT_EMAIL',
              'TAILNET.UPDATE.ACL',
              'TAILNET.UPDATE.DNS_CONFIG',
              'TAILNET.UPDATE.LOGSTREAM_ENDPOINT',
              'TAILNET.UPDATE.MAX_KEY_DURATION',
              'TAILNET.UPDATE.POSTURE_INTEGRATION',
              'TAILNET.UPDATE.ROUTE_SELECTION',
              'TAILNET.UPDATE.SECURITY_EMAIL',
              'TAILNET.UPDATE.SUPPORT_EMAIL',
              'TAILNET.UPDATE.TCD',
              'TAILNET.UPDATE.TKA',
              'TAILNET.VERIFY.ACCOUNT_EMAIL',
              'TAILNET.VERIFY.SECURITY_EMAIL',
              'TAILNET.VERIFY.SUPPORT_EMAIL',
              'USER.APPROVE',
              'USER.CREATE',
              'USER.DELETE',
              'USER.INVITE',
              'USER.PUSH_USER.ATTRIBUTES',
              'USER.RESEND.TAILNET_INVITE',
              'USER.RESTORE',
              'USER.RESTORE_GLOBAL',
              'USER.SUSPEND',
              'USER.SUSPEND_GLOBAL',
              'USER.UPDATE.USER_ROLE',
              'WEBHOOK_ENDPOINT.CREATE',
              'WEBHOOK_ENDPOINT.DELETE',
              'WEBHOOK_ENDPOINT.UPDATE.SECRET',
              'WEBHOOK_ENDPOINT.UPDATE.SUBSCRIBED_EVENTS',
              'WEB_INTERFACE.LOGIN',
              'WEB_INTERFACE.LOGOUT',
              'PAM_CONNECTOR.CREATE',
              'PAM_CONNECTOR.CREATE.ACCESS_TOKEN',
              'PAM_CONNECTOR.DELETE',
              'PAM_CONNECTOR.DISABLE.ACCESS_TOKEN',
              'PAM_CONNECTOR.UPDATE',
              'PAM_SERVICE.CREATE',
              'PAM_SERVICE.DELETE',
              'PAM_SERVICE.UPDATE',
              'PAM_SERVICE_ACCOUNT.CREATE',
              'PAM_SERVICE_ACCOUNT.CREATE.ACCESS_TOKEN',
              'PAM_SERVICE_ACCOUNT.DELETE',
              'PAM_SERVICE_ACCOUNT.UPDATE',
              'PAM_SETTINGS.CREATE.CUSTOM_DOMAIN',
              'PAM_SETTINGS.CREATE.NOTIFICATION',
              'PAM_SETTINGS.CREATE.RECORDING_STORAGE',
              'PAM_SETTINGS.DELETE.CUSTOM_DOMAIN',
              'PAM_SETTINGS.DELETE.NOTIFICATION',
              'PAM_SETTINGS.DELETE.RECORDING_STORAGE',
              'PAM_SETTINGS.UPDATE',
              'PAM_SETTINGS.UPDATE.CUSTOM_DOMAIN',
              'PAM_SETTINGS.UPDATE.NOTIFICATION',
              'PAM_SETTINGS.UPDATE.SETUP_WIZARD',
            ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/logging/network',
    sValidator('param', type({ tailnet: 'string' })),
    sValidator('query', type({ start: 'string', end: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/logging/:logType/stream/status',
    sValidator('param', type({ tailnet: 'string', logType: LogTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/logging/:logType/stream',
    sValidator('param', type({ tailnet: 'string', logType: LogTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tailnet/:tailnet/logging/:logType/stream',
    sValidator('param', type({ tailnet: 'string', logType: LogTypeSchema })),
    sValidator('json', LogstreamEndpointConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tailnet/:tailnet/logging/:logType/stream',
    sValidator('param', type({ tailnet: 'string', logType: LogTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/aws-external-id',
    sValidator('param', type({ tailnet: 'string' })),
    sValidator(
      'json',
      type({
        'reusable?': type('boolean').describe(
          'If set to true, this same AWS external id will be returned on future calls to this endpoint, if and only if those calls also mark `reusable` as true, and the ID has not yet been linked with an AWS account.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/aws-external-id/:id/validate-aws-trust-policy',
    sValidator('param', type({ tailnet: 'string', id: 'string' })),
    sValidator(
      'json',
      type({
        'roleArn?': type('string').describe(
          'ARN of the AWS IAM role to validate with this external ID.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/dns/nameservers',
    sValidator('param', type({ tailnet: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/dns/nameservers',
    sValidator('param', type({ tailnet: 'string' })),
    sValidator('json', type({ 'dns?': type('string[]').describe('DNS nameservers.\n') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/dns/preferences',
    sValidator('param', type({ tailnet: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/dns/preferences',
    sValidator('param', type({ tailnet: 'string' })),
    sValidator('json', DnsPreferencesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/dns/searchpaths',
    sValidator('param', type({ tailnet: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/dns/searchpaths',
    sValidator('param', type({ tailnet: 'string' })),
    sValidator('json', DnsSearchPathsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/dns/split-dns',
    sValidator('param', type({ tailnet: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tailnet/:tailnet/dns/split-dns',
    sValidator('param', type({ tailnet: 'string' })),
    sValidator('json', SplitDnsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tailnet/:tailnet/dns/split-dns',
    sValidator('param', type({ tailnet: 'string' })),
    sValidator('json', SplitDnsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/dns/configuration',
    sValidator('param', type({ tailnet: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/dns/configuration',
    sValidator('param', type({ tailnet: 'string' })),
    sValidator('json', DnsConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/keys',
    sValidator('param', type({ tailnet: 'string' })),
    sValidator(
      'query',
      type({
        all: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/keys',
    sValidator('param', type({ tailnet: 'string' })),
    sValidator(
      'json',
      type({
        'keyType?': type("'auth' | 'client' | 'federated'").describe(
          'The type of key to create. Defaults to "auth" if omitted.\n',
        ),
        'description?': type('string').describe(
          'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
        ),
        'capabilities?': KeyCapabilitiesSchema,
        'expirySeconds?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specifies the duration in seconds until the key expires. Defaults to 90 days if not supplied.\n\nOnly applies to auth keys.\n',
          ),
        'scopes?': type('string[]').describe(
          'A list of scopes to grant to the key. At least one scope is required for OAuth clients and federated identities.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n\nOnly applies to OAuth clients and federated identities.\n',
        ),
        'tags?': type('string[]').describe(
          'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n\nOnly applies to OAuth clients and federated identities.\n',
        ),
        'issuer?': type('string.url').describe(
          'The issuer of the OIDC identity token used in the token exchange. Must be a valid and publicly reachable https:// URL.\n\nOnly applies to federated identities.\n',
        ),
        'subject?': type('string').describe(
          'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
        ),
        'audience?': type('string').describe(
          'The value used when matching against the `aud` claim from an OIDC identity token.\n\nSpecifying the audience is optional as Tailscale will generate a secure audience at creation time by default.\nIt is recommended to let Tailscale generate the audience unless the identity provider you are integrating with\nrequires a specific audience format.\n\nOnly applies to federated identities.\n',
        ),
        'customClaimRules?': type({ '[string]': 'string' }).describe(
          'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/keys/:keyId',
    sValidator('param', type({ tailnet: 'string', keyId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tailnet/:tailnet/keys/:keyId',
    sValidator('param', type({ tailnet: 'string', keyId: 'string' })),
    sValidator(
      'json',
      type({
        'keyType?': type("'client' | 'federated'").describe('The type of the key being updated.\n'),
        'description?': type('string').describe(
          'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
        ),
        'scopes?': type('string[]').describe(
          'A list of scopes to grant to the key. At least one scope is required.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n',
        ),
        'tags?': type('string[]').describe(
          'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n',
        ),
        'issuer?': type('string.url').describe(
          'The issuer of the OIDC identity token used in the token exchange. Must be a valid https:// URL.\n\nOnly applies to federated identities.\n',
        ),
        'subject?': type('string').describe(
          'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
        ),
        'audience?': type('string').describe(
          'The value used when matching against the `aud` claim from an OIDC identity token.\n\nOnly applies to federated identities.\n',
        ),
        'customClaimRules?': type({ '[string]': 'string' }).describe(
          'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tailnet/:tailnet/keys/:keyId',
    sValidator('param', type({ tailnet: 'string', keyId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/acl',
    sValidator('param', type({ tailnet: 'string' })),
    sValidator(
      'query',
      type({
        'details?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'accept?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/acl',
    sValidator('param', type({ tailnet: 'string' })),
    sValidator('header', type({ 'accept?': 'string', 'if-match?': 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/acl/preview',
    sValidator('param', type({ tailnet: 'string' })),
    sValidator('query', type({ type: "'user' | 'ipport'", previewFor: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/acl/validate',
    sValidator('param', type({ tailnet: 'string' })),
    sValidator(
      'json',
      type(
        type(
          type({
            src: type('string').describe(
              "Specifies the user identity to test, which can be \na [user's email address](https://tailscale.com/docs/reference/syntax/policy-file#reference-users),\na [group](https://tailscale.com/docs/reference/syntax/policy-file#groups),\na [tag](https://tailscale.com/docs/features/tags),\nor a [host](https://tailscale.com/docs/reference/syntax/policy-file#hosts) that maps to an IP address.\nThe test case runs from the perspective of a device authenticated with the provided identity.\n",
            ),
            'srcPostureAttrs?': type({ '[string]': 'string | number | boolean' }).describe(
              'Specifies the [device posture attributes](https://tailscale.com/docs/reference/syntax/policy-file#proto-1)\nas key-value pairs to use when evaluating posture conditions in access rules.\nYou only need to use this field if the access rules contain \n[device posture conditions](https://tailscale.com/docs/features/device-posture#device-posture-conditions).\n',
            ),
            'proto?': type('string').describe(
              'Specifies the IP protocol for `accept` and `deny` rules,\nsimilar to the `proto` field in [ACL rules](https://tailscale.com/docs/reference/syntax/policy-file#acls).\nWhen omitted, the test checks for either TCP or UDP access.\n',
            ),
            'accept?': type('string[]').describe(
              'Specifies destinations to accept. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, an `accept` destination cannot be `tags:*`.\n',
            ),
            'deny?': type('string[]').describe(
              'Specifies destinations to deny. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, a `deny` destination cannot be `tags:*`.\n',
            ),
          }),
        )
          .array()
          .describe('Array of ACL tests.\n'),
      ).or(type('string').describe('The JSON representation of the policy file.\n')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/posture/integrations',
    sValidator('param', type({ tailnet: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/posture/integrations',
    sValidator('param', type({ tailnet: 'string' })),
    sValidator('json', PostureIntegrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/users',
    sValidator('param', type({ tailnet: 'string' })),
    sValidator(
      'query',
      type({
        'type?': "'member' | 'shared' | 'all'",
        'role?':
          "'owner' | 'member' | 'admin' | 'it-admin' | 'network-admin' | 'billing-admin' | 'auditor' | 'all'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tailnet/:tailnet/contacts', sValidator('param', type({ tailnet: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/tailnet/:tailnet/contacts/:contactType',
    sValidator(
      'param',
      type({ tailnet: 'string', contactType: "'account' | 'support' | 'security'" }),
    ),
    sValidator('json', type({ email: type('string').describe("The contact's email address.") })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/contacts/:contactType/resend-verification-email',
    sValidator(
      'param',
      type({ tailnet: 'string', contactType: "'account' | 'support' | 'security'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tailnet/:tailnet/webhooks', sValidator('param', type({ tailnet: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/tailnet/:tailnet/webhooks',
    sValidator('param', type({ tailnet: 'string' })),
    sValidator(
      'json',
      type({
        endpointUrl: type('string').describe(
          'The endpoint that events are sent to from Tailscale via POST requests.\n',
        ),
        'providerType?': ProviderTypeSchema,
        subscriptions: SubscriptionsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tailnet/:tailnet/settings', sValidator('param', type({ tailnet: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/tailnet/:tailnet/settings',
    sValidator('param', type({ tailnet: 'string' })),
    sValidator('json', TailnetSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tailnet/:tailnet/services', sValidator('param', type({ tailnet: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/tailnet/:tailnet/services/:serviceName',
    sValidator('param', type({ tailnet: 'string', serviceName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tailnet/:tailnet/services/:serviceName',
    sValidator('param', type({ tailnet: 'string', serviceName: 'string' })),
    sValidator('json', VIPServiceInfoPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tailnet/:tailnet/services/:serviceName',
    sValidator('param', type({ tailnet: 'string', serviceName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/services/:serviceName/devices',
    sValidator('param', type({ tailnet: 'string', serviceName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/services/:serviceName/device/:deviceId/approved',
    sValidator('param', type({ tailnet: 'string', serviceName: 'string', deviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/services/:serviceName/device/:deviceId/approved',
    sValidator('param', type({ tailnet: 'string', serviceName: 'string', deviceId: 'string' })),
    sValidator(
      'json',
      type({
        'approved?': type('boolean').describe(
          'Indicates whether to approve or revoke approval for the Service on the device.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tailnet/:tailnet/oauth-apps', sValidator('param', type({ tailnet: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/tailnet/:tailnet/oauth-apps',
    sValidator('param', type({ tailnet: 'string' })),
    sValidator(
      'json',
      type({
        name: NameSchema,
        'description?': DescriptionSchema,
        redirectURIs: RedirectURIsSchema,
        scopes: ScopesSchema,
        'allowedNodeAttributes?': AllowedNodeAttributesSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/oauth-apps/:appId',
    sValidator('param', type({ tailnet: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tailnet/:tailnet/oauth-apps/:appId',
    sValidator('param', type({ tailnet: 'string', appId: 'string' })),
    sValidator(
      'json',
      type({
        name: NameSchema,
        'description?': DescriptionSchema,
        redirectURIs: RedirectURIsSchema,
        scopes: ScopesSchema,
        'allowedNodeAttributes?': AllowedNodeAttributesSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tailnet/:tailnet/oauth-apps/:appId',
    sValidator('param', type({ tailnet: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
