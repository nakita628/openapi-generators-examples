import { Hono } from 'hono'
import {
  getTailnetTailnetDevicesHandler,
  deleteTailnetTailnetHandler,
  patchTailnetTailnetDeviceAttributesHandler,
  getTailnetTailnetUserInvitesHandler,
  postTailnetTailnetUserInvitesHandler,
  getTailnetTailnetLoggingConfigurationHandler,
  getTailnetTailnetLoggingNetworkHandler,
  getTailnetTailnetLoggingLogTypeStreamStatusHandler,
  getTailnetTailnetLoggingLogTypeStreamHandler,
  putTailnetTailnetLoggingLogTypeStreamHandler,
  deleteTailnetTailnetLoggingLogTypeStreamHandler,
  postTailnetTailnetAwsExternalIdHandler,
  postTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicyHandler,
  getTailnetTailnetDnsNameserversHandler,
  postTailnetTailnetDnsNameserversHandler,
  getTailnetTailnetDnsPreferencesHandler,
  postTailnetTailnetDnsPreferencesHandler,
  getTailnetTailnetDnsSearchpathsHandler,
  postTailnetTailnetDnsSearchpathsHandler,
  getTailnetTailnetDnsSplitDnsHandler,
  putTailnetTailnetDnsSplitDnsHandler,
  patchTailnetTailnetDnsSplitDnsHandler,
  getTailnetTailnetDnsConfigurationHandler,
  postTailnetTailnetDnsConfigurationHandler,
  getTailnetTailnetKeysHandler,
  postTailnetTailnetKeysHandler,
  getTailnetTailnetKeysKeyIdHandler,
  putTailnetTailnetKeysKeyIdHandler,
  deleteTailnetTailnetKeysKeyIdHandler,
  getTailnetTailnetAclHandler,
  postTailnetTailnetAclHandler,
  postTailnetTailnetAclPreviewHandler,
  postTailnetTailnetAclValidateHandler,
  getTailnetTailnetPostureIntegrationsHandler,
  postTailnetTailnetPostureIntegrationsHandler,
  getTailnetTailnetUsersHandler,
  getTailnetTailnetContactsHandler,
  patchTailnetTailnetContactsContactTypeHandler,
  postTailnetTailnetContactsContactTypeResendVerificationEmailHandler,
  getTailnetTailnetWebhooksHandler,
  postTailnetTailnetWebhooksHandler,
  getTailnetTailnetSettingsHandler,
  patchTailnetTailnetSettingsHandler,
  getTailnetTailnetServicesHandler,
  getTailnetTailnetServicesServiceNameHandler,
  putTailnetTailnetServicesServiceNameHandler,
  deleteTailnetTailnetServicesServiceNameHandler,
  getTailnetTailnetServicesServiceNameDevicesHandler,
  getTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedHandler,
  postTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedHandler,
  getTailnetTailnetOauthAppsHandler,
  postTailnetTailnetOauthAppsHandler,
  getTailnetTailnetOauthAppsAppIdHandler,
  putTailnetTailnetOauthAppsAppIdHandler,
  deleteTailnetTailnetOauthAppsAppIdHandler,
} from '../routes'

