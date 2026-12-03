import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Literals(['all', 'default']).annotate({ jsonSchemaExamples: ['all'] }),
          ),
          '<field>=<value> filters': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tailnet/:tailnet',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tailnet/:tailnet/device-attributes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodes: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Record(
                Schema.String,
                Schema.Union([
                  Schema.Struct({
                    value: Schema.Union([Schema.String, Schema.Number, Schema.Boolean]).annotate({
                      description: 'Attribute value.\n',
                    }),
                    expiry: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Optional expiry time for the attribute.\nIf set, Tailscale automatically removes the attribute within\na few minutes after the specified time.\n',
                      }),
                    ),
                  }),
                  Schema.Null,
                ]).annotate({
                  description:
                    'Attribute configuration with value and optional expiry, or `null` to delete the attribute.\n',
                }),
              ).annotate({
                description:
                  'A mapping of attribute name → attribute configuration for this device.\n',
              }),
            ).annotate({ description: 'A mapping of deviceId → posture attributes.\n' }),
          ),
          comment: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description:
                'An optional comment indicating why attributes are being set,\nwhich will be added to the audit log.\n',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/user-invites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/user-invites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            role: Schema.Literals([
              'member',
              'admin',
              'it-admin',
              'network-admin',
              'billing-admin',
              'auditor',
            ])
              .pipe(Schema.withDecodingDefault(Effect.succeed('member')))
              .annotate({
                description: 'Optionally specifies a user role to assign the invited user.\n',
                jsonSchemaExamples: ['admin'],
              }),
            email: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Optionally specifies the email to send the created invite.\nIf not set, the endpoint generates and returns an invite URL, but does not email it out.\n',
                jsonSchemaExamples: ['user@example.com'],
              }),
            ),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/logging/configuration',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.annotate({ jsonSchemaExamples: ['2023-12-19T16:39:57-08:00'] }),
          end: Schema.String.annotate({ jsonSchemaExamples: ['2023-12-22T02:15:23-08:00'] }),
          actor: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['uc4p8fRHvJ11DEVEL', '~bob']] }),
          ),
          target: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['mytarget1', 'sometarget2']] }),
          ),
          event: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
              ),
            ).annotate({ jsonSchemaExamples: [['USER.CREATE', 'NODE.CREATE']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/logging/network',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.annotate({ jsonSchemaExamples: ['2023-12-19T16:39:57-08:00'] }),
          end: Schema.String.annotate({ jsonSchemaExamples: ['2023-12-22T02:15:23-08:00'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/logging/:logType/stream/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          logType: LogTypeSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/logging/:logType/stream',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          logType: LogTypeSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tailnet/:tailnet/logging/:logType/stream',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          logType: LogTypeSchema,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LogstreamEndpointConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tailnet/:tailnet/logging/:logType/stream',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          logType: LogTypeSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/aws-external-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reusable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to true, this same AWS external id will be returned on future calls to this endpoint, if and only if those calls also mark `reusable` as true, and the ID has not yet been linked with an AWS account.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/aws-external-id/:id/validate-aws-trust-policy',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roleArn: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ARN of the AWS IAM role to validate with this external ID.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ roleArn: 'arn:aws:iam::000000000000:role/tailscale-log-writer' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/dns/nameservers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/dns/nameservers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'DNS nameservers.\n',
              jsonSchemaExamples: [['8.8.8.8', '1.2.3.4']],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/dns/preferences',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/dns/preferences',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DnsPreferencesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/dns/searchpaths',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/dns/searchpaths',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DnsSearchPathsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/dns/split-dns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tailnet/:tailnet/dns/split-dns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SplitDnsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tailnet/:tailnet/dns/split-dns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SplitDnsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/dns/configuration',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/dns/configuration',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DnsConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/keys',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [true] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/keys',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keyType: Schema.optionalKey(
            Schema.Literals(['auth', 'client', 'federated']).annotate({
              description: 'The type of key to create. Defaults to "auth" if omitted.\n',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
              jsonSchemaExamples: ['dev access'],
            }),
          ),
          capabilities: Schema.optionalKey(KeyCapabilitiesSchema),
          expirySeconds: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Specifies the duration in seconds until the key expires. Defaults to 90 days if not supplied.\n\nOnly applies to auth keys.\n',
                jsonSchemaExamples: [86400],
              }),
          ),
          scopes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of scopes to grant to the key. At least one scope is required for OAuth clients and federated identities.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n\nOnly applies to OAuth clients and federated identities.\n',
              jsonSchemaExamples: [['all:read']],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n\nOnly applies to OAuth clients and federated identities.\n',
              jsonSchemaExamples: [['tag:example']],
            }),
          ),
          issuer: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'The issuer of the OIDC identity token used in the token exchange. Must be a valid and publicly reachable https:// URL.\n\nOnly applies to federated identities.\n',
              jsonSchemaExamples: ['https://example.com'],
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
              jsonSchemaExamples: ['my-example-subject-*'],
            }),
          ),
          audience: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value used when matching against the `aud` claim from an OIDC identity token.\n\nSpecifying the audience is optional as Tailscale will generate a secure audience at creation time by default.\nIt is recommended to let Tailscale generate the audience unless the identity provider you are integrating with\nrequires a specific audience format.\n\nOnly applies to federated identities.\n',
              jsonSchemaExamples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'],
            }),
          ),
          customClaimRules: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
              jsonSchemaExamples: [
                {
                  exampleAdditionalClaim: 'valueToMatch',
                  otherAdditionalClaim: 'valueWithWildcard*',
                },
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/keys/:keyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          keyId: Schema.String.annotate({ jsonSchemaExamples: ['k123456CNTRL'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tailnet/:tailnet/keys/:keyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          keyId: Schema.String.annotate({ jsonSchemaExamples: ['k123456CNTRL'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keyType: Schema.optionalKey(
            Schema.Literals(['client', 'federated']).annotate({
              description: 'The type of the key being updated.\n',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
              jsonSchemaExamples: ['dev access'],
            }),
          ),
          scopes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of scopes to grant to the key. At least one scope is required.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n',
              jsonSchemaExamples: [['all:read']],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n',
              jsonSchemaExamples: [['tag:example']],
            }),
          ),
          issuer: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'The issuer of the OIDC identity token used in the token exchange. Must be a valid https:// URL.\n\nOnly applies to federated identities.\n',
              jsonSchemaExamples: ['https://example.com'],
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
              jsonSchemaExamples: ['my-example-subject-*'],
            }),
          ),
          audience: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value used when matching against the `aud` claim from an OIDC identity token.\n\nOnly applies to federated identities.\n',
              jsonSchemaExamples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'],
            }),
          ),
          customClaimRules: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
              jsonSchemaExamples: [
                {
                  exampleAdditionalClaim: 'valueToMatch',
                  otherAdditionalClaim: 'valueWithWildcard*',
                },
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tailnet/:tailnet/keys/:keyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          keyId: Schema.String.annotate({ jsonSchemaExamples: ['k123456CNTRL'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/acl',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          details: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/acl',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.optionalKey(Schema.String),
          'if-match': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/acl/preview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['user', 'ipport']).annotate({ jsonSchemaExamples: ['user'] }),
          previewFor: Schema.String.annotate({ jsonSchemaExamples: ['10.0.0.1:80'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/acl/validate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Array(
            Schema.Struct({
              src: Schema.String.annotate({
                description:
                  "Specifies the user identity to test, which can be \na [user's email address](https://tailscale.com/docs/reference/syntax/policy-file#reference-users),\na [group](https://tailscale.com/docs/reference/syntax/policy-file#groups),\na [tag](https://tailscale.com/docs/features/tags),\nor a [host](https://tailscale.com/docs/reference/syntax/policy-file#hosts) that maps to an IP address.\nThe test case runs from the perspective of a device authenticated with the provided identity.\n",
                jsonSchemaExamples: ['dave@example.com'],
              }),
              srcPostureAttrs: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.Union([Schema.String, Schema.Number, Schema.Boolean]),
                ).annotate({
                  description:
                    'Specifies the [device posture attributes](https://tailscale.com/docs/reference/syntax/policy-file#proto-1)\nas key-value pairs to use when evaluating posture conditions in access rules.\nYou only need to use this field if the access rules contain \n[device posture conditions](https://tailscale.com/docs/features/device-posture#device-posture-conditions).\n',
                  jsonSchemaExamples: [{ 'node:os': 'windows' }],
                }),
              ),
              proto: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Specifies the IP protocol for `accept` and `deny` rules,\nsimilar to the `proto` field in [ACL rules](https://tailscale.com/docs/reference/syntax/policy-file#acls).\nWhen omitted, the test checks for either TCP or UDP access.\n',
                  jsonSchemaExamples: ['tcp'],
                }),
              ),
              accept: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Specifies destinations to accept. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, an `accept` destination cannot be `tags:*`.\n',
                }),
              ),
              deny: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Specifies destinations to deny. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, a `deny` destination cannot be `tags:*`.\n',
                }),
              ),
            }),
          ).annotate({ description: 'Array of ACL tests.\n' }),
          Schema.String.annotate({ description: 'The JSON representation of the policy file.\n' }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/posture/integrations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/posture/integrations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostureIntegrationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['member', 'shared', 'all'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('member')))
            .annotate({ jsonSchemaExamples: ['member'] }),
          role: Schema.Literals([
            'owner',
            'member',
            'admin',
            'it-admin',
            'network-admin',
            'billing-admin',
            'auditor',
            'all',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('all')))
            .annotate({ jsonSchemaExamples: ['all'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/contacts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tailnet/:tailnet/contacts/:contactType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          contactType: Schema.Literals(['account', 'support', 'security']).annotate({
            jsonSchemaExamples: ['account'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({
            description: "The contact's email address.",
            jsonSchemaExamples: ['newuser@example.com'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/contacts/:contactType/resend-verification-email',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          contactType: Schema.Literals(['account', 'support', 'security']).annotate({
            jsonSchemaExamples: ['account'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/webhooks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/webhooks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpointUrl: Schema.String.annotate({
            description: 'The endpoint that events are sent to from Tailscale via POST requests.\n',
            jsonSchemaExamples: ['https://example.com/endpoint'],
          }),
          providerType: Schema.optionalKey(ProviderTypeSchema),
          subscriptions: SubscriptionsSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tailnet/:tailnet/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TailnetSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/services',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/services/:serviceName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          serviceName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tailnet/:tailnet/services/:serviceName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          serviceName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VIPServiceInfoPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tailnet/:tailnet/services/:serviceName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          serviceName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/services/:serviceName/devices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          serviceName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/services/:serviceName/device/:deviceId/approved',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          serviceName: Schema.String,
          deviceId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/services/:serviceName/device/:deviceId/approved',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          serviceName: Schema.String,
          deviceId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          approved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether to approve or revoke approval for the Service on the device.\n',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/oauth-apps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/oauth-apps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: NameSchema,
          description: Schema.optionalKey(DescriptionSchema),
          redirectURIs: RedirectURIsSchema,
          scopes: ScopesSchema,
          allowedNodeAttributes: Schema.optionalKey(AllowedNodeAttributesSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/oauth-apps/:appId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          appId: Schema.String.annotate({ jsonSchemaExamples: ['a123456CNTRL'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tailnet/:tailnet/oauth-apps/:appId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          appId: Schema.String.annotate({ jsonSchemaExamples: ['a123456CNTRL'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: NameSchema,
          description: Schema.optionalKey(DescriptionSchema),
          redirectURIs: RedirectURIsSchema,
          scopes: ScopesSchema,
          allowedNodeAttributes: Schema.optionalKey(AllowedNodeAttributesSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tailnet/:tailnet/oauth-apps/:appId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          appId: Schema.String.annotate({ jsonSchemaExamples: ['a123456CNTRL'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
