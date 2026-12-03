import { Elysia, t } from 'elysia'
import {
  AwsExternalIdSchema,
  ConfigurationAuditLogSchema,
  ConnectionCountsSchema,
  ContactSchema,
  DeviceSchema,
  DnsConfigurationSchema,
  DnsConfigurationPreferencesSchema,
  DnsConfigurationResolverSchema,
  DnsPreferencesSchema,
  DnsSearchPathsSchema,
  ErrorSchema,
  KeySchema,
  KeyCapabilitiesSchema,
  LogTypeSchema,
  LogstreamEndpointConfigurationSchema,
  LogstreamEndpointPublishingStatusSchema,
  NetworkFlowLogSchema,
  OAuthAppSchema,
  PostureIntegrationSchema,
  ServiceHostInfoSchema,
  SplitDnsSchema,
  TailnetSettingsSchema,
  UserSchema,
  UserInviteSchema,
  VIPServiceApprovalSchema,
  VIPServiceInfoSchema,
  VIPServiceInfoPutSchema,
  WebhookSchema,
  AllowedNodeAttributesSchema,
  DescriptionSchema,
  NameSchema,
  ProviderTypeSchema,
  RedirectURIsSchema,
  ScopesSchema,
  SubscriptionsSchema,
} from '../../components/schemas'
import { TailnetModel } from './model'