export const tailnetHandler = new Hono()
  .get(
    '/tailnet/:tailnet/devices',
    getTailnetTailnetDevicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tailnet/:tailnet',
    deleteTailnetTailnetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tailnet/:tailnet/device-attributes',
    patchTailnetTailnetDeviceAttributesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tailnet/:tailnet/user-invites',
    getTailnetTailnetUserInvitesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tailnet/:tailnet/user-invites',
    postTailnetTailnetUserInvitesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tailnet/:tailnet/logging/configuration',
    getTailnetTailnetLoggingConfigurationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tailnet/:tailnet/logging/network',
    getTailnetTailnetLoggingNetworkHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tailnet/:tailnet/logging/:logType/stream/status',
    getTailnetTailnetLoggingLogTypeStreamStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tailnet/:tailnet/logging/:logType/stream',
    getTailnetTailnetLoggingLogTypeStreamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tailnet/:tailnet/logging/:logType/stream',
    putTailnetTailnetLoggingLogTypeStreamHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tailnet/:tailnet/logging/:logType/stream',
    deleteTailnetTailnetLoggingLogTypeStreamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tailnet/:tailnet/aws-external-id',
    postTailnetTailnetAwsExternalIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tailnet/:tailnet/aws-external-id/:id/validate-aws-trust-policy',
    postTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/tailnet/:tailnet/dns/nameservers',
    getTailnetTailnetDnsNameserversHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tailnet/:tailnet/dns/nameservers',
    postTailnetTailnetDnsNameserversHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tailnet/:tailnet/dns/preferences',
    getTailnetTailnetDnsPreferencesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tailnet/:tailnet/dns/preferences',
    postTailnetTailnetDnsPreferencesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tailnet/:tailnet/dns/searchpaths',
    getTailnetTailnetDnsSearchpathsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tailnet/:tailnet/dns/searchpaths',
    postTailnetTailnetDnsSearchpathsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tailnet/:tailnet/dns/split-dns',
    getTailnetTailnetDnsSplitDnsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tailnet/:tailnet/dns/split-dns',
    putTailnetTailnetDnsSplitDnsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tailnet/:tailnet/dns/split-dns',
    patchTailnetTailnetDnsSplitDnsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tailnet/:tailnet/dns/configuration',
    getTailnetTailnetDnsConfigurationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tailnet/:tailnet/dns/configuration',
    postTailnetTailnetDnsConfigurationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tailnet/:tailnet/keys',
    getTailnetTailnetKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tailnet/:tailnet/keys',
    postTailnetTailnetKeysHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tailnet/:tailnet/keys/:keyId',
    getTailnetTailnetKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tailnet/:tailnet/keys/:keyId',
    putTailnetTailnetKeysKeyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tailnet/:tailnet/keys/:keyId',
    deleteTailnetTailnetKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tailnet/:tailnet/acl',
    getTailnetTailnetAclHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tailnet/:tailnet/acl',
    postTailnetTailnetAclHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tailnet/:tailnet/acl/preview',
    postTailnetTailnetAclPreviewHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tailnet/:tailnet/acl/validate',
    postTailnetTailnetAclValidateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tailnet/:tailnet/posture/integrations',
    getTailnetTailnetPostureIntegrationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tailnet/:tailnet/posture/integrations',
    postTailnetTailnetPostureIntegrationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tailnet/:tailnet/users',
    getTailnetTailnetUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tailnet/:tailnet/contacts',
    getTailnetTailnetContactsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tailnet/:tailnet/contacts/:contactType',
    patchTailnetTailnetContactsContactTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tailnet/:tailnet/contacts/:contactType/resend-verification-email',
    postTailnetTailnetContactsContactTypeResendVerificationEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tailnet/:tailnet/webhooks',
    getTailnetTailnetWebhooksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tailnet/:tailnet/webhooks',
    postTailnetTailnetWebhooksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tailnet/:tailnet/settings',
    getTailnetTailnetSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tailnet/:tailnet/settings',
    patchTailnetTailnetSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tailnet/:tailnet/services',
    getTailnetTailnetServicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tailnet/:tailnet/services/:serviceName',
    getTailnetTailnetServicesServiceNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tailnet/:tailnet/services/:serviceName',
    putTailnetTailnetServicesServiceNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tailnet/:tailnet/services/:serviceName',
    deleteTailnetTailnetServicesServiceNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tailnet/:tailnet/services/:serviceName/devices',
    getTailnetTailnetServicesServiceNameDevicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tailnet/:tailnet/services/:serviceName/device/:deviceId/approved',
    getTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tailnet/:tailnet/services/:serviceName/device/:deviceId/approved',
    postTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/tailnet/:tailnet/oauth-apps',
    getTailnetTailnetOauthAppsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tailnet/:tailnet/oauth-apps',
    postTailnetTailnetOauthAppsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tailnet/:tailnet/oauth-apps/:appId',
    getTailnetTailnetOauthAppsAppIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tailnet/:tailnet/oauth-apps/:appId',
    putTailnetTailnetOauthAppsAppIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tailnet/:tailnet/oauth-apps/:appId',
    deleteTailnetTailnetOauthAppsAppIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
