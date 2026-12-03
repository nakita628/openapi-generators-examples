import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AllowedNodeAttributesSchema,
  AwsExternalIdSchema,
  ConfigurationAuditLogSchema,
  ContactSchema,
  DescriptionSchema,
  DeviceSchema,
  DnsConfigurationPreferencesSchema,
  DnsConfigurationResolverSchema,
  DnsConfigurationSchema,
  DnsPreferencesSchema,
  DnsSearchPathsSchema,
  KeyCapabilitiesSchema,
  KeySchema,
  LogTypeSchema,
  LogstreamEndpointConfigurationSchema,
  LogstreamEndpointPublishingStatusSchema,
  NameSchema,
  NetworkFlowLogSchema,
  OAuthAppSchema,
  PostureIntegrationSchema,
  ProviderTypeSchema,
  RedirectURIsSchema,
  ScopesSchema,
  ServiceHostInfoSchema,
  SplitDnsSchema,
  SubscriptionsSchema,
  TailnetSettingsSchema,
  UserInviteSchema,
  UserSchema,
  VIPServiceApprovalSchema,
  VIPServiceInfoPutSchema,
  VIPServiceInfoSchema,
  WebhookSchema,
} from '../components'

const t = initTRPC.create()

export const tailnetRouter = t.router({
  getTailnetTailnetDevices: t.procedure
    .input(
      type({
        tailnet: 'string',
        'fields?': "'all' | 'default'",
        '<field>=<value> filters?': 'string',
      }),
    )
    .output(type({ 'devices?': type(DeviceSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTailnetTailnet: t.procedure.input(type({ tailnet: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTailnetTailnetDeviceAttributes: t.procedure
    .input(
      type({
        tailnet: 'string',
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
    )
    .output(type('null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetUserInvites: t.procedure
    .input(type({ tailnet: 'string' }))
    .output(type(UserInviteSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetUserInvites: t.procedure
    .input(
      type({
        tailnet: 'string',
        body: type(
          type({
            'role?': type(
              "'member' | 'admin' | 'it-admin' | 'network-admin' | 'billing-admin' | 'auditor'",
            ).describe('Optionally specifies a user role to assign the invited user.\n'),
            'email?': type('string').describe(
              'Optionally specifies the email to send the created invite.\nIf not set, the endpoint generates and returns an invite URL, but does not email it out.\n',
            ),
          }),
        ).array(),
      }),
    )
    .output(type(UserInviteSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetLoggingConfiguration: t.procedure
    .input(
      type({
        tailnet: 'string',
        start: 'string',
        end: 'string',
        'actor?': 'string[]',
        'target?': 'string[]',
        'event?': type(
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
      }),
    )
    .output(
      type({
        'version?': type('string').describe('Version of audit logs response.'),
        'tailnet?': type('string').describe(
          'The tailnet on which the logged configuration changes were made.',
        ),
        'logs?': type(ConfigurationAuditLogSchema)
          .array()
          .describe('Matching log entries, ordered chronologically.'),
      }).describe("A structured response for all of a Tailnet's audit logs over a period of time."),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetLoggingNetwork: t.procedure
    .input(type({ tailnet: 'string', start: 'string', end: 'string' }))
    .output(
      type({
        'logs?': type(NetworkFlowLogSchema)
          .array()
          .describe('Matching log entries, ordered chronologically.'),
      }).describe(
        "A structured response for all of a Tailnet's network flow logs over a period of time.",
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetLoggingLogTypeStreamStatus: t.procedure
    .input(type({ tailnet: 'string', logType: LogTypeSchema }))
    .output(LogstreamEndpointPublishingStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetLoggingLogTypeStream: t.procedure
    .input(type({ tailnet: 'string', logType: LogTypeSchema }))
    .output(LogstreamEndpointConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTailnetTailnetLoggingLogTypeStream: t.procedure
    .input(
      type({
        tailnet: 'string',
        logType: LogTypeSchema,
        'destinationType?': type(
          "'splunk' | 'elastic' | 'panther' | 'cribl' | 'crowdstrike' | 'datadog' | 'axiom' | 's3'",
        ).describe('The type of system to which logs are being streamed.'),
        'url?': type('string').describe(
          'The URL to which log streams are being posted. If the DestinationType is `s3`, the URL may be (and often is) empty to use the official Amazon S3 endpoint.',
        ),
        'user?': type('string').describe(
          'The username with which log streams to this endpoint are authenticated.',
        ),
        'uploadPeriodMinutes?': type('number.integer <= 1440').describe(
          'An optional number of minutes to wait in between uploading new logs. If the quantity of logs does not fit within a single upload, multiple uploads will be made.',
        ),
        'compressionFormat?': type("'zstd' | 'gzip' | 'none'").describe(
          'The compression algorithm with which to compress logs. `none` disables compression. Defaults to `none`.',
        ),
        'token?': type('string').describe(
          'The token/password with which log streams to this endpoint should be authenticated.',
        ),
        's3Bucket?': type('string').describe(
          'The S3 bucket name. Required if the destinationType is `s3`.',
        ),
        's3Region?': type('string').describe(
          'The region in which the S3 bucket is located. Required if the destinationType is `s3`.',
        ),
        's3KeyPrefix?': type('string').describe(
          'An optional S3 key prefix to prepend to the auto-generated S3 key name.',
        ),
        's3AuthenticationType?': type("'accesskey' | 'rolearn'").describe(
          'What type of authentication to use for S3. Required if the destinationType is `s3`. Tailscale recommends using `rolearn`. See [Amazon documentation](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html).',
        ),
        's3AccessKeyId?': type('string').describe(
          'The S3 access key ID. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
        ),
        's3SecretAccessKey?': type('string').describe(
          'The S3 secret access key. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
        ),
        's3RoleArn?': type('string').describe(
          'The Role ARN that Tailscale should supply to AWS when authenticating using role-based authentication. Required if the destinationType is `s3` and `authenticationType` is `rolearn`.',
        ),
        's3ExternalId?': type('string').describe(
          'The AWS external id that Tailscale supplies when authenticating using role-based authentication. Populated if the destinationType is `s3` and `authenticationType` is `rolearn`. This corresponds to the `externalId` field obtained from [tailnet/{tailnet}/aws-external-id](#tag/logging/POST/tailnet/{tailnet}/aws-external-id).',
        ),
        'gcsBucket?': type('string').describe(
          'The GCS bucket name. Required if the destinationType is `gcs`.',
        ),
        'gcsKeyPrefix?': type('string').describe(
          'An optional GCS key prefix to append to the GCS bucket name.',
        ),
        'gcsScopes?': type('string[]').describe(
          'The GCS scopes needed to be able to write to the GCS bucket.',
        ),
        'gcsCredentials?': type('string').describe(
          'The JSON workload identity credentials from GCS needed for accessing the GCS account.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTailnetTailnetLoggingLogTypeStream: t.procedure
    .input(type({ tailnet: 'string', logType: LogTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetAwsExternalId: t.procedure
    .input(
      type({
        tailnet: 'string',
        'reusable?': type('boolean').describe(
          'If set to true, this same AWS external id will be returned on future calls to this endpoint, if and only if those calls also mark `reusable` as true, and the ID has not yet been linked with an AWS account.',
        ),
      }),
    )
    .output(AwsExternalIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicy: t.procedure
    .input(
      type({
        tailnet: 'string',
        id: 'string',
        'roleArn?': type('string').describe(
          'ARN of the AWS IAM role to validate with this external ID.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetDnsNameservers: t.procedure
    .input(type({ tailnet: 'string' }))
    .output(type({ 'dns?': type('string[]').describe('DNS nameservers.\n') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetDnsNameservers: t.procedure
    .input(type({ tailnet: 'string', 'dns?': type('string[]').describe('DNS nameservers.\n') }))
    .output(
      type({
        'dns?': type('string[]').describe('DNS nameservers.\n'),
        'magicDNS?': type('boolean').describe('Whether MagicDNS is active for this tailnet.\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetDnsPreferences: t.procedure
    .input(type({ tailnet: 'string' }))
    .output(DnsPreferencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetDnsPreferences: t.procedure
    .input(
      type({
        tailnet: 'string',
        magicDNS: type('boolean').describe('Whether MagicDNS is active for this tailnet.\n'),
      }),
    )
    .output(DnsPreferencesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetDnsSearchpaths: t.procedure
    .input(type({ tailnet: 'string' }))
    .output(DnsSearchPathsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetDnsSearchpaths: t.procedure
    .input(
      type({
        tailnet: 'string',
        searchPaths: type('string[]').describe('The search domains for the given tailnet.\n'),
      }),
    )
    .output(DnsSearchPathsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetDnsSplitDns: t.procedure
    .input(type({ tailnet: 'string' }))
    .output(SplitDnsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTailnetTailnetDnsSplitDns: t.procedure
    .input(type({ tailnet: 'string', body: SplitDnsSchema }))
    .output(SplitDnsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTailnetTailnetDnsSplitDns: t.procedure
    .input(type({ tailnet: 'string', body: SplitDnsSchema }))
    .output(SplitDnsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetDnsConfiguration: t.procedure
    .input(type({ tailnet: 'string' }))
    .output(DnsConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetDnsConfiguration: t.procedure
    .input(
      type({
        tailnet: 'string',
        'nameservers?': type(DnsConfigurationResolverSchema)
          .array()
          .describe(
            'Global DNS resolvers to use. If `preferences.overrideLocalDNS` is true, these override the local OS configuration; otherwise they are used as fallback resolvers.\n',
          ),
        'splitDNS?': type({
          '[string]': type(type(DnsConfigurationResolverSchema).array()).or('null'),
        }).describe(
          'Map of DNS name suffixes (domains) to lists of resolvers for Split DNS and advanced routing overlays.\n',
        ),
        'searchPaths?': type('string[]').describe('Search domain paths to apply.\n'),
        'preferences?': DnsConfigurationPreferencesSchema,
      }),
    )
    .output(DnsConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetKeys: t.procedure
    .input(type({ tailnet: 'string', all: 'boolean' }))
    .output(type({ 'keys?': type(KeySchema).array().describe('A list of the active keys.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetKeys: t.procedure
    .input(
      type({
        tailnet: 'string',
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
    )
    .output(KeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetKeysKeyId: t.procedure
    .input(type({ tailnet: 'string', keyId: 'string' }))
    .output(KeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTailnetTailnetKeysKeyId: t.procedure
    .input(
      type({
        tailnet: 'string',
        keyId: 'string',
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
    )
    .output(KeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTailnetTailnetKeysKeyId: t.procedure
    .input(type({ tailnet: 'string', keyId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetAcl: t.procedure
    .input(type({ tailnet: 'string', 'details?': 'boolean' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetAcl: t.procedure
    .input(type({ tailnet: 'string', body: type({}) }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetAclPreview: t.procedure
    .input(
      type({ tailnet: 'string', type: "'user' | 'ipport'", previewFor: 'string', body: type({}) }),
    )
    .output(
      type({
        matches: type(
          type({
            users: type('string[]').describe('Source entities affected by the rule.\n'),
            ports: type('string[]').describe('Destinations that can be accessed.\n'),
            lineNumber: type('number.integer').describe(
              "The rule's location in the policy file.\n",
            ),
          }),
        ).array(),
        type: type('string').describe('Echoes the `type` provided in the request.\n'),
        previewFor: type('string').describe('Echoes the `previewFor` provided in the request.\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetAclValidate: t.procedure
    .input(
      type({
        tailnet: 'string',
        body: type(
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
      }),
    )
    .output(type({ 'message?': 'string', 'data?': type(type({})).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetPostureIntegrations: t.procedure
    .input(type({ tailnet: 'string' }))
    .output(
      type({
        'integrations?': type(PostureIntegrationSchema)
          .array()
          .describe('List of PostureIntegrations.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetPostureIntegrations: t.procedure
    .input(
      type({
        tailnet: 'string',
        'provider?': type(
          "'falcon' | 'intune' | 'jamfpro' | 'kandji' | 'kolide' | 'sentinelone'",
        ).describe(
          'The device posture provider.\n\nRequired on POST requests, ignored on PATCH requests.\n',
        ),
        'cloudId?': type('string').describe(
          "Identifies which of the provider's clouds to integrate with.\n\n- For CrowdStrike Falcon, it will be one of `us-1`, `us-2`, `eu-1` or `us-gov`.\n- For Microsoft Intune, it will be one of `global` or `us-gov`. \n- For Jamf Pro, Kandji and Sentinel One, it is the FQDN of your subdomain, for example `mydomain.sentinelone.net`.\n- For Kolide, this is left blank.\n",
        ),
        'clientId?': type('string').describe(
          "Unique identifier for your client.\n\n- For Microsoft Intune, it will be your application's UUID.\n- For CrowdStrike Falcon and Jamf Pro, it will be your client id.\n- For Kandji, Kolide and Sentinel One, this is left blank.\n",
        ),
        'tenantId?': type('string').describe(
          'The Microsoft Intune directory (tenant) ID. For other providers, this is left blank.',
        ),
        'clientSecret?': type('string').describe(
          'The secret (auth key, token, etc.) used to authenticate with the provider.\n\nRequired when creating a new integration, may be omitted when updating an existing integration, in which case we retain the existing password.\n',
        ),
        'id?': type('string').describe(
          'A unique identifier for the integration (generated by the system).',
        ),
        'configUpdated?': type('string').describe(
          'Timestamp of the last time this configuration was updated, in RFC 3339 format.',
        ),
        'status?': type({
          'lastSync?': type('string').describe(
            'Timestamp of the last synchronization with the device posture provider, in RFC 3339 format.',
          ),
          'error?': type('string').describe(
            'If the last synchronization failed, this shows the error message associated with the failed synchronization.',
          ),
          'providerHostCount?': type('number.integer').describe(
            'The number of devices known to the provider.',
          ),
          'matchedCount?': type('number.integer').describe(
            'The number of Tailscale nodes that were matched with provider.',
          ),
          'possibleMatchedCount?': type('number.integer').describe(
            'The number of Tailscale nodes with identifiers for matching.',
          ),
        }).describe('Most recent status for this integration.'),
      }),
    )
    .output(PostureIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetUsers: t.procedure
    .input(
      type({
        tailnet: 'string',
        'type?': "'member' | 'shared' | 'all'",
        'role?':
          "'owner' | 'member' | 'admin' | 'it-admin' | 'network-admin' | 'billing-admin' | 'auditor' | 'all'",
      }),
    )
    .output(type({ 'users?': type(UserSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetContacts: t.procedure
    .input(type({ tailnet: 'string' }))
    .output(
      type({ 'account?': ContactSchema, 'support?': ContactSchema, 'security?': ContactSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTailnetTailnetContactsContactType: t.procedure
    .input(
      type({
        tailnet: 'string',
        contactType: "'account' | 'support' | 'security'",
        email: type('string').describe("The contact's email address."),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetContactsContactTypeResendVerificationEmail: t.procedure
    .input(type({ tailnet: 'string', contactType: "'account' | 'support' | 'security'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetWebhooks: t.procedure
    .input(type({ tailnet: 'string' }))
    .output(type({ 'webhooks?': type(WebhookSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetWebhooks: t.procedure
    .input(
      type({
        tailnet: 'string',
        endpointUrl: type('string').describe(
          'The endpoint that events are sent to from Tailscale via POST requests.\n',
        ),
        'providerType?': ProviderTypeSchema,
        subscriptions: SubscriptionsSchema,
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetSettings: t.procedure
    .input(type({ tailnet: 'string' }))
    .output(TailnetSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTailnetTailnetSettings: t.procedure
    .input(
      type({
        tailnet: 'string',
        'aclsExternallyManagedOn?': type('boolean | null').describe(
          'Prevents users from editing policies in the admin console to avoid conflicts with external management workflows like GitOps or Terraform.\n',
        ),
        'aclsExternalLink?': type('string.url').describe(
          'Link to the external tailnet policy definition or management solution for this tailnet.\n',
        ),
        'adminConsoleSessionTimeoutMinutes?': type(
          'number.integer >= 0 & number.integer <= 43200',
        ).describe(
          'The [admin console session timeout](/docs/account/admin-console-session-timeout) for members of this tailnet.\nSetting it to 0 disables the timeout.\n',
        ),
        'devicesApprovalOn?': type('boolean | null').describe(
          'Whether [device approval](/docs/features/access-control/device-management/device-approval) is enabled for the tailnet.\n',
        ),
        'devicesAutoUpdatesOn?': type('boolean | null').describe(
          'Whether [auto updates](/docs/features/client/update#auto-updates) are enabled for devices that belong to this tailnet.\n',
        ),
        'devicesKeyDurationDays?': type('number.integer >= 1 & number.integer <= 180').describe(
          'The [key expiry](/docs/features/access-control/key-expiry) duration for devices on this tailnet.\n',
        ),
        'usersApprovalOn?': type('boolean | null').describe(
          'Whether [user approval](/docs/features/access-control/user-approval) is enabled for this tailnet.\n',
        ),
        'usersRoleAllowedToJoinExternalTailnets?': type("'none' | 'admin' | 'member'").describe(
          'Which user roles are allowed to [join external tailnets](/docs/features/sharing/how-to/invite-any-user).\n',
        ),
        'networkFlowLoggingOn?': type('boolean | null').describe(
          'Whether [network flog logs](/docs/features/logging/network-flow-logs) are enabled for the tailnet.\n',
        ),
        'regionalRoutingOn?': type('boolean | null').describe(
          'Whether [regional routing](/docs/features/route-selection#regional-routing) is enabled for the tailnet.\nA PATCH request should prefer setting `routeSelection`.\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
        ),
        'routeSelection?': type(
          "'active-passive-failover' | 'regional-routing' | 'regional-routing-failover' | 'magicroute'",
        ).describe(
          'The [route selection](/docs/features/route-selection) algorithm used by the tailnet:\n* `active-passive-failover` - Active-passive failover (formerly known as "Failover")\n* `regional-routing` - Regional routing\n* `regional-routing-failover` - Regional routing with in-region failover\n* `magicroute` - MagicRoute\n\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
        ),
        'postureIdentityCollectionOn?': type('boolean | null').describe(
          'Whether [identity collection](/docs/features/access-control/device-management/how-to/manage-identity) is enabled for [device posture](/docs/features/device-posture) integrations for the tailnet.\n',
        ),
        'httpsEnabled?': type('boolean | null').describe(
          'Whether provisioning of [HTTPS certificates](/docs/how-to/set-up-https-certificates) is enabled for this tailnet.\n',
        ),
      }),
    )
    .output(TailnetSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetServices: t.procedure
    .input(type({ tailnet: 'string' }))
    .output(type({ 'vipServices?': type(VIPServiceInfoSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetServicesServiceName: t.procedure
    .input(type({ tailnet: 'string', serviceName: 'string' }))
    .output(VIPServiceInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTailnetTailnetServicesServiceName: t.procedure
    .input(type({ tailnet: 'string', serviceName: 'string', body: VIPServiceInfoPutSchema }))
    .output(VIPServiceInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTailnetTailnetServicesServiceName: t.procedure
    .input(type({ tailnet: 'string', serviceName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetServicesServiceNameDevices: t.procedure
    .input(type({ tailnet: 'string', serviceName: 'string' }))
    .output(type({ 'hosts?': type(ServiceHostInfoSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetServicesServiceNameDeviceDeviceIdApproved: t.procedure
    .input(type({ tailnet: 'string', serviceName: 'string', deviceId: 'string' }))
    .output(VIPServiceApprovalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetServicesServiceNameDeviceDeviceIdApproved: t.procedure
    .input(
      type({
        tailnet: 'string',
        serviceName: 'string',
        deviceId: 'string',
        'approved?': type('boolean').describe(
          'Indicates whether to approve or revoke approval for the Service on the device.\n',
        ),
      }),
    )
    .output(VIPServiceApprovalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetOauthApps: t.procedure
    .input(type({ tailnet: 'string' }))
    .output(type({ 'oauthApps?': type(OAuthAppSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetOauthApps: t.procedure
    .input(
      type({
        tailnet: 'string',
        name: NameSchema,
        'description?': DescriptionSchema,
        redirectURIs: RedirectURIsSchema,
        scopes: ScopesSchema,
        'allowedNodeAttributes?': AllowedNodeAttributesSchema,
      }),
    )
    .output(OAuthAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetOauthAppsAppId: t.procedure
    .input(type({ tailnet: 'string', appId: 'string' }))
    .output(OAuthAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTailnetTailnetOauthAppsAppId: t.procedure
    .input(
      type({
        tailnet: 'string',
        appId: 'string',
        name: NameSchema,
        'description?': DescriptionSchema,
        redirectURIs: RedirectURIsSchema,
        scopes: ScopesSchema,
        'allowedNodeAttributes?': AllowedNodeAttributesSchema,
      }),
    )
    .output(OAuthAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTailnetTailnetOauthAppsAppId: t.procedure
    .input(type({ tailnet: 'string', appId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