export const tailnet = new Elysia()
  .model({
    AwsExternalId: AwsExternalIdSchema,
    ConfigurationAuditLog: ConfigurationAuditLogSchema,
    ConnectionCounts: ConnectionCountsSchema,
    Contact: ContactSchema,
    Device: DeviceSchema,
    DnsConfiguration: DnsConfigurationSchema,
    DnsConfigurationPreferences: DnsConfigurationPreferencesSchema,
    DnsConfigurationResolver: DnsConfigurationResolverSchema,
    DnsPreferences: DnsPreferencesSchema,
    DnsSearchPaths: DnsSearchPathsSchema,
    Error: ErrorSchema,
    Key: KeySchema,
    KeyCapabilities: KeyCapabilitiesSchema,
    LogType: LogTypeSchema,
    LogstreamEndpointConfiguration: LogstreamEndpointConfigurationSchema,
    LogstreamEndpointPublishingStatus: LogstreamEndpointPublishingStatusSchema,
    NetworkFlowLog: NetworkFlowLogSchema,
    OAuthApp: OAuthAppSchema,
    PostureIntegration: PostureIntegrationSchema,
    ServiceHostInfo: ServiceHostInfoSchema,
    SplitDns: SplitDnsSchema,
    TailnetSettings: TailnetSettingsSchema,
    User: UserSchema,
    UserInvite: UserInviteSchema,
    VIPServiceApproval: VIPServiceApprovalSchema,
    VIPServiceInfo: VIPServiceInfoSchema,
    VIPServiceInfoPut: VIPServiceInfoPutSchema,
    Webhook: WebhookSchema,
    AllowedNodeAttributes: AllowedNodeAttributesSchema,
    Description: DescriptionSchema,
    Name: NameSchema,
    ProviderType: ProviderTypeSchema,
    RedirectURIs: RedirectURIsSchema,
    Scopes: ScopesSchema,
    Subscriptions: SubscriptionsSchema,
  })
  .get('/tailnet/:tailnet/devices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.listTailnetDevicesParams,
    query: TailnetModel.listTailnetDevicesQuery,
    response: {
      200: TailnetModel.listTailnetDevicesResponse200,
      404: 'Error',
      500: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['Devices'],
      summary: 'List tailnet devices',
      description: 'Lists the devices in a tailnet.\n\nOAuth Scope: `devices:core:read`.\n',
      operationId: 'listTailnetDevices',
    },
  })
  .delete('/tailnet/:tailnet', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.deleteTailnetParams,
    response: { 200: t.Void(), 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Organizations'],
      summary: 'Delete a tailnet',
      description:
        'Delete the specified tailnet and all of its users, devices, and configuration.\n\n[API-only tailnets](https://tailscale.com/docs/features/tailnet-creation-api) can be deleted using an access\ntoken for the tailnet being deleted. You can get a tailnet-specific access token by exchanging either the OAuth\nclient credentials returned when the tailnet was created or an OAuth client from the creating tailnet that has\nthe `all` scope.\n\nOAuth Scope: `all`.\n',
      operationId: 'deleteTailnet',
    },
  })
  .patch('/tailnet/:tailnet/device-attributes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.batchUpdateCustomDevicePostureAttributesParams,
    body: TailnetModel.batchUpdateCustomDevicePostureAttributesBody,
    response: {
      200: TailnetModel.batchUpdateCustomDevicePostureAttributesResponse200,
      400: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Devices'],
      summary: 'Batch update custom device posture attributes',
      description:
        'Batch updates posture attributes across devices in a tailnet.\n\nThis endpoint uses [JSON Merge Patch](https://datatracker.ietf.org/doc/html/rfc7396) semantics.\nSpecifying `null` for an attribute will delete that attribute.\n\nAttributes must be in the `custom:` namespace.\n\nOAuth Scope: `devices:posture_attributes`.\n',
      operationId: 'batchUpdateCustomDevicePostureAttributes',
    },
  })
  .get('/tailnet/:tailnet/user-invites', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.listUserInvitesParams,
    response: { 200: TailnetModel.listUserInvitesResponse200, 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['UserInvites'],
      summary: 'List user invites',
      description: 'List all open (not yet accepted) user invites to the tailnet.',
      operationId: 'listUserInvites',
    },
  })
  .post('/tailnet/:tailnet/user-invites', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.createUserInvitesParams,
    body: TailnetModel.createUserInvitesBody,
    response: { 200: TailnetModel.createUserInvitesResponse200, 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['UserInvites'],
      summary: 'Create user invites',
      description:
        'Create, and optionally email out, new user invites to join the tailnet.\n\n> ⓘ Only permitted for user-owned keys, because invites require an inviting user.\n',
      operationId: 'createUserInvites',
    },
  })
  .get('/tailnet/:tailnet/logging/configuration', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.listConfigurationAuditLogsParams,
    query: TailnetModel.listConfigurationAuditLogsQuery,
    response: {
      200: TailnetModel.listConfigurationAuditLogsResponse200,
      400: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Logging'],
      summary: 'List configuration audit logs',
      description:
        'List all configuration audit logs for a tailnet.\n\nOAuth Scope: `logs:configuration:read`.\n',
      operationId: 'listConfigurationAuditLogs',
    },
  })
  .get('/tailnet/:tailnet/logging/network', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.listNetworkFlowLogsParams,
    query: TailnetModel.listNetworkFlowLogsQuery,
    response: {
      200: TailnetModel.listNetworkFlowLogsResponse200,
      400: 'Error',
      403: 'Error',
      404: 'Error',
      502: 'Error',
    },
    detail: {
      tags: ['Logging'],
      summary: 'List network flow logs',
      description:
        'List all network flow logs for a tailnet.\n\nOAuth Scope: `logs:network:read`.\n',
      operationId: 'listNetworkFlowLogs',
    },
  })
  .get('/tailnet/:tailnet/logging/:logType/stream/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.getLogStreamingStatusParams,
    response: { 200: 'LogstreamEndpointPublishingStatus', 404: 'Error', 502: 'Error' },
    detail: {
      tags: ['Logging'],
      summary: 'Get log streaming status',
      description:
        'Retrieve the log streaming status for the provided log type.\n\nOAuth Scope: `log_streaming:read`.\n',
      operationId: 'getLogStreamingStatus',
    },
  })
  .get('/tailnet/:tailnet/logging/:logType/stream', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.getLogStreamingConfigurationParams,
    response: { 200: 'LogstreamEndpointConfiguration', 404: 'Error' },
    detail: {
      tags: ['Logging'],
      summary: 'Get log streaming configuration',
      description:
        'Retrieve the log streaming configuration for the provided log type.\n\nOAuth Scope: `log_streaming:read`.\n',
      operationId: 'getLogStreamingConfiguration',
    },
  })
  .put('/tailnet/:tailnet/logging/:logType/stream', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.setLogStreamingConfigurationParams,
    body: 'LogstreamEndpointConfiguration',
    response: { 200: t.Void(), 400: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Logging'],
      summary: 'Set log streaming configuration',
      description:
        'Set the log streaming configuration for the provided log type.\n\nOAuth Scope: `log_streaming`. `device_invites` and `policy_file` are also required if streaming to a [private endpoint](https://tailscale.com/docs/features/logging/log-streaming#private-endpoints).\n',
      operationId: 'setLogStreamingConfiguration',
    },
  })
  .delete('/tailnet/:tailnet/logging/:logType/stream', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.disableLogStreamingParams,
    response: { 200: t.Void(), 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Logging'],
      summary: 'Disable log streaming',
      description:
        'Delete the log streaming configuration for the provided log type.\n\nOAuth Scope: `log_streaming`.\n',
      operationId: 'disableLogStreaming',
    },
  })
  .post('/tailnet/:tailnet/aws-external-id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.getAwsExternalIdParams,
    body: TailnetModel.getAwsExternalIdBody,
    response: { 200: 'AwsExternalId', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Logging'],
      summary: 'Create or get AWS external id',
      description:
        'Get an AWS external id to use for streaming tailnet logs to S3 using role-based authentication,\ncreating a new one for this tailnet when necessary.\n\nOAuth Scope: `log_streaming`.\n',
      operationId: 'getAwsExternalId',
    },
  })
  .post(
    '/tailnet/:tailnet/aws-external-id/:id/validate-aws-trust-policy',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: TailnetModel.validateAwsExternalIdParams,
      body: TailnetModel.validateAwsExternalIdBody,
      response: {
        200: t.Void(),
        403: 'Error',
        404: 'Error',
        422: TailnetModel.validateAwsExternalIdResponse422,
      },
      detail: {
        tags: ['Logging'],
        summary: 'Validate external ID integration with IAM role trust policy',
        description:
          'Validate that Tailscale can assume your IAM role with (and only with)\nthis external ID.\n\nOAuth Scope: `log_streaming`.\n',
        operationId: 'validateAwsExternalId',
      },
    },
  )
  .get('/tailnet/:tailnet/dns/nameservers', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.listDnsNameserversParams,
    response: { 200: TailnetModel.listDnsNameserversResponse200, 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['DNS'],
      summary: 'List DNS nameservers',
      description: 'Lists the global DNS nameservers for a tailnet.\n',
      operationId: 'listDnsNameservers',
    },
  })
  .post('/tailnet/:tailnet/dns/nameservers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.setDnsNameserversParams,
    body: TailnetModel.setDnsNameserversBody,
    response: { 200: TailnetModel.setDnsNameserversResponse200, 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['DNS'],
      summary: 'Set DNS nameservers',
      description:
        'Replaces the list of global DNS nameservers for the given tailnet with the list supplied in the request.\n\nNote that changing the list of DNS nameservers may also affect the status of MagicDNS (if MagicDNS is on; learn about [MagicDNS](https://tailscale.com/docs/features/magicdns)).\nIf all nameservers have been removed, MagicDNS will be automatically disabled (until explicitly turned back on by the user).\n',
      operationId: 'setDnsNameservers',
    },
  })
  .get('/tailnet/:tailnet/dns/preferences', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.getDnsPreferencesParams,
    response: { 200: 'DnsPreferences', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['DNS'],
      summary: 'Get DNS preferences',
      description: 'Retrieves the DNS preferences that are currently set for the given tailnet.\n',
      operationId: 'getDnsPreferences',
    },
  })
  .post('/tailnet/:tailnet/dns/preferences', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.setDnsPreferencesParams,
    body: 'DnsPreferences',
    response: { 200: 'DnsPreferences', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['DNS'],
      summary: 'Set DNS preferences',
      description:
        'Set the DNS preferences for a tailnet; specifically, the MagicDNS setting.\nNote that MagicDNS is dependent on DNS servers.\nLearn about [MagicDNS](https://tailscale.com/docs/features/magicdns).\n\nIf there is at least one DNS server, then MagicDNS can be enabled.\nOtherwise, it returns an error.\n\nNote that removing all nameservers will turn off MagicDNS.\nTo reenable it, nameservers must be added back, and MagicDNS must be explicitly turned on.\n',
      operationId: 'setDnsPreferences',
    },
  })
  .get('/tailnet/:tailnet/dns/searchpaths', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.listDnsSearchPathsParams,
    response: { 200: 'DnsSearchPaths', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['DNS'],
      summary: 'List DNS search paths',
      description:
        'Retrieves the list of search paths, also referred to as *search domains*, that is currently set for the given tailnet.\n',
      operationId: 'listDnsSearchPaths',
    },
  })
  .post('/tailnet/:tailnet/dns/searchpaths', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.setDnsSearchPathsParams,
    body: 'DnsSearchPaths',
    response: { 200: 'DnsSearchPaths', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['DNS'],
      summary: 'Set DNS search paths',
      description: 'Replaces the list of search paths for the given tailnet.\n',
      operationId: 'setDnsSearchPaths',
    },
  })
  .get('/tailnet/:tailnet/dns/split-dns', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.getSplitDnsParams,
    response: { 200: 'SplitDns', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['DNS'],
      summary: 'Get split DNS',
      description:
        'Retrieves the split DNS settings, which is a map from domains to lists of nameservers, that is currently set for the given tailnet.\n',
      operationId: 'getSplitDns',
    },
  })
  .put('/tailnet/:tailnet/dns/split-dns', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.setSplitDnsParams,
    body: 'SplitDns',
    response: { 200: 'SplitDns', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['DNS'],
      summary: 'Set split DNS',
      description:
        'Replaces the split DNS settings for a given tailnet.\nSetting the value of a mapping to `null` clears the nameservers for that domain.\nSending an empty object clears nameservers for all domains.\n',
      operationId: 'setSplitDns',
    },
  })
  .patch('/tailnet/:tailnet/dns/split-dns', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.updateSplitDnsParams,
    body: 'SplitDns',
    response: { 200: 'SplitDns', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['DNS'],
      summary: 'Update split DNS',
      description:
        'Performs partial updates of the split DNS settings for a given tailnet.\nOnly domains specified in the request map will be modified.\nSetting the value of a mapping to `null` clears the nameservers for that domain.\n',
      operationId: 'updateSplitDns',
    },
  })
  .get('/tailnet/:tailnet/dns/configuration', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.getDnsConfigurationParams,
    response: { 200: 'DnsConfiguration', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['DNS'],
      summary: 'Get DNS configuration',
      description:
        'Retrieves the full DNS configuration for a tailnet, including global nameservers, split DNS routes, search paths, and MagicDNS configuration.\n',
      operationId: 'getDnsConfiguration',
    },
  })
  .post('/tailnet/:tailnet/dns/configuration', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.setDnsConfigurationParams,
    body: 'DnsConfiguration',
    response: { 200: 'DnsConfiguration', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['DNS'],
      summary: 'Set DNS configuration',
      description:
        'Replaces the DNS configuration for the given tailnet.\n\n- `nameservers` defines the global resolvers to use when `preferences.overrideLocalDNS` is true.\n- `splitDNS` maps DNS name suffixes (domains) to lists of resolvers for Split DNS.\n- `searchPaths` sets custom DNS search domain paths.\n- `preferences.overrideLocalDNS` controls whether resolvers in `nameservers` override the local OS configuration (true) or are used or local resolvers are used (false). Defaults to false.\n- `preferences.magicDNS` enables MagicDNS. Defaults to false.\n',
      operationId: 'setDnsConfiguration',
    },
  })
  .get('/tailnet/:tailnet/keys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.listTailnetKeysParams,
    query: TailnetModel.listTailnetKeysQuery,
    response: { 200: TailnetModel.listTailnetKeysResponse200, 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Keys'],
      summary: 'List tailnet keys',
      description:
        'Returns a list of active auth keys, API access tokens and trust credentials.\n\nIf the parameter {all} was not specified, the set of keys returned depends on the access token used to make the request:\n- If the API call is made with a user-owned API access token, this returns only the keys owned by that user.\n- If the API call is made with an access token derived from an OAuth client, this returns all OAuth clients for the tailnet.\n- If the API call is made with an access token derived from a federated identity, this returns all federated identities for the tailnet.\n\nOAuth Scope: `api_access_tokens:read` grants access to personal API access tokens.\n\nOAuth Scope: `auth_keys:read` grants access to machine auth keys.\n\nOAuth Scope: `oauth_keys:read` grants access to OAuth clients and OAuth tokens.\n\nOAuth Scope: `federated_keys:read` grants access to federated identities.\n',
      operationId: 'listTailnetKeys',
    },
  })
  .post('/tailnet/:tailnet/keys', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.createKeyParams,
    body: TailnetModel.createKeyBody,
    response: { 200: 'Key', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Keys'],
      summary: 'Create an auth key or trust credential',
      description:
        'Creates a new [auth key](https://tailscale.com/docs/features/access-control/auth-keys), or [trust credential](https://tailscale.com/docs/reference/trust-credentials) in the specified tailnet.\nTrust credentials include [OAuth clients](https://tailscale.com/docs/features/oauth-clients) and [federated identities](https://tailscale.com/docs/features/workload-identity-federation).\nThe key will be associated with the user who owns the API access token used to make this call,\nor, if the call is made with an access token derived from an OAuth client or federated identity, the key will be owned by the tailnet.\n\nReturns a JSON object with the generated key.\nThe key should be recorded and kept safe and secure because it wields the capabilities or scopes specified in the request.\nThe identity of the key is embedded in the key itself and can be used to perform operations on the key (e.g., revoking it or retrieving information about it).\nThe full key can no longer be retrieved after the initial response.\n\nOAuth Scope: `auth_keys` grants access to create machine auth keys. If you include `nodeAttributes` in the request body, you must also have `devices:posture_attributes`.\n\nOAuth Scope: `oauth_keys` grants access to create OAuth clients.\n\nOAuth Scope: `federated_keys` grants access to created federated identities.\n',
      operationId: 'createKey',
    },
  })
  .get('/tailnet/:tailnet/keys/:keyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.getKeyParams,
    response: { 200: 'Key', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Keys'],
      summary: 'Get key',
      description:
        'Returns a JSON object with information about a specific api access token, OAuth client, federated identity, or auth key, such as its creation and expiration dates and its capabilities.\n\nOAuth Scope: `api_access_tokens:read` grants access to personal API access tokens.\n\nOAuth Scope: `auth_keys:read` grants access to machine auth keys.\n\nOAuth Scope: `oauth_keys:read` grants access to OAuth clients and OAuth tokens.\n\nOAuth Scope: `federated_keys:read` grants access to federated identities.\n',
      operationId: 'getKey',
    },
  })
  .put('/tailnet/:tailnet/keys/:keyId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.setKeyParams,
    body: TailnetModel.setKeyBody,
    response: { 200: 'Key', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Keys'],
      summary: 'Set key',
      description:
        'Set the configuration for an existing OAuth client or federated identity.\n\nOAuth Scope: `oauth_keys` grants access to OAuth clients.\n\nOAuth Scope: `federated_keys` grants access to federated identities.\n',
      operationId: 'setKey',
    },
  })
  .delete('/tailnet/:tailnet/keys/:keyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.deleteKeyParams,
    response: { 200: t.Void(), 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Keys'],
      summary: 'Delete key',
      description:
        'Deletes a specific api access token or auth key.\n\nOAuth Scope: `api_access_tokens` grants access to personal API access tokens.\n\nOAuth Scope: `auth_keys` grants access to machine auth keys.\n\nOAuth Scope: `oauth_keys` grants access to OAuth clients and OAuth tokens.\n\nOAuth Scope: `federated_keys` grants access to federated identities.\n',
      operationId: 'deleteKey',
    },
  })
  .get('/tailnet/:tailnet/acl', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.getPolicyFileParams,
    query: TailnetModel.getPolicyFileQuery,
    headers: TailnetModel.getPolicyFileHeaders,
    response: {
      200: TailnetModel.getPolicyFileResponse200,
      400: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['PolicyFile'],
      summary: 'Get policy file',
      description:
        'Retrieves the current policy file for the given tailnet; \nthis includes the ACL along with the rules and tests that have been defined.\n\nThis method can return the policy file as JSON or HuJSON, depending on the Accept header.\nThe response also includes an `ETag` header, which can be optionally included when [setting the policy file](#tag/policyfile/post/tailnet/{tailnet}/acl) to avoid missed updates.\n\nLearn more about [policy file ACL syntax](https://tailscale.com/docs/reference/syntax/policy-file).\n\nOAuth Scope: `policy_file:read`.\n',
      operationId: 'getPolicyFile',
    },
  })
  .post('/tailnet/:tailnet/acl', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.setPolicyFileParams,
    headers: TailnetModel.setPolicyFileHeaders,
    body: TailnetModel.setPolicyFileBody,
    response: {
      200: TailnetModel.setPolicyFileResponse200,
      400: 'Error',
      403: 'Error',
      404: 'Error',
      412: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['PolicyFile'],
      summary: 'Set policy file',
      description:
        'Sets the ACL for the given tailnet. HuJSON and JSON are both accepted inputs.\nAn `If-Match` header can be set to avoid missed updates.\n\nOn success, returns the updated ACL in JSON or HuJSON according to the `Accept` header.\nOtherwise, errors are returned for incorrectly defined ACLs, ACLs with failing tests on attempted updates, and mismatched `If-Match` header and `ETag`.\n\nLearn more about [policy file ACL syntax](https://tailscale.com/docs/reference/syntax/policy-file).\n\nOAuth Scope: `policy_file`.\n',
      operationId: 'setPolicyFile',
    },
  })
  .post('/tailnet/:tailnet/acl/preview', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.previewRuleMatchesParams,
    query: TailnetModel.previewRuleMatchesQuery,
    body: TailnetModel.previewRuleMatchesBody,
    response: {
      200: TailnetModel.previewRuleMatchesResponse200,
      400: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['PolicyFile'],
      summary: 'Preview rule matches',
      description:
        'When given a user or IP port to match against,\nreturns the tailnet policy rules that apply to that resource,\nwithout saving the policy file to the server.\n',
      operationId: 'previewRuleMatches',
    },
  })
  .post('/tailnet/:tailnet/acl/validate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.validateAndTestPolicyFileParams,
    body: TailnetModel.validateAndTestPolicyFileBody,
    response: {
      200: TailnetModel.validateAndTestPolicyFileResponse200,
      400: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['PolicyFile'],
      summary: 'Validate and test policy file',
      description:
        "This endpoint works in one of two modes, neither of which modifies your current tailnet policy file:\n\n- Run ACL tests: When the request body contains ACL tests as a JSON array,\n  Tailscale runs ACL tests against the tailnet's current policy file.\n  Learn more about [ACL tests](https://tailscale.com/docs/reference/syntax/policy-file#tests).\n- Validate a new policy file: When the request body is a JSON object,\n  Tailscale interprets the body as a hypothetical new tailnet policy file with new ACLs,\n  including any new rules and tests.\n  It validates that the policy file is parsable and runs tests to validate the existing rules.\n\nIn either case, this method does not modify the tailnet policy file in any way.\n\nOAuth Scope: `policy_file:read`.\n",
      operationId: 'validateAndTestPolicyFile',
    },
  })
  .get('/tailnet/:tailnet/posture/integrations', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.getPostureIntegrationsParams,
    response: { 200: TailnetModel.getPostureIntegrationsResponse200, 403: 'Error' },
    detail: {
      tags: ['DevicePosture'],
      summary: 'List all posture integrations',
      description:
        'List all of the posture integrations for a tailnet.\n\nOAuth Scope: `feature_settings:read`.\n',
      operationId: 'getPostureIntegrations',
    },
  })
  .post('/tailnet/:tailnet/posture/integrations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.createPostureIntegrationParams,
    body: 'PostureIntegration',
    response: { 200: 'PostureIntegration', 403: 'Error', 409: 'Error' },
    detail: {
      tags: ['DevicePosture'],
      summary: 'Create a posture integration',
      description:
        'Create a posture integration, returning the resulting [PostureIntegration](#model/postureintegration).\n\nMust include `provider` and `clientSecret`.\n\nCurrently, only one integration for each provider is supported.\n\nOAuth Scope: `feature_settings`.\n',
      operationId: 'createPostureIntegration',
    },
  })
  .get('/tailnet/:tailnet/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.listUsersParams,
    query: TailnetModel.listUsersQuery,
    response: {
      200: TailnetModel.listUsersResponse200,
      400: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Users'],
      summary: 'List users',
      description: 'List all users of a tailnet.\n\nOAuth Scope: `users:read`.\n',
      operationId: 'listUsers',
    },
  })
  .get('/tailnet/:tailnet/contacts', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.getContactsParams,
    response: {
      200: TailnetModel.getContactsResponse200,
      403: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Get contacts',
      description:
        "Retrieve the tailnet's current contacts.\n\nOAuth Scope: `account_settings:read`.\n",
      operationId: 'getContacts',
    },
  })
  .patch('/tailnet/:tailnet/contacts/:contactType', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.updateContactParams,
    body: TailnetModel.updateContactBody,
    response: { 200: t.Void(), 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Contacts'],
      summary: 'Update contact',
      description:
        'Update the preferences for this type of contact. If the email address has changed, the system will send a verification email to confirm the change.\n\nOAuth Scope: `account_settings`.\n',
      operationId: 'updateContact',
    },
  })
  .post('/tailnet/:tailnet/contacts/:contactType/resend-verification-email', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.resendContactVerificationEmailParams,
    response: { 200: t.Void(), 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Contacts'],
      summary: 'Resend verification email',
      description:
        'Resends the verification email for this contact, if and only if verification is still pending.\n\nOAuth Scope: `account_settings`.\n',
      operationId: 'resendContactVerificationEmail',
    },
  })
  .get('/tailnet/:tailnet/webhooks', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.listWebhooksParams,
    response: {
      200: TailnetModel.listWebhooksResponse200,
      400: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'List webhooks',
      description: 'List all webhooks for a tailnet.\n\nOAuth Scope: `webhooks:read`.\n',
      operationId: 'listWebhooks',
    },
  })
  .post('/tailnet/:tailnet/webhooks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.createWebhookParams,
    body: TailnetModel.createWebhookBody,
    response: { 200: 'Webhook', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Create a webhook',
      description: 'Create a webhook within a tailnet.\n\nOAuth Scope: `webhooks`.\n',
      operationId: 'createWebhook',
    },
  })
  .get('/tailnet/:tailnet/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.getTailnetSettingsParams,
    response: { 200: 'TailnetSettings', 400: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['TailnetSettings'],
      summary: 'Get tailnet settings',
      description:
        'Retrieve the settings for a specific tailnet.\n\nOAuth Scope: `feature_settings:read` - required to view all settings except those governed by the below scopes.\n\nOAuth Scope: `logs:network:read` - required to view the `networkFlowLoggingOn` setting.\n\nOAuth Scope: `networking_settings:read` - required to view the `httpsEnabled` setting.\n\nOAuth Scope: `policy_file:read` - required to view the `aclsExternallyManagedOn` & `aclsExternalLink` settings.\n',
      operationId: 'getTailnetSettings',
    },
  })
  .patch('/tailnet/:tailnet/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.updateTailnetSettingsParams,
    body: 'TailnetSettings',
    response: { 200: 'TailnetSettings', 400: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['TailnetSettings'],
      summary: 'Update tailnet settings',
      description:
        'Update the settings for a specific tailnet.\n\nOAuth Scope: `feature_settings` - required to update all settings except those governed by the below scopes.\n\nOAuth Scope: `logs:network` - required to update the `networkFlowLoggingOn` setting.\n\nOAuth Scope: `networking_settings` - required to update the `httpsEnabled` setting.\n\nOAuth Scope: `policy_file` - required to update the `aclsExternallyManagedOn` & `aclsExternalLink` settings.\n',
      operationId: 'updateTailnetSettings',
    },
  })
  .get('/tailnet/:tailnet/services', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.listServicesParams,
    response: {
      200: TailnetModel.listServicesResponse200,
      400: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Services'],
      summary: 'List all Services',
      description:
        'List all Services configured for the tailnet. This includes all Services in the "advertised"\ntab of the Services page in the Tailscale admin console.\n\nOAuth Scope: `services:read`.\n',
      operationId: 'listServices',
    },
  })
  .get('/tailnet/:tailnet/services/:serviceName', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.getServiceParams,
    response: {
      200: 'VIPServiceInfo',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['Services'],
      summary: 'Get a Service',
      description:
        'Retrieve the details for the specified Service.\n\nOAuth Scope: `services:read`.\n',
      operationId: 'getService',
    },
  })
  .put('/tailnet/:tailnet/services/:serviceName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.updateServiceParams,
    body: 'VIPServiceInfoPut',
    response: {
      200: 'VIPServiceInfo',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['Services'],
      summary: 'Update a Service',
      description:
        'Update or create the specified Service. If the Service does not exist, it will\ncreate a Service with the provided details. When creating a new Service, the name\nin the request body must match the serviceName path parameter. When updating an existing\nService, the path parameter is the current name of the Service, and the name in the request\nbody can be used to rename the Service.\n\nOAuth Scope: `services`.\n',
      operationId: 'updateService',
    },
  })
  .delete('/tailnet/:tailnet/services/:serviceName', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.deleteServiceParams,
    response: {
      200: t.Void(),
      400: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['Services'],
      summary: 'Delete a Service',
      description: 'Delete the specified Service from the tailnet.\n\nOAuth Scope: `services`.\n',
      operationId: 'deleteService',
    },
  })
  .get('/tailnet/:tailnet/services/:serviceName/devices', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.listServiceHostsParams,
    response: {
      200: TailnetModel.listServiceHostsResponse200,
      400: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['Services'],
      summary: 'List devices hosting a Service',
      description:
        'List all devices that are hosting the specified Service.\n\nOAuth Scope: `services`, `devices:core`.\n',
      operationId: 'listServiceHosts',
    },
  })
  .get('/tailnet/:tailnet/services/:serviceName/device/:deviceId/approved', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.getServiceDeviceApprovalParams,
    response: {
      200: 'VIPServiceApproval',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['Services'],
      summary: 'Get approval status of Service on a device',
      description:
        'Retrieve the approval status of the specified Service on a specific device.\n\nOAuth Scope: `services`, `devices:core`.\n',
      operationId: 'getServiceDeviceApproval',
    },
  })
  .post(
    '/tailnet/:tailnet/services/:serviceName/device/:deviceId/approved',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: TailnetModel.updateServiceDeviceApprovalParams,
      body: TailnetModel.updateServiceDeviceApprovalBody,
      response: {
        200: 'VIPServiceApproval',
        400: 'Error',
        403: 'Error',
        404: 'Error',
        500: 'Error',
        504: 'Error',
      },
      detail: {
        tags: ['Services'],
        summary: 'Update approval status of Service on a device',
        description:
          'Update the approval status of the specified Service on a specific device.\n\nOAuth Scope: `services`, `devices:core`.\n',
        operationId: 'updateServiceDeviceApproval',
      },
    },
  )
  .get('/tailnet/:tailnet/oauth-apps', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.listOAuthAppsParams,
    response: {
      200: TailnetModel.listOAuthAppsResponse200,
      400: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['OAuthApps'],
      summary: 'List OAuth apps',
      description: 'List all OAuth apps for a tailnet.\n\nOAuth Scope: `oauth_apps:read`.\n',
      operationId: 'listOAuthApps',
    },
  })
  .post('/tailnet/:tailnet/oauth-apps', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.createOAuthAppParams,
    body: TailnetModel.createOAuthAppBody,
    response: { 200: 'OAuthApp', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['OAuthApps'],
      summary: 'Create an OAuth app',
      description:
        'Create an OAuth app within a tailnet.\n\nThe generated client secret is returned only in this response and cannot be retrieved later, so be sure to record it.\n\nOAuth Scope: `oauth_apps`.  If you include `allowedNodeAttributes` in the request body, you must also have `devices:posture_attributes`.\n',
      operationId: 'createOAuthApp',
    },
  })
  .get('/tailnet/:tailnet/oauth-apps/:appId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.getOAuthAppParams,
    response: { 200: 'OAuthApp', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['OAuthApps'],
      summary: 'Get OAuth app',
      description: 'Retrieve a specific OAuth app.\n\nOAuth Scope: `oauth_apps:read`.\n',
      operationId: 'getOAuthApp',
    },
  })
  .put('/tailnet/:tailnet/oauth-apps/:appId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.updateOAuthAppParams,
    body: TailnetModel.updateOAuthAppBody,
    response: { 200: 'OAuthApp', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['OAuthApps'],
      summary: 'Update OAuth app',
      description:
        'Update a specific OAuth app.\n\nThe client secret is not regenerated and is not returned in this response.\n\nOAuth Scope: `oauth_apps`.\n',
      operationId: 'updateOAuthApp',
    },
  })
  .delete('/tailnet/:tailnet/oauth-apps/:appId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TailnetModel.deleteOAuthAppParams,
    response: { 200: t.Void(), 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['OAuthApps'],
      summary: 'Delete OAuth app',
      description: 'Delete a specific OAuth app.\n\nOAuth Scope: `oauth_apps`.\n',
      operationId: 'deleteOAuthApp',
    },
  })
