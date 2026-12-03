import { Elysia, t } from 'elysia'
import { OrganizationsModel } from './model'

export const organizations = new Elysia()
  .get('/organizations', () => { throw new Error('Not implemented') }, {
    response: { 200: OrganizationsModel.getOrganizationsResponse200 },
    detail: {
      tags: ['Organizations'],
      summary: 'List the organizations that the user has privileges on',
      description: 'List the organizations that the user has privileges on',
      operationId: 'getOrganizations',
    },
  })
  .get('/organizations/:organizationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationParams,
    response: { 200: OrganizationsModel.getOrganizationResponse200 },
    detail: {
      tags: ['Organizations'],
      summary: 'Return an organization',
      description: 'Return an organization',
      operationId: 'getOrganization',
    },
  })
  .get('/organizations/:organizationId/actionBatches', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationActionBatchesParams,
    query: OrganizationsModel.getOrganizationActionBatchesQuery,
    response: { 200: OrganizationsModel.getOrganizationActionBatchesResponse200 },
    detail: {
      tags: ['Action batches'],
      summary: 'Return the list of action batches in the organization',
      description: 'Return the list of action batches in the organization',
      operationId: 'getOrganizationActionBatches',
    },
  })
  .post('/organizations/:organizationId/actionBatches', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationActionBatchParams,
    body: OrganizationsModel.createOrganizationActionBatchBody,
    response: { 201: OrganizationsModel.createOrganizationActionBatchResponse201 },
    detail: {
      tags: ['Action batches'],
      summary: 'Create an action batch',
      description: 'Create an action batch',
      operationId: 'createOrganizationActionBatch',
    },
  })
  .put('/organizations/:organizationId/actionBatches/:actionBatchId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationActionBatchParams,
    body: OrganizationsModel.updateOrganizationActionBatchBody,
    response: { 200: OrganizationsModel.updateOrganizationActionBatchResponse200 },
    detail: {
      tags: ['Action batches'],
      summary: 'Update an action batch',
      description: 'Update an action batch',
      operationId: 'updateOrganizationActionBatch',
    },
  })
  .delete('/organizations/:organizationId/actionBatches/:actionBatchId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationActionBatchParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Action batches'],
      summary: 'Delete an action batch',
      description: 'Delete an action batch',
      operationId: 'deleteOrganizationActionBatch',
    },
  })
  .get('/organizations/:organizationId/admins', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationAdminsParams,
    response: { 200: OrganizationsModel.getOrganizationAdminsResponse200 },
    detail: {
      tags: ['Admins'],
      summary: 'List the dashboard administrators in this organization',
      description: 'List the dashboard administrators in this organization',
      operationId: 'getOrganizationAdmins',
    },
  })
  .post('/organizations/:organizationId/admins', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationAdminParams,
    body: OrganizationsModel.createOrganizationAdminBody,
    response: { 201: OrganizationsModel.createOrganizationAdminResponse201 },
    detail: {
      tags: ['Admins'],
      summary: 'Create a new dashboard administrator',
      description: 'Create a new dashboard administrator',
      operationId: 'createOrganizationAdmin',
    },
  })
  .put('/organizations/:organizationId/admins/:adminId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationAdminParams,
    body: OrganizationsModel.updateOrganizationAdminBody,
    response: { 200: OrganizationsModel.updateOrganizationAdminResponse200 },
    detail: {
      tags: ['Admins'],
      summary: 'Update an administrator',
      description: 'Update an administrator',
      operationId: 'updateOrganizationAdmin',
    },
  })
  .delete('/organizations/:organizationId/admins/:adminId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationAdminParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Admins'],
      summary: 'Revoke all access for a dashboard administrator within this organization',
      description: 'Revoke all access for a dashboard administrator within this organization',
      operationId: 'deleteOrganizationAdmin',
    },
  })
  .get('/organizations/:organizationId/apiRequests', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationApiRequestsParams,
    query: OrganizationsModel.getOrganizationApiRequestsQuery,
    response: { 200: OrganizationsModel.getOrganizationApiRequestsResponse200 },
    detail: {
      tags: ['API usage'],
      summary: 'List the API requests made by an organization',
      description: 'List the API requests made by an organization',
      operationId: 'getOrganizationApiRequests',
    },
  })
  .get('/organizations/:organizationId/apiRequests/overview', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationApiRequestsOverviewParams,
    query: OrganizationsModel.getOrganizationApiRequestsOverviewQuery,
    response: { 200: OrganizationsModel.getOrganizationApiRequestsOverviewResponse200 },
    detail: {
      tags: ['API usage'],
      summary: 'Return an aggregated overview of API requests data',
      description: 'Return an aggregated overview of API requests data',
      operationId: 'getOrganizationApiRequestsOverview',
    },
  })
  .post('/organizations/:organizationId/claim', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.claimIntoOrganizationParams,
    body: OrganizationsModel.claimIntoOrganizationBody,
    response: { 200: OrganizationsModel.claimIntoOrganizationResponse200 },
    detail: {
      tags: ['Organizations'],
      summary: 'Claim a list of devices, licenses, and/or orders into an organization',
      description:
        "Claim a list of devices, licenses, and/or orders into an organization. When claiming by order, all devices and licenses in the order will be claimed; licenses will be added to the organization and devices will be placed in the organization's inventory.",
      operationId: 'claimIntoOrganization',
    },
  })
  .post('/organizations/:organizationId/clone', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.cloneOrganizationParams,
    body: OrganizationsModel.cloneOrganizationBody,
    response: { 201: OrganizationsModel.cloneOrganizationResponse201 },
    detail: {
      tags: ['Organizations'],
      summary: 'Create a new organization by cloning the addressed organization',
      description: 'Create a new organization by cloning the addressed organization',
      operationId: 'cloneOrganization',
    },
  })
  .get('/organizations/:organizationId/configTemplates', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationConfigTemplatesParams,
    response: { 200: OrganizationsModel.getOrganizationConfigTemplatesResponse200 },
    detail: {
      tags: ['Config templates'],
      summary: 'List the configuration templates for this organization',
      description: 'List the configuration templates for this organization',
      operationId: 'getOrganizationConfigTemplates',
    },
  })
  .delete('/organizations/:organizationId/configTemplates/:configTemplateId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationConfigTemplateParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Config templates'],
      summary: 'Remove a configuration template',
      description: 'Remove a configuration template',
      operationId: 'deleteOrganizationConfigTemplate',
    },
  })
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switchProfiles',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationConfigTemplateSwitchProfilesParams,
      response: { 200: OrganizationsModel.getOrganizationConfigTemplateSwitchProfilesResponse200 },
      detail: {
        tags: ['Switch profiles'],
        summary: 'List the switch profiles for your switch template configuration',
        description: 'List the switch profiles for your switch template configuration',
        operationId: 'getOrganizationConfigTemplateSwitchProfiles',
      },
    },
  )
  .get('/organizations/:organizationId/configurationChanges', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationConfigurationChangesParams,
    query: OrganizationsModel.getOrganizationConfigurationChangesQuery,
    response: { 200: OrganizationsModel.getOrganizationConfigurationChangesResponse200 },
    detail: {
      tags: ['Change log'],
      summary: 'View the Change Log for your organization',
      description: 'View the Change Log for your organization',
      operationId: 'getOrganizationConfigurationChanges',
    },
  })
  .get('/organizations/:organizationId/deviceStatuses', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationDeviceStatusesParams,
    response: { 200: OrganizationsModel.getOrganizationDeviceStatusesResponse200 },
    detail: {
      tags: ['Organizations'],
      summary: 'List the status of every Meraki device in the organization',
      description: 'List the status of every Meraki device in the organization',
      operationId: 'getOrganizationDeviceStatuses',
    },
  })
  .get('/organizations/:organizationId/devices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationDevicesParams,
    query: OrganizationsModel.getOrganizationDevicesQuery,
    response: { 200: OrganizationsModel.getOrganizationDevicesResponse200 },
    detail: {
      tags: ['Devices'],
      summary: 'List the devices in an organization',
      description: 'List the devices in an organization',
      operationId: 'getOrganizationDevices',
    },
  })
  .get('/organizations/:organizationId/insight/monitoredMediaServers', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationInsightMonitoredMediaServersParams,
    response: { 200: OrganizationsModel.getOrganizationInsightMonitoredMediaServersResponse200 },
    detail: {
      tags: ['Monitored media servers'],
      summary: 'List the monitored media servers for this organization',
      description:
        'List the monitored media servers for this organization. Only valid for organizations with Meraki Insight.',
      operationId: 'getOrganizationInsightMonitoredMediaServers',
    },
  })
  .post('/organizations/:organizationId/insight/monitoredMediaServers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationInsightMonitoredMediaServerParams,
    body: OrganizationsModel.createOrganizationInsightMonitoredMediaServerBody,
    response: { 201: OrganizationsModel.createOrganizationInsightMonitoredMediaServerResponse201 },
    detail: {
      tags: ['Monitored media servers'],
      summary: 'Add a media server to be monitored for this organization',
      description:
        'Add a media server to be monitored for this organization. Only valid for organizations with Meraki Insight.',
      operationId: 'createOrganizationInsightMonitoredMediaServer',
    },
  })
  .get(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationInsightMonitoredMediaServerParams,
      response: { 200: OrganizationsModel.getOrganizationInsightMonitoredMediaServerResponse200 },
      detail: {
        tags: ['Monitored media servers'],
        summary: 'Return a monitored media server for this organization',
        description:
          'Return a monitored media server for this organization. Only valid for organizations with Meraki Insight.',
        operationId: 'getOrganizationInsightMonitoredMediaServer',
      },
    },
  )
  .put(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationInsightMonitoredMediaServerParams,
      body: OrganizationsModel.updateOrganizationInsightMonitoredMediaServerBody,
      response: {
        200: OrganizationsModel.updateOrganizationInsightMonitoredMediaServerResponse200,
      },
      detail: {
        tags: ['Monitored media servers'],
        summary: 'Update a monitored media server for this organization',
        description:
          'Update a monitored media server for this organization. Only valid for organizations with Meraki Insight.',
        operationId: 'updateOrganizationInsightMonitoredMediaServer',
      },
    },
  )
  .delete(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationInsightMonitoredMediaServerParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Monitored media servers'],
        summary: 'Delete a monitored media server from this organization',
        description:
          'Delete a monitored media server from this organization. Only valid for organizations with Meraki Insight.',
        operationId: 'deleteOrganizationInsightMonitoredMediaServer',
      },
    },
  )
  .get('/organizations/:organizationId/inventory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationInventoryParams,
    query: OrganizationsModel.getOrganizationInventoryQuery,
    response: { 200: OrganizationsModel.getOrganizationInventoryResponse200 },
    detail: {
      tags: ['Organizations'],
      summary: 'Return the inventory for an organization',
      description: 'Return the inventory for an organization',
      operationId: 'getOrganizationInventory',
    },
  })
  .get('/organizations/:organizationId/licenseState', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationLicenseStateParams,
    response: { 200: OrganizationsModel.getOrganizationLicenseStateResponse200 },
    detail: {
      tags: ['Licenses'],
      summary: 'Return an overview of the license state for an organization',
      description: 'Return an overview of the license state for an organization',
      operationId: 'getOrganizationLicenseState',
    },
  })
  .get('/organizations/:organizationId/licenses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationLicensesParams,
    query: OrganizationsModel.getOrganizationLicensesQuery,
    response: { 200: OrganizationsModel.getOrganizationLicensesResponse200 },
    detail: {
      tags: ['Licenses'],
      summary: 'List the licenses for an organization',
      description: 'List the licenses for an organization',
      operationId: 'getOrganizationLicenses',
    },
  })
  .post('/organizations/:organizationId/licenses/assignSeats', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.assignOrganizationLicensesSeatsParams,
    body: OrganizationsModel.assignOrganizationLicensesSeatsBody,
    response: { 200: OrganizationsModel.assignOrganizationLicensesSeatsResponse200 },
    detail: {
      tags: ['Licenses'],
      summary: 'Assign SM seats to a network',
      description:
        'Assign SM seats to a network. This will increase the managed SM device limit of the network',
      operationId: 'assignOrganizationLicensesSeats',
    },
  })
  .post('/organizations/:organizationId/licenses/moveSeats', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.moveOrganizationLicensesSeatsParams,
    body: OrganizationsModel.moveOrganizationLicensesSeatsBody,
    response: { 200: OrganizationsModel.moveOrganizationLicensesSeatsResponse200 },
    detail: {
      tags: ['Licenses'],
      summary: 'Move SM seats to another organization',
      description: 'Move SM seats to another organization',
      operationId: 'moveOrganizationLicensesSeats',
    },
  })
  .post('/organizations/:organizationId/licenses/renewSeats', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.renewOrganizationLicensesSeatsParams,
    body: OrganizationsModel.renewOrganizationLicensesSeatsBody,
    response: { 200: OrganizationsModel.renewOrganizationLicensesSeatsResponse200 },
    detail: {
      tags: ['Licenses'],
      summary: 'Renew SM seats of a license',
      description:
        'Renew SM seats of a license. This will extend the license expiration date of managed SM devices covered by this license',
      operationId: 'renewOrganizationLicensesSeats',
    },
  })
  .get('/organizations/:organizationId/licenses/:licenseId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationLicenseParams,
    response: { 200: OrganizationsModel.getOrganizationLicenseResponse200 },
    detail: {
      tags: ['Licenses'],
      summary: 'Display a license',
      description: 'Display a license',
      operationId: 'getOrganizationLicense',
    },
  })
  .get('/organizations/:organizationId/networks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationNetworksParams,
    query: OrganizationsModel.getOrganizationNetworksQuery,
    response: { 200: OrganizationsModel.getOrganizationNetworksResponse200 },
    detail: {
      tags: ['Networks'],
      summary: 'List the networks in an organization',
      description: 'List the networks in an organization',
      operationId: 'getOrganizationNetworks',
    },
  })
  .post('/organizations/:organizationId/networks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationNetworkParams,
    body: OrganizationsModel.createOrganizationNetworkBody,
    response: { 201: OrganizationsModel.createOrganizationNetworkResponse201 },
    detail: {
      tags: ['Networks'],
      summary: 'Create a network',
      description: 'Create a network',
      operationId: 'createOrganizationNetwork',
    },
  })
  .post('/organizations/:organizationId/networks/combine', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.combineOrganizationNetworksParams,
    body: OrganizationsModel.combineOrganizationNetworksBody,
    response: { 200: OrganizationsModel.combineOrganizationNetworksResponse200 },
    detail: {
      tags: ['Networks'],
      summary: 'Combine multiple networks into a single network',
      description: 'Combine multiple networks into a single network',
      operationId: 'combineOrganizationNetworks',
    },
  })
  .get('/organizations/:organizationId/openapiSpec', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationOpenapiSpecParams,
    response: { 200: OrganizationsModel.getOrganizationOpenapiSpecResponse200 },
    detail: {
      tags: ['OpenAPI Spec'],
      summary:
        "Return the OpenAPI 2.0 Specification of the organization's API documentation in JSON",
      description:
        "Return the OpenAPI 2.0 Specification of the organization's API documentation in JSON",
      operationId: 'getOrganizationOpenapiSpec',
    },
  })
  .get('/organizations/:organizationId/samlRoles', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSamlRolesParams,
    response: { 200: OrganizationsModel.getOrganizationSamlRolesResponse200 },
    detail: {
      tags: ['SAML roles'],
      summary: 'List the SAML roles for this organization',
      description: 'List the SAML roles for this organization',
      operationId: 'getOrganizationSamlRoles',
    },
  })
  .post('/organizations/:organizationId/samlRoles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationSamlRoleParams,
    body: OrganizationsModel.createOrganizationSamlRoleBody,
    response: { 201: OrganizationsModel.createOrganizationSamlRoleResponse201 },
    detail: {
      tags: ['SAML roles'],
      summary: 'Create a SAML role',
      description: 'Create a SAML role',
      operationId: 'createOrganizationSamlRole',
    },
  })
  .get('/organizations/:organizationId/samlRoles/:samlRoleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSamlRoleParams,
    response: { 200: OrganizationsModel.getOrganizationSamlRoleResponse200 },
    detail: {
      tags: ['SAML roles'],
      summary: 'Return a SAML role',
      description: 'Return a SAML role',
      operationId: 'getOrganizationSamlRole',
    },
  })
  .put('/organizations/:organizationId/samlRoles/:samlRoleId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationSamlRoleParams,
    body: OrganizationsModel.updateOrganizationSamlRoleBody,
    response: { 200: OrganizationsModel.updateOrganizationSamlRoleResponse200 },
    detail: {
      tags: ['SAML roles'],
      summary: 'Update a SAML role',
      description: 'Update a SAML role',
      operationId: 'updateOrganizationSamlRole',
    },
  })
  .get('/organizations/:organizationId/security/intrusionSettings', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSecurityIntrusionSettingsParams,
    response: { 200: OrganizationsModel.getOrganizationSecurityIntrusionSettingsResponse200 },
    detail: {
      tags: ['Intrusion settings'],
      summary: 'Returns all supported intrusion settings for an organization',
      description: 'Returns all supported intrusion settings for an organization',
      operationId: 'getOrganizationSecurityIntrusionSettings',
    },
  })
  .put('/organizations/:organizationId/security/intrusionSettings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationSecurityIntrusionSettingsParams,
    body: OrganizationsModel.updateOrganizationSecurityIntrusionSettingsBody,
    response: { 200: OrganizationsModel.updateOrganizationSecurityIntrusionSettingsResponse200 },
    detail: {
      tags: ['Intrusion settings'],
      summary: 'Sets supported intrusion settings for an organization',
      description: 'Sets supported intrusion settings for an organization',
      operationId: 'updateOrganizationSecurityIntrusionSettings',
    },
  })
  .get('/organizations/:organizationId/securityEvents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSecurityEventsParams,
    query: OrganizationsModel.getOrganizationSecurityEventsQuery,
    response: { 200: OrganizationsModel.getOrganizationSecurityEventsResponse200 },
    detail: {
      tags: ['Security events'],
      summary: 'List the security events (intrusion detection only) for an organization',
      description: 'List the security events (intrusion detection only) for an organization',
      operationId: 'getOrganizationSecurityEvents',
    },
  })
  .get('/organizations/:organizationId/snmp', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSnmpParams,
    response: { 200: OrganizationsModel.getOrganizationSnmpResponse200 },
    detail: {
      tags: ['SNMP settings'],
      summary: 'Return the SNMP settings for an organization',
      description: 'Return the SNMP settings for an organization',
      operationId: 'getOrganizationSnmp',
    },
  })
  .get('/organizations/:organizationId/thirdPartyVPNPeers', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationThirdPartyVPNPeersParams,
    response: { 200: OrganizationsModel.getOrganizationThirdPartyVPNPeersResponse200 },
    detail: {
      tags: ['Organizations'],
      summary: 'Return the third party VPN peers for an organization',
      description: 'Return the third party VPN peers for an organization',
      operationId: 'getOrganizationThirdPartyVPNPeers',
    },
  })
  .put('/organizations/:organizationId/thirdPartyVPNPeers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationThirdPartyVPNPeersParams,
    body: OrganizationsModel.updateOrganizationThirdPartyVPNPeersBody,
    response: { 200: OrganizationsModel.updateOrganizationThirdPartyVPNPeersResponse200 },
    detail: {
      tags: ['Organizations'],
      summary: 'Update the third party VPN peers for an organization',
      description: 'Update the third party VPN peers for an organization',
      operationId: 'updateOrganizationThirdPartyVPNPeers',
    },
  })
  .get('/organizations/:organizationId/uplinksLossAndLatency', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationUplinksLossAndLatencyParams,
    query: OrganizationsModel.getOrganizationUplinksLossAndLatencyQuery,
    response: { 200: OrganizationsModel.getOrganizationUplinksLossAndLatencyResponse200 },
    detail: {
      tags: ['Organizations'],
      summary:
        'Return the uplink loss and latency for every MX in the organization from at latest 2 minutes ago',
      description:
        'Return the uplink loss and latency for every MX in the organization from at latest 2 minutes ago',
      operationId: 'getOrganizationUplinksLossAndLatency',
    },
  })
  .get('/organizations/:organizationId/vpnFirewallRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationVpnFirewallRulesParams,
    response: { 200: OrganizationsModel.getOrganizationVpnFirewallRulesResponse200 },
    detail: {
      tags: ['MX VPN firewall'],
      summary: "Return the firewall rules for an organization's site-to-site VPN",
      description: "Return the firewall rules for an organization's site-to-site VPN",
      operationId: 'getOrganizationVpnFirewallRules',
    },
  })
  .put('/organizations/:organizationId/vpnFirewallRules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationVpnFirewallRulesParams,
    body: OrganizationsModel.updateOrganizationVpnFirewallRulesBody,
    response: { 200: OrganizationsModel.updateOrganizationVpnFirewallRulesResponse200 },
    detail: {
      tags: ['MX VPN firewall'],
      summary: "Update the firewall rules of an organization's site-to-site VPN",
      description: "Update the firewall rules of an organization's site-to-site VPN",
      operationId: 'updateOrganizationVpnFirewallRules',
    },
  })
