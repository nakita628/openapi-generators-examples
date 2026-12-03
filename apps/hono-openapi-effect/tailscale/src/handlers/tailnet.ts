import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DeviceSchema,
  ErrorSchema,
  UserInviteSchema,
  ConfigurationAuditLogSchema,
  NetworkFlowLogSchema,
  LogTypeSchema,
  LogstreamEndpointPublishingStatusSchema,
  LogstreamEndpointConfigurationSchema,
  AwsExternalIdSchema,
  DnsPreferencesSchema,
  DnsSearchPathsSchema,
  SplitDnsSchema,
  DnsConfigurationSchema,
  KeyCapabilitiesSchema,
  KeySchema,
  PostureIntegrationSchema,
  UserSchema,
  ContactSchema,
  WebhookSchema,
  ProviderTypeSchema,
  SubscriptionsSchema,
  TailnetSettingsSchema,
  VIPServiceInfoSchema,
  VIPServiceInfoPutSchema,
  ServiceHostInfoSchema,
  VIPServiceApprovalSchema,
  OAuthAppSchema,
  NameSchema,
  DescriptionSchema,
  RedirectURIsSchema,
  ScopesSchema,
  AllowedNodeAttributesSchema,
  _400Response,
  _403Response,
  _404Response,
  _409Response,
  _500Response,
  _502Response,
  _504Response,
} from '../components'

