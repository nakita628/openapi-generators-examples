import { Hono } from 'hono'
import {
  getOrganizationsHandler,
  getOrganizationsOrganizationIdHandler,
  getOrganizationsOrganizationIdActionBatchesHandler,
  postOrganizationsOrganizationIdActionBatchesHandler,
  putOrganizationsOrganizationIdActionBatchesActionBatchIdHandler,
  deleteOrganizationsOrganizationIdActionBatchesActionBatchIdHandler,
  getOrganizationsOrganizationIdAdminsHandler,
  postOrganizationsOrganizationIdAdminsHandler,
  putOrganizationsOrganizationIdAdminsAdminIdHandler,
  deleteOrganizationsOrganizationIdAdminsAdminIdHandler,
  getOrganizationsOrganizationIdApiRequestsHandler,
  getOrganizationsOrganizationIdApiRequestsOverviewHandler,
  postOrganizationsOrganizationIdClaimHandler,
  postOrganizationsOrganizationIdCloneHandler,
  getOrganizationsOrganizationIdConfigTemplatesHandler,
  deleteOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdHandler,
  getOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfilesHandler,
  getOrganizationsOrganizationIdConfigurationChangesHandler,
  getOrganizationsOrganizationIdDeviceStatusesHandler,
  getOrganizationsOrganizationIdDevicesHandler,
  getOrganizationsOrganizationIdInsightMonitoredMediaServersHandler,
  postOrganizationsOrganizationIdInsightMonitoredMediaServersHandler,
  getOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdHandler,
  putOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdHandler,
  deleteOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdHandler,
  getOrganizationsOrganizationIdInventoryHandler,
  getOrganizationsOrganizationIdLicenseStateHandler,
  getOrganizationsOrganizationIdLicensesHandler,
  postOrganizationsOrganizationIdLicensesAssignSeatsHandler,
  postOrganizationsOrganizationIdLicensesMoveSeatsHandler,
  postOrganizationsOrganizationIdLicensesRenewSeatsHandler,
  getOrganizationsOrganizationIdLicensesLicenseIdHandler,
  getOrganizationsOrganizationIdNetworksHandler,
  postOrganizationsOrganizationIdNetworksHandler,
  postOrganizationsOrganizationIdNetworksCombineHandler,
  getOrganizationsOrganizationIdOpenapiSpecHandler,
  getOrganizationsOrganizationIdSamlRolesHandler,
  postOrganizationsOrganizationIdSamlRolesHandler,
  getOrganizationsOrganizationIdSamlRolesSamlRoleIdHandler,
  putOrganizationsOrganizationIdSamlRolesSamlRoleIdHandler,
  getOrganizationsOrganizationIdSecurityIntrusionSettingsHandler,
  putOrganizationsOrganizationIdSecurityIntrusionSettingsHandler,
  getOrganizationsOrganizationIdSecurityEventsHandler,
  getOrganizationsOrganizationIdSnmpHandler,
  getOrganizationsOrganizationIdThirdPartyVPNPeersHandler,
  putOrganizationsOrganizationIdThirdPartyVPNPeersHandler,
  getOrganizationsOrganizationIdUplinksLossAndLatencyHandler,
  getOrganizationsOrganizationIdVpnFirewallRulesHandler,
  putOrganizationsOrganizationIdVpnFirewallRulesHandler,
} from '../routes'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    getOrganizationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId',
    getOrganizationsOrganizationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/actionBatches',
    getOrganizationsOrganizationIdActionBatchesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationId/actionBatches',
    postOrganizationsOrganizationIdActionBatchesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    putOrganizationsOrganizationIdActionBatchesActionBatchIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    deleteOrganizationsOrganizationIdActionBatchesActionBatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/admins',
    getOrganizationsOrganizationIdAdminsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationId/admins',
    postOrganizationsOrganizationIdAdminsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:organizationId/admins/:adminId',
    putOrganizationsOrganizationIdAdminsAdminIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:organizationId/admins/:adminId',
    deleteOrganizationsOrganizationIdAdminsAdminIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/apiRequests',
    getOrganizationsOrganizationIdApiRequestsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/apiRequests/overview',
    getOrganizationsOrganizationIdApiRequestsOverviewHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationId/claim',
    postOrganizationsOrganizationIdClaimHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationId/clone',
    postOrganizationsOrganizationIdCloneHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/configTemplates',
    getOrganizationsOrganizationIdConfigTemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:organizationId/configTemplates/:configTemplateId',
    deleteOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switchProfiles',
    getOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfilesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organizationId/configurationChanges',
    getOrganizationsOrganizationIdConfigurationChangesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/deviceStatuses',
    getOrganizationsOrganizationIdDeviceStatusesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/devices',
    getOrganizationsOrganizationIdDevicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/insight/monitoredMediaServers',
    getOrganizationsOrganizationIdInsightMonitoredMediaServersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationId/insight/monitoredMediaServers',
    postOrganizationsOrganizationIdInsightMonitoredMediaServersHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    getOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    putOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    deleteOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organizationId/inventory',
    getOrganizationsOrganizationIdInventoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/licenseState',
    getOrganizationsOrganizationIdLicenseStateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/licenses',
    getOrganizationsOrganizationIdLicensesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationId/licenses/assignSeats',
    postOrganizationsOrganizationIdLicensesAssignSeatsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationId/licenses/moveSeats',
    postOrganizationsOrganizationIdLicensesMoveSeatsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationId/licenses/renewSeats',
    postOrganizationsOrganizationIdLicensesRenewSeatsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/licenses/:licenseId',
    getOrganizationsOrganizationIdLicensesLicenseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/networks',
    getOrganizationsOrganizationIdNetworksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationId/networks',
    postOrganizationsOrganizationIdNetworksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationId/networks/combine',
    postOrganizationsOrganizationIdNetworksCombineHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/openapiSpec',
    getOrganizationsOrganizationIdOpenapiSpecHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/samlRoles',
    getOrganizationsOrganizationIdSamlRolesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationId/samlRoles',
    postOrganizationsOrganizationIdSamlRolesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    getOrganizationsOrganizationIdSamlRolesSamlRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    putOrganizationsOrganizationIdSamlRolesSamlRoleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/security/intrusionSettings',
    getOrganizationsOrganizationIdSecurityIntrusionSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:organizationId/security/intrusionSettings',
    putOrganizationsOrganizationIdSecurityIntrusionSettingsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organizationId/securityEvents',
    getOrganizationsOrganizationIdSecurityEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/snmp',
    getOrganizationsOrganizationIdSnmpHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/thirdPartyVPNPeers',
    getOrganizationsOrganizationIdThirdPartyVPNPeersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:organizationId/thirdPartyVPNPeers',
    putOrganizationsOrganizationIdThirdPartyVPNPeersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/uplinksLossAndLatency',
    getOrganizationsOrganizationIdUplinksLossAndLatencyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/vpnFirewallRules',
    getOrganizationsOrganizationIdVpnFirewallRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:organizationId/vpnFirewallRules',
    putOrganizationsOrganizationIdVpnFirewallRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
