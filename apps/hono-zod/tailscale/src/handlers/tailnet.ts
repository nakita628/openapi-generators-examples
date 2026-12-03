import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    sValidator(
      'query',
      z.object({
        fields: z
          .enum(['all', 'default'])
          .meta({ examples: ['all'] })
          .exactOptional(),
        '<field>=<value> filters': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tailnet/:tailnet',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tailnet/:tailnet/device-attributes',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    sValidator(
      'json',
      z
        .object({
          nodes: z
            .record(
              z.string(),
              z
                .record(
                  z.string(),
                  z
                    .union([
                      z.object({
                        value: z
                          .union([z.string(), z.number(), z.boolean()])
                          .meta({ description: 'Attribute value.\n' }),
                        expiry: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'Optional expiry time for the attribute.\nIf set, Tailscale automatically removes the attribute within\na few minutes after the specified time.\n',
                          })
                          .exactOptional(),
                      }),
                      z.null(),
                    ])
                    .meta({
                      description:
                        'Attribute configuration with value and optional expiry, or `null` to delete the attribute.\n',
                    }),
                )
                .meta({
                  description:
                    'A mapping of attribute name → attribute configuration for this device.\n',
                }),
            )
            .meta({ description: 'A mapping of deviceId → posture attributes.\n' })
            .exactOptional(),
          comment: z
            .string()
            .max(200)
            .meta({
              description:
                'An optional comment indicating why attributes are being set,\nwhich will be added to the audit log.\n',
            })
            .exactOptional(),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/user-invites',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/user-invites',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    sValidator(
      'json',
      z.array(
        z.object({
          role: z
            .enum(['member', 'admin', 'it-admin', 'network-admin', 'billing-admin', 'auditor'])
            .default('member')
            .meta({
              description: 'Optionally specifies a user role to assign the invited user.\n',
              examples: ['admin'],
            })
            .exactOptional(),
          email: z
            .string()
            .meta({
              description:
                'Optionally specifies the email to send the created invite.\nIf not set, the endpoint generates and returns an invite URL, but does not email it out.\n',
              examples: ['user@example.com'],
            })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/logging/configuration',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    sValidator(
      'query',
      z.object({
        start: z.string().meta({ examples: ['2023-12-19T16:39:57-08:00'] }),
        end: z.string().meta({ examples: ['2023-12-22T02:15:23-08:00'] }),
        actor: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['uc4p8fRHvJ11DEVEL', '~bob']] })
          .exactOptional(),
        target: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['mytarget1', 'sometarget2']] })
          .exactOptional(),
        event: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .meta({ examples: [['USER.CREATE', 'NODE.CREATE']] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/logging/network',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    sValidator(
      'query',
      z.object({
        start: z.string().meta({ examples: ['2023-12-19T16:39:57-08:00'] }),
        end: z.string().meta({ examples: ['2023-12-22T02:15:23-08:00'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/logging/:logType/stream/status',
    sValidator(
      'param',
      z.object({ tailnet: z.string().meta({ examples: ['example.com'] }), logType: LogTypeSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/logging/:logType/stream',
    sValidator(
      'param',
      z.object({ tailnet: z.string().meta({ examples: ['example.com'] }), logType: LogTypeSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tailnet/:tailnet/logging/:logType/stream',
    sValidator(
      'param',
      z.object({ tailnet: z.string().meta({ examples: ['example.com'] }), logType: LogTypeSchema }),
    ),
    sValidator('json', LogstreamEndpointConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tailnet/:tailnet/logging/:logType/stream',
    sValidator(
      'param',
      z.object({ tailnet: z.string().meta({ examples: ['example.com'] }), logType: LogTypeSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/aws-external-id',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    sValidator(
      'json',
      z.object({
        reusable: z
          .boolean()
          .meta({
            description:
              'If set to true, this same AWS external id will be returned on future calls to this endpoint, if and only if those calls also mark `reusable` as true, and the ID has not yet been linked with an AWS account.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/aws-external-id/:id/validate-aws-trust-policy',
    sValidator(
      'param',
      z.object({ tailnet: z.string().meta({ examples: ['example.com'] }), id: z.string() }),
    ),
    sValidator(
      'json',
      z
        .object({
          roleArn: z
            .string()
            .meta({ description: 'ARN of the AWS IAM role to validate with this external ID.' })
            .exactOptional(),
        })
        .meta({ examples: [{ roleArn: 'arn:aws:iam::000000000000:role/tailscale-log-writer' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/dns/nameservers',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/dns/nameservers',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    sValidator(
      'json',
      z.object({
        dns: z
          .array(z.string())
          .meta({ description: 'DNS nameservers.\n', examples: [['8.8.8.8', '1.2.3.4']] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/dns/preferences',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/dns/preferences',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    sValidator('json', DnsPreferencesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/dns/searchpaths',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/dns/searchpaths',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    sValidator('json', DnsSearchPathsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/dns/split-dns',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tailnet/:tailnet/dns/split-dns',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    sValidator('json', SplitDnsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tailnet/:tailnet/dns/split-dns',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    sValidator('json', SplitDnsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/dns/configuration',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/dns/configuration',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    sValidator('json', DnsConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/keys',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    sValidator('query', z.object({ all: z.stringbool().meta({ examples: [true] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/keys',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    sValidator(
      'json',
      z.object({
        keyType: z
          .enum(['auth', 'client', 'federated'])
          .meta({ description: 'The type of key to create. Defaults to "auth" if omitted.\n' })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
            examples: ['dev access'],
          })
          .exactOptional(),
        capabilities: KeyCapabilitiesSchema.exactOptional(),
        expirySeconds: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specifies the duration in seconds until the key expires. Defaults to 90 days if not supplied.\n\nOnly applies to auth keys.\n',
            examples: [86400],
          })
          .exactOptional(),
        scopes: z
          .array(z.string())
          .meta({
            description:
              'A list of scopes to grant to the key. At least one scope is required for OAuth clients and federated identities.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n\nOnly applies to OAuth clients and federated identities.\n',
            examples: [['all:read']],
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description:
              'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n\nOnly applies to OAuth clients and federated identities.\n',
            examples: [['tag:example']],
          })
          .exactOptional(),
        issuer: z
          .url()
          .meta({
            description:
              'The issuer of the OIDC identity token used in the token exchange. Must be a valid and publicly reachable https:// URL.\n\nOnly applies to federated identities.\n',
            examples: ['https://example.com'],
          })
          .exactOptional(),
        subject: z
          .string()
          .meta({
            description:
              'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
            examples: ['my-example-subject-*'],
          })
          .exactOptional(),
        audience: z
          .string()
          .meta({
            description:
              'The value used when matching against the `aud` claim from an OIDC identity token.\n\nSpecifying the audience is optional as Tailscale will generate a secure audience at creation time by default.\nIt is recommended to let Tailscale generate the audience unless the identity provider you are integrating with\nrequires a specific audience format.\n\nOnly applies to federated identities.\n',
            examples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'],
          })
          .exactOptional(),
        customClaimRules: z
          .record(z.string(), z.string())
          .meta({
            description:
              'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
            examples: [
              {
                exampleAdditionalClaim: 'valueToMatch',
                otherAdditionalClaim: 'valueWithWildcard*',
              },
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/keys/:keyId',
    sValidator(
      'param',
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        keyId: z.string().meta({ examples: ['k123456CNTRL'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tailnet/:tailnet/keys/:keyId',
    sValidator(
      'param',
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        keyId: z.string().meta({ examples: ['k123456CNTRL'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        keyType: z
          .enum(['client', 'federated'])
          .meta({ description: 'The type of the key being updated.\n' })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
            examples: ['dev access'],
          })
          .exactOptional(),
        scopes: z
          .array(z.string())
          .meta({
            description:
              'A list of scopes to grant to the key. At least one scope is required.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n',
            examples: [['all:read']],
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description:
              'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n',
            examples: [['tag:example']],
          })
          .exactOptional(),
        issuer: z
          .url()
          .meta({
            description:
              'The issuer of the OIDC identity token used in the token exchange. Must be a valid https:// URL.\n\nOnly applies to federated identities.\n',
            examples: ['https://example.com'],
          })
          .exactOptional(),
        subject: z
          .string()
          .meta({
            description:
              'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
            examples: ['my-example-subject-*'],
          })
          .exactOptional(),
        audience: z
          .string()
          .meta({
            description:
              'The value used when matching against the `aud` claim from an OIDC identity token.\n\nOnly applies to federated identities.\n',
            examples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'],
          })
          .exactOptional(),
        customClaimRules: z
          .record(z.string(), z.string())
          .meta({
            description:
              'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
            examples: [
              {
                exampleAdditionalClaim: 'valueToMatch',
                otherAdditionalClaim: 'valueWithWildcard*',
              },
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tailnet/:tailnet/keys/:keyId',
    sValidator(
      'param',
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        keyId: z.string().meta({ examples: ['k123456CNTRL'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/acl',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    sValidator('query', z.object({ details: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ accept: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/acl',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    sValidator(
      'header',
      z.object({ accept: z.string().exactOptional(), 'if-match': z.string().exactOptional() }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/acl/preview',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    sValidator(
      'query',
      z.object({
        type: z.enum(['user', 'ipport']).meta({ examples: ['user'] }),
        previewFor: z.string().meta({ examples: ['10.0.0.1:80'] }),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/acl/validate',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    sValidator(
      'json',
      z.xor([
        z
          .array(
            z.object({
              src: z
                .string()
                .meta({
                  description:
                    "Specifies the user identity to test, which can be \na [user's email address](https://tailscale.com/docs/reference/syntax/policy-file#reference-users),\na [group](https://tailscale.com/docs/reference/syntax/policy-file#groups),\na [tag](https://tailscale.com/docs/features/tags),\nor a [host](https://tailscale.com/docs/reference/syntax/policy-file#hosts) that maps to an IP address.\nThe test case runs from the perspective of a device authenticated with the provided identity.\n",
                  examples: ['dave@example.com'],
                }),
              srcPostureAttrs: z
                .record(z.string(), z.union([z.string(), z.number(), z.boolean()]))
                .meta({
                  description:
                    'Specifies the [device posture attributes](https://tailscale.com/docs/reference/syntax/policy-file#proto-1)\nas key-value pairs to use when evaluating posture conditions in access rules.\nYou only need to use this field if the access rules contain \n[device posture conditions](https://tailscale.com/docs/features/device-posture#device-posture-conditions).\n',
                  examples: [{ 'node:os': 'windows' }],
                })
                .exactOptional(),
              proto: z
                .string()
                .meta({
                  description:
                    'Specifies the IP protocol for `accept` and `deny` rules,\nsimilar to the `proto` field in [ACL rules](https://tailscale.com/docs/reference/syntax/policy-file#acls).\nWhen omitted, the test checks for either TCP or UDP access.\n',
                  examples: ['tcp'],
                })
                .exactOptional(),
              accept: z
                .array(z.string())
                .meta({
                  description:
                    'Specifies destinations to accept. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, an `accept` destination cannot be `tags:*`.\n',
                })
                .exactOptional(),
              deny: z
                .array(z.string())
                .meta({
                  description:
                    'Specifies destinations to deny. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, a `deny` destination cannot be `tags:*`.\n',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Array of ACL tests.\n' }),
        z.string().meta({ description: 'The JSON representation of the policy file.\n' }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/posture/integrations',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/posture/integrations',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    sValidator('json', PostureIntegrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/users',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    sValidator(
      'query',
      z.object({
        type: z
          .enum(['member', 'shared', 'all'])
          .default('member')
          .meta({ examples: ['member'] })
          .exactOptional(),
        role: z
          .enum([
            'owner',
            'member',
            'admin',
            'it-admin',
            'network-admin',
            'billing-admin',
            'auditor',
            'all',
          ])
          .default('all')
          .meta({ examples: ['all'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/contacts',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tailnet/:tailnet/contacts/:contactType',
    sValidator(
      'param',
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        contactType: z.enum(['account', 'support', 'security']).meta({ examples: ['account'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        email: z
          .string()
          .meta({ description: "The contact's email address.", examples: ['newuser@example.com'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/contacts/:contactType/resend-verification-email',
    sValidator(
      'param',
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        contactType: z.enum(['account', 'support', 'security']).meta({ examples: ['account'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/webhooks',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/webhooks',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    sValidator(
      'json',
      z.object({
        endpointUrl: z
          .string()
          .meta({
            description: 'The endpoint that events are sent to from Tailscale via POST requests.\n',
            examples: ['https://example.com/endpoint'],
          }),
        providerType: ProviderTypeSchema.exactOptional(),
        subscriptions: SubscriptionsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/settings',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tailnet/:tailnet/settings',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    sValidator('json', TailnetSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/services',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/services/:serviceName',
    sValidator(
      'param',
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        serviceName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tailnet/:tailnet/services/:serviceName',
    sValidator(
      'param',
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        serviceName: z.string(),
      }),
    ),
    sValidator('json', VIPServiceInfoPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tailnet/:tailnet/services/:serviceName',
    sValidator(
      'param',
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        serviceName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/services/:serviceName/devices',
    sValidator(
      'param',
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        serviceName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/services/:serviceName/device/:deviceId/approved',
    sValidator(
      'param',
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        serviceName: z.string(),
        deviceId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/services/:serviceName/device/:deviceId/approved',
    sValidator(
      'param',
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        serviceName: z.string(),
        deviceId: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        approved: z
          .boolean()
          .meta({
            description:
              'Indicates whether to approve or revoke approval for the Service on the device.\n',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/oauth-apps',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/oauth-apps',
    sValidator('param', z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) })),
    sValidator(
      'json',
      z.object({
        name: NameSchema,
        description: DescriptionSchema.exactOptional(),
        redirectURIs: RedirectURIsSchema,
        scopes: ScopesSchema,
        allowedNodeAttributes: AllowedNodeAttributesSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/oauth-apps/:appId',
    sValidator(
      'param',
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        appId: z.string().meta({ examples: ['a123456CNTRL'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tailnet/:tailnet/oauth-apps/:appId',
    sValidator(
      'param',
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        appId: z.string().meta({ examples: ['a123456CNTRL'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: NameSchema,
        description: DescriptionSchema.exactOptional(),
        redirectURIs: RedirectURIsSchema,
        scopes: ScopesSchema,
        allowedNodeAttributes: AllowedNodeAttributesSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tailnet/:tailnet/oauth-apps/:appId',
    sValidator(
      'param',
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        appId: z.string().meta({ examples: ['a123456CNTRL'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