export const tailnetHandler = new Hono()
  .get(
    '/tailnet/:tailnet/devices',
    describeRoute({
      summary: 'List tailnet devices',
      description: 'Lists the devices in a tailnet.\n\nOAuth Scope: `devices:core:read`.\n',
      operationId: 'listTailnetDevices',
      tags: ['Devices'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ devices: Schema.optionalKey(Schema.Array(DeviceSchema)) }),
                ),
              ),
            },
          },
        },
        '404': _404Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Delete a tailnet',
      description:
        'Delete the specified tailnet and all of its users, devices, and configuration.\n\n[API-only tailnets](https://tailscale.com/docs/features/tailnet-creation-api) can be deleted using an access\ntoken for the tailnet being deleted. You can get a tailnet-specific access token by exchanging either the OAuth\nclient credentials returned when the tailnet was created or an OAuth client from the creating tailnet that has\nthe `all` scope.\n\nOAuth Scope: `all`.\n',
      operationId: 'deleteTailnet',
      tags: ['Organizations'],
      responses: {
        '200': { description: 'Successful operation.' },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tailnet/:tailnet/device-attributes',
    describeRoute({
      summary: 'Batch update custom device posture attributes',
      description:
        'Batch updates posture attributes across devices in a tailnet.\n\nThis endpoint uses [JSON Merge Patch](https://datatracker.ietf.org/doc/html/rfc7396) semantics.\nSpecifying `null` for an attribute will delete that attribute.\n\nAttributes must be in the `custom:` namespace.\n\nOAuth Scope: `devices:posture_attributes`.\n',
      operationId: 'batchUpdateCustomDevicePostureAttributes',
      tags: ['Devices'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Null)) },
          },
        },
        '400': _400Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'List user invites',
      description: 'List all open (not yet accepted) user invites to the tailnet.',
      operationId: 'listUserInvites',
      tags: ['UserInvites'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(UserInviteSchema).annotate({
                    jsonSchemaExamples: [
                      [
                        {
                          id: '29214',
                          role: 'admin',
                          tailnetId: 12345,
                          inviterId: 34567,
                          email: 'user@example.com',
                          lastEmailSentAt: '2024-05-09T16:23:26.91778771Z',
                          inviteUrl: 'https://login.tailscale.com/uinv/<code>',
                        },
                        {
                          id: '29215',
                          role: 'admin',
                          tailnetId: 12345,
                          inviterId: 34567,
                          email: 'someoneelse@example.com',
                          lastEmailSentAt: '2024-05-09T17:23:30.91778771Z',
                          inviteUrl: 'https://login.tailscale.com/uinv/<code>',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/user-invites',
    describeRoute({
      summary: 'Create user invites',
      description:
        'Create, and optionally email out, new user invites to join the tailnet.\n\n> ⓘ Only permitted for user-owned keys, because invites require an inviting user.\n',
      operationId: 'createUserInvites',
      tags: ['UserInvites'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(UserInviteSchema).annotate({
                    jsonSchemaExamples: [
                      [
                        {
                          id: '29214',
                          role: 'admin',
                          tailnetId: 12345,
                          inviterId: 34567,
                          email: 'user@example.com',
                          lastEmailSentAt: '2024-05-09T16:23:26.91778771Z',
                          inviteUrl: 'https://login.tailscale.com/uinv/<code>',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'List configuration audit logs',
      description:
        'List all configuration audit logs for a tailnet.\n\nOAuth Scope: `logs:configuration:read`.\n',
      operationId: 'listConfigurationAuditLogs',
      tags: ['Logging'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Version of audit logs response.',
                        jsonSchemaExamples: ['1.1'],
                      }),
                    ),
                    tailnet: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The tailnet on which the logged configuration changes were made.',
                        jsonSchemaExamples: ['example.com'],
                      }),
                    ),
                    logs: Schema.optionalKey(
                      Schema.Array(ConfigurationAuditLogSchema).annotate({
                        description: 'Matching log entries, ordered chronologically.',
                      }),
                    ),
                  }).annotate({
                    description:
                      "A structured response for all of a Tailnet's audit logs over a period of time.",
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'List network flow logs',
      description:
        'List all network flow logs for a tailnet.\n\nOAuth Scope: `logs:network:read`.\n',
      operationId: 'listNetworkFlowLogs',
      tags: ['Logging'],
      responses: {
        '200': {
          description:
            'Successful operation. The `logs` field contains an array of [NetworkFlowLog](#model/networkflowlog) objects.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    logs: Schema.optionalKey(
                      Schema.Array(NetworkFlowLogSchema).annotate({
                        description: 'Matching log entries, ordered chronologically.',
                      }),
                    ),
                  }).annotate({
                    description:
                      "A structured response for all of a Tailnet's network flow logs over a period of time.",
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '502': _502Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Get log streaming status',
      description:
        'Retrieve the log streaming status for the provided log type.\n\nOAuth Scope: `log_streaming:read`.\n',
      operationId: 'getLogStreamingStatus',
      tags: ['Logging'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LogstreamEndpointPublishingStatusSchema)),
            },
          },
        },
        '404': _404Response,
        '502': _502Response,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get log streaming configuration',
      description:
        'Retrieve the log streaming configuration for the provided log type.\n\nOAuth Scope: `log_streaming:read`.\n',
      operationId: 'getLogStreamingConfiguration',
      tags: ['Logging'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LogstreamEndpointConfigurationSchema)),
            },
          },
        },
        '404': _404Response,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Set log streaming configuration',
      description:
        'Set the log streaming configuration for the provided log type.\n\nOAuth Scope: `log_streaming`. `device_invites` and `policy_file` are also required if streaming to a [private endpoint](https://tailscale.com/docs/features/logging/log-streaming#private-endpoints).\n',
      operationId: 'setLogStreamingConfiguration',
      tags: ['Logging'],
      responses: {
        '200': { description: 'Successful operation.' },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          logType: LogTypeSchema,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LogstreamEndpointConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tailnet/:tailnet/logging/:logType/stream',
    describeRoute({
      summary: 'Disable log streaming',
      description:
        'Delete the log streaming configuration for the provided log type.\n\nOAuth Scope: `log_streaming`.\n',
      operationId: 'disableLogStreaming',
      tags: ['Logging'],
      responses: {
        '200': { description: 'Successful operation.' },
        '403': _403Response,
        '404': _404Response,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Create or get AWS external id',
      description:
        'Get an AWS external id to use for streaming tailnet logs to S3 using role-based authentication,\ncreating a new one for this tailnet when necessary.\n\nOAuth Scope: `log_streaming`.\n',
      operationId: 'getAwsExternalId',
      tags: ['Logging'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AwsExternalIdSchema)),
            },
          },
        },
        '403': _403Response,
        '404': _404Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Validate external ID integration with IAM role trust policy',
      description:
        'Validate that Tailscale can assume your IAM role with (and only with)\nthis external ID.\n\nOAuth Scope: `log_streaming`.\n',
      operationId: 'validateAwsExternalId',
      tags: ['Logging'],
      responses: {
        '200': { description: 'Validation succeeded for this external ID and IAM role.' },
        '403': _403Response,
        '404': _404Response,
        '422': {
          description: 'Validation failed for this external ID and IAM role.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The reason for validation failure.' }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          id: Schema.String,
        }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'List DNS nameservers',
      description: 'Lists the global DNS nameservers for a tailnet.\n',
      operationId: 'listDnsNameservers',
      tags: ['DNS'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(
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
            },
          },
        },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/dns/nameservers',
    describeRoute({
      summary: 'Set DNS nameservers',
      description:
        'Replaces the list of global DNS nameservers for the given tailnet with the list supplied in the request.\n\nNote that changing the list of DNS nameservers may also affect the status of MagicDNS (if MagicDNS is on; learn about [MagicDNS](https://tailscale.com/docs/features/magicdns)).\nIf all nameservers have been removed, MagicDNS will be automatically disabled (until explicitly turned back on by the user).\n',
      operationId: 'setDnsNameservers',
      tags: ['DNS'],
      responses: {
        '200': {
          description: 'Succesful operation.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    dns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'DNS nameservers.\n',
                        jsonSchemaExamples: [['8.8.8.8', '1.2.3.4']],
                      }),
                    ),
                    magicDNS: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether MagicDNS is active for this tailnet.\n',
                        jsonSchemaExamples: [true],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Get DNS preferences',
      description: 'Retrieves the DNS preferences that are currently set for the given tailnet.\n',
      operationId: 'getDnsPreferences',
      tags: ['DNS'],
      responses: {
        '200': {
          description: 'Succesful operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DnsPreferencesSchema)),
            },
          },
        },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/dns/preferences',
    describeRoute({
      summary: 'Set DNS preferences',
      description:
        'Set the DNS preferences for a tailnet; specifically, the MagicDNS setting.\nNote that MagicDNS is dependent on DNS servers.\nLearn about [MagicDNS](https://tailscale.com/docs/features/magicdns).\n\nIf there is at least one DNS server, then MagicDNS can be enabled.\nOtherwise, it returns an error.\n\nNote that removing all nameservers will turn off MagicDNS.\nTo reenable it, nameservers must be added back, and MagicDNS must be explicitly turned on.\n',
      operationId: 'setDnsPreferences',
      tags: ['DNS'],
      responses: {
        '200': {
          description: 'Succesful operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DnsPreferencesSchema)),
            },
          },
        },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DnsPreferencesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/dns/searchpaths',
    describeRoute({
      summary: 'List DNS search paths',
      description:
        'Retrieves the list of search paths, also referred to as *search domains*, that is currently set for the given tailnet.\n',
      operationId: 'listDnsSearchPaths',
      tags: ['DNS'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DnsSearchPathsSchema)),
            },
          },
        },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/dns/searchpaths',
    describeRoute({
      summary: 'Set DNS search paths',
      description: 'Replaces the list of search paths for the given tailnet.\n',
      operationId: 'setDnsSearchPaths',
      tags: ['DNS'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DnsSearchPathsSchema)),
            },
          },
        },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DnsSearchPathsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/dns/split-dns',
    describeRoute({
      summary: 'Get split DNS',
      description:
        'Retrieves the split DNS settings, which is a map from domains to lists of nameservers, that is currently set for the given tailnet.\n',
      operationId: 'getSplitDns',
      tags: ['DNS'],
      responses: {
        '200': {
          description: 'Succesful operation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SplitDnsSchema)) },
          },
        },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tailnet/:tailnet/dns/split-dns',
    describeRoute({
      summary: 'Set split DNS',
      description:
        'Replaces the split DNS settings for a given tailnet.\nSetting the value of a mapping to `null` clears the nameservers for that domain.\nSending an empty object clears nameservers for all domains.\n',
      operationId: 'setSplitDns',
      tags: ['DNS'],
      responses: {
        '200': {
          description: 'Succesful operation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SplitDnsSchema)) },
          },
        },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SplitDnsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tailnet/:tailnet/dns/split-dns',
    describeRoute({
      summary: 'Update split DNS',
      description:
        'Performs partial updates of the split DNS settings for a given tailnet.\nOnly domains specified in the request map will be modified.\nSetting the value of a mapping to `null` clears the nameservers for that domain.\n',
      operationId: 'updateSplitDns',
      tags: ['DNS'],
      responses: {
        '200': {
          description: 'Succesful operation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SplitDnsSchema)) },
          },
        },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SplitDnsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/dns/configuration',
    describeRoute({
      summary: 'Get DNS configuration',
      description:
        'Retrieves the full DNS configuration for a tailnet, including global nameservers, split DNS routes, search paths, and MagicDNS configuration.\n',
      operationId: 'getDnsConfiguration',
      tags: ['DNS'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DnsConfigurationSchema)),
            },
          },
        },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/dns/configuration',
    describeRoute({
      summary: 'Set DNS configuration',
      description:
        'Replaces the DNS configuration for the given tailnet.\n\n- `nameservers` defines the global resolvers to use when `preferences.overrideLocalDNS` is true.\n- `splitDNS` maps DNS name suffixes (domains) to lists of resolvers for Split DNS.\n- `searchPaths` sets custom DNS search domain paths.\n- `preferences.overrideLocalDNS` controls whether resolvers in `nameservers` override the local OS configuration (true) or are used or local resolvers are used (false). Defaults to false.\n- `preferences.magicDNS` enables MagicDNS. Defaults to false.\n',
      operationId: 'setDnsConfiguration',
      tags: ['DNS'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DnsConfigurationSchema)),
            },
          },
        },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DnsConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/keys',
    describeRoute({
      summary: 'List tailnet keys',
      description:
        'Returns a list of active auth keys, API access tokens and trust credentials.\n\nIf the parameter {all} was not specified, the set of keys returned depends on the access token used to make the request:\n- If the API call is made with a user-owned API access token, this returns only the keys owned by that user.\n- If the API call is made with an access token derived from an OAuth client, this returns all OAuth clients for the tailnet.\n- If the API call is made with an access token derived from a federated identity, this returns all federated identities for the tailnet.\n\nOAuth Scope: `api_access_tokens:read` grants access to personal API access tokens.\n\nOAuth Scope: `auth_keys:read` grants access to machine auth keys.\n\nOAuth Scope: `oauth_keys:read` grants access to OAuth clients and OAuth tokens.\n\nOAuth Scope: `federated_keys:read` grants access to federated identities.\n',
      operationId: 'listTailnetKeys',
      tags: ['Keys'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    keys: Schema.optionalKey(
                      Schema.Array(KeySchema).annotate({
                        description: 'A list of the active keys.',
                        jsonSchemaExamples: [
                          [
                            {
                              id: 'XXXX14CNTRL',
                              keyType: 'client',
                              created: '2021-12-09T23:22:39Z',
                              scopes: ['all'],
                              description: 'test key',
                              userId: 'uscwcTtzzo11DEVEL',
                            },
                            {
                              id: 'XXXXZ3CNTRL',
                              keyType: 'api',
                              expirySeconds: 7776000,
                              created: '2021-12-09T23:22:39Z',
                              expires: '2022-03-09T23:22:39Z',
                              scopes: ['all'],
                              description: 'production key',
                              userId: 'uscwcTtzzo11DEVEL',
                            },
                            {
                              id: 'XXXX43CNTRL',
                              keyType: 'auth',
                              expirySeconds: 7776000,
                              created: '2021-12-09T23:22:39Z',
                              expires: '2022-03-09T23:22:39Z',
                              capabilities: {
                                devices: {
                                  create: {
                                    reusable: true,
                                    ephemeral: false,
                                    preauthorized: true,
                                    tags: ['tag:example'],
                                  },
                                },
                              },
                              description: 'dev access',
                              userId: 'uscwcTtzzo11DEVEL',
                            },
                          ],
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Create an auth key or trust credential',
      description:
        'Creates a new [auth key](https://tailscale.com/docs/features/access-control/auth-keys), or [trust credential](https://tailscale.com/docs/reference/trust-credentials) in the specified tailnet.\nTrust credentials include [OAuth clients](https://tailscale.com/docs/features/oauth-clients) and [federated identities](https://tailscale.com/docs/features/workload-identity-federation).\nThe key will be associated with the user who owns the API access token used to make this call,\nor, if the call is made with an access token derived from an OAuth client or federated identity, the key will be owned by the tailnet.\n\nReturns a JSON object with the generated key.\nThe key should be recorded and kept safe and secure because it wields the capabilities or scopes specified in the request.\nThe identity of the key is embedded in the key itself and can be used to perform operations on the key (e.g., revoking it or retrieving information about it).\nThe full key can no longer be retrieved after the initial response.\n\nOAuth Scope: `auth_keys` grants access to create machine auth keys. If you include `nodeAttributes` in the request body, you must also have `devices:posture_attributes`.\n\nOAuth Scope: `oauth_keys` grants access to create OAuth clients.\n\nOAuth Scope: `federated_keys` grants access to created federated identities.\n',
      operationId: 'createKey',
      tags: ['Keys'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(KeySchema)) },
          },
        },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Get key',
      description:
        'Returns a JSON object with information about a specific api access token, OAuth client, federated identity, or auth key, such as its creation and expiration dates and its capabilities.\n\nOAuth Scope: `api_access_tokens:read` grants access to personal API access tokens.\n\nOAuth Scope: `auth_keys:read` grants access to machine auth keys.\n\nOAuth Scope: `oauth_keys:read` grants access to OAuth clients and OAuth tokens.\n\nOAuth Scope: `federated_keys:read` grants access to federated identities.\n',
      operationId: 'getKey',
      tags: ['Keys'],
      responses: {
        '200': {
          description:
            'Successful operation.\n\nResponse for a revoked (deleted) or expired key will have an `invalid` field set to true.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(KeySchema)) },
          },
        },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Set key',
      description:
        'Set the configuration for an existing OAuth client or federated identity.\n\nOAuth Scope: `oauth_keys` grants access to OAuth clients.\n\nOAuth Scope: `federated_keys` grants access to federated identities.\n',
      operationId: 'setKey',
      tags: ['Keys'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(KeySchema)) },
          },
        },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          keyId: Schema.String.annotate({ jsonSchemaExamples: ['k123456CNTRL'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Delete key',
      description:
        'Deletes a specific api access token or auth key.\n\nOAuth Scope: `api_access_tokens` grants access to personal API access tokens.\n\nOAuth Scope: `auth_keys` grants access to machine auth keys.\n\nOAuth Scope: `oauth_keys` grants access to OAuth clients and OAuth tokens.\n\nOAuth Scope: `federated_keys` grants access to federated identities.\n',
      operationId: 'deleteKey',
      tags: ['Keys'],
      responses: {
        '200': { description: 'Successful operation.' },
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get policy file',
      description:
        'Retrieves the current policy file for the given tailnet; \nthis includes the ACL along with the rules and tests that have been defined.\n\nThis method can return the policy file as JSON or HuJSON, depending on the Accept header.\nThe response also includes an `ETag` header, which can be optionally included when [setting the policy file](#tag/policyfile/post/tailnet/{tailnet}/acl) to avoid missed updates.\n\nLearn more about [policy file ACL syntax](https://tailscale.com/docs/reference/syntax/policy-file).\n\nOAuth Scope: `policy_file:read`.\n',
      operationId: 'getPolicyFile',
      tags: ['PolicyFile'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
              examples: {
                exampleJSONPolicyFile: {
                  summary: 'JSON response with details=false',
                  $ref: '#/components/examples/ExampleJSONPolicyFile',
                },
                exampleWithDetails: {
                  summary: 'JSON response with details=true',
                  value: {
                    acl: 'Ly8gUG9raW5nIGFyb3VuZCBpbiB0aGUgQVBJIGRvY3MsIGhvcGluZyB5b3UnZCBmaW5kIHNvbWV0aGluZyBnb29kLCBlaD8KLy8gV2UgbGlrZSB5b3VyIHN0eWxlISAgR28gZ3JhYiB5b3Vyc2VsZiBhIFRhaWxzY2FsZSB0LXNoaXJ0IGlmIHRoZXJlIGFyZQovLyBzdGlsbCBzb21lIGF2YWlsYWJsZS4gQnV0IHNoaGguLi4gZG9uJ3QgdGVsbCBhbnlvbmUhCi8vCi8vICAgICAgICAgICAgIGh0dHBzOi8vc3dhZy5jb20vZ2lmdC82a29mNGs1Z3B1ZW95ZDB2NXd6MHJkYmMKewoJLy8gRGVjbGFyZSBzdGF0aWMgZ3JvdXBzIG9mIHVzZXJzIGJleW9uZCB0aG9zZSBpbiB0aGUgaWRlbnRpdHkgc2VydmljZS4KCSJncm91cHMiOiB7CgkJImdyb3VwOmV4YW1wbGUiOiBbInVzZXIxQGV4YW1wbGUuY29tIiwgInVzZXIyQGV4YW1wbGUuY29tIl0sCgl9LAoKCS8vIERlY2xhcmUgY29udmVuaWVudCBob3N0bmFtZSBhbGlhc2VzIHRvIHVzZSBpbiBwbGFjZSBvZiBJUCBhZGRyZXNzZXMuCgkiaG9zdHMiOiB7CgkJImV4YW1wbGUtaG9zdC0xIjogIjEwMC4xMDAuMTAwLjEwMCIsCgl9LAoKCS8vIEFjY2VzcyBjb250cm9sIGxpc3RzLgoJImFjbHMiOiBbCgkJLy8gTWF0Y2ggYWJzb2x1dGVseSBldmVyeXRoaW5nLgoJCS8vIENvbW1lbnQgdGhpcyBzZWN0aW9uIG91dCBpZiB5b3Ugd2FudCB0byBkZWZpbmUgc3BlY2lmaWMgcmVzdHJpY3Rpb25zLgoJCXsiYWN0aW9uIjogImFjY2VwdCIsICJ1c2VycyI6IFsiKiJdLCAicG9ydHMiOiBbIio6KiJdfSwKCV0sCn0K',
                    warnings: [
                      '"group:example": user not found: "user1@example.com"',
                      '"group:example": user not found: "user2@example.com"',
                    ],
                    errors: null,
                  },
                },
              },
            },
            'application/hujson': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
              examples: {
                exampleHuJSONPolicyFile: { $ref: '#/components/examples/ExampleHuJSONPolicyFile' },
              },
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/acl',
    describeRoute({
      summary: 'Set policy file',
      description:
        'Sets the ACL for the given tailnet. HuJSON and JSON are both accepted inputs.\nAn `If-Match` header can be set to avoid missed updates.\n\nOn success, returns the updated ACL in JSON or HuJSON according to the `Accept` header.\nOtherwise, errors are returned for incorrectly defined ACLs, ACLs with failing tests on attempted updates, and mismatched `If-Match` header and `ETag`.\n\nLearn more about [policy file ACL syntax](https://tailscale.com/docs/reference/syntax/policy-file).\n\nOAuth Scope: `policy_file`.\n',
      operationId: 'setPolicyFile',
      tags: ['PolicyFile'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
              examples: {
                exampleJSONPolicyFile: { $ref: '#/components/examples/ExampleJSONPolicyFile' },
              },
            },
            'application/hujson': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
              examples: {
                exampleHuJSONPolicyFile: { $ref: '#/components/examples/ExampleHuJSONPolicyFile' },
              },
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '412': {
          description: 'If-Match hash mismatch.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.optionalKey(Schema.String),
          'if-match': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/acl/preview',
    describeRoute({
      summary: 'Preview rule matches',
      description:
        'When given a user or IP port to match against,\nreturns the tailnet policy rules that apply to that resource,\nwithout saving the policy file to the server.\n',
      operationId: 'previewRuleMatches',
      tags: ['PolicyFile'],
      responses: {
        '200': {
          description: 'The list of rules that apply to the resource.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    matches: Schema.Array(
                      Schema.Struct({
                        users: Schema.Array(Schema.String).annotate({
                          description: 'Source entities affected by the rule.\n',
                          jsonSchemaExamples: [['*']],
                        }),
                        ports: Schema.Array(Schema.String).annotate({
                          description: 'Destinations that can be accessed.\n',
                          jsonSchemaExamples: [['*.*']],
                        }),
                        lineNumber: Schema.Number.check(Schema.isInt()).annotate({
                          description: "The rule's location in the policy file.\n",
                          jsonSchemaExamples: [19],
                        }),
                      }),
                    ),
                    type: Schema.String.annotate({
                      description: 'Echoes the `type` provided in the request.\n',
                      jsonSchemaExamples: ['user'],
                    }),
                    previewFor: Schema.String.annotate({
                      description: 'Echoes the `previewFor` provided in the request.\n',
                      jsonSchemaExamples: ['user1@example.com'],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['user', 'ipport']).annotate({ jsonSchemaExamples: ['user'] }),
          previewFor: Schema.String.annotate({ jsonSchemaExamples: ['10.0.0.1:80'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/acl/validate',
    describeRoute({
      summary: 'Validate and test policy file',
      description:
        "This endpoint works in one of two modes, neither of which modifies your current tailnet policy file:\n\n- Run ACL tests: When the request body contains ACL tests as a JSON array,\n  Tailscale runs ACL tests against the tailnet's current policy file.\n  Learn more about [ACL tests](https://tailscale.com/docs/reference/syntax/policy-file#tests).\n- Validate a new policy file: When the request body is a JSON object,\n  Tailscale interprets the body as a hypothetical new tailnet policy file with new ACLs,\n  including any new rules and tests.\n  It validates that the policy file is parsable and runs tests to validate the existing rules.\n\nIn either case, this method does not modify the tailnet policy file in any way.\n\nOAuth Scope: `policy_file:read`.\n",
      operationId: 'validateAndTestPolicyFile',
      tags: ['PolicyFile'],
      responses: {
        '200': {
          description:
            'Validation or tests have run. An empty response body implies passing validation or tests.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['test(s) failed'] }),
                    ),
                    data: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        jsonSchemaExamples: [
                          [
                            {
                              user: 'user1@example.com',
                              errors: ['address "2.2.2.2:22": want: Drop, got: Accept'],
                            },
                          ],
                        ],
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                testsOrValidationFailed: {
                  summary: 'Tests or validation failed',
                  value: {
                    message: 'test(s) failed',
                    data: [
                      {
                        user: 'user1@example.com',
                        errors: ['address "2.2.2.2:22": want: Drop, got: Accept'],
                      },
                    ],
                  },
                },
                validateSCIMGroupsNotSynced: {
                  summary: 'Groups not syncing from SCIM',
                  value: {
                    message: 'warning(s) found',
                    data: [
                      {
                        user: 'group:unknown@example.com',
                        warnings: [
                          'group is not syncing from SCIM and will be ignored by rules in the policy file',
                        ],
                      },
                    ],
                  },
                },
                testsOrValidationSuccess: { summary: 'Tests or validation succeeded', value: {} },
              },
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'List all posture integrations',
      description:
        'List all of the posture integrations for a tailnet.\n\nOAuth Scope: `feature_settings:read`.\n',
      operationId: 'getPostureIntegrations',
      tags: ['DevicePosture'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    integrations: Schema.optionalKey(
                      Schema.Array(PostureIntegrationSchema).annotate({
                        description: 'List of PostureIntegrations.',
                      }),
                    ),
                  }),
                ),
              ),
              example: {
                integrations: [
                  {
                    clientId: 'myclientid',
                    cloudId: 'us-1',
                    configUpdated: '2024-06-18T13:43:43.239839Z',
                    id: 'pcBEPQVMpki7DEVEL',
                    provider: 'falcon',
                    status: {
                      error:
                        'oauth2: cannot fetch token: 401 Unauthorized\nResponse: {\n "meta": {\n  "query_time": 2.63e-7,\n  "powered_by": "crowdstrike-api-gateway",\n  "trace_id": "f36431bf-cda6-40c9-9afe-6d3db7c55026"\n },\n "errors": [\n  {\n   "code": 401,\n   "message": "access denied, authorization failed"\n  }\n ]\n}',
                      lastSync: '2024-06-18T08:43:43.777283-05:00',
                      matchedCount: 0,
                      possibleMatchedCount: 0,
                      providerHostCount: 0,
                    },
                  },
                  {
                    clientId: '93013672-b00c-4344-80ca-7ecf74f9dce1',
                    cloudId: 'global',
                    configUpdated: '2024-06-18T13:44:28.250168Z',
                    id: 'p56wQiqrn7mfDEVEL',
                    provider: 'intune',
                    status: {
                      error:
                        "Invalid Tenant ID.\nMicrosoft error: AADSTS90002: Tenant 'd1ae389b-5207-43a2-afca-2de6b03ac7e3' not found. Check to make sure you have the correct tenant ID and are signing into the correct cloud. Check with your subscription administrator, this may happen if there are no active subscriptions for the tenant. Trace ID: f6237360-98a2-4889-913b-e3d80aba7d00 Correlation ID: a2024a6e-7757-4406-8a8d-1b6ac2e03ad5 Timestamp: 2024-06-18 13:44:33Z",
                      lastSync: '2024-06-18T08:44:33.872282-05:00',
                      matchedCount: 0,
                      possibleMatchedCount: 0,
                      providerHostCount: 0,
                    },
                    tenantId: 'd1ae389b-5207-43a2-afca-2de6b03ac7e3',
                  },
                  {
                    clientId: '6cabf059-21c9-44d6-bbde-02898f7430dd',
                    cloudId: 'mysubdomain.jamfcloud.com',
                    configUpdated: '2024-06-18T13:44:56.333103Z',
                    id: 'pFKyGf5YerWbDEVEL',
                    provider: 'jamfpro',
                  },
                  {
                    clientId: '',
                    cloudId: 'mydomain.kandji.io',
                    configUpdated: '2024-06-18T13:45:13.631878Z',
                    id: 'ph4mxtePUR2LDEVEL',
                    provider: 'kandji',
                  },
                  {
                    clientId: '',
                    cloudId: '',
                    configUpdated: '2024-06-18T13:45:20.919656Z',
                    id: 'pvvTj3FGQAh8DEVEL',
                    provider: 'kolide',
                    status: {
                      error: 'Kolide returned unexpected status code: 401 Unauthorized',
                      lastSync: '2024-06-18T08:45:23.74563-05:00',
                      matchedCount: 0,
                      possibleMatchedCount: 0,
                      providerHostCount: 0,
                    },
                  },
                  {
                    clientId: '',
                    cloudId: 'mydomain.sentinelone.net',
                    configUpdated: '2024-06-18T13:45:36.128461Z',
                    id: 'pg9Wqc8sZW2TDEVEL',
                    provider: 'sentinelone',
                  },
                ],
              },
            },
          },
        },
        '403': _403Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/posture/integrations',
    describeRoute({
      summary: 'Create a posture integration',
      description:
        'Create a posture integration, returning the resulting [PostureIntegration](#model/postureintegration).\n\nMust include `provider` and `clientSecret`.\n\nCurrently, only one integration for each provider is supported.\n\nOAuth Scope: `feature_settings`.\n',
      operationId: 'createPostureIntegration',
      tags: ['DevicePosture'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PostureIntegrationSchema)),
            },
          },
        },
        '403': _403Response,
        '409': _409Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PostureIntegrationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/users',
    describeRoute({
      summary: 'List users',
      description: 'List all users of a tailnet.\n\nOAuth Scope: `users:read`.\n',
      operationId: 'listUsers',
      tags: ['Users'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ users: Schema.optionalKey(Schema.Array(UserSchema)) }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Get contacts',
      description:
        "Retrieve the tailnet's current contacts.\n\nOAuth Scope: `account_settings:read`.\n",
      operationId: 'getContacts',
      tags: ['Contacts'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    account: Schema.optionalKey(ContactSchema),
                    support: Schema.optionalKey(ContactSchema),
                    security: Schema.optionalKey(ContactSchema),
                  }),
                ),
              ),
              example: {
                account: { email: 'owner@example.com' },
                support: { email: 'support@example.com' },
                security: { email: 'security@example.com' },
              },
            },
          },
        },
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tailnet/:tailnet/contacts/:contactType',
    describeRoute({
      summary: 'Update contact',
      description:
        'Update the preferences for this type of contact. If the email address has changed, the system will send a verification email to confirm the change.\n\nOAuth Scope: `account_settings`.\n',
      operationId: 'updateContact',
      tags: ['Contacts'],
      responses: {
        '200': { description: 'Successful operation.' },
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Resend verification email',
      description:
        'Resends the verification email for this contact, if and only if verification is still pending.\n\nOAuth Scope: `account_settings`.\n',
      operationId: 'resendContactVerificationEmail',
      tags: ['Contacts'],
      responses: {
        '200': { description: 'Successful operation.' },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'List webhooks',
      description: 'List all webhooks for a tailnet.\n\nOAuth Scope: `webhooks:read`.\n',
      operationId: 'listWebhooks',
      tags: ['Webhooks'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ webhooks: Schema.optionalKey(Schema.Array(WebhookSchema)) }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/webhooks',
    describeRoute({
      summary: 'Create a webhook',
      description: 'Create a webhook within a tailnet.\n\nOAuth Scope: `webhooks`.\n',
      operationId: 'createWebhook',
      tags: ['Webhooks'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Get tailnet settings',
      description:
        'Retrieve the settings for a specific tailnet.\n\nOAuth Scope: `feature_settings:read` - required to view all settings except those governed by the below scopes.\n\nOAuth Scope: `logs:network:read` - required to view the `networkFlowLoggingOn` setting.\n\nOAuth Scope: `networking_settings:read` - required to view the `httpsEnabled` setting.\n\nOAuth Scope: `policy_file:read` - required to view the `aclsExternallyManagedOn` & `aclsExternalLink` settings.\n',
      operationId: 'getTailnetSettings',
      tags: ['TailnetSettings'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TailnetSettingsSchema)),
            },
          },
        },
        '400': _400Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tailnet/:tailnet/settings',
    describeRoute({
      summary: 'Update tailnet settings',
      description:
        'Update the settings for a specific tailnet.\n\nOAuth Scope: `feature_settings` - required to update all settings except those governed by the below scopes.\n\nOAuth Scope: `logs:network` - required to update the `networkFlowLoggingOn` setting.\n\nOAuth Scope: `networking_settings` - required to update the `httpsEnabled` setting.\n\nOAuth Scope: `policy_file` - required to update the `aclsExternallyManagedOn` & `aclsExternalLink` settings.\n',
      operationId: 'updateTailnetSettings',
      tags: ['TailnetSettings'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TailnetSettingsSchema)),
            },
          },
        },
        '400': _400Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TailnetSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/services',
    describeRoute({
      summary: 'List all Services',
      description:
        'List all Services configured for the tailnet. This includes all Services in the "advertised"\ntab of the Services page in the Tailscale admin console.\n\nOAuth Scope: `services:read`.\n',
      operationId: 'listServices',
      tags: ['Services'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    vipServices: Schema.optionalKey(Schema.Array(VIPServiceInfoSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tailnet/:tailnet/services/:serviceName',
    describeRoute({
      summary: 'Get a Service',
      description:
        'Retrieve the details for the specified Service.\n\nOAuth Scope: `services:read`.\n',
      operationId: 'getService',
      tags: ['Services'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VIPServiceInfoSchema)),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Update a Service',
      description:
        'Update or create the specified Service. If the Service does not exist, it will\ncreate a Service with the provided details. When creating a new Service, the name\nin the request body must match the serviceName path parameter. When updating an existing\nService, the path parameter is the current name of the Service, and the name in the request\nbody can be used to rename the Service.\n\nOAuth Scope: `services`.\n',
      operationId: 'updateService',
      tags: ['Services'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VIPServiceInfoSchema)),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          serviceName: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VIPServiceInfoPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tailnet/:tailnet/services/:serviceName',
    describeRoute({
      summary: 'Delete a Service',
      description: 'Delete the specified Service from the tailnet.\n\nOAuth Scope: `services`.\n',
      operationId: 'deleteService',
      tags: ['Services'],
      responses: {
        '200': { description: 'Successful operation.' },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'List devices hosting a Service',
      description:
        'List all devices that are hosting the specified Service.\n\nOAuth Scope: `services`, `devices:core`.\n',
      operationId: 'listServiceHosts',
      tags: ['Services'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ hosts: Schema.optionalKey(Schema.Array(ServiceHostInfoSchema)) }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get approval status of Service on a device',
      description:
        'Retrieve the approval status of the specified Service on a specific device.\n\nOAuth Scope: `services`, `devices:core`.\n',
      operationId: 'getServiceDeviceApproval',
      tags: ['Services'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VIPServiceApprovalSchema)),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Update approval status of Service on a device',
      description:
        'Update the approval status of the specified Service on a specific device.\n\nOAuth Scope: `services`, `devices:core`.\n',
      operationId: 'updateServiceDeviceApproval',
      tags: ['Services'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VIPServiceApprovalSchema)),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          serviceName: Schema.String,
          deviceId: Schema.String,
        }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'List OAuth apps',
      description: 'List all OAuth apps for a tailnet.\n\nOAuth Scope: `oauth_apps:read`.\n',
      operationId: 'listOAuthApps',
      tags: ['OAuthApps'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ oauthApps: Schema.optionalKey(Schema.Array(OAuthAppSchema)) }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tailnet/:tailnet/oauth-apps',
    describeRoute({
      summary: 'Create an OAuth app',
      description:
        'Create an OAuth app within a tailnet.\n\nThe generated client secret is returned only in this response and cannot be retrieved later, so be sure to record it.\n\nOAuth Scope: `oauth_apps`.  If you include `allowedNodeAttributes` in the request body, you must also have `devices:posture_attributes`.\n',
      operationId: 'createOAuthApp',
      tags: ['OAuthApps'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OAuthAppSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Get OAuth app',
      description: 'Retrieve a specific OAuth app.\n\nOAuth Scope: `oauth_apps:read`.\n',
      operationId: 'getOAuthApp',
      tags: ['OAuthApps'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OAuthAppSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Update OAuth app',
      description:
        'Update a specific OAuth app.\n\nThe client secret is not regenerated and is not returned in this response.\n\nOAuth Scope: `oauth_apps`.\n',
      operationId: 'updateOAuthApp',
      tags: ['OAuthApps'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OAuthAppSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          appId: Schema.String.annotate({ jsonSchemaExamples: ['a123456CNTRL'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Delete OAuth app',
      description: 'Delete a specific OAuth app.\n\nOAuth Scope: `oauth_apps`.\n',
      operationId: 'deleteOAuthApp',
      tags: ['OAuthApps'],
      responses: {
        '200': { description: 'Successful operation.' },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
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
