import { t, type UnwrapSchema } from 'elysia'
import {
  ConfigurationAuditLogSchema,
  ContactSchema,
  DeviceSchema,
  KeySchema,
  KeyCapabilitiesSchema,
  NetworkFlowLogSchema,
  OAuthAppSchema,
  PostureIntegrationSchema,
  ServiceHostInfoSchema,
  UserSchema,
  UserInviteSchema,
  VIPServiceInfoSchema,
  WebhookSchema,
  AllowedNodeAttributesSchema,
  DescriptionSchema,
  NameSchema,
  ProviderTypeSchema,
  RedirectURIsSchema,
  ScopesSchema,
  SubscriptionsSchema,
} from '../../components/schemas'

export const TailnetModel = {
  listTailnetDevicesParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  listTailnetDevicesQuery: t.Object({
    fields: t.Optional(t.UnionEnum(['all', 'default'], { example: 'all', default: undefined })),
    '<field>=<value> filters': t.Optional(t.String()),
  }),
  listTailnetDevicesResponse200: t.Object({ devices: t.Optional(t.Array(DeviceSchema)) }),
  deleteTailnetParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  batchUpdateCustomDevicePostureAttributesParams: t.Object({
    tailnet: t.String({ example: 'example.com' }),
  }),
  batchUpdateCustomDevicePostureAttributesBody: t.Object(
    {
      nodes: t.Optional(
        t.Record(
          t.String(),
          t.Record(
            t.String(),
            t.Union(
              [
                t.Object({
                  value: t.Union([t.String(), t.Number(), t.Boolean()], {
                    description: 'Attribute value.\n',
                  }),
                  expiry: t.Optional(
                    t.Date({
                      description:
                        'Optional expiry time for the attribute.\nIf set, Tailscale automatically removes the attribute within\na few minutes after the specified time.\n',
                    }),
                  ),
                }),
                t.Null(),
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
      comment: t.Optional(
        t.String({
          maxLength: 200,
          description:
            'An optional comment indicating why attributes are being set,\nwhich will be added to the audit log.\n',
        }),
      ),
    },
    {
      example: {
        nodes: {
          nPM2KNuedB21DEVEL: { 'custom:myattr': { value: 'my_value' } },
          nPpz3VEKzX11DEVEL: { 'custom:flag': { value: true, expiry: '2025-09-19T15:00:00Z' } },
        },
        comment: 'bulk posture attribute update',
      },
    },
  ),
  batchUpdateCustomDevicePostureAttributesResponse200: t.Null(),
  listUserInvitesParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  listUserInvitesResponse200: t.Array(UserInviteSchema, {
    example: [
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
  }),
  createUserInvitesParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  createUserInvitesBody: t.Array(
    t.Object({
      role: t.Optional(
        t.UnionEnum(['member', 'admin', 'it-admin', 'network-admin', 'billing-admin', 'auditor'], {
          example: 'admin',
          description: 'Optionally specifies a user role to assign the invited user.\n',
          default: 'member',
        }),
      ),
      email: t.Optional(
        t.String({
          example: 'user@example.com',
          description:
            'Optionally specifies the email to send the created invite.\nIf not set, the endpoint generates and returns an invite URL, but does not email it out.\n',
        }),
      ),
    }),
  ),
  createUserInvitesResponse200: t.Array(UserInviteSchema, {
    example: [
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
  }),
  listConfigurationAuditLogsParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  listConfigurationAuditLogsQuery: t.Object({
    start: t.String({ example: '2023-12-19T16:39:57-08:00' }),
    end: t.String({ example: '2023-12-22T02:15:23-08:00' }),
    actor: t.Optional(t.Array(t.String(), { example: ['uc4p8fRHvJ11DEVEL', '~bob'] })),
    target: t.Optional(t.Array(t.String(), { example: ['mytarget1', 'sometarget2'] })),
    event: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        { example: ['USER.CREATE', 'NODE.CREATE'] },
      ),
    ),
  }),
  listConfigurationAuditLogsResponse200: t.Object(
    {
      version: t.Optional(
        t.String({ example: '1.1', description: 'Version of audit logs response.' }),
      ),
      tailnet: t.Optional(
        t.String({
          example: 'example.com',
          description: 'The tailnet on which the logged configuration changes were made.',
        }),
      ),
      logs: t.Optional(
        t.Array(ConfigurationAuditLogSchema, {
          description: 'Matching log entries, ordered chronologically.',
        }),
      ),
    },
    {
      description: "A structured response for all of a Tailnet's audit logs over a period of time.",
    },
  ),
  listNetworkFlowLogsParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  listNetworkFlowLogsQuery: t.Object({
    start: t.String({ example: '2023-12-19T16:39:57-08:00' }),
    end: t.String({ example: '2023-12-22T02:15:23-08:00' }),
  }),
  listNetworkFlowLogsResponse200: t.Object(
    {
      logs: t.Optional(
        t.Array(NetworkFlowLogSchema, {
          description: 'Matching log entries, ordered chronologically.',
        }),
      ),
    },
    {
      description:
        "A structured response for all of a Tailnet's network flow logs over a period of time.",
    },
  ),
  getLogStreamingStatusParams: t.Object({
    tailnet: t.String({ example: 'example.com' }),
    logType: t.UnionEnum(['configuration', 'network'], {
      example: 'configuration',
      description: 'The type of log for logging endpoints.\n',
      default: undefined,
    }),
  }),
  getLogStreamingConfigurationParams: t.Object({
    tailnet: t.String({ example: 'example.com' }),
    logType: t.UnionEnum(['configuration', 'network'], {
      example: 'configuration',
      description: 'The type of log for logging endpoints.\n',
      default: undefined,
    }),
  }),
  setLogStreamingConfigurationParams: t.Object({
    tailnet: t.String({ example: 'example.com' }),
    logType: t.UnionEnum(['configuration', 'network'], {
      example: 'configuration',
      description: 'The type of log for logging endpoints.\n',
      default: undefined,
    }),
  }),
  disableLogStreamingParams: t.Object({
    tailnet: t.String({ example: 'example.com' }),
    logType: t.UnionEnum(['configuration', 'network'], {
      example: 'configuration',
      description: 'The type of log for logging endpoints.\n',
      default: undefined,
    }),
  }),
  getAwsExternalIdParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  getAwsExternalIdBody: t.Object({
    reusable: t.Optional(
      t.Boolean({
        description:
          'If set to true, this same AWS external id will be returned on future calls to this endpoint, if and only if those calls also mark `reusable` as true, and the ID has not yet been linked with an AWS account.',
      }),
    ),
  }),
  validateAwsExternalIdParams: t.Object({
    tailnet: t.String({ example: 'example.com' }),
    id: t.String(),
  }),
  validateAwsExternalIdBody: t.Object(
    {
      roleArn: t.Optional(
        t.String({ description: 'ARN of the AWS IAM role to validate with this external ID.' }),
      ),
    },
    { example: { roleArn: 'arn:aws:iam::000000000000:role/tailscale-log-writer' } },
  ),
  validateAwsExternalIdResponse422: t.Object({
    message: t.Optional(t.String({ description: 'The reason for validation failure.' })),
  }),
  listDnsNameserversParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  listDnsNameserversResponse200: t.Object({
    dns: t.Optional(
      t.Array(t.String(), { example: ['8.8.8.8', '1.2.3.4'], description: 'DNS nameservers.\n' }),
    ),
  }),
  setDnsNameserversParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  setDnsNameserversBody: t.Object({
    dns: t.Optional(
      t.Array(t.String(), { example: ['8.8.8.8', '1.2.3.4'], description: 'DNS nameservers.\n' }),
    ),
  }),
  setDnsNameserversResponse200: t.Object({
    dns: t.Optional(
      t.Array(t.String(), { example: ['8.8.8.8', '1.2.3.4'], description: 'DNS nameservers.\n' }),
    ),
    magicDNS: t.Optional(
      t.Boolean({ example: true, description: 'Whether MagicDNS is active for this tailnet.\n' }),
    ),
  }),
  getDnsPreferencesParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  setDnsPreferencesParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  listDnsSearchPathsParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  setDnsSearchPathsParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  getSplitDnsParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  setSplitDnsParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  updateSplitDnsParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  getDnsConfigurationParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  setDnsConfigurationParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  listTailnetKeysParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  listTailnetKeysQuery: t.Object({ all: t.Boolean({ example: true }) }),
  listTailnetKeysResponse200: t.Object({
    keys: t.Optional(
      t.Array(KeySchema, {
        example: [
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
        description: 'A list of the active keys.',
      }),
    ),
  }),
  createKeyParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  createKeyBody: t.Object({
    keyType: t.Optional(
      t.UnionEnum(['auth', 'client', 'federated'], {
        description: 'The type of key to create. Defaults to "auth" if omitted.\n',
        default: undefined,
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'dev access',
        description:
          'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
      }),
    ),
    capabilities: t.Optional(KeyCapabilitiesSchema),
    expirySeconds: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 86400,
        description:
          'Specifies the duration in seconds until the key expires. Defaults to 90 days if not supplied.\n\nOnly applies to auth keys.\n',
      }),
    ),
    scopes: t.Optional(
      t.Array(t.String(), {
        example: ['all:read'],
        description:
          'A list of scopes to grant to the key. At least one scope is required for OAuth clients and federated identities.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n\nOnly applies to OAuth clients and federated identities.\n',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        example: ['tag:example'],
        description:
          'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n\nOnly applies to OAuth clients and federated identities.\n',
      }),
    ),
    issuer: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://example.com',
        description:
          'The issuer of the OIDC identity token used in the token exchange. Must be a valid and publicly reachable https:// URL.\n\nOnly applies to federated identities.\n',
      }),
    ),
    subject: t.Optional(
      t.String({
        example: 'my-example-subject-*',
        description:
          'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
      }),
    ),
    audience: t.Optional(
      t.String({
        example: 'api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL',
        description:
          'The value used when matching against the `aud` claim from an OIDC identity token.\n\nSpecifying the audience is optional as Tailscale will generate a secure audience at creation time by default.\nIt is recommended to let Tailscale generate the audience unless the identity provider you are integrating with\nrequires a specific audience format.\n\nOnly applies to federated identities.\n',
      }),
    ),
    customClaimRules: t.Optional(
      t.Record(t.String(), t.String(), {
        example: {
          exampleAdditionalClaim: 'valueToMatch',
          otherAdditionalClaim: 'valueWithWildcard*',
        },
        description:
          'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
      }),
    ),
  }),
  getKeyParams: t.Object({
    tailnet: t.String({ example: 'example.com' }),
    keyId: t.String({ example: 'k123456CNTRL' }),
  }),
  setKeyParams: t.Object({
    tailnet: t.String({ example: 'example.com' }),
    keyId: t.String({ example: 'k123456CNTRL' }),
  }),
  setKeyBody: t.Object({
    keyType: t.Optional(
      t.UnionEnum(['client', 'federated'], {
        description: 'The type of the key being updated.\n',
        default: undefined,
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'dev access',
        description:
          'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
      }),
    ),
    scopes: t.Optional(
      t.Array(t.String(), {
        example: ['all:read'],
        description:
          'A list of scopes to grant to the key. At least one scope is required.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        example: ['tag:example'],
        description:
          'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n',
      }),
    ),
    issuer: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://example.com',
        description:
          'The issuer of the OIDC identity token used in the token exchange. Must be a valid https:// URL.\n\nOnly applies to federated identities.\n',
      }),
    ),
    subject: t.Optional(
      t.String({
        example: 'my-example-subject-*',
        description:
          'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
      }),
    ),
    audience: t.Optional(
      t.String({
        example: 'api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL',
        description:
          'The value used when matching against the `aud` claim from an OIDC identity token.\n\nOnly applies to federated identities.\n',
      }),
    ),
    customClaimRules: t.Optional(
      t.Record(t.String(), t.String(), {
        example: {
          exampleAdditionalClaim: 'valueToMatch',
          otherAdditionalClaim: 'valueWithWildcard*',
        },
        description:
          'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
      }),
    ),
  }),
  deleteKeyParams: t.Object({
    tailnet: t.String({ example: 'example.com' }),
    keyId: t.String({ example: 'k123456CNTRL' }),
  }),
  getPolicyFileParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  getPolicyFileQuery: t.Object({ details: t.Optional(t.Boolean()) }),
  getPolicyFileHeaders: t.Object({ accept: t.Optional(t.String()) }),
  getPolicyFileResponse200: t.Object({}),
  setPolicyFileParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  setPolicyFileHeaders: t.Object({
    accept: t.Optional(t.String()),
    'if-match': t.Optional(t.String()),
  }),
  setPolicyFileBody: t.Object({}),
  setPolicyFileResponse200: t.Object({}),
  previewRuleMatchesParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  previewRuleMatchesQuery: t.Object({
    type: t.UnionEnum(['user', 'ipport'], { example: 'user', default: undefined }),
    previewFor: t.String({ example: '10.0.0.1:80' }),
  }),
  previewRuleMatchesBody: t.Object({}),
  previewRuleMatchesResponse200: t.Object({
    matches: t.Array(
      t.Object({
        users: t.Array(t.String(), {
          example: ['*'],
          description: 'Source entities affected by the rule.\n',
        }),
        ports: t.Array(t.String(), {
          example: ['*.*'],
          description: 'Destinations that can be accessed.\n',
        }),
        lineNumber: t.Integer({
          maximum: 9007199254740991,
          example: 19,
          description: "The rule's location in the policy file.\n",
        }),
      }),
    ),
    type: t.String({
      example: 'user',
      description: 'Echoes the `type` provided in the request.\n',
    }),
    previewFor: t.String({
      example: 'user1@example.com',
      description: 'Echoes the `previewFor` provided in the request.\n',
    }),
  }),
  validateAndTestPolicyFileParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  validateAndTestPolicyFileBody: t.Union([
    t.Array(
      t.Object({
        src: t.String({
          example: 'dave@example.com',
          description:
            "Specifies the user identity to test, which can be \na [user's email address](https://tailscale.com/docs/reference/syntax/policy-file#reference-users),\na [group](https://tailscale.com/docs/reference/syntax/policy-file#groups),\na [tag](https://tailscale.com/docs/features/tags),\nor a [host](https://tailscale.com/docs/reference/syntax/policy-file#hosts) that maps to an IP address.\nThe test case runs from the perspective of a device authenticated with the provided identity.\n",
        }),
        srcPostureAttrs: t.Optional(
          t.Record(t.String(), t.Union([t.String(), t.Number(), t.Boolean()]), {
            example: { 'node:os': 'windows' },
            description:
              'Specifies the [device posture attributes](https://tailscale.com/docs/reference/syntax/policy-file#proto-1)\nas key-value pairs to use when evaluating posture conditions in access rules.\nYou only need to use this field if the access rules contain \n[device posture conditions](https://tailscale.com/docs/features/device-posture#device-posture-conditions).\n',
          }),
        ),
        proto: t.Optional(
          t.String({
            example: 'tcp',
            description:
              'Specifies the IP protocol for `accept` and `deny` rules,\nsimilar to the `proto` field in [ACL rules](https://tailscale.com/docs/reference/syntax/policy-file#acls).\nWhen omitted, the test checks for either TCP or UDP access.\n',
          }),
        ),
        accept: t.Optional(
          t.Array(t.String(), {
            description:
              'Specifies destinations to accept. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, an `accept` destination cannot be `tags:*`.\n',
          }),
        ),
        deny: t.Optional(
          t.Array(t.String(), {
            description:
              'Specifies destinations to deny. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, a `deny` destination cannot be `tags:*`.\n',
          }),
        ),
      }),
      { description: 'Array of ACL tests.\n' },
    ),
    t.String({ description: 'The JSON representation of the policy file.\n' }),
  ]),
  validateAndTestPolicyFileResponse200: t.Object({
    message: t.Optional(t.String({ example: 'test(s) failed' })),
    data: t.Optional(
      t.Array(t.Object({}), {
        example: [
          { user: 'user1@example.com', errors: ['address "2.2.2.2:22": want: Drop, got: Accept'] },
        ],
      }),
    ),
  }),
  getPostureIntegrationsParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  getPostureIntegrationsResponse200: t.Object({
    integrations: t.Optional(
      t.Array(PostureIntegrationSchema, { description: 'List of PostureIntegrations.' }),
    ),
  }),
  createPostureIntegrationParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  listUsersParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  listUsersQuery: t.Object({
    type: t.Optional(
      t.UnionEnum(['member', 'shared', 'all'], { example: 'member', default: 'member' }),
    ),
    role: t.Optional(
      t.UnionEnum(
        [
          'owner',
          'member',
          'admin',
          'it-admin',
          'network-admin',
          'billing-admin',
          'auditor',
          'all',
        ],
        { example: 'all', default: 'all' },
      ),
    ),
  }),
  listUsersResponse200: t.Object({ users: t.Optional(t.Array(UserSchema)) }),
  getContactsParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  getContactsResponse200: t.Object({
    account: t.Optional(ContactSchema),
    support: t.Optional(ContactSchema),
    security: t.Optional(ContactSchema),
  }),
  updateContactParams: t.Object({
    tailnet: t.String({ example: 'example.com' }),
    contactType: t.UnionEnum(['account', 'support', 'security'], {
      example: 'account',
      default: undefined,
    }),
  }),
  updateContactBody: t.Object({
    email: t.String({
      example: 'newuser@example.com',
      description: "The contact's email address.",
    }),
  }),
  resendContactVerificationEmailParams: t.Object({
    tailnet: t.String({ example: 'example.com' }),
    contactType: t.UnionEnum(['account', 'support', 'security'], {
      example: 'account',
      default: undefined,
    }),
  }),
  listWebhooksParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  listWebhooksResponse200: t.Object({ webhooks: t.Optional(t.Array(WebhookSchema)) }),
  createWebhookParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  createWebhookBody: t.Object({
    endpointUrl: t.String({
      example: 'https://example.com/endpoint',
      description: 'The endpoint that events are sent to from Tailscale via POST requests.\n',
    }),
    providerType: t.Optional(ProviderTypeSchema),
    subscriptions: SubscriptionsSchema,
  }),
  getTailnetSettingsParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  updateTailnetSettingsParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  listServicesParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  listServicesResponse200: t.Object({ vipServices: t.Optional(t.Array(VIPServiceInfoSchema)) }),
  getServiceParams: t.Object({
    tailnet: t.String({ example: 'example.com' }),
    serviceName: t.String(),
  }),
  updateServiceParams: t.Object({
    tailnet: t.String({ example: 'example.com' }),
    serviceName: t.String(),
  }),
  deleteServiceParams: t.Object({
    tailnet: t.String({ example: 'example.com' }),
    serviceName: t.String(),
  }),
  listServiceHostsParams: t.Object({
    tailnet: t.String({ example: 'example.com' }),
    serviceName: t.String(),
  }),
  listServiceHostsResponse200: t.Object({ hosts: t.Optional(t.Array(ServiceHostInfoSchema)) }),
  getServiceDeviceApprovalParams: t.Object({
    tailnet: t.String({ example: 'example.com' }),
    serviceName: t.String(),
    deviceId: t.String(),
  }),
  updateServiceDeviceApprovalParams: t.Object({
    tailnet: t.String({ example: 'example.com' }),
    serviceName: t.String(),
    deviceId: t.String(),
  }),
  updateServiceDeviceApprovalBody: t.Object({
    approved: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Indicates whether to approve or revoke approval for the Service on the device.\n',
      }),
    ),
  }),
  listOAuthAppsParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  listOAuthAppsResponse200: t.Object({ oauthApps: t.Optional(t.Array(OAuthAppSchema)) }),
  createOAuthAppParams: t.Object({ tailnet: t.String({ example: 'example.com' }) }),
  createOAuthAppBody: t.Object({
    name: NameSchema,
    description: t.Optional(DescriptionSchema),
    redirectURIs: RedirectURIsSchema,
    scopes: ScopesSchema,
    allowedNodeAttributes: t.Optional(AllowedNodeAttributesSchema),
  }),
  getOAuthAppParams: t.Object({
    tailnet: t.String({ example: 'example.com' }),
    appId: t.String({ example: 'a123456CNTRL' }),
  }),
  updateOAuthAppParams: t.Object({
    tailnet: t.String({ example: 'example.com' }),
    appId: t.String({ example: 'a123456CNTRL' }),
  }),
  updateOAuthAppBody: t.Object({
    name: NameSchema,
    description: t.Optional(DescriptionSchema),
    redirectURIs: RedirectURIsSchema,
    scopes: ScopesSchema,
    allowedNodeAttributes: t.Optional(AllowedNodeAttributesSchema),
  }),
  deleteOAuthAppParams: t.Object({
    tailnet: t.String({ example: 'example.com' }),
    appId: t.String({ example: 'a123456CNTRL' }),
  }),
} as const

export type TailnetModel = {
  [k in keyof typeof TailnetModel]: UnwrapSchema<(typeof TailnetModel)[k]>
}
