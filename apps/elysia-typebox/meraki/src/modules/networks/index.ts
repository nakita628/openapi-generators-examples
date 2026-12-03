import { Elysia, t } from 'elysia'
import { NetworksModel } from './model'

export const networks = new Elysia()
  .get('/networks/:networkId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkParams,
    response: { 200: NetworksModel.getNetworkResponse200 },
    detail: {
      tags: ['networks', 'configure'],
      summary: 'Return a network',
      description: 'Return a network',
      operationId: 'getNetwork',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .put('/networks/:networkId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkParams,
    body: NetworksModel.updateNetworkBody,
    response: { 200: NetworksModel.updateNetworkResponse200 },
    detail: {
      tags: ['networks', 'configure'],
      summary: 'Update a network',
      description: 'Update a network',
      operationId: 'updateNetwork',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .delete('/networks/:networkId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['networks', 'configure'],
      summary: 'Delete a network',
      description: 'Delete a network',
      operationId: 'deleteNetwork',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/networks/:networkId/alerts/history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkAlertsHistoryParams,
    query: NetworksModel.getNetworkAlertsHistoryQuery,
    response: { 200: NetworksModel.getNetworkAlertsHistoryResponse200 },
    detail: {
      tags: ['networks', 'monitor', 'alerts', 'history'],
      summary: 'Return the alert history for this network',
      description: 'Return the alert history for this network',
      operationId: 'getNetworkAlertsHistory',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/alerts/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkAlertsSettingsParams,
    response: { 200: NetworksModel.getNetworkAlertsSettingsResponse200 },
    detail: {
      tags: ['networks', 'configure', 'alerts', 'settings'],
      summary: 'Return the alert configuration for this network',
      description: 'Return the alert configuration for this network',
      operationId: 'getNetworkAlertsSettings',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .put('/networks/:networkId/alerts/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkAlertsSettingsParams,
    body: NetworksModel.updateNetworkAlertsSettingsBody,
    response: { 200: NetworksModel.updateNetworkAlertsSettingsResponse200 },
    detail: {
      tags: ['networks', 'configure', 'alerts', 'settings'],
      summary: 'Update the alert configuration for this network',
      description: 'Update the alert configuration for this network',
      operationId: 'updateNetworkAlertsSettings',
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
    },
  })
  .get(
    '/networks/:networkId/appliance/clients/:clientId/security/events',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.getNetworkApplianceClientSecurityEventsParams,
      query: NetworksModel.getNetworkApplianceClientSecurityEventsQuery,
      response: { 200: NetworksModel.getNetworkApplianceClientSecurityEventsResponse200 },
      detail: {
        tags: ['appliance', 'monitor', 'clients', 'security', 'events'],
        summary: 'List the security events for a client',
        description:
          'List the security events for a client. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.',
        operationId: 'getNetworkApplianceClientSecurityEvents',
        security: [{ oauth2: ['sdwan:telemetry:read'] }],
      },
    },
  )
  .get('/networks/:networkId/appliance/connectivityMonitoringDestinations', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceConnectivityMonitoringDestinationsParams,
    response: {
      200: NetworksModel.getNetworkApplianceConnectivityMonitoringDestinationsResponse200,
    },
    detail: {
      tags: ['appliance', 'configure', 'connectivityMonitoringDestinations'],
      summary: 'Return the connectivity testing destinations for an MX network',
      description: 'Return the connectivity testing destinations for an MX network',
      operationId: 'getNetworkApplianceConnectivityMonitoringDestinations',
      security: [{ oauth2: ['sdwan:telemetry:read'] }],
    },
  })
  .put(
    '/networks/:networkId/appliance/connectivityMonitoringDestinations',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkApplianceConnectivityMonitoringDestinationsParams,
      body: NetworksModel.updateNetworkApplianceConnectivityMonitoringDestinationsBody,
      response: {
        200: NetworksModel.updateNetworkApplianceConnectivityMonitoringDestinationsResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'connectivityMonitoringDestinations'],
        summary: 'Update the connectivity testing destinations for an MX network',
        description: 'Update the connectivity testing destinations for an MX network',
        operationId: 'updateNetworkApplianceConnectivityMonitoringDestinations',
        security: [{ oauth2: ['sdwan:telemetry:write'] }],
      },
    },
  )
  .get('/networks/:networkId/appliance/contentFiltering', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceContentFilteringParams,
    response: { 200: NetworksModel.getNetworkApplianceContentFilteringResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'contentFiltering'],
      summary: 'Return the content filtering settings for an MX network',
      description: 'Return the content filtering settings for an MX network',
      operationId: 'getNetworkApplianceContentFiltering',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/contentFiltering', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceContentFilteringParams,
    body: NetworksModel.updateNetworkApplianceContentFilteringBody,
    response: { 200: NetworksModel.updateNetworkApplianceContentFilteringResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'contentFiltering'],
      summary: 'Update the content filtering settings for an MX network',
      description: 'Update the content filtering settings for an MX network',
      operationId: 'updateNetworkApplianceContentFiltering',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/contentFiltering/categories', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceContentFilteringCategoriesParams,
    response: { 200: NetworksModel.getNetworkApplianceContentFilteringCategoriesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'contentFiltering', 'categories'],
      summary: 'List all available content filtering categories for an MX network',
      description: 'List all available content filtering categories for an MX network',
      operationId: 'getNetworkApplianceContentFilteringCategories',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/devices/redundancy', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceDevicesRedundancyParams,
    body: NetworksModel.updateNetworkApplianceDevicesRedundancyBody,
    response: { 200: NetworksModel.updateNetworkApplianceDevicesRedundancyResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'devices', 'redundancy'],
      summary: 'Update MX warm spare settings',
      description: 'Update MX warm spare settings',
      operationId: 'updateNetworkApplianceDevicesRedundancy',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .post('/networks/:networkId/appliance/devices/redundancy/swap', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkApplianceDevicesRedundancySwapParams,
    response: { 200: NetworksModel.createNetworkApplianceDevicesRedundancySwapResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'devices', 'redundancy', 'swap'],
      summary: 'Swap MX primary and warm spare appliances',
      description: 'Swap MX primary and warm spare appliances',
      operationId: 'createNetworkApplianceDevicesRedundancySwap',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/firewall/cellularFirewallRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceFirewallCellularFirewallRulesParams,
    response: { 200: NetworksModel.getNetworkApplianceFirewallCellularFirewallRulesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'firewall', 'cellularFirewallRules'],
      summary: 'Return the cellular firewall rules for an MX network',
      description: 'Return the cellular firewall rules for an MX network',
      operationId: 'getNetworkApplianceFirewallCellularFirewallRules',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/firewall/cellularFirewallRules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceFirewallCellularFirewallRulesParams,
    body: NetworksModel.updateNetworkApplianceFirewallCellularFirewallRulesBody,
    response: { 200: NetworksModel.updateNetworkApplianceFirewallCellularFirewallRulesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'firewall', 'cellularFirewallRules'],
      summary: 'Update the cellular firewall rules of an MX network',
      description: 'Update the cellular firewall rules of an MX network',
      operationId: 'updateNetworkApplianceFirewallCellularFirewallRules',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/firewall/firewalledServices', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceFirewallFirewalledServicesParams,
    response: { 200: NetworksModel.getNetworkApplianceFirewallFirewalledServicesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'firewall', 'firewalledServices'],
      summary: 'List the appliance services and their accessibility rules',
      description: 'List the appliance services and their accessibility rules',
      operationId: 'getNetworkApplianceFirewallFirewalledServices',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .get('/networks/:networkId/appliance/firewall/firewalledServices/:service', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceFirewallFirewalledServiceParams,
    response: { 200: NetworksModel.getNetworkApplianceFirewallFirewalledServiceResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'firewall', 'firewalledServices'],
      summary: "Return the accessibility settings of the given service ('ICMP', 'web', or 'SNMP')",
      description:
        "Return the accessibility settings of the given service ('ICMP', 'web', or 'SNMP')",
      operationId: 'getNetworkApplianceFirewallFirewalledService',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put(
    '/networks/:networkId/appliance/firewall/firewalledServices/:service',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkApplianceFirewallFirewalledServiceParams,
      body: NetworksModel.updateNetworkApplianceFirewallFirewalledServiceBody,
      response: { 200: NetworksModel.updateNetworkApplianceFirewallFirewalledServiceResponse200 },
      detail: {
        tags: ['appliance', 'configure', 'firewall', 'firewalledServices'],
        summary:
          "Updates the accessibility settings for the given service ('ICMP', 'web', or 'SNMP')",
        description:
          "Updates the accessibility settings for the given service ('ICMP', 'web', or 'SNMP')",
        operationId: 'updateNetworkApplianceFirewallFirewalledService',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .get('/networks/:networkId/appliance/firewall/inboundCellularFirewallRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceFirewallInboundCellularFirewallRulesParams,
    response: {
      200: NetworksModel.getNetworkApplianceFirewallInboundCellularFirewallRulesResponse200,
    },
    detail: {
      tags: ['appliance', 'configure', 'firewall', 'inboundCellularFirewallRules'],
      summary: 'Return the inbound cellular firewall rules for an MX network',
      description: 'Return the inbound cellular firewall rules for an MX network',
      operationId: 'getNetworkApplianceFirewallInboundCellularFirewallRules',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put(
    '/networks/:networkId/appliance/firewall/inboundCellularFirewallRules',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkApplianceFirewallInboundCellularFirewallRulesParams,
      body: NetworksModel.updateNetworkApplianceFirewallInboundCellularFirewallRulesBody,
      response: {
        200: NetworksModel.updateNetworkApplianceFirewallInboundCellularFirewallRulesResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'firewall', 'inboundCellularFirewallRules'],
        summary: 'Update the inbound cellular firewall rules of an MX network',
        description: 'Update the inbound cellular firewall rules of an MX network',
        operationId: 'updateNetworkApplianceFirewallInboundCellularFirewallRules',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .get('/networks/:networkId/appliance/firewall/inboundFirewallRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceFirewallInboundFirewallRulesParams,
    response: { 200: NetworksModel.getNetworkApplianceFirewallInboundFirewallRulesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'firewall', 'inboundFirewallRules'],
      summary: 'Return the inbound firewall rules for an MX network',
      description: 'Return the inbound firewall rules for an MX network',
      operationId: 'getNetworkApplianceFirewallInboundFirewallRules',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/firewall/inboundFirewallRules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceFirewallInboundFirewallRulesParams,
    body: NetworksModel.updateNetworkApplianceFirewallInboundFirewallRulesBody,
    response: { 200: NetworksModel.updateNetworkApplianceFirewallInboundFirewallRulesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'firewall', 'inboundFirewallRules'],
      summary: 'Update the inbound firewall rules of an MX network',
      description: 'Update the inbound firewall rules of an MX network',
      operationId: 'updateNetworkApplianceFirewallInboundFirewallRules',
    },
  })
  .get('/networks/:networkId/appliance/firewall/l3FirewallRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceFirewallL3FirewallRulesParams,
    response: { 200: NetworksModel.getNetworkApplianceFirewallL3FirewallRulesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'firewall', 'l3FirewallRules'],
      summary: 'Return the L3 firewall rules for an MX network',
      description: 'Return the L3 firewall rules for an MX network',
      operationId: 'getNetworkApplianceFirewallL3FirewallRules',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/firewall/l3FirewallRules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceFirewallL3FirewallRulesParams,
    body: NetworksModel.updateNetworkApplianceFirewallL3FirewallRulesBody,
    response: { 200: NetworksModel.updateNetworkApplianceFirewallL3FirewallRulesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'firewall', 'l3FirewallRules'],
      summary: 'Update the L3 firewall rules of an MX network',
      description: 'Update the L3 firewall rules of an MX network',
      operationId: 'updateNetworkApplianceFirewallL3FirewallRules',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/firewall/l7FirewallRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceFirewallL7FirewallRulesParams,
    response: { 200: NetworksModel.getNetworkApplianceFirewallL7FirewallRulesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'firewall', 'l7FirewallRules'],
      summary: 'List the MX L7 firewall rules for an MX network',
      description: 'List the MX L7 firewall rules for an MX network',
      operationId: 'getNetworkApplianceFirewallL7FirewallRules',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/firewall/l7FirewallRules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceFirewallL7FirewallRulesParams,
    body: NetworksModel.updateNetworkApplianceFirewallL7FirewallRulesBody,
    response: { 200: NetworksModel.updateNetworkApplianceFirewallL7FirewallRulesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'firewall', 'l7FirewallRules'],
      summary: 'Update the MX L7 firewall rules for an MX network',
      description: 'Update the MX L7 firewall rules for an MX network',
      operationId: 'updateNetworkApplianceFirewallL7FirewallRules',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get(
    '/networks/:networkId/appliance/firewall/l7FirewallRules/applicationCategories',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.getNetworkApplianceFirewallL7FirewallRulesApplicationCategoriesParams,
      response: {
        200: NetworksModel.getNetworkApplianceFirewallL7FirewallRulesApplicationCategoriesResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'firewall', 'l7FirewallRules', 'applicationCategories'],
        summary:
          'Return the L7 firewall application categories and their associated applications for an MX network',
        description:
          'Return the L7 firewall application categories and their associated applications for an MX network',
        operationId: 'getNetworkApplianceFirewallL7FirewallRulesApplicationCategories',
        security: [{ oauth2: ['sdwan:config:read'] }],
      },
    },
  )
  .put('/networks/:networkId/appliance/firewall/multicastForwarding', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceFirewallMulticastForwardingParams,
    body: NetworksModel.updateNetworkApplianceFirewallMulticastForwardingBody,
    response: { 200: NetworksModel.updateNetworkApplianceFirewallMulticastForwardingResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'firewall', 'multicastForwarding'],
      summary: 'Update static multicast forward rules for a network',
      description: 'Update static multicast forward rules for a network',
      operationId: 'updateNetworkApplianceFirewallMulticastForwarding',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/firewall/oneToManyNatRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceFirewallOneToManyNatRulesParams,
    response: { 200: NetworksModel.getNetworkApplianceFirewallOneToManyNatRulesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'firewall', 'oneToManyNatRules'],
      summary: 'Return the 1:Many NAT mapping rules for an MX network',
      description: 'Return the 1:Many NAT mapping rules for an MX network',
      operationId: 'getNetworkApplianceFirewallOneToManyNatRules',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/firewall/oneToManyNatRules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceFirewallOneToManyNatRulesParams,
    body: NetworksModel.updateNetworkApplianceFirewallOneToManyNatRulesBody,
    response: { 200: NetworksModel.updateNetworkApplianceFirewallOneToManyNatRulesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'firewall', 'oneToManyNatRules'],
      summary: 'Set the 1:Many NAT mapping rules for an MX network',
      description: 'Set the 1:Many NAT mapping rules for an MX network',
      operationId: 'updateNetworkApplianceFirewallOneToManyNatRules',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/firewall/oneToOneNatRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceFirewallOneToOneNatRulesParams,
    response: { 200: NetworksModel.getNetworkApplianceFirewallOneToOneNatRulesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'firewall', 'oneToOneNatRules'],
      summary: 'Return the 1:1 NAT mapping rules for an MX network',
      description: 'Return the 1:1 NAT mapping rules for an MX network',
      operationId: 'getNetworkApplianceFirewallOneToOneNatRules',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/firewall/oneToOneNatRules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceFirewallOneToOneNatRulesParams,
    body: NetworksModel.updateNetworkApplianceFirewallOneToOneNatRulesBody,
    response: { 200: NetworksModel.updateNetworkApplianceFirewallOneToOneNatRulesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'firewall', 'oneToOneNatRules'],
      summary: 'Set the 1:1 NAT mapping rules for an MX network',
      description: 'Set the 1:1 NAT mapping rules for an MX network',
      operationId: 'updateNetworkApplianceFirewallOneToOneNatRules',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/firewall/portForwardingRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceFirewallPortForwardingRulesParams,
    response: { 200: NetworksModel.getNetworkApplianceFirewallPortForwardingRulesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'firewall', 'portForwardingRules'],
      summary: 'Return the port forwarding rules for an MX network',
      description: 'Return the port forwarding rules for an MX network',
      operationId: 'getNetworkApplianceFirewallPortForwardingRules',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/firewall/portForwardingRules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceFirewallPortForwardingRulesParams,
    body: NetworksModel.updateNetworkApplianceFirewallPortForwardingRulesBody,
    response: { 200: NetworksModel.updateNetworkApplianceFirewallPortForwardingRulesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'firewall', 'portForwardingRules'],
      summary: 'Update the port forwarding rules for an MX network',
      description: 'Update the port forwarding rules for an MX network',
      operationId: 'updateNetworkApplianceFirewallPortForwardingRules',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/firewall/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceFirewallSettingsParams,
    response: { 200: NetworksModel.getNetworkApplianceFirewallSettingsResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'firewall', 'settings'],
      summary: 'Return the firewall settings for this network',
      description: 'Return the firewall settings for this network',
      operationId: 'getNetworkApplianceFirewallSettings',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/firewall/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceFirewallSettingsParams,
    body: NetworksModel.updateNetworkApplianceFirewallSettingsBody,
    response: { 200: NetworksModel.updateNetworkApplianceFirewallSettingsResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'firewall', 'settings'],
      summary: 'Update the firewall settings for this network',
      description: 'Update the firewall settings for this network',
      operationId: 'updateNetworkApplianceFirewallSettings',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .post('/networks/:networkId/appliance/interfaces/l3', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkApplianceInterfacesL3Params,
    body: NetworksModel.createNetworkApplianceInterfacesL3Body,
    response: { 201: NetworksModel.createNetworkApplianceInterfacesL3Response201 },
    detail: {
      tags: ['appliance', 'configure', 'interfaces', 'l3'],
      summary: 'Create wired L3 interface',
      description: 'Create wired L3 interface',
      operationId: 'createNetworkApplianceInterfacesL3',
    },
  })
  .put('/networks/:networkId/appliance/interfaces/l3/:interfaceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceInterfacesL3Params,
    body: NetworksModel.updateNetworkApplianceInterfacesL3Body,
    response: { 200: NetworksModel.updateNetworkApplianceInterfacesL3Response200 },
    detail: {
      tags: ['appliance', 'configure', 'interfaces', 'l3'],
      summary: 'Update wired L3 interface',
      description: 'Update wired L3 interface',
      operationId: 'updateNetworkApplianceInterfacesL3',
    },
  })
  .delete('/networks/:networkId/appliance/interfaces/l3/:interfaceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkApplianceInterfacesL3Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['appliance', 'configure', 'interfaces', 'l3'],
      summary: 'Delete wired L3 interface',
      description: 'Delete wired L3 interface',
      operationId: 'deleteNetworkApplianceInterfacesL3',
    },
  })
  .get('/networks/:networkId/appliance/ports', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkAppliancePortsParams,
    response: { 200: NetworksModel.getNetworkAppliancePortsResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'ports'],
      summary:
        'List per-port VLAN settings for all ports of a secure router or security appliance.',
      description:
        'List per-port VLAN settings for all ports of a secure router or security appliance.',
      operationId: 'getNetworkAppliancePorts',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .get('/networks/:networkId/appliance/ports/:portId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkAppliancePortParams,
    response: { 200: NetworksModel.getNetworkAppliancePortResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'ports'],
      summary:
        'Return per-port VLAN settings for a single secure router or security appliance port.',
      description:
        'Return per-port VLAN settings for a single secure router or security appliance port.',
      operationId: 'getNetworkAppliancePort',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/ports/:portId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkAppliancePortParams,
    body: NetworksModel.updateNetworkAppliancePortBody,
    response: { 200: NetworksModel.updateNetworkAppliancePortResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'ports'],
      summary:
        'Update the per-port VLAN settings for a single secure router or security appliance port.',
      description:
        'Update the per-port VLAN settings for a single secure router or security appliance port.',
      operationId: 'updateNetworkAppliancePort',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/prefixes/delegated/statics', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkAppliancePrefixesDelegatedStaticsParams,
    response: { 200: NetworksModel.getNetworkAppliancePrefixesDelegatedStaticsResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'prefixes', 'delegated', 'statics'],
      summary: 'List static delegated prefixes for a network',
      description: 'List static delegated prefixes for a network',
      operationId: 'getNetworkAppliancePrefixesDelegatedStatics',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .post('/networks/:networkId/appliance/prefixes/delegated/statics', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkAppliancePrefixesDelegatedStaticParams,
    body: NetworksModel.createNetworkAppliancePrefixesDelegatedStaticBody,
    response: { 201: NetworksModel.createNetworkAppliancePrefixesDelegatedStaticResponse201 },
    detail: {
      tags: ['appliance', 'configure', 'prefixes', 'delegated', 'statics'],
      summary: 'Add a static delegated prefix from a network',
      description: 'Add a static delegated prefix from a network',
      operationId: 'createNetworkAppliancePrefixesDelegatedStatic',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get(
    '/networks/:networkId/appliance/prefixes/delegated/statics/:staticDelegatedPrefixId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.getNetworkAppliancePrefixesDelegatedStaticParams,
      response: { 200: NetworksModel.getNetworkAppliancePrefixesDelegatedStaticResponse200 },
      detail: {
        tags: ['appliance', 'configure', 'prefixes', 'delegated', 'statics'],
        summary: 'Return a static delegated prefix from a network',
        description: 'Return a static delegated prefix from a network',
        operationId: 'getNetworkAppliancePrefixesDelegatedStatic',
        security: [{ oauth2: ['sdwan:config:read'] }],
      },
    },
  )
  .put(
    '/networks/:networkId/appliance/prefixes/delegated/statics/:staticDelegatedPrefixId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkAppliancePrefixesDelegatedStaticParams,
      body: NetworksModel.updateNetworkAppliancePrefixesDelegatedStaticBody,
      response: { 200: NetworksModel.updateNetworkAppliancePrefixesDelegatedStaticResponse200 },
      detail: {
        tags: ['appliance', 'configure', 'prefixes', 'delegated', 'statics'],
        summary: 'Update a static delegated prefix from a network',
        description: 'Update a static delegated prefix from a network',
        operationId: 'updateNetworkAppliancePrefixesDelegatedStatic',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .delete(
    '/networks/:networkId/appliance/prefixes/delegated/statics/:staticDelegatedPrefixId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.deleteNetworkAppliancePrefixesDelegatedStaticParams,
      response: { 204: NetworksModel.deleteNetworkAppliancePrefixesDelegatedStaticResponse204 },
      detail: {
        tags: ['appliance', 'configure', 'prefixes', 'delegated', 'statics'],
        summary: 'Delete a static delegated prefix from a network',
        description: 'Delete a static delegated prefix from a network',
        operationId: 'deleteNetworkAppliancePrefixesDelegatedStatic',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .get('/networks/:networkId/appliance/rfProfiles', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceRfProfilesParams,
    response: { 200: NetworksModel.getNetworkApplianceRfProfilesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'rfProfiles'],
      summary: 'List the RF profiles for this network',
      description: 'List the RF profiles for this network',
      operationId: 'getNetworkApplianceRfProfiles',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .post('/networks/:networkId/appliance/rfProfiles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkApplianceRfProfileParams,
    body: NetworksModel.createNetworkApplianceRfProfileBody,
    response: { 201: NetworksModel.createNetworkApplianceRfProfileResponse201 },
    detail: {
      tags: ['appliance', 'configure', 'rfProfiles'],
      summary: 'Creates new RF profile for this network',
      description: 'Creates new RF profile for this network',
      operationId: 'createNetworkApplianceRfProfile',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/rfProfiles/:rfProfileId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceRfProfileParams,
    response: { 200: NetworksModel.getNetworkApplianceRfProfileResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'rfProfiles'],
      summary: 'Return a RF profile',
      description: 'Return a RF profile',
      operationId: 'getNetworkApplianceRfProfile',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/rfProfiles/:rfProfileId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceRfProfileParams,
    body: NetworksModel.updateNetworkApplianceRfProfileBody,
    response: { 200: NetworksModel.updateNetworkApplianceRfProfileResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'rfProfiles'],
      summary: 'Updates specified RF profile for this network',
      description: 'Updates specified RF profile for this network',
      operationId: 'updateNetworkApplianceRfProfile',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .delete('/networks/:networkId/appliance/rfProfiles/:rfProfileId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkApplianceRfProfileParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['appliance', 'configure', 'rfProfiles'],
      summary: 'Delete a RF Profile',
      description: 'Delete a RF Profile',
      operationId: 'deleteNetworkApplianceRfProfile',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .put('/networks/:networkId/appliance/sdwan/internetPolicies', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceSdwanInternetPoliciesParams,
    body: NetworksModel.updateNetworkApplianceSdwanInternetPoliciesBody,
    response: { 200: NetworksModel.updateNetworkApplianceSdwanInternetPoliciesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'sdwan', 'internetPolicies'],
      summary: 'Update SDWAN internet traffic preferences for an MX network',
      description: 'Update SDWAN internet traffic preferences for an MX network',
      operationId: 'updateNetworkApplianceSdwanInternetPolicies',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/security/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceSecurityEventsParams,
    query: NetworksModel.getNetworkApplianceSecurityEventsQuery,
    response: { 200: NetworksModel.getNetworkApplianceSecurityEventsResponse200 },
    detail: {
      tags: ['appliance', 'monitor', 'security', 'events'],
      summary: 'List the security events for a network',
      description: 'List the security events for a network',
      operationId: 'getNetworkApplianceSecurityEvents',
      security: [{ oauth2: ['sdwan:telemetry:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/security/httpsInspection', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceSecurityHttpsInspectionParams,
    body: NetworksModel.updateNetworkApplianceSecurityHttpsInspectionBody,
    response: { 200: NetworksModel.updateNetworkApplianceSecurityHttpsInspectionResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'security', 'httpsInspection'],
      summary: 'Update HTTPS inspection configuration for a network.',
      description: 'Update HTTPS inspection configuration for a network.',
      operationId: 'updateNetworkApplianceSecurityHttpsInspection',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/security/intrusion', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceSecurityIntrusionParams,
    response: { 200: NetworksModel.getNetworkApplianceSecurityIntrusionResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'security', 'intrusion'],
      summary: 'Returns all supported intrusion settings for an MX network',
      description: 'Returns all supported intrusion settings for an MX network',
      operationId: 'getNetworkApplianceSecurityIntrusion',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/security/intrusion', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceSecurityIntrusionParams,
    body: NetworksModel.updateNetworkApplianceSecurityIntrusionBody,
    response: { 200: NetworksModel.updateNetworkApplianceSecurityIntrusionResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'security', 'intrusion'],
      summary: 'Set the supported intrusion settings for an MX network',
      description: 'Set the supported intrusion settings for an MX network',
      operationId: 'updateNetworkApplianceSecurityIntrusion',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/security/malware', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceSecurityMalwareParams,
    response: { 200: NetworksModel.getNetworkApplianceSecurityMalwareResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'security', 'malware'],
      summary: 'Returns all supported malware settings for an MX network',
      description: 'Returns all supported malware settings for an MX network',
      operationId: 'getNetworkApplianceSecurityMalware',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/security/malware', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceSecurityMalwareParams,
    body: NetworksModel.updateNetworkApplianceSecurityMalwareBody,
    response: { 200: NetworksModel.updateNetworkApplianceSecurityMalwareResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'security', 'malware'],
      summary: 'Set the supported malware settings for an MX network',
      description: 'Set the supported malware settings for an MX network',
      operationId: 'updateNetworkApplianceSecurityMalware',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceSettingsParams,
    response: { 200: NetworksModel.getNetworkApplianceSettingsResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'settings'],
      summary: 'Return the appliance settings for a network',
      description: 'Return the appliance settings for a network',
      operationId: 'getNetworkApplianceSettings',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceSettingsParams,
    body: NetworksModel.updateNetworkApplianceSettingsBody,
    response: { 200: NetworksModel.updateNetworkApplianceSettingsResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'settings'],
      summary: 'Update the appliance settings for a network',
      description: 'Update the appliance settings for a network',
      operationId: 'updateNetworkApplianceSettings',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/singleLan', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceSingleLanParams,
    response: { 200: NetworksModel.getNetworkApplianceSingleLanResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'singleLan'],
      summary: 'Return single LAN configuration',
      description: 'Return single LAN configuration',
      operationId: 'getNetworkApplianceSingleLan',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/singleLan', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceSingleLanParams,
    body: NetworksModel.updateNetworkApplianceSingleLanBody,
    response: { 200: NetworksModel.updateNetworkApplianceSingleLanResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'singleLan'],
      summary: 'Update single LAN configuration',
      description: 'Update single LAN configuration',
      operationId: 'updateNetworkApplianceSingleLan',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/ssids', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceSsidsParams,
    response: { 200: NetworksModel.getNetworkApplianceSsidsResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'ssids'],
      summary: 'List the MX SSIDs in a network',
      description: 'List the MX SSIDs in a network',
      operationId: 'getNetworkApplianceSsids',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .get('/networks/:networkId/appliance/ssids/:number', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceSsidParams,
    response: { 200: NetworksModel.getNetworkApplianceSsidResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'ssids'],
      summary: 'Return a single MX SSID',
      description: 'Return a single MX SSID',
      operationId: 'getNetworkApplianceSsid',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/ssids/:number', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceSsidParams,
    body: NetworksModel.updateNetworkApplianceSsidBody,
    response: { 200: NetworksModel.updateNetworkApplianceSsidResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'ssids'],
      summary: 'Update the attributes of an MX SSID',
      description: 'Update the attributes of an MX SSID',
      operationId: 'updateNetworkApplianceSsid',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/staticRoutes', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceStaticRoutesParams,
    response: { 200: NetworksModel.getNetworkApplianceStaticRoutesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'staticRoutes'],
      summary: 'List the static routes for an MX or teleworker network',
      description: 'List the static routes for an MX or teleworker network',
      operationId: 'getNetworkApplianceStaticRoutes',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .post('/networks/:networkId/appliance/staticRoutes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkApplianceStaticRouteParams,
    body: NetworksModel.createNetworkApplianceStaticRouteBody,
    response: { 201: NetworksModel.createNetworkApplianceStaticRouteResponse201 },
    detail: {
      tags: ['appliance', 'configure', 'staticRoutes'],
      summary: 'Add a static route for an MX or teleworker network',
      description: 'Add a static route for an MX or teleworker network',
      operationId: 'createNetworkApplianceStaticRoute',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/staticRoutes/:staticRouteId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceStaticRouteParams,
    response: { 200: NetworksModel.getNetworkApplianceStaticRouteResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'staticRoutes'],
      summary: 'Return a static route for an MX or teleworker network',
      description: 'Return a static route for an MX or teleworker network',
      operationId: 'getNetworkApplianceStaticRoute',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/staticRoutes/:staticRouteId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceStaticRouteParams,
    body: NetworksModel.updateNetworkApplianceStaticRouteBody,
    response: { 200: NetworksModel.updateNetworkApplianceStaticRouteResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'staticRoutes'],
      summary: 'Update a static route for an MX or teleworker network',
      description: 'Update a static route for an MX or teleworker network',
      operationId: 'updateNetworkApplianceStaticRoute',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .delete('/networks/:networkId/appliance/staticRoutes/:staticRouteId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkApplianceStaticRouteParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['appliance', 'configure', 'staticRoutes'],
      summary: 'Delete a static route from an MX or teleworker network',
      description: 'Delete a static route from an MX or teleworker network',
      operationId: 'deleteNetworkApplianceStaticRoute',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/trafficShaping', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceTrafficShapingParams,
    response: { 200: NetworksModel.getNetworkApplianceTrafficShapingResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'trafficShaping'],
      summary: 'Display the traffic shaping settings for an MX network',
      description: 'Display the traffic shaping settings for an MX network',
      operationId: 'getNetworkApplianceTrafficShaping',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/trafficShaping', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceTrafficShapingParams,
    body: NetworksModel.updateNetworkApplianceTrafficShapingBody,
    response: { 200: NetworksModel.updateNetworkApplianceTrafficShapingResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'trafficShaping'],
      summary: 'Update the traffic shaping settings for an MX network',
      description: 'Update the traffic shaping settings for an MX network',
      operationId: 'updateNetworkApplianceTrafficShaping',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get(
    '/networks/:networkId/appliance/trafficShaping/customPerformanceClasses',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.getNetworkApplianceTrafficShapingCustomPerformanceClassesParams,
      response: {
        200: NetworksModel.getNetworkApplianceTrafficShapingCustomPerformanceClassesResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'trafficShaping', 'customPerformanceClasses'],
        summary: 'List all custom performance classes for an MX network',
        description: 'List all custom performance classes for an MX network',
        operationId: 'getNetworkApplianceTrafficShapingCustomPerformanceClasses',
        security: [{ oauth2: ['sdwan:config:read'] }],
      },
    },
  )
  .post(
    '/networks/:networkId/appliance/trafficShaping/customPerformanceClasses',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.createNetworkApplianceTrafficShapingCustomPerformanceClassParams,
      body: NetworksModel.createNetworkApplianceTrafficShapingCustomPerformanceClassBody,
      response: {
        201: NetworksModel.createNetworkApplianceTrafficShapingCustomPerformanceClassResponse201,
      },
      detail: {
        tags: ['appliance', 'configure', 'trafficShaping', 'customPerformanceClasses'],
        summary: 'Add a custom performance class for an MX network',
        description: 'Add a custom performance class for an MX network',
        operationId: 'createNetworkApplianceTrafficShapingCustomPerformanceClass',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .get(
    '/networks/:networkId/appliance/trafficShaping/customPerformanceClasses/:customPerformanceClassId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.getNetworkApplianceTrafficShapingCustomPerformanceClassParams,
      response: {
        200: NetworksModel.getNetworkApplianceTrafficShapingCustomPerformanceClassResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'trafficShaping', 'customPerformanceClasses'],
        summary: 'Return a custom performance class for an MX network',
        description: 'Return a custom performance class for an MX network',
        operationId: 'getNetworkApplianceTrafficShapingCustomPerformanceClass',
        security: [{ oauth2: ['sdwan:config:read'] }],
      },
    },
  )
  .put(
    '/networks/:networkId/appliance/trafficShaping/customPerformanceClasses/:customPerformanceClassId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkApplianceTrafficShapingCustomPerformanceClassParams,
      body: NetworksModel.updateNetworkApplianceTrafficShapingCustomPerformanceClassBody,
      response: {
        200: NetworksModel.updateNetworkApplianceTrafficShapingCustomPerformanceClassResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'trafficShaping', 'customPerformanceClasses'],
        summary: 'Update a custom performance class for an MX network',
        description: 'Update a custom performance class for an MX network',
        operationId: 'updateNetworkApplianceTrafficShapingCustomPerformanceClass',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .delete(
    '/networks/:networkId/appliance/trafficShaping/customPerformanceClasses/:customPerformanceClassId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.deleteNetworkApplianceTrafficShapingCustomPerformanceClassParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['appliance', 'configure', 'trafficShaping', 'customPerformanceClasses'],
        summary: 'Delete a custom performance class from an MX network',
        description: 'Delete a custom performance class from an MX network',
        operationId: 'deleteNetworkApplianceTrafficShapingCustomPerformanceClass',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .get('/networks/:networkId/appliance/trafficShaping/rules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceTrafficShapingRulesParams,
    response: { 200: NetworksModel.getNetworkApplianceTrafficShapingRulesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'trafficShaping', 'rules'],
      summary:
        'Display the traffic shaping settings rules for a Security Appliance or Secure Router network',
      description:
        'Display the traffic shaping settings rules for a Security Appliance or Secure Router network',
      operationId: 'getNetworkApplianceTrafficShapingRules',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/trafficShaping/rules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceTrafficShapingRulesParams,
    body: NetworksModel.updateNetworkApplianceTrafficShapingRulesBody,
    response: { 200: NetworksModel.updateNetworkApplianceTrafficShapingRulesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'trafficShaping', 'rules'],
      summary:
        'Update the traffic shaping settings rules for a Security Appliance or Secure Router network',
      description:
        'Update the traffic shaping settings rules for a Security Appliance or Secure Router network',
      operationId: 'updateNetworkApplianceTrafficShapingRules',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/trafficShaping/uplinkBandwidth', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceTrafficShapingUplinkBandwidthParams,
    response: { 200: NetworksModel.getNetworkApplianceTrafficShapingUplinkBandwidthResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'trafficShaping', 'uplinkBandwidth'],
      summary: 'Returns the uplink bandwidth limits for your MX network',
      description:
        "Returns the uplink bandwidth limits for your MX network. This may not reflect the affected device's hardware capabilities.  For more information on your device's hardware capabilities, please consult our MX Family Datasheet - [https://meraki.cisco.com/product-collateral/mx-family-datasheet/?file]",
      operationId: 'getNetworkApplianceTrafficShapingUplinkBandwidth',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/trafficShaping/uplinkBandwidth', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceTrafficShapingUplinkBandwidthParams,
    body: NetworksModel.updateNetworkApplianceTrafficShapingUplinkBandwidthBody,
    response: { 200: NetworksModel.updateNetworkApplianceTrafficShapingUplinkBandwidthResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'trafficShaping', 'uplinkBandwidth'],
      summary: 'Updates the uplink bandwidth settings for your MX network.',
      description: 'Updates the uplink bandwidth settings for your MX network.',
      operationId: 'updateNetworkApplianceTrafficShapingUplinkBandwidth',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/trafficShaping/uplinkSelection', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceTrafficShapingUplinkSelectionParams,
    response: { 200: NetworksModel.getNetworkApplianceTrafficShapingUplinkSelectionResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'trafficShaping', 'uplinkSelection'],
      summary: 'Show uplink selection settings for an MX network',
      description: 'Show uplink selection settings for an MX network',
      operationId: 'getNetworkApplianceTrafficShapingUplinkSelection',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/trafficShaping/uplinkSelection', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceTrafficShapingUplinkSelectionParams,
    body: NetworksModel.updateNetworkApplianceTrafficShapingUplinkSelectionBody,
    response: { 200: NetworksModel.updateNetworkApplianceTrafficShapingUplinkSelectionResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'trafficShaping', 'uplinkSelection'],
      summary: 'Update uplink selection settings for an MX network',
      description: 'Update uplink selection settings for an MX network',
      operationId: 'updateNetworkApplianceTrafficShapingUplinkSelection',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .put('/networks/:networkId/appliance/trafficShaping/vpnExclusions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceTrafficShapingVpnExclusionsParams,
    body: NetworksModel.updateNetworkApplianceTrafficShapingVpnExclusionsBody,
    response: { 200: NetworksModel.updateNetworkApplianceTrafficShapingVpnExclusionsResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'trafficShaping', 'vpnExclusions'],
      summary: 'Update VPN exclusion rules for an MX network.',
      description: 'Update VPN exclusion rules for an MX network.',
      operationId: 'updateNetworkApplianceTrafficShapingVpnExclusions',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .post('/networks/:networkId/appliance/umbrella/account/connect', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.connectNetworkApplianceUmbrellaAccountParams,
    body: NetworksModel.connectNetworkApplianceUmbrellaAccountBody,
    response: { 200: NetworksModel.connectNetworkApplianceUmbrellaAccountResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'umbrella', 'account'],
      summary: 'Connect a Cisco Umbrella account to this network',
      description: 'Connect a Cisco Umbrella account to this network',
      operationId: 'connectNetworkApplianceUmbrellaAccount',
    },
  })
  .post('/networks/:networkId/appliance/umbrella/account/disconnect', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.disconnectNetworkApplianceUmbrellaAccountParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['appliance', 'configure', 'umbrella', 'account'],
      summary: 'Disconnect Umbrella account from this network',
      description: 'Disconnect Umbrella account from this network',
      operationId: 'disconnectNetworkApplianceUmbrellaAccount',
    },
  })
  .put('/networks/:networkId/appliance/umbrella/domains/exclusions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.exclusionsNetworkApplianceUmbrellaDomainsParams,
    body: NetworksModel.exclusionsNetworkApplianceUmbrellaDomainsBody,
    response: { 200: NetworksModel.exclusionsNetworkApplianceUmbrellaDomainsResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'umbrella', 'domains'],
      summary:
        'Specify one or more domain names to be excluded from being routed to Cisco Umbrella.',
      description:
        'Specify one or more domain names to be excluded from being routed to Cisco Umbrella.',
      operationId: 'exclusionsNetworkApplianceUmbrellaDomains',
    },
  })
  .post('/networks/:networkId/appliance/umbrella/policies/add', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.addNetworkApplianceUmbrellaPoliciesParams,
    body: NetworksModel.addNetworkApplianceUmbrellaPoliciesBody,
    response: { 200: NetworksModel.addNetworkApplianceUmbrellaPoliciesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'umbrella', 'policies'],
      summary: 'Add one Cisco Umbrella DNS security policy to an MX network by policy ID',
      description:
        'Add one Cisco Umbrella DNS security policy to an MX network by policy ID. Idempotent — if the policy is already applied, the request succeeds and returns the current policy set unchanged.',
      operationId: 'addNetworkApplianceUmbrellaPolicies',
    },
  })
  .post('/networks/:networkId/appliance/umbrella/policies/remove', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.removeNetworkApplianceUmbrellaPoliciesParams,
    body: NetworksModel.removeNetworkApplianceUmbrellaPoliciesBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['appliance', 'configure', 'umbrella', 'policies'],
      summary: 'Remove one Cisco Umbrella DNS security policy from an MX network by policy ID',
      description:
        'Remove one Cisco Umbrella DNS security policy from an MX network by policy ID. Returns 204 No Content on success. Behavior when the policy is not currently applied depends on the Cisco Umbrella API response.',
      operationId: 'removeNetworkApplianceUmbrellaPolicies',
    },
  })
  .put('/networks/:networkId/appliance/umbrella/protection', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.protectionNetworkApplianceUmbrellaParams,
    body: NetworksModel.protectionNetworkApplianceUmbrellaBody,
    response: { 200: NetworksModel.protectionNetworkApplianceUmbrellaResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'umbrella'],
      summary: 'Enable or disable umbrella protection for an appliance network',
      description:
        "Enable or disable umbrella protection for an appliance network. When 'enabled' is false, 'umbrella.organization.id' and 'umbrella.origin.id' are null in the response.",
      operationId: 'protectionNetworkApplianceUmbrella',
    },
  })
  .put('/networks/:networkId/appliance/uplinks/nat', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceUplinksNatParams,
    body: NetworksModel.updateNetworkApplianceUplinksNatBody,
    response: { 200: NetworksModel.updateNetworkApplianceUplinksNatResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'uplinks', 'nat'],
      summary: 'Update uplink NAT settings of the specified network',
      description: 'Update uplink NAT settings of the specified network',
      operationId: 'updateNetworkApplianceUplinksNat',
    },
  })
  .get('/networks/:networkId/appliance/uplinks/usageHistory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceUplinksUsageHistoryParams,
    query: NetworksModel.getNetworkApplianceUplinksUsageHistoryQuery,
    response: { 200: NetworksModel.getNetworkApplianceUplinksUsageHistoryResponse200 },
    detail: {
      tags: ['appliance', 'monitor', 'uplinks', 'usageHistory'],
      summary: 'Get the sent and received bytes for each uplink of a network.',
      description: 'Get the sent and received bytes for each uplink of a network.',
      operationId: 'getNetworkApplianceUplinksUsageHistory',
      security: [{ oauth2: ['sdwan:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/appliance/vlans', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceVlansParams,
    response: { 200: NetworksModel.getNetworkApplianceVlansResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'vlans'],
      summary: 'List the VLANs for a Security Appliance network',
      description: 'List the VLANs for a Security Appliance network',
      operationId: 'getNetworkApplianceVlans',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .post('/networks/:networkId/appliance/vlans', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkApplianceVlanParams,
    body: NetworksModel.createNetworkApplianceVlanBody,
    response: { 201: NetworksModel.createNetworkApplianceVlanResponse201 },
    detail: {
      tags: ['appliance', 'configure', 'vlans'],
      summary: 'Add a VLAN',
      description: 'Add a VLAN',
      operationId: 'createNetworkApplianceVlan',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/vlans/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceVlansSettingsParams,
    response: { 200: NetworksModel.getNetworkApplianceVlansSettingsResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'vlans', 'settings'],
      summary: 'Returns the enabled status of VLANs for the network',
      description: 'Returns the enabled status of VLANs for the network',
      operationId: 'getNetworkApplianceVlansSettings',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/vlans/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceVlansSettingsParams,
    body: NetworksModel.updateNetworkApplianceVlansSettingsBody,
    response: { 200: NetworksModel.updateNetworkApplianceVlansSettingsResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'vlans', 'settings'],
      summary: 'Enable/Disable VLANs for the given network',
      description: 'Enable/Disable VLANs for the given network',
      operationId: 'updateNetworkApplianceVlansSettings',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/vlans/:vlanId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceVlanParams,
    response: { 200: NetworksModel.getNetworkApplianceVlanResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'vlans'],
      summary: 'Return a VLAN',
      description: 'Return a VLAN',
      operationId: 'getNetworkApplianceVlan',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/vlans/:vlanId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceVlanParams,
    body: NetworksModel.updateNetworkApplianceVlanBody,
    response: { 200: NetworksModel.updateNetworkApplianceVlanResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'vlans'],
      summary: 'Update a VLAN',
      description: 'Update a VLAN',
      operationId: 'updateNetworkApplianceVlan',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .delete('/networks/:networkId/appliance/vlans/:vlanId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkApplianceVlanParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['appliance', 'configure', 'vlans'],
      summary: 'Delete a VLAN from a network',
      description: 'Delete a VLAN from a network',
      operationId: 'deleteNetworkApplianceVlan',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/vpn/bgp', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceVpnBgpParams,
    response: { 200: NetworksModel.getNetworkApplianceVpnBgpResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'vpn', 'bgp'],
      summary: 'Return a Hub BGP Configuration',
      description: 'Return a Hub BGP Configuration',
      operationId: 'getNetworkApplianceVpnBgp',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/vpn/bgp', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceVpnBgpParams,
    body: NetworksModel.updateNetworkApplianceVpnBgpBody,
    response: { 200: NetworksModel.updateNetworkApplianceVpnBgpResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'vpn', 'bgp'],
      summary: 'Update a Hub BGP Configuration',
      description: 'Update a Hub BGP Configuration',
      operationId: 'updateNetworkApplianceVpnBgp',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/vpn/siteToSiteVpn', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceVpnSiteToSiteVpnParams,
    response: { 200: NetworksModel.getNetworkApplianceVpnSiteToSiteVpnResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'vpn', 'siteToSiteVpn'],
      summary: 'Return the site-to-site VPN settings of an MX network or configuration template.',
      description:
        'Return the site-to-site VPN settings of an MX network or configuration template.',
      operationId: 'getNetworkApplianceVpnSiteToSiteVpn',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/vpn/siteToSiteVpn', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceVpnSiteToSiteVpnParams,
    body: NetworksModel.updateNetworkApplianceVpnSiteToSiteVpnBody,
    response: { 200: NetworksModel.updateNetworkApplianceVpnSiteToSiteVpnResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'vpn', 'siteToSiteVpn'],
      summary:
        'Update the site-to-site VPN settings of an MX network or configuration template in NAT mode',
      description:
        'Update the site-to-site VPN settings of an MX network or configuration template in NAT mode. Unacknowledged warnings return 400 Bad Request with retry guidance in errors and the warnings in confirmations. Review the warnings returned in confirmations, then retry with confirmed: true to accept them. Fatal errors must be corrected before retrying.',
      operationId: 'updateNetworkApplianceVpnSiteToSiteVpn',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/appliance/warmSpare', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceWarmSpareParams,
    response: { 200: NetworksModel.getNetworkApplianceWarmSpareResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'warmSpare'],
      summary: 'Return MX warm spare settings',
      description: 'Return MX warm spare settings',
      operationId: 'getNetworkApplianceWarmSpare',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/appliance/warmSpare', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceWarmSpareParams,
    body: NetworksModel.updateNetworkApplianceWarmSpareBody,
    response: { 200: NetworksModel.updateNetworkApplianceWarmSpareResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'warmSpare'],
      summary: 'Update MX warm spare settings',
      description: 'Update MX warm spare settings',
      operationId: 'updateNetworkApplianceWarmSpare',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .post('/networks/:networkId/appliance/warmSpare/swap', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.swapNetworkApplianceWarmSpareParams,
    response: { 200: NetworksModel.swapNetworkApplianceWarmSpareResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'warmSpare'],
      summary: 'Swap MX primary and warm spare appliances',
      description: 'Swap MX primary and warm spare appliances',
      operationId: 'swapNetworkApplianceWarmSpare',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .post('/networks/:networkId/bind', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.bindNetworkParams,
    body: NetworksModel.bindNetworkBody,
    response: { 200: NetworksModel.bindNetworkResponse200 },
    detail: {
      tags: ['networks', 'configure'],
      summary: 'Bind a network to a template.',
      description: 'Bind a network to a template.',
      operationId: 'bindNetwork',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/networks/:networkId/bluetoothClients', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkBluetoothClientsParams,
    query: NetworksModel.getNetworkBluetoothClientsQuery,
    response: { 200: NetworksModel.getNetworkBluetoothClientsResponse200 },
    detail: {
      tags: ['networks', 'monitor', 'bluetoothClients'],
      summary: 'List the Bluetooth clients seen by APs in this network',
      description: 'List the Bluetooth clients seen by APs in this network',
      operationId: 'getNetworkBluetoothClients',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/bluetoothClients/:bluetoothClientId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkBluetoothClientParams,
    query: NetworksModel.getNetworkBluetoothClientQuery,
    response: { 200: NetworksModel.getNetworkBluetoothClientResponse200 },
    detail: {
      tags: ['networks', 'monitor', 'bluetoothClients'],
      summary: 'Return a Bluetooth client',
      description:
        'Return a Bluetooth client. Bluetooth clients can be identified by their ID or their MAC.',
      operationId: 'getNetworkBluetoothClient',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/camera/qualityRetentionProfiles', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkCameraQualityRetentionProfilesParams,
    response: { 200: NetworksModel.getNetworkCameraQualityRetentionProfilesResponse200 },
    detail: {
      tags: ['camera', 'configure', 'qualityRetentionProfiles'],
      summary: 'List the quality retention profiles for this network',
      description: 'List the quality retention profiles for this network',
      operationId: 'getNetworkCameraQualityRetentionProfiles',
      security: [{ oauth2: ['camera:config:read'] }],
    },
  })
  .post('/networks/:networkId/camera/qualityRetentionProfiles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkCameraQualityRetentionProfileParams,
    body: NetworksModel.createNetworkCameraQualityRetentionProfileBody,
    response: { 201: NetworksModel.createNetworkCameraQualityRetentionProfileResponse201 },
    detail: {
      tags: ['camera', 'configure', 'qualityRetentionProfiles'],
      summary: 'Creates new quality retention profile for this network.',
      description: 'Creates new quality retention profile for this network.',
      operationId: 'createNetworkCameraQualityRetentionProfile',
      security: [{ oauth2: ['camera:config:write'] }],
    },
  })
  .get(
    '/networks/:networkId/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.getNetworkCameraQualityRetentionProfileParams,
      response: { 200: NetworksModel.getNetworkCameraQualityRetentionProfileResponse200 },
      detail: {
        tags: ['camera', 'configure', 'qualityRetentionProfiles'],
        summary: 'Retrieve a single quality retention profile',
        description: 'Retrieve a single quality retention profile',
        operationId: 'getNetworkCameraQualityRetentionProfile',
        security: [{ oauth2: ['camera:config:read'] }],
      },
    },
  )
  .put(
    '/networks/:networkId/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkCameraQualityRetentionProfileParams,
      body: NetworksModel.updateNetworkCameraQualityRetentionProfileBody,
      response: { 200: NetworksModel.updateNetworkCameraQualityRetentionProfileResponse200 },
      detail: {
        tags: ['camera', 'configure', 'qualityRetentionProfiles'],
        summary: 'Update an existing quality retention profile for this network.',
        description: 'Update an existing quality retention profile for this network.',
        operationId: 'updateNetworkCameraQualityRetentionProfile',
        security: [{ oauth2: ['camera:config:write'] }],
      },
    },
  )
  .delete(
    '/networks/:networkId/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.deleteNetworkCameraQualityRetentionProfileParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['camera', 'configure', 'qualityRetentionProfiles'],
        summary: 'Delete an existing quality retention profile for this network.',
        description: 'Delete an existing quality retention profile for this network.',
        operationId: 'deleteNetworkCameraQualityRetentionProfile',
        security: [{ oauth2: ['camera:config:write'] }],
      },
    },
  )
  .get('/networks/:networkId/camera/schedules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkCameraSchedulesParams,
    response: { 200: NetworksModel.getNetworkCameraSchedulesResponse200 },
    detail: {
      tags: ['camera', 'configure', 'schedules'],
      summary: 'Returns a list of all camera recording schedules.',
      description: 'Returns a list of all camera recording schedules.',
      operationId: 'getNetworkCameraSchedules',
      security: [{ oauth2: ['camera:config:read'] }],
    },
  })
  .get('/networks/:networkId/camera/wirelessProfiles', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkCameraWirelessProfilesParams,
    response: { 200: NetworksModel.getNetworkCameraWirelessProfilesResponse200 },
    detail: {
      tags: ['camera', 'configure', 'wirelessProfiles'],
      summary: 'List the camera wireless profiles for this network.',
      description: 'List the camera wireless profiles for this network.',
      operationId: 'getNetworkCameraWirelessProfiles',
      security: [{ oauth2: ['camera:config:read'] }],
    },
  })
  .post('/networks/:networkId/camera/wirelessProfiles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkCameraWirelessProfileParams,
    body: NetworksModel.createNetworkCameraWirelessProfileBody,
    response: { 200: NetworksModel.createNetworkCameraWirelessProfileResponse200 },
    detail: {
      tags: ['camera', 'configure', 'wirelessProfiles'],
      summary: 'Creates a new camera wireless profile for this network.',
      description: 'Creates a new camera wireless profile for this network.',
      operationId: 'createNetworkCameraWirelessProfile',
      security: [{ oauth2: ['camera:config:write'] }],
    },
  })
  .get('/networks/:networkId/camera/wirelessProfiles/:wirelessProfileId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkCameraWirelessProfileParams,
    response: { 200: NetworksModel.getNetworkCameraWirelessProfileResponse200 },
    detail: {
      tags: ['camera', 'configure', 'wirelessProfiles'],
      summary: 'Retrieve a single camera wireless profile.',
      description: 'Retrieve a single camera wireless profile.',
      operationId: 'getNetworkCameraWirelessProfile',
      security: [{ oauth2: ['camera:config:read'] }],
    },
  })
  .put(
    '/networks/:networkId/camera/wirelessProfiles/:wirelessProfileId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkCameraWirelessProfileParams,
      body: NetworksModel.updateNetworkCameraWirelessProfileBody,
      response: { 200: NetworksModel.updateNetworkCameraWirelessProfileResponse200 },
      detail: {
        tags: ['camera', 'configure', 'wirelessProfiles'],
        summary: 'Update an existing camera wireless profile in this network.',
        description: 'Update an existing camera wireless profile in this network.',
        operationId: 'updateNetworkCameraWirelessProfile',
        security: [{ oauth2: ['camera:config:write'] }],
      },
    },
  )
  .delete('/networks/:networkId/camera/wirelessProfiles/:wirelessProfileId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkCameraWirelessProfileParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['camera', 'configure', 'wirelessProfiles'],
      summary: 'Delete an existing camera wireless profile for this network.',
      description: 'Delete an existing camera wireless profile for this network.',
      operationId: 'deleteNetworkCameraWirelessProfile',
      security: [{ oauth2: ['camera:config:write'] }],
    },
  })
  .post('/networks/:networkId/campusGateway/clusters', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkCampusGatewayClusterParams,
    body: NetworksModel.createNetworkCampusGatewayClusterBody,
    response: { 201: NetworksModel.createNetworkCampusGatewayClusterResponse201 },
    detail: {
      tags: ['campusGateway', 'configure', 'clusters'],
      summary: 'Create a cluster and add campus gateways to it',
      description: 'Create a cluster and add campus gateways to it',
      operationId: 'createNetworkCampusGatewayCluster',
    },
  })
  .put('/networks/:networkId/campusGateway/clusters/:clusterId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkCampusGatewayClusterParams,
    body: NetworksModel.updateNetworkCampusGatewayClusterBody,
    response: { 200: NetworksModel.updateNetworkCampusGatewayClusterResponse200 },
    detail: {
      tags: ['campusGateway', 'configure', 'clusters'],
      summary: 'Update a cluster and add/remove campus gateways to/from it',
      description: 'Update a cluster and add/remove campus gateways to/from it',
      operationId: 'updateNetworkCampusGatewayCluster',
    },
  })
  .delete('/networks/:networkId/campusGateway/clusters/:clusterId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkCampusGatewayClusterParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['campusGateway', 'configure', 'clusters'],
      summary: 'Delete a cluster',
      description: 'Delete a cluster',
      operationId: 'deleteNetworkCampusGatewayCluster',
    },
  })
  .put('/networks/:networkId/campusGateway/ssids/:number/mdns', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkCampusGatewaySsidMdnsParams,
    body: NetworksModel.updateNetworkCampusGatewaySsidMdnsBody,
    response: { 200: NetworksModel.updateNetworkCampusGatewaySsidMdnsResponse200 },
    detail: {
      tags: ['campusGateway', 'configure', 'ssids', 'mdns'],
      summary: 'Update the mDNS gateway settings and rules for a SSID and cluster',
      description: 'Update the mDNS gateway settings and rules for a SSID and cluster',
      operationId: 'updateNetworkCampusGatewaySsidMdns',
    },
  })
  .get(
    '/networks/:networkId/cellularGateway/connectivityMonitoringDestinations',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.getNetworkCellularGatewayConnectivityMonitoringDestinationsParams,
      response: {
        200: NetworksModel.getNetworkCellularGatewayConnectivityMonitoringDestinationsResponse200,
      },
      detail: {
        tags: ['cellularGateway', 'configure', 'connectivityMonitoringDestinations'],
        summary: 'Return the connectivity testing destinations for an MG network',
        description: 'Return the connectivity testing destinations for an MG network',
        operationId: 'getNetworkCellularGatewayConnectivityMonitoringDestinations',
        security: [{ oauth2: ['sdwan:telemetry:read'] }],
      },
    },
  )
  .put(
    '/networks/:networkId/cellularGateway/connectivityMonitoringDestinations',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkCellularGatewayConnectivityMonitoringDestinationsParams,
      body: NetworksModel.updateNetworkCellularGatewayConnectivityMonitoringDestinationsBody,
      response: {
        200: NetworksModel.updateNetworkCellularGatewayConnectivityMonitoringDestinationsResponse200,
      },
      detail: {
        tags: ['cellularGateway', 'configure', 'connectivityMonitoringDestinations'],
        summary: 'Update the connectivity testing destinations for an MG network',
        description: 'Update the connectivity testing destinations for an MG network',
        operationId: 'updateNetworkCellularGatewayConnectivityMonitoringDestinations',
        security: [{ oauth2: ['sdwan:telemetry:write'] }],
      },
    },
  )
  .get('/networks/:networkId/cellularGateway/dhcp', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkCellularGatewayDhcpParams,
    response: { 200: NetworksModel.getNetworkCellularGatewayDhcpResponse200 },
    detail: {
      tags: ['cellularGateway', 'configure', 'dhcp'],
      summary: 'List common DHCP settings of MGs',
      description: 'List common DHCP settings of MGs',
      operationId: 'getNetworkCellularGatewayDhcp',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/cellularGateway/dhcp', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkCellularGatewayDhcpParams,
    body: NetworksModel.updateNetworkCellularGatewayDhcpBody,
    response: { 200: NetworksModel.updateNetworkCellularGatewayDhcpResponse200 },
    detail: {
      tags: ['cellularGateway', 'configure', 'dhcp'],
      summary: 'Update common DHCP settings of MGs',
      description: 'Update common DHCP settings of MGs',
      operationId: 'updateNetworkCellularGatewayDhcp',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/cellularGateway/subnetPool', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkCellularGatewaySubnetPoolParams,
    response: { 200: NetworksModel.getNetworkCellularGatewaySubnetPoolResponse200 },
    detail: {
      tags: ['cellularGateway', 'configure', 'subnetPool'],
      summary: 'Return the subnet pool and mask configured for MGs in the network.',
      description: 'Return the subnet pool and mask configured for MGs in the network.',
      operationId: 'getNetworkCellularGatewaySubnetPool',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/cellularGateway/subnetPool', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkCellularGatewaySubnetPoolParams,
    body: NetworksModel.updateNetworkCellularGatewaySubnetPoolBody,
    response: { 200: NetworksModel.updateNetworkCellularGatewaySubnetPoolResponse200 },
    detail: {
      tags: ['cellularGateway', 'configure', 'subnetPool'],
      summary: 'Update the subnet pool and mask configuration for MGs in the network.',
      description: 'Update the subnet pool and mask configuration for MGs in the network.',
      operationId: 'updateNetworkCellularGatewaySubnetPool',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/cellularGateway/uplink', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkCellularGatewayUplinkParams,
    response: { 200: NetworksModel.getNetworkCellularGatewayUplinkResponse200 },
    detail: {
      tags: ['cellularGateway', 'configure', 'uplink'],
      summary: 'Returns the uplink settings for your MG network.',
      description: 'Returns the uplink settings for your MG network.',
      operationId: 'getNetworkCellularGatewayUplink',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/cellularGateway/uplink', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkCellularGatewayUplinkParams,
    body: NetworksModel.updateNetworkCellularGatewayUplinkBody,
    response: { 200: NetworksModel.updateNetworkCellularGatewayUplinkResponse200 },
    detail: {
      tags: ['cellularGateway', 'configure', 'uplink'],
      summary: 'Updates the uplink settings for your MG network.',
      description: 'Updates the uplink settings for your MG network.',
      operationId: 'updateNetworkCellularGatewayUplink',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/clients', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkClientsParams,
    query: NetworksModel.getNetworkClientsQuery,
    response: { 200: NetworksModel.getNetworkClientsResponse200 },
    detail: {
      tags: ['networks', 'monitor', 'clients'],
      summary: 'List the clients that have used this network in the timespan',
      description:
        'List the clients that have used this network in the timespan. The data is updated at most once every five minutes.',
      operationId: 'getNetworkClients',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/clients/applicationUsage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkClientsApplicationUsageParams,
    query: NetworksModel.getNetworkClientsApplicationUsageQuery,
    response: { 200: NetworksModel.getNetworkClientsApplicationUsageResponse200 },
    detail: {
      tags: ['networks', 'monitor', 'clients', 'applicationUsage'],
      summary: 'Return the application usage data for clients',
      description:
        'Return the application usage data for clients. Usage data is in kilobytes. Clients can be identified by client keys or either the MACs or IPs depending on whether the network uses Track-by-IP.',
      operationId: 'getNetworkClientsApplicationUsage',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/clients/bandwidthUsageHistory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkClientsBandwidthUsageHistoryParams,
    query: NetworksModel.getNetworkClientsBandwidthUsageHistoryQuery,
    response: { 200: NetworksModel.getNetworkClientsBandwidthUsageHistoryResponse200 },
    detail: {
      tags: ['networks', 'monitor', 'clients', 'bandwidthUsageHistory'],
      summary:
        'Returns a timeseries of total traffic consumption rates for all clients on a network within a given timespan, in megabits per second.',
      description:
        'Returns a timeseries of total traffic consumption rates for all clients on a network within a given timespan, in megabits per second.',
      operationId: 'getNetworkClientsBandwidthUsageHistory',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/clients/overview', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkClientsOverviewParams,
    query: NetworksModel.getNetworkClientsOverviewQuery,
    response: { 200: NetworksModel.getNetworkClientsOverviewResponse200 },
    detail: {
      tags: ['networks', 'monitor', 'clients', 'overview'],
      summary: 'Return overview statistics for network clients',
      description: 'Return overview statistics for network clients',
      operationId: 'getNetworkClientsOverview',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .post('/networks/:networkId/clients/provision', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.provisionNetworkClientsParams,
    body: NetworksModel.provisionNetworkClientsBody,
    response: { 201: NetworksModel.provisionNetworkClientsResponse201 },
    detail: {
      tags: ['networks', 'configure', 'clients'],
      summary: 'Provisions a client with a name and policy',
      description:
        'Provisions a client with a name and policy. Clients can be provisioned before they associate to the network.',
      operationId: 'provisionNetworkClients',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/networks/:networkId/clients/usageHistories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkClientsUsageHistoriesParams,
    query: NetworksModel.getNetworkClientsUsageHistoriesQuery,
    response: { 200: NetworksModel.getNetworkClientsUsageHistoriesResponse200 },
    detail: {
      tags: ['networks', 'monitor', 'clients', 'usageHistories'],
      summary: 'Return the usage histories for clients',
      description:
        'Return the usage histories for clients. Usage data is in kilobytes. Clients can be identified by client keys or either the MACs or IPs depending on whether the network uses Track-by-IP.',
      operationId: 'getNetworkClientsUsageHistories',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/clients/:clientId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkClientParams,
    response: { 200: NetworksModel.getNetworkClientResponse200 },
    detail: {
      tags: ['networks', 'monitor', 'clients'],
      summary: 'Return the client associated with the given identifier',
      description:
        'Return the client associated with the given identifier. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.',
      operationId: 'getNetworkClient',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/clients/:clientId/policy', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkClientPolicyParams,
    response: { 200: NetworksModel.getNetworkClientPolicyResponse200 },
    detail: {
      tags: ['networks', 'configure', 'clients', 'policy'],
      summary: 'Return the policy assigned to a client on the network',
      description:
        'Return the policy assigned to a client on the network. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.',
      operationId: 'getNetworkClientPolicy',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .put('/networks/:networkId/clients/:clientId/policy', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkClientPolicyParams,
    body: NetworksModel.updateNetworkClientPolicyBody,
    response: { 200: NetworksModel.updateNetworkClientPolicyResponse200 },
    detail: {
      tags: ['networks', 'configure', 'clients', 'policy'],
      summary: 'Update the policy assigned to a client on the network',
      description:
        'Update the policy assigned to a client on the network. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.',
      operationId: 'updateNetworkClientPolicy',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/networks/:networkId/clients/:clientId/splashAuthorizationStatus', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkClientSplashAuthorizationStatusParams,
    response: { 200: NetworksModel.getNetworkClientSplashAuthorizationStatusResponse200 },
    detail: {
      tags: ['networks', 'configure', 'clients', 'splashAuthorizationStatus'],
      summary:
        "Return the splash authorization for a client, for each SSID they've associated with through splash",
      description:
        "Return the splash authorization for a client, for each SSID they've associated with through splash. Only enabled SSIDs with Click-through splash enabled will be included. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.",
      operationId: 'getNetworkClientSplashAuthorizationStatus',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .put(
    '/networks/:networkId/clients/:clientId/splashAuthorizationStatus',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkClientSplashAuthorizationStatusParams,
      body: NetworksModel.updateNetworkClientSplashAuthorizationStatusBody,
      response: { 200: NetworksModel.updateNetworkClientSplashAuthorizationStatusResponse200 },
      detail: {
        tags: ['networks', 'configure', 'clients', 'splashAuthorizationStatus'],
        summary: "Update a client's splash authorization",
        description:
          "Update a client's splash authorization. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.",
        operationId: 'updateNetworkClientSplashAuthorizationStatus',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .get('/networks/:networkId/clients/:clientId/trafficHistory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkClientTrafficHistoryParams,
    query: NetworksModel.getNetworkClientTrafficHistoryQuery,
    response: { 200: NetworksModel.getNetworkClientTrafficHistoryResponse200 },
    detail: {
      tags: ['networks', 'monitor', 'clients', 'trafficHistory'],
      summary: "Return the client's network traffic data over time",
      description:
        "Return the client's network traffic data over time. Usage data is in kilobytes. This endpoint requires detailed traffic analysis to be enabled on the Network-wide > General page. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.",
      operationId: 'getNetworkClientTrafficHistory',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/clients/:clientId/usageHistory', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkClientUsageHistoryParams,
    response: { 200: NetworksModel.getNetworkClientUsageHistoryResponse200 },
    detail: {
      tags: ['networks', 'monitor', 'clients', 'usageHistory'],
      summary: "Return the client's daily usage history",
      description:
        "Return the client's daily usage history. Usage data is in kilobytes. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.",
      operationId: 'getNetworkClientUsageHistory',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/devices', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkDevicesParams,
    response: { 200: NetworksModel.getNetworkDevicesResponse200 },
    detail: {
      tags: ['networks', 'configure', 'devices'],
      summary: 'List the devices in a network',
      description: 'List the devices in a network',
      operationId: 'getNetworkDevices',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/networks/:networkId/devices/claim', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.claimNetworkDevicesParams,
    query: NetworksModel.claimNetworkDevicesQuery,
    body: NetworksModel.claimNetworkDevicesBody,
    response: { 200: NetworksModel.claimNetworkDevicesResponse200 },
    detail: {
      tags: ['networks', 'configure', 'devices'],
      summary:
        'Claim devices into a network. (Note: for recently claimed devices, it may take a few minutes for API requests against that device to succeed)',
      description:
        'Claim devices into a network. (Note: for recently claimed devices, it may take a few minutes for API requests against that device to succeed). This operation can be used up to ten times within a single five minute window.',
      operationId: 'claimNetworkDevices',
      security: [{ oauth2: ['dashboard:licensing:config:write'] }],
    },
  })
  .post('/networks/:networkId/devices/claim/vmx', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.vmxNetworkDevicesClaimParams,
    body: NetworksModel.vmxNetworkDevicesClaimBody,
    response: { 200: NetworksModel.vmxNetworkDevicesClaimResponse200 },
    detail: {
      tags: ['networks', 'configure', 'devices', 'claim'],
      summary: 'Claim a vMX into a network',
      description: 'Claim a vMX into a network',
      operationId: 'vmxNetworkDevicesClaim',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .post('/networks/:networkId/devices/remove', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.removeNetworkDevicesParams,
    body: NetworksModel.removeNetworkDevicesBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['networks', 'configure', 'devices'],
      summary: 'Remove a single device',
      description: 'Remove a single device',
      operationId: 'removeNetworkDevices',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .put('/networks/:networkId/devices/syslog/servers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkDevicesSyslogServersParams,
    body: NetworksModel.updateNetworkDevicesSyslogServersBody,
    response: { 200: NetworksModel.updateNetworkDevicesSyslogServersResponse200 },
    detail: {
      tags: ['networks', 'configure', 'devices', 'syslog', 'servers'],
      summary: 'Updates the syslog servers configuration for a network.',
      description: 'Updates the syslog servers configuration for a network.',
      operationId: 'updateNetworkDevicesSyslogServers',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/networks/:networkId/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkEventsParams,
    query: NetworksModel.getNetworkEventsQuery,
    response: { 200: NetworksModel.getNetworkEventsResponse200 },
    detail: {
      tags: ['networks', 'monitor', 'events'],
      summary: 'List the events for the network',
      description: 'List the events for the network',
      operationId: 'getNetworkEvents',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/events/eventTypes', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkEventsEventTypesParams,
    response: { 200: NetworksModel.getNetworkEventsEventTypesResponse200 },
    detail: {
      tags: ['networks', 'monitor', 'events', 'eventTypes'],
      summary: 'List the event type to human-readable description',
      description: 'List the event type to human-readable description',
      operationId: 'getNetworkEventsEventTypes',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/firmwareUpgrades', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkFirmwareUpgradesParams,
    response: { 200: NetworksModel.getNetworkFirmwareUpgradesResponse200 },
    detail: {
      tags: ['networks', 'configure', 'firmwareUpgrades'],
      summary: 'Get firmware upgrade information for a network',
      description: 'Get firmware upgrade information for a network',
      operationId: 'getNetworkFirmwareUpgrades',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .put('/networks/:networkId/firmwareUpgrades', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkFirmwareUpgradesParams,
    body: NetworksModel.updateNetworkFirmwareUpgradesBody,
    response: { 200: NetworksModel.updateNetworkFirmwareUpgradesResponse200 },
    detail: {
      tags: ['networks', 'configure', 'firmwareUpgrades'],
      summary: 'Update firmware upgrade information for a network',
      description: 'Update firmware upgrade information for a network',
      operationId: 'updateNetworkFirmwareUpgrades',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .post('/networks/:networkId/firmwareUpgrades/rollbacks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkFirmwareUpgradesRollbackParams,
    body: NetworksModel.createNetworkFirmwareUpgradesRollbackBody,
    response: { 200: NetworksModel.createNetworkFirmwareUpgradesRollbackResponse200 },
    detail: {
      tags: ['networks', 'configure', 'firmwareUpgrades', 'rollbacks'],
      summary: 'Rollback a Firmware Upgrade For A Network',
      description: 'Rollback a Firmware Upgrade For A Network',
      operationId: 'createNetworkFirmwareUpgradesRollback',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/networks/:networkId/firmwareUpgrades/staged/events', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkFirmwareUpgradesStagedEventsParams,
    response: { 200: NetworksModel.getNetworkFirmwareUpgradesStagedEventsResponse200 },
    detail: {
      tags: ['networks', 'configure', 'firmwareUpgrades', 'staged', 'events'],
      summary: 'Get the Staged Upgrade Event from a network',
      description: 'Get the Staged Upgrade Event from a network',
      operationId: 'getNetworkFirmwareUpgradesStagedEvents',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .put('/networks/:networkId/firmwareUpgrades/staged/events', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkFirmwareUpgradesStagedEventsParams,
    body: NetworksModel.updateNetworkFirmwareUpgradesStagedEventsBody,
    response: { 200: NetworksModel.updateNetworkFirmwareUpgradesStagedEventsResponse200 },
    detail: {
      tags: ['networks', 'configure', 'firmwareUpgrades', 'staged', 'events'],
      summary: 'Update the Staged Upgrade Event for a network',
      description: 'Update the Staged Upgrade Event for a network',
      operationId: 'updateNetworkFirmwareUpgradesStagedEvents',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .post('/networks/:networkId/firmwareUpgrades/staged/events', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkFirmwareUpgradesStagedEventParams,
    body: NetworksModel.createNetworkFirmwareUpgradesStagedEventBody,
    response: { 200: NetworksModel.createNetworkFirmwareUpgradesStagedEventResponse200 },
    detail: {
      tags: ['networks', 'configure', 'firmwareUpgrades', 'staged', 'events'],
      summary: 'Create a Staged Upgrade Event for a network',
      description: 'Create a Staged Upgrade Event for a network',
      operationId: 'createNetworkFirmwareUpgradesStagedEvent',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .post('/networks/:networkId/firmwareUpgrades/staged/events/defer', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deferNetworkFirmwareUpgradesStagedEventsParams,
    response: { 200: NetworksModel.deferNetworkFirmwareUpgradesStagedEventsResponse200 },
    detail: {
      tags: ['networks', 'configure', 'firmwareUpgrades', 'staged', 'events'],
      summary: 'Postpone by 1 week all pending staged upgrade stages for a network',
      description: 'Postpone by 1 week all pending staged upgrade stages for a network',
      operationId: 'deferNetworkFirmwareUpgradesStagedEvents',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .post('/networks/:networkId/firmwareUpgrades/staged/events/rollbacks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.rollbacksNetworkFirmwareUpgradesStagedEventsParams,
    body: NetworksModel.rollbacksNetworkFirmwareUpgradesStagedEventsBody,
    response: { 200: NetworksModel.rollbacksNetworkFirmwareUpgradesStagedEventsResponse200 },
    detail: {
      tags: ['networks', 'configure', 'firmwareUpgrades', 'staged', 'events'],
      summary: 'Rollback a Staged Upgrade Event for a network',
      description: 'Rollback a Staged Upgrade Event for a network',
      operationId: 'rollbacksNetworkFirmwareUpgradesStagedEvents',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/networks/:networkId/firmwareUpgrades/staged/groups', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkFirmwareUpgradesStagedGroupsParams,
    response: { 200: NetworksModel.getNetworkFirmwareUpgradesStagedGroupsResponse200 },
    detail: {
      tags: ['networks', 'configure', 'firmwareUpgrades', 'staged', 'groups'],
      summary: 'List of Staged Upgrade Groups in a network',
      description: 'List of Staged Upgrade Groups in a network',
      operationId: 'getNetworkFirmwareUpgradesStagedGroups',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/networks/:networkId/firmwareUpgrades/staged/groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkFirmwareUpgradesStagedGroupParams,
    body: NetworksModel.createNetworkFirmwareUpgradesStagedGroupBody,
    response: { 200: NetworksModel.createNetworkFirmwareUpgradesStagedGroupResponse200 },
    detail: {
      tags: ['networks', 'configure', 'firmwareUpgrades', 'staged', 'groups'],
      summary: 'Create a Staged Upgrade Group for a network',
      description: 'Create a Staged Upgrade Group for a network',
      operationId: 'createNetworkFirmwareUpgradesStagedGroup',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/networks/:networkId/firmwareUpgrades/staged/groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkFirmwareUpgradesStagedGroupParams,
    response: { 200: NetworksModel.getNetworkFirmwareUpgradesStagedGroupResponse200 },
    detail: {
      tags: ['networks', 'configure', 'firmwareUpgrades', 'staged', 'groups'],
      summary: 'Get a Staged Upgrade Group from a network',
      description: 'Get a Staged Upgrade Group from a network',
      operationId: 'getNetworkFirmwareUpgradesStagedGroup',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .put('/networks/:networkId/firmwareUpgrades/staged/groups/:groupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkFirmwareUpgradesStagedGroupParams,
    body: NetworksModel.updateNetworkFirmwareUpgradesStagedGroupBody,
    response: { 200: NetworksModel.updateNetworkFirmwareUpgradesStagedGroupResponse200 },
    detail: {
      tags: ['networks', 'configure', 'firmwareUpgrades', 'staged', 'groups'],
      summary: 'Update a Staged Upgrade Group for a network',
      description: 'Update a Staged Upgrade Group for a network',
      operationId: 'updateNetworkFirmwareUpgradesStagedGroup',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .delete('/networks/:networkId/firmwareUpgrades/staged/groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkFirmwareUpgradesStagedGroupParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['networks', 'configure', 'firmwareUpgrades', 'staged', 'groups'],
      summary: 'Delete a Staged Upgrade Group',
      description: 'Delete a Staged Upgrade Group',
      operationId: 'deleteNetworkFirmwareUpgradesStagedGroup',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/networks/:networkId/firmwareUpgrades/staged/stages', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkFirmwareUpgradesStagedStagesParams,
    response: { 200: NetworksModel.getNetworkFirmwareUpgradesStagedStagesResponse200 },
    detail: {
      tags: ['networks', 'configure', 'firmwareUpgrades', 'staged', 'stages'],
      summary: 'Order of Staged Upgrade Groups in a network',
      description: 'Order of Staged Upgrade Groups in a network',
      operationId: 'getNetworkFirmwareUpgradesStagedStages',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .put('/networks/:networkId/firmwareUpgrades/staged/stages', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkFirmwareUpgradesStagedStagesParams,
    body: NetworksModel.updateNetworkFirmwareUpgradesStagedStagesBody,
    response: { 200: NetworksModel.updateNetworkFirmwareUpgradesStagedStagesResponse200 },
    detail: {
      tags: ['networks', 'configure', 'firmwareUpgrades', 'staged', 'stages'],
      summary: 'Assign Staged Upgrade Group order in the sequence.',
      description: 'Assign Staged Upgrade Group order in the sequence.',
      operationId: 'updateNetworkFirmwareUpgradesStagedStages',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/networks/:networkId/floorPlans', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkFloorPlansParams,
    response: { 200: NetworksModel.getNetworkFloorPlansResponse200 },
    detail: {
      tags: ['networks', 'configure', 'floorPlans'],
      summary: 'List the floor plans that belong to your network',
      description: 'List the floor plans that belong to your network',
      operationId: 'getNetworkFloorPlans',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/networks/:networkId/floorPlans', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkFloorPlanParams,
    body: NetworksModel.createNetworkFloorPlanBody,
    response: { 201: NetworksModel.createNetworkFloorPlanResponse201 },
    detail: {
      tags: ['networks', 'configure', 'floorPlans'],
      summary: 'Upload a floor plan',
      description: 'Upload a floor plan',
      operationId: 'createNetworkFloorPlan',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .post('/networks/:networkId/floorPlans/autoLocate/jobs/batch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.batchNetworkFloorPlansAutoLocateJobsParams,
    body: NetworksModel.batchNetworkFloorPlansAutoLocateJobsBody,
    response: { 200: NetworksModel.batchNetworkFloorPlansAutoLocateJobsResponse200 },
    detail: {
      tags: ['networks', 'configure', 'floorPlans', 'autoLocate', 'jobs'],
      summary: 'Schedule auto locate jobs for one or more floor plans in a network',
      description: 'Schedule auto locate jobs for one or more floor plans in a network',
      operationId: 'batchNetworkFloorPlansAutoLocateJobs',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .post('/networks/:networkId/floorPlans/autoLocate/jobs/:jobId/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.cancelNetworkFloorPlansAutoLocateJobParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['networks', 'configure', 'floorPlans', 'autoLocate', 'jobs'],
      summary: 'Cancel a scheduled or running auto locate job',
      description: 'Cancel a scheduled or running auto locate job',
      operationId: 'cancelNetworkFloorPlansAutoLocateJob',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .post(
    '/networks/:networkId/floorPlans/autoLocate/jobs/:jobId/publish',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.publishNetworkFloorPlansAutoLocateJobParams,
      body: NetworksModel.publishNetworkFloorPlansAutoLocateJobBody,
      response: { 200: NetworksModel.publishNetworkFloorPlansAutoLocateJobResponse200 },
      detail: {
        tags: ['networks', 'configure', 'floorPlans', 'autoLocate', 'jobs'],
        summary:
          'Update the status of a finished auto locate job to be published, and update device locations',
        description:
          'Update the status of a finished auto locate job to be published, and update device locations',
        operationId: 'publishNetworkFloorPlansAutoLocateJob',
        security: [{ oauth2: ['wireless:config:write'] }],
      },
    },
  )
  .post(
    '/networks/:networkId/floorPlans/autoLocate/jobs/:jobId/recalculate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.recalculateNetworkFloorPlansAutoLocateJobParams,
      body: NetworksModel.recalculateNetworkFloorPlansAutoLocateJobBody,
      response: { 200: NetworksModel.recalculateNetworkFloorPlansAutoLocateJobResponse200 },
      detail: {
        tags: ['networks', 'configure', 'floorPlans', 'autoLocate', 'jobs'],
        summary: 'Trigger auto locate recalculation for a job, and optionally set anchors',
        description: 'Trigger auto locate recalculation for a job, and optionally set anchors',
        operationId: 'recalculateNetworkFloorPlansAutoLocateJob',
        security: [{ oauth2: ['wireless:config:write'] }],
      },
    },
  )
  .post('/networks/:networkId/floorPlans/devices/batchUpdate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.batchNetworkFloorPlansDevicesUpdateParams,
    body: NetworksModel.batchNetworkFloorPlansDevicesUpdateBody,
    response: { 200: NetworksModel.batchNetworkFloorPlansDevicesUpdateResponse200 },
    detail: {
      tags: ['networks', 'configure', 'floorPlans', 'devices'],
      summary: 'Update floorplan assignments for a batch of devices',
      description: 'Update floorplan assignments for a batch of devices',
      operationId: 'batchNetworkFloorPlansDevicesUpdate',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/networks/:networkId/floorPlans/:floorPlanId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkFloorPlanParams,
    response: { 200: NetworksModel.getNetworkFloorPlanResponse200 },
    detail: {
      tags: ['networks', 'configure', 'floorPlans'],
      summary: 'Find a floor plan by ID',
      description: 'Find a floor plan by ID',
      operationId: 'getNetworkFloorPlan',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .put('/networks/:networkId/floorPlans/:floorPlanId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkFloorPlanParams,
    body: NetworksModel.updateNetworkFloorPlanBody,
    response: { 200: NetworksModel.updateNetworkFloorPlanResponse200 },
    detail: {
      tags: ['networks', 'configure', 'floorPlans'],
      summary: "Update a floor plan's geolocation and other meta data",
      description: "Update a floor plan's geolocation and other meta data",
      operationId: 'updateNetworkFloorPlan',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .delete('/networks/:networkId/floorPlans/:floorPlanId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkFloorPlanParams,
    response: { 204: NetworksModel.deleteNetworkFloorPlanResponse204 },
    detail: {
      tags: ['networks', 'configure', 'floorPlans'],
      summary: 'Destroy a floor plan',
      description: 'Destroy a floor plan',
      operationId: 'deleteNetworkFloorPlan',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/networks/:networkId/groupPolicies', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkGroupPoliciesParams,
    response: { 200: NetworksModel.getNetworkGroupPoliciesResponse200 },
    detail: {
      tags: ['networks', 'configure', 'groupPolicies'],
      summary: 'List the group policies in a network',
      description: 'List the group policies in a network',
      operationId: 'getNetworkGroupPolicies',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/networks/:networkId/groupPolicies', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkGroupPolicyParams,
    body: NetworksModel.createNetworkGroupPolicyBody,
    response: { 201: NetworksModel.createNetworkGroupPolicyResponse201 },
    detail: {
      tags: ['networks', 'configure', 'groupPolicies'],
      summary: 'Create a group policy',
      description: 'Create a group policy',
      operationId: 'createNetworkGroupPolicy',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/networks/:networkId/groupPolicies/:groupPolicyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkGroupPolicyParams,
    response: { 200: NetworksModel.getNetworkGroupPolicyResponse200 },
    detail: {
      tags: ['networks', 'configure', 'groupPolicies'],
      summary: 'Display a group policy',
      description: 'Display a group policy',
      operationId: 'getNetworkGroupPolicy',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .put('/networks/:networkId/groupPolicies/:groupPolicyId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkGroupPolicyParams,
    body: NetworksModel.updateNetworkGroupPolicyBody,
    response: { 200: NetworksModel.updateNetworkGroupPolicyResponse200 },
    detail: {
      tags: ['networks', 'configure', 'groupPolicies'],
      summary: 'Update a group policy',
      description: 'Update a group policy',
      operationId: 'updateNetworkGroupPolicy',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .delete('/networks/:networkId/groupPolicies/:groupPolicyId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkGroupPolicyParams,
    query: NetworksModel.deleteNetworkGroupPolicyQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['networks', 'configure', 'groupPolicies'],
      summary: 'Delete a group policy',
      description: 'Delete a group policy',
      operationId: 'deleteNetworkGroupPolicy',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/networks/:networkId/health/alerts', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkHealthAlertsParams,
    response: { 200: NetworksModel.getNetworkHealthAlertsResponse200 },
    detail: {
      tags: ['networks', 'configure', 'health', 'alerts'],
      summary: 'Return all global alerts on this network',
      description: 'Return all global alerts on this network',
      operationId: 'getNetworkHealthAlerts',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get(
    '/networks/:networkId/insight/applications/:applicationId/healthByTime',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.getNetworkInsightApplicationHealthByTimeParams,
      query: NetworksModel.getNetworkInsightApplicationHealthByTimeQuery,
      response: { 200: NetworksModel.getNetworkInsightApplicationHealthByTimeResponse200 },
      detail: {
        tags: ['insight', 'monitor', 'applications', 'healthByTime'],
        summary: 'Get application health by time',
        description: 'Get application health by time',
        operationId: 'getNetworkInsightApplicationHealthByTime',
        security: [{ oauth2: ['sdwan:telemetry:read'] }],
      },
    },
  )
  .get('/networks/:networkId/merakiAuthUsers', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkMerakiAuthUsersParams,
    response: { 200: NetworksModel.getNetworkMerakiAuthUsersResponse200 },
    detail: {
      tags: ['networks', 'configure', 'merakiAuthUsers'],
      summary:
        'List the authorized users configured under Meraki Authentication for a network (splash guest or RADIUS users for a wireless network, or client VPN users for a MX network)',
      description:
        'List the authorized users configured under Meraki Authentication for a network (splash guest or RADIUS users for a wireless network, or client VPN users for a MX network)',
      operationId: 'getNetworkMerakiAuthUsers',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/networks/:networkId/merakiAuthUsers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkMerakiAuthUserParams,
    body: NetworksModel.createNetworkMerakiAuthUserBody,
    response: { 201: NetworksModel.createNetworkMerakiAuthUserResponse201 },
    detail: {
      tags: ['networks', 'configure', 'merakiAuthUsers'],
      summary:
        'Authorize a user configured with Meraki Authentication for a network (currently supports 802.1X, splash guest, and client VPN users, and currently, organizations have a 50,000 user cap)',
      description:
        'Authorize a user configured with Meraki Authentication for a network (currently supports 802.1X, splash guest, and client VPN users, and currently, organizations have a 50,000 user cap)',
      operationId: 'createNetworkMerakiAuthUser',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/networks/:networkId/merakiAuthUsers/:merakiAuthUserId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkMerakiAuthUserParams,
    response: { 200: NetworksModel.getNetworkMerakiAuthUserResponse200 },
    detail: {
      tags: ['networks', 'configure', 'merakiAuthUsers'],
      summary: 'Return the Meraki Auth splash guest, RADIUS, or client VPN user',
      description: 'Return the Meraki Auth splash guest, RADIUS, or client VPN user',
      operationId: 'getNetworkMerakiAuthUser',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .put('/networks/:networkId/merakiAuthUsers/:merakiAuthUserId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkMerakiAuthUserParams,
    body: NetworksModel.updateNetworkMerakiAuthUserBody,
    response: { 200: NetworksModel.updateNetworkMerakiAuthUserResponse200 },
    detail: {
      tags: ['networks', 'configure', 'merakiAuthUsers'],
      summary:
        'Update a user configured with Meraki Authentication (currently, 802.1X RADIUS, splash guest, and client VPN users can be updated)',
      description:
        'Update a user configured with Meraki Authentication (currently, 802.1X RADIUS, splash guest, and client VPN users can be updated)',
      operationId: 'updateNetworkMerakiAuthUser',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .delete('/networks/:networkId/merakiAuthUsers/:merakiAuthUserId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkMerakiAuthUserParams,
    query: NetworksModel.deleteNetworkMerakiAuthUserQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['networks', 'configure', 'merakiAuthUsers'],
      summary:
        'Delete an 802.1X RADIUS user, or deauthorize and optionally delete a splash guest or client VPN user.',
      description:
        'Delete an 802.1X RADIUS user, or deauthorize and optionally delete a splash guest or client VPN user.',
      operationId: 'deleteNetworkMerakiAuthUser',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/networks/:networkId/mqttBrokers', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkMqttBrokersParams,
    response: { 200: NetworksModel.getNetworkMqttBrokersResponse200 },
    detail: {
      tags: ['networks', 'configure', 'mqttBrokers'],
      summary: 'List the MQTT brokers for this network',
      description: 'List the MQTT brokers for this network',
      operationId: 'getNetworkMqttBrokers',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .post('/networks/:networkId/mqttBrokers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkMqttBrokerParams,
    body: NetworksModel.createNetworkMqttBrokerBody,
    response: { 201: NetworksModel.createNetworkMqttBrokerResponse201 },
    detail: {
      tags: ['networks', 'configure', 'mqttBrokers'],
      summary: 'Add an MQTT broker',
      description: 'Add an MQTT broker',
      operationId: 'createNetworkMqttBroker',
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
    },
  })
  .get('/networks/:networkId/mqttBrokers/:mqttBrokerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkMqttBrokerParams,
    response: { 200: NetworksModel.getNetworkMqttBrokerResponse200 },
    detail: {
      tags: ['networks', 'configure', 'mqttBrokers'],
      summary: 'Return an MQTT broker',
      description: 'Return an MQTT broker',
      operationId: 'getNetworkMqttBroker',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .put('/networks/:networkId/mqttBrokers/:mqttBrokerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkMqttBrokerParams,
    body: NetworksModel.updateNetworkMqttBrokerBody,
    response: { 200: NetworksModel.updateNetworkMqttBrokerResponse200 },
    detail: {
      tags: ['networks', 'configure', 'mqttBrokers'],
      summary: 'Update an MQTT broker',
      description: 'Update an MQTT broker',
      operationId: 'updateNetworkMqttBroker',
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
    },
  })
  .delete('/networks/:networkId/mqttBrokers/:mqttBrokerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkMqttBrokerParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['networks', 'configure', 'mqttBrokers'],
      summary: 'Delete an MQTT broker',
      description: 'Delete an MQTT broker',
      operationId: 'deleteNetworkMqttBroker',
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
    },
  })
  .get('/networks/:networkId/netflow', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkNetflowParams,
    response: { 200: NetworksModel.getNetworkNetflowResponse200 },
    detail: {
      tags: ['networks', 'configure', 'netflow'],
      summary: 'Return the NetFlow traffic reporting settings for a network',
      description: 'Return the NetFlow traffic reporting settings for a network',
      operationId: 'getNetworkNetflow',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .put('/networks/:networkId/netflow', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkNetflowParams,
    body: NetworksModel.updateNetworkNetflowBody,
    response: { 200: NetworksModel.updateNetworkNetflowResponse200 },
    detail: {
      tags: ['networks', 'configure', 'netflow'],
      summary: 'Update the NetFlow traffic reporting settings for a network',
      description: 'Update the NetFlow traffic reporting settings for a network',
      operationId: 'updateNetworkNetflow',
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
    },
  })
  .get('/networks/:networkId/networkHealth/channelUtilization', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkNetworkHealthChannelUtilizationParams,
    query: NetworksModel.getNetworkNetworkHealthChannelUtilizationQuery,
    response: { 200: NetworksModel.getNetworkNetworkHealthChannelUtilizationResponse200 },
    detail: {
      tags: ['networks', 'monitor', 'networkHealth', 'channelUtilization'],
      summary: 'Get the channel utilization over each radio for all APs in a network.',
      description: 'Get the channel utilization over each radio for all APs in a network.',
      operationId: 'getNetworkNetworkHealthChannelUtilization',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/pii/piiKeys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkPiiPiiKeysParams,
    query: NetworksModel.getNetworkPiiPiiKeysQuery,
    response: { 200: NetworksModel.getNetworkPiiPiiKeysResponse200 },
    detail: {
      tags: ['networks', 'configure', 'pii', 'piiKeys'],
      summary:
        'List the keys required to access Personally Identifiable Information (PII) for a given identifier',
      description:
        'List the keys required to access Personally Identifiable Information (PII) for a given identifier. Exactly one identifier will be accepted. If the organization contains org-wide Systems Manager users matching the key provided then there will be an entry with the key "0" containing the applicable keys.\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/piiKeys\n```',
      operationId: 'getNetworkPiiPiiKeys',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .get('/networks/:networkId/pii/requests', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkPiiRequestsParams,
    response: { 200: NetworksModel.getNetworkPiiRequestsResponse200 },
    detail: {
      tags: ['networks', 'configure', 'pii', 'requests'],
      summary: 'List the PII requests for this network or organization',
      description:
        'List the PII requests for this network or organization\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/requests\n```',
      operationId: 'getNetworkPiiRequests',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/networks/:networkId/pii/requests', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkPiiRequestParams,
    body: NetworksModel.createNetworkPiiRequestBody,
    response: { 201: NetworksModel.createNetworkPiiRequestResponse201 },
    detail: {
      tags: ['networks', 'configure', 'pii', 'requests'],
      summary: 'Submit a new delete or restrict processing PII request',
      description:
        'Submit a new delete or restrict processing PII request\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/requests\n```',
      operationId: 'createNetworkPiiRequest',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/networks/:networkId/pii/requests/:requestId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkPiiRequestParams,
    response: { 200: NetworksModel.getNetworkPiiRequestResponse200 },
    detail: {
      tags: ['networks', 'configure', 'pii', 'requests'],
      summary: 'Return a PII request',
      description:
        'Return a PII request\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/requests/{requestId}\n```',
      operationId: 'getNetworkPiiRequest',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .delete('/networks/:networkId/pii/requests/:requestId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkPiiRequestParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['networks', 'configure', 'pii', 'requests'],
      summary: 'Delete a restrict processing PII request',
      description:
        'Delete a restrict processing PII request\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/requests/{requestId}\n```',
      operationId: 'deleteNetworkPiiRequest',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/networks/:networkId/pii/smDevicesForKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkPiiSmDevicesForKeyParams,
    query: NetworksModel.getNetworkPiiSmDevicesForKeyQuery,
    response: { 200: NetworksModel.getNetworkPiiSmDevicesForKeyResponse200 },
    detail: {
      tags: ['networks', 'configure', 'pii', 'smDevicesForKey'],
      summary:
        'Given a piece of Personally Identifiable Information (PII), return the Systems Manager device ID(s) associated with that identifier',
      description:
        'Given a piece of Personally Identifiable Information (PII), return the Systems Manager device ID(s) associated with that identifier. These device IDs can be used with the Systems Manager API endpoints to retrieve device details. Exactly one identifier will be accepted.\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/smDevicesForKey\n```',
      operationId: 'getNetworkPiiSmDevicesForKey',
      security: [{ oauth2: ['sm:config:read'] }],
    },
  })
  .get('/networks/:networkId/pii/smOwnersForKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkPiiSmOwnersForKeyParams,
    query: NetworksModel.getNetworkPiiSmOwnersForKeyQuery,
    response: { 200: NetworksModel.getNetworkPiiSmOwnersForKeyResponse200 },
    detail: {
      tags: ['networks', 'configure', 'pii', 'smOwnersForKey'],
      summary:
        'Given a piece of Personally Identifiable Information (PII), return the Systems Manager owner ID(s) associated with that identifier',
      description:
        'Given a piece of Personally Identifiable Information (PII), return the Systems Manager owner ID(s) associated with that identifier. These owner IDs can be used with the Systems Manager API endpoints to retrieve owner details. Exactly one identifier will be accepted.\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/smOwnersForKey\n```',
      operationId: 'getNetworkPiiSmOwnersForKey',
      security: [{ oauth2: ['sm:config:read'] }],
    },
  })
  .get('/networks/:networkId/policies/byClient', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkPoliciesByClientParams,
    query: NetworksModel.getNetworkPoliciesByClientQuery,
    response: { 200: NetworksModel.getNetworkPoliciesByClientResponse200 },
    detail: {
      tags: ['networks', 'configure', 'policies', 'byClient'],
      summary: 'Get policies for all clients with policies',
      description: 'Get policies for all clients with policies',
      operationId: 'getNetworkPoliciesByClient',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .get('/networks/:networkId/sensor/alerts/current/overview/byMetric', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSensorAlertsCurrentOverviewByMetricParams,
    response: { 200: NetworksModel.getNetworkSensorAlertsCurrentOverviewByMetricResponse200 },
    detail: {
      tags: ['sensor', 'monitor', 'alerts', 'current', 'overview', 'byMetric'],
      summary: 'Return an overview of currently alerting sensors by metric',
      description: 'Return an overview of currently alerting sensors by metric',
      operationId: 'getNetworkSensorAlertsCurrentOverviewByMetric',
      security: [{ oauth2: ['sensor:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/sensor/alerts/overview/byMetric', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSensorAlertsOverviewByMetricParams,
    query: NetworksModel.getNetworkSensorAlertsOverviewByMetricQuery,
    response: { 200: NetworksModel.getNetworkSensorAlertsOverviewByMetricResponse200 },
    detail: {
      tags: ['sensor', 'monitor', 'alerts', 'overview', 'byMetric'],
      summary: 'Return an overview of alert occurrences over a timespan, by metric',
      description: 'Return an overview of alert occurrences over a timespan, by metric',
      operationId: 'getNetworkSensorAlertsOverviewByMetric',
      security: [{ oauth2: ['sensor:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/sensor/alerts/profiles', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSensorAlertsProfilesParams,
    response: { 200: NetworksModel.getNetworkSensorAlertsProfilesResponse200 },
    detail: {
      tags: ['sensor', 'configure', 'alerts', 'profiles'],
      summary: 'Lists all sensor alert profiles for a network.',
      description: 'Lists all sensor alert profiles for a network.',
      operationId: 'getNetworkSensorAlertsProfiles',
      security: [{ oauth2: ['sensor:telemetry:read'] }],
    },
  })
  .post('/networks/:networkId/sensor/alerts/profiles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkSensorAlertsProfileParams,
    body: NetworksModel.createNetworkSensorAlertsProfileBody,
    response: { 200: NetworksModel.createNetworkSensorAlertsProfileResponse200 },
    detail: {
      tags: ['sensor', 'configure', 'alerts', 'profiles'],
      summary: 'Creates a sensor alert profile for a network.',
      description: 'Creates a sensor alert profile for a network.',
      operationId: 'createNetworkSensorAlertsProfile',
      security: [{ oauth2: ['sensor:telemetry:write'] }],
    },
  })
  .get('/networks/:networkId/sensor/alerts/profiles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSensorAlertsProfileParams,
    response: { 200: NetworksModel.getNetworkSensorAlertsProfileResponse200 },
    detail: {
      tags: ['sensor', 'configure', 'alerts', 'profiles'],
      summary: 'Show details of a sensor alert profile for a network.',
      description: 'Show details of a sensor alert profile for a network.',
      operationId: 'getNetworkSensorAlertsProfile',
      security: [{ oauth2: ['sensor:telemetry:read'] }],
    },
  })
  .put('/networks/:networkId/sensor/alerts/profiles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSensorAlertsProfileParams,
    body: NetworksModel.updateNetworkSensorAlertsProfileBody,
    response: { 200: NetworksModel.updateNetworkSensorAlertsProfileResponse200 },
    detail: {
      tags: ['sensor', 'configure', 'alerts', 'profiles'],
      summary: 'Updates a sensor alert profile for a network.',
      description: 'Updates a sensor alert profile for a network.',
      operationId: 'updateNetworkSensorAlertsProfile',
      security: [{ oauth2: ['sensor:telemetry:write'] }],
    },
  })
  .delete('/networks/:networkId/sensor/alerts/profiles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkSensorAlertsProfileParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['sensor', 'configure', 'alerts', 'profiles'],
      summary: 'Deletes a sensor alert profile from a network.',
      description: 'Deletes a sensor alert profile from a network.',
      operationId: 'deleteNetworkSensorAlertsProfile',
      security: [{ oauth2: ['sensor:telemetry:write'] }],
    },
  })
  .get('/networks/:networkId/sensor/mqttBrokers', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSensorMqttBrokersParams,
    response: { 200: NetworksModel.getNetworkSensorMqttBrokersResponse200 },
    detail: {
      tags: ['sensor', 'configure', 'mqttBrokers'],
      summary: 'List the sensor settings of all MQTT brokers for this network',
      description:
        'List the sensor settings of all MQTT brokers for this network. To get the brokers themselves, use /networks/{networkId}/mqttBrokers.',
      operationId: 'getNetworkSensorMqttBrokers',
      security: [{ oauth2: ['sensor:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/sensor/mqttBrokers/:mqttBrokerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSensorMqttBrokerParams,
    response: { 200: NetworksModel.getNetworkSensorMqttBrokerResponse200 },
    detail: {
      tags: ['sensor', 'configure', 'mqttBrokers'],
      summary: 'Return the sensor settings of an MQTT broker',
      description:
        'Return the sensor settings of an MQTT broker. To get the broker itself, use /networks/{networkId}/mqttBrokers/{mqttBrokerId}.',
      operationId: 'getNetworkSensorMqttBroker',
      security: [{ oauth2: ['sensor:telemetry:read'] }],
    },
  })
  .put('/networks/:networkId/sensor/mqttBrokers/:mqttBrokerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSensorMqttBrokerParams,
    body: NetworksModel.updateNetworkSensorMqttBrokerBody,
    response: { 200: NetworksModel.updateNetworkSensorMqttBrokerResponse200 },
    detail: {
      tags: ['sensor', 'configure', 'mqttBrokers'],
      summary: 'Update the sensor settings of an MQTT broker',
      description:
        'Update the sensor settings of an MQTT broker. To update the broker itself, use /networks/{networkId}/mqttBrokers/{mqttBrokerId}.',
      operationId: 'updateNetworkSensorMqttBroker',
      security: [{ oauth2: ['sensor:telemetry:write'] }],
    },
  })
  .get('/networks/:networkId/sensor/relationships', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSensorRelationshipsParams,
    response: { 200: NetworksModel.getNetworkSensorRelationshipsResponse200 },
    detail: {
      tags: ['sensor', 'configure', 'relationships'],
      summary: 'List the sensor roles for devices in a given network',
      description: 'List the sensor roles for devices in a given network',
      operationId: 'getNetworkSensorRelationships',
      security: [{ oauth2: ['sensor:config:read'] }],
    },
  })
  .get('/networks/:networkId/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSettingsParams,
    response: { 200: NetworksModel.getNetworkSettingsResponse200 },
    detail: {
      tags: ['networks', 'configure', 'settings'],
      summary: 'Return the settings for a network',
      description: 'Return the settings for a network',
      operationId: 'getNetworkSettings',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .put('/networks/:networkId/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSettingsParams,
    body: NetworksModel.updateNetworkSettingsBody,
    response: { 200: NetworksModel.updateNetworkSettingsResponse200 },
    detail: {
      tags: ['networks', 'configure', 'settings'],
      summary: 'Update the settings for a network',
      description: 'Update the settings for a network',
      operationId: 'updateNetworkSettings',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .post('/networks/:networkId/sm/bypassActivationLockAttempts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkSmBypassActivationLockAttemptParams,
    body: NetworksModel.createNetworkSmBypassActivationLockAttemptBody,
    response: { 201: NetworksModel.createNetworkSmBypassActivationLockAttemptResponse201 },
    detail: {
      tags: ['sm', 'configure', 'bypassActivationLockAttempts'],
      summary: 'Bypass activation lock attempt',
      description: 'Bypass activation lock attempt',
      operationId: 'createNetworkSmBypassActivationLockAttempt',
      security: [{ oauth2: ['sm:config:write'] }],
    },
  })
  .get('/networks/:networkId/sm/bypassActivationLockAttempts/:attemptId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmBypassActivationLockAttemptParams,
    response: { 200: NetworksModel.getNetworkSmBypassActivationLockAttemptResponse200 },
    detail: {
      tags: ['sm', 'configure', 'bypassActivationLockAttempts'],
      summary: 'Bypass activation lock attempt status',
      description: 'Bypass activation lock attempt status',
      operationId: 'getNetworkSmBypassActivationLockAttempt',
      security: [{ oauth2: ['sm:config:read'] }],
    },
  })
  .get('/networks/:networkId/sm/devices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmDevicesParams,
    query: NetworksModel.getNetworkSmDevicesQuery,
    response: { 200: NetworksModel.getNetworkSmDevicesResponse200 },
    detail: {
      tags: ['sm', 'configure', 'devices'],
      summary:
        'List the devices enrolled in an SM network with various specified fields and filters',
      description:
        'List the devices enrolled in an SM network with various specified fields and filters',
      operationId: 'getNetworkSmDevices',
      security: [{ oauth2: ['sm:config:read'] }],
    },
  })
  .post('/networks/:networkId/sm/devices/checkin', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.checkinNetworkSmDevicesParams,
    body: NetworksModel.checkinNetworkSmDevicesBody,
    response: { 200: NetworksModel.checkinNetworkSmDevicesResponse200 },
    detail: {
      tags: ['sm', 'configure', 'devices'],
      summary: 'Force check-in a set of devices',
      description: 'Force check-in a set of devices',
      operationId: 'checkinNetworkSmDevices',
      security: [{ oauth2: ['sm:config:write'] }],
    },
  })
  .put('/networks/:networkId/sm/devices/fields', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSmDevicesFieldsParams,
    body: NetworksModel.updateNetworkSmDevicesFieldsBody,
    response: { 200: NetworksModel.updateNetworkSmDevicesFieldsResponse200 },
    detail: {
      tags: ['sm', 'configure', 'devices', 'fields'],
      summary: 'Modify the fields of a device',
      description: 'Modify the fields of a device',
      operationId: 'updateNetworkSmDevicesFields',
      security: [{ oauth2: ['sm:config:write'] }],
    },
  })
  .post('/networks/:networkId/sm/devices/lock', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.lockNetworkSmDevicesParams,
    body: NetworksModel.lockNetworkSmDevicesBody,
    response: { 200: NetworksModel.lockNetworkSmDevicesResponse200 },
    detail: {
      tags: ['sm', 'configure', 'devices'],
      summary: 'Lock a set of devices',
      description: 'Lock a set of devices',
      operationId: 'lockNetworkSmDevices',
      security: [{ oauth2: ['sm:config:write'] }],
    },
  })
  .post('/networks/:networkId/sm/devices/modifyTags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.modifyNetworkSmDevicesTagsParams,
    body: NetworksModel.modifyNetworkSmDevicesTagsBody,
    response: { 200: NetworksModel.modifyNetworkSmDevicesTagsResponse200 },
    detail: {
      tags: ['sm', 'configure', 'devices'],
      summary: 'Add, delete, or update the tags of a set of devices',
      description: 'Add, delete, or update the tags of a set of devices',
      operationId: 'modifyNetworkSmDevicesTags',
      security: [{ oauth2: ['sm:config:write'] }],
    },
  })
  .post('/networks/:networkId/sm/devices/move', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.moveNetworkSmDevicesParams,
    body: NetworksModel.moveNetworkSmDevicesBody,
    response: { 200: NetworksModel.moveNetworkSmDevicesResponse200 },
    detail: {
      tags: ['sm', 'configure', 'devices'],
      summary: 'Move a set of devices to a new network',
      description: 'Move a set of devices to a new network',
      operationId: 'moveNetworkSmDevices',
      security: [{ oauth2: ['sm:config:write'] }],
    },
  })
  .post('/networks/:networkId/sm/devices/reboot', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.rebootNetworkSmDevicesParams,
    body: NetworksModel.rebootNetworkSmDevicesBody,
    response: { 200: NetworksModel.rebootNetworkSmDevicesResponse200 },
    detail: {
      tags: ['sm', 'configure', 'devices'],
      summary: 'Reboot a set of endpoints',
      description: 'Reboot a set of endpoints',
      operationId: 'rebootNetworkSmDevices',
      security: [{ oauth2: ['sm:config:write'] }],
    },
  })
  .post('/networks/:networkId/sm/devices/shutdown', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.shutdownNetworkSmDevicesParams,
    body: NetworksModel.shutdownNetworkSmDevicesBody,
    response: { 200: NetworksModel.shutdownNetworkSmDevicesResponse200 },
    detail: {
      tags: ['sm', 'configure', 'devices'],
      summary: 'Shutdown a set of endpoints',
      description: 'Shutdown a set of endpoints',
      operationId: 'shutdownNetworkSmDevices',
      security: [{ oauth2: ['sm:config:write'] }],
    },
  })
  .post('/networks/:networkId/sm/devices/wipe', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.wipeNetworkSmDevicesParams,
    body: NetworksModel.wipeNetworkSmDevicesBody,
    response: { 200: NetworksModel.wipeNetworkSmDevicesResponse200 },
    detail: {
      tags: ['sm', 'configure', 'devices'],
      summary: 'Wipe a device',
      description: 'Wipe a device',
      operationId: 'wipeNetworkSmDevices',
      security: [{ oauth2: ['sm:config:write'] }],
    },
  })
  .get('/networks/:networkId/sm/devices/:deviceId/cellularUsageHistory', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmDeviceCellularUsageHistoryParams,
    response: { 200: NetworksModel.getNetworkSmDeviceCellularUsageHistoryResponse200 },
    detail: {
      tags: ['sm', 'monitor', 'devices', 'cellularUsageHistory'],
      summary: "Return the client's daily cellular data usage history",
      description:
        "Return the client's daily cellular data usage history. Usage data is in kilobytes.",
      operationId: 'getNetworkSmDeviceCellularUsageHistory',
      security: [{ oauth2: ['sm:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/sm/devices/:deviceId/certs', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmDeviceCertsParams,
    response: { 200: NetworksModel.getNetworkSmDeviceCertsResponse200 },
    detail: {
      tags: ['sm', 'configure', 'devices', 'certs'],
      summary: 'List the certs on a device',
      description: 'List the certs on a device',
      operationId: 'getNetworkSmDeviceCerts',
      security: [{ oauth2: ['sm:config:read'] }],
    },
  })
  .get('/networks/:networkId/sm/devices/:deviceId/connectivity', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmDeviceConnectivityParams,
    query: NetworksModel.getNetworkSmDeviceConnectivityQuery,
    response: { 200: NetworksModel.getNetworkSmDeviceConnectivityResponse200 },
    detail: {
      tags: ['sm', 'monitor', 'devices', 'connectivity'],
      summary:
        'Returns historical connectivity data (whether a device is regularly checking in to Dashboard).',
      description:
        'Returns historical connectivity data (whether a device is regularly checking in to Dashboard).',
      operationId: 'getNetworkSmDeviceConnectivity',
      security: [{ oauth2: ['sm:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/sm/devices/:deviceId/desktopLogs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmDeviceDesktopLogsParams,
    query: NetworksModel.getNetworkSmDeviceDesktopLogsQuery,
    response: { 200: NetworksModel.getNetworkSmDeviceDesktopLogsResponse200 },
    detail: {
      tags: ['sm', 'monitor', 'devices', 'desktopLogs'],
      summary:
        'Return historical records of various Systems Manager network connection details for desktop devices.',
      description:
        'Return historical records of various Systems Manager network connection details for desktop devices.',
      operationId: 'getNetworkSmDeviceDesktopLogs',
      security: [{ oauth2: ['sm:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/sm/devices/:deviceId/deviceCommandLogs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmDeviceDeviceCommandLogsParams,
    query: NetworksModel.getNetworkSmDeviceDeviceCommandLogsQuery,
    response: { 200: NetworksModel.getNetworkSmDeviceDeviceCommandLogsResponse200 },
    detail: {
      tags: ['sm', 'monitor', 'devices', 'deviceCommandLogs'],
      summary: 'Return historical records of commands sent to Systems Manager devices',
      description:
        'Return historical records of commands sent to Systems Manager devices. Note that this will include the name of the Dashboard user who initiated the command if it was generated by a Dashboard admin rather than the automatic behavior of the system; you may wish to filter this out of any reports.',
      operationId: 'getNetworkSmDeviceDeviceCommandLogs',
      security: [{ oauth2: ['sm:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/sm/devices/:deviceId/deviceProfiles', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmDeviceDeviceProfilesParams,
    response: { 200: NetworksModel.getNetworkSmDeviceDeviceProfilesResponse200 },
    detail: {
      tags: ['sm', 'configure', 'devices', 'deviceProfiles'],
      summary: 'Get the installed profiles associated with a device',
      description: 'Get the installed profiles associated with a device',
      operationId: 'getNetworkSmDeviceDeviceProfiles',
      security: [{ oauth2: ['sm:config:read'] }],
    },
  })
  .post('/networks/:networkId/sm/devices/:deviceId/installApps', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.installNetworkSmDeviceAppsParams,
    body: NetworksModel.installNetworkSmDeviceAppsBody,
    response: { 200: NetworksModel.installNetworkSmDeviceAppsResponse200 },
    detail: {
      tags: ['sm', 'configure', 'devices'],
      summary: 'Install applications on a device',
      description: 'Install applications on a device',
      operationId: 'installNetworkSmDeviceApps',
      security: [{ oauth2: ['sm:config:write'] }],
    },
  })
  .get('/networks/:networkId/sm/devices/:deviceId/networkAdapters', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmDeviceNetworkAdaptersParams,
    response: { 200: NetworksModel.getNetworkSmDeviceNetworkAdaptersResponse200 },
    detail: {
      tags: ['sm', 'configure', 'devices', 'networkAdapters'],
      summary: 'List the network adapters of a device',
      description: 'List the network adapters of a device',
      operationId: 'getNetworkSmDeviceNetworkAdapters',
      security: [{ oauth2: ['sm:config:read'] }],
    },
  })
  .get('/networks/:networkId/sm/devices/:deviceId/performanceHistory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmDevicePerformanceHistoryParams,
    query: NetworksModel.getNetworkSmDevicePerformanceHistoryQuery,
    response: { 200: NetworksModel.getNetworkSmDevicePerformanceHistoryResponse200 },
    detail: {
      tags: ['sm', 'monitor', 'devices', 'performanceHistory'],
      summary:
        'Return historical records of various Systems Manager client metrics for desktop devices.',
      description:
        'Return historical records of various Systems Manager client metrics for desktop devices.',
      operationId: 'getNetworkSmDevicePerformanceHistory',
      security: [{ oauth2: ['sm:telemetry:read'] }],
    },
  })
  .post('/networks/:networkId/sm/devices/:deviceId/refreshDetails', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.refreshNetworkSmDeviceDetailsParams,
    response: { 200: NetworksModel.refreshNetworkSmDeviceDetailsResponse200 },
    detail: {
      tags: ['sm', 'configure', 'devices'],
      summary: 'Refresh the details of a device',
      description: 'Refresh the details of a device',
      operationId: 'refreshNetworkSmDeviceDetails',
      security: [{ oauth2: ['sm:config:write'] }],
    },
  })
  .get('/networks/:networkId/sm/devices/:deviceId/restrictions', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmDeviceRestrictionsParams,
    response: { 200: NetworksModel.getNetworkSmDeviceRestrictionsResponse200 },
    detail: {
      tags: ['sm', 'configure', 'devices', 'restrictions'],
      summary: 'List the restrictions on a device',
      description: 'List the restrictions on a device',
      operationId: 'getNetworkSmDeviceRestrictions',
      security: [{ oauth2: ['sm:config:read'] }],
    },
  })
  .get('/networks/:networkId/sm/devices/:deviceId/securityCenters', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmDeviceSecurityCentersParams,
    response: { 200: NetworksModel.getNetworkSmDeviceSecurityCentersResponse200 },
    detail: {
      tags: ['sm', 'configure', 'devices', 'securityCenters'],
      summary: 'List the security centers on a device',
      description: 'List the security centers on a device',
      operationId: 'getNetworkSmDeviceSecurityCenters',
      security: [{ oauth2: ['sm:config:read'] }],
    },
  })
  .get('/networks/:networkId/sm/devices/:deviceId/softwares', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmDeviceSoftwaresParams,
    response: { 200: NetworksModel.getNetworkSmDeviceSoftwaresResponse200 },
    detail: {
      tags: ['sm', 'configure', 'devices', 'softwares'],
      summary: 'Get a list of softwares associated with a device',
      description: 'Get a list of softwares associated with a device',
      operationId: 'getNetworkSmDeviceSoftwares',
      security: [{ oauth2: ['sm:config:read'] }],
    },
  })
  .post('/networks/:networkId/sm/devices/:deviceId/unenroll', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.unenrollNetworkSmDeviceParams,
    response: { 200: NetworksModel.unenrollNetworkSmDeviceResponse200 },
    detail: {
      tags: ['sm', 'configure', 'devices'],
      summary: 'Unenroll a device',
      description: 'Unenroll a device',
      operationId: 'unenrollNetworkSmDevice',
      security: [{ oauth2: ['sm:config:write'] }],
    },
  })
  .post('/networks/:networkId/sm/devices/:deviceId/uninstallApps', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.uninstallNetworkSmDeviceAppsParams,
    body: NetworksModel.uninstallNetworkSmDeviceAppsBody,
    response: { 200: NetworksModel.uninstallNetworkSmDeviceAppsResponse200 },
    detail: {
      tags: ['sm', 'configure', 'devices'],
      summary: 'Uninstall applications on a device',
      description: 'Uninstall applications on a device',
      operationId: 'uninstallNetworkSmDeviceApps',
      security: [{ oauth2: ['sm:config:write'] }],
    },
  })
  .get('/networks/:networkId/sm/devices/:deviceId/wlanLists', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmDeviceWlanListsParams,
    response: { 200: NetworksModel.getNetworkSmDeviceWlanListsResponse200 },
    detail: {
      tags: ['sm', 'configure', 'devices', 'wlanLists'],
      summary: 'List the saved SSID names on a device',
      description: 'List the saved SSID names on a device',
      operationId: 'getNetworkSmDeviceWlanLists',
      security: [{ oauth2: ['sm:config:read'] }],
    },
  })
  .get('/networks/:networkId/sm/profiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmProfilesParams,
    query: NetworksModel.getNetworkSmProfilesQuery,
    response: { 200: NetworksModel.getNetworkSmProfilesResponse200 },
    detail: {
      tags: ['sm', 'configure', 'profiles'],
      summary: 'List profiles in a network',
      description: 'List profiles in a network',
      operationId: 'getNetworkSmProfiles',
      security: [{ oauth2: ['sm:config:read'] }],
    },
  })
  .get('/networks/:networkId/sm/targetGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmTargetGroupsParams,
    query: NetworksModel.getNetworkSmTargetGroupsQuery,
    response: { 200: NetworksModel.getNetworkSmTargetGroupsResponse200 },
    detail: {
      tags: ['sm', 'configure', 'targetGroups'],
      summary: 'List the target groups in this network',
      description: 'List the target groups in this network',
      operationId: 'getNetworkSmTargetGroups',
      security: [{ oauth2: ['sm:config:read'] }],
    },
  })
  .post('/networks/:networkId/sm/targetGroups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkSmTargetGroupParams,
    body: NetworksModel.createNetworkSmTargetGroupBody,
    response: { 201: NetworksModel.createNetworkSmTargetGroupResponse201 },
    detail: {
      tags: ['sm', 'configure', 'targetGroups'],
      summary: 'Add a target group',
      description: 'Add a target group',
      operationId: 'createNetworkSmTargetGroup',
      security: [{ oauth2: ['sm:config:write'] }],
    },
  })
  .get('/networks/:networkId/sm/targetGroups/:targetGroupId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmTargetGroupParams,
    query: NetworksModel.getNetworkSmTargetGroupQuery,
    response: { 200: NetworksModel.getNetworkSmTargetGroupResponse200 },
    detail: {
      tags: ['sm', 'configure', 'targetGroups'],
      summary: 'Return a target group',
      description: 'Return a target group',
      operationId: 'getNetworkSmTargetGroup',
      security: [{ oauth2: ['sm:config:read'] }],
    },
  })
  .put('/networks/:networkId/sm/targetGroups/:targetGroupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSmTargetGroupParams,
    body: NetworksModel.updateNetworkSmTargetGroupBody,
    response: { 200: NetworksModel.updateNetworkSmTargetGroupResponse200 },
    detail: {
      tags: ['sm', 'configure', 'targetGroups'],
      summary: 'Update a target group',
      description: 'Update a target group',
      operationId: 'updateNetworkSmTargetGroup',
      security: [{ oauth2: ['sm:config:write'] }],
    },
  })
  .delete('/networks/:networkId/sm/targetGroups/:targetGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkSmTargetGroupParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['sm', 'configure', 'targetGroups'],
      summary: 'Delete a target group from a network',
      description: 'Delete a target group from a network',
      operationId: 'deleteNetworkSmTargetGroup',
      security: [{ oauth2: ['sm:config:write'] }],
    },
  })
  .get('/networks/:networkId/sm/trustedAccessConfigs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmTrustedAccessConfigsParams,
    query: NetworksModel.getNetworkSmTrustedAccessConfigsQuery,
    response: { 200: NetworksModel.getNetworkSmTrustedAccessConfigsResponse200 },
    detail: {
      tags: ['sm', 'configure', 'trustedAccessConfigs'],
      summary: 'List Trusted Access Configs',
      description: 'List Trusted Access Configs',
      operationId: 'getNetworkSmTrustedAccessConfigs',
      security: [{ oauth2: ['sm:config:read'] }],
    },
  })
  .get('/networks/:networkId/sm/userAccessDevices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmUserAccessDevicesParams,
    query: NetworksModel.getNetworkSmUserAccessDevicesQuery,
    response: { 200: NetworksModel.getNetworkSmUserAccessDevicesResponse200 },
    detail: {
      tags: ['sm', 'configure', 'userAccessDevices'],
      summary: 'List User Access Devices and its Trusted Access Connections',
      description: 'List User Access Devices and its Trusted Access Connections',
      operationId: 'getNetworkSmUserAccessDevices',
      security: [{ oauth2: ['sm:config:read'] }],
    },
  })
  .delete('/networks/:networkId/sm/userAccessDevices/:userAccessDeviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkSmUserAccessDeviceParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['sm', 'configure', 'userAccessDevices'],
      summary: 'Delete a User Access Device',
      description: 'Delete a User Access Device',
      operationId: 'deleteNetworkSmUserAccessDevice',
      security: [{ oauth2: ['sm:config:write'] }],
    },
  })
  .get('/networks/:networkId/sm/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmUsersParams,
    query: NetworksModel.getNetworkSmUsersQuery,
    response: { 200: NetworksModel.getNetworkSmUsersResponse200 },
    detail: {
      tags: ['sm', 'configure'],
      summary: 'List the owners in an SM network with various specified fields and filters',
      description: 'List the owners in an SM network with various specified fields and filters',
      operationId: 'getNetworkSmUsers',
      security: [{ oauth2: ['sm:config:read'] }],
    },
  })
  .get('/networks/:networkId/sm/users/:userId/deviceProfiles', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmUserDeviceProfilesParams,
    response: { 200: NetworksModel.getNetworkSmUserDeviceProfilesResponse200 },
    detail: {
      tags: ['sm', 'configure', 'deviceProfiles'],
      summary: 'Get the profiles associated with a user',
      description: 'Get the profiles associated with a user',
      operationId: 'getNetworkSmUserDeviceProfiles',
      security: [{ oauth2: ['sm:config:read'] }],
    },
  })
  .get('/networks/:networkId/sm/users/:userId/softwares', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmUserSoftwaresParams,
    response: { 200: NetworksModel.getNetworkSmUserSoftwaresResponse200 },
    detail: {
      tags: ['sm', 'configure', 'softwares'],
      summary: 'Get a list of softwares associated with a user',
      description: 'Get a list of softwares associated with a user',
      operationId: 'getNetworkSmUserSoftwares',
      security: [{ oauth2: ['sm:config:read'] }],
    },
  })
  .get('/networks/:networkId/snmp', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSnmpParams,
    response: { 200: NetworksModel.getNetworkSnmpResponse200 },
    detail: {
      tags: ['networks', 'configure', 'snmp'],
      summary: 'Return the SNMP settings for a network',
      description: 'Return the SNMP settings for a network',
      operationId: 'getNetworkSnmp',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .put('/networks/:networkId/snmp', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSnmpParams,
    body: NetworksModel.updateNetworkSnmpBody,
    response: { 200: NetworksModel.updateNetworkSnmpResponse200 },
    detail: {
      tags: ['networks', 'configure', 'snmp'],
      summary: 'Update the SNMP settings for a network',
      description: 'Update the SNMP settings for a network',
      operationId: 'updateNetworkSnmp',
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
    },
  })
  .get('/networks/:networkId/splashLoginAttempts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSplashLoginAttemptsParams,
    query: NetworksModel.getNetworkSplashLoginAttemptsQuery,
    response: { 200: NetworksModel.getNetworkSplashLoginAttemptsResponse200 },
    detail: {
      tags: ['networks', 'monitor', 'splashLoginAttempts'],
      summary: 'List the splash login attempts for a network',
      description: 'List the splash login attempts for a network',
      operationId: 'getNetworkSplashLoginAttempts',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .post('/networks/:networkId/split', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.splitNetworkParams,
    response: { 200: NetworksModel.splitNetworkResponse200 },
    detail: {
      tags: ['networks', 'configure'],
      summary: 'Split a combined network into individual networks for each type of device',
      description: 'Split a combined network into individual networks for each type of device',
      operationId: 'splitNetwork',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/networks/:networkId/switch/accessControlLists', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchAccessControlListsParams,
    response: { 200: NetworksModel.getNetworkSwitchAccessControlListsResponse200 },
    detail: {
      tags: ['switch', 'configure', 'accessControlLists'],
      summary: 'Return the access control lists for a MS network',
      description: 'Return the access control lists for a MS network',
      operationId: 'getNetworkSwitchAccessControlLists',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .put('/networks/:networkId/switch/accessControlLists', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSwitchAccessControlListsParams,
    body: NetworksModel.updateNetworkSwitchAccessControlListsBody,
    response: { 200: NetworksModel.updateNetworkSwitchAccessControlListsResponse200 },
    detail: {
      tags: ['switch', 'configure', 'accessControlLists'],
      summary: 'Update the access control lists for a MS network',
      description: 'Update the access control lists for a MS network',
      operationId: 'updateNetworkSwitchAccessControlLists',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/networks/:networkId/switch/accessPolicies', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchAccessPoliciesParams,
    response: { 200: NetworksModel.getNetworkSwitchAccessPoliciesResponse200 },
    detail: {
      tags: ['switch', 'configure', 'accessPolicies'],
      summary: 'List the access policies for a switch network',
      description:
        "List the access policies for a switch network. Only returns access policies with 'my RADIUS server' as authentication method",
      operationId: 'getNetworkSwitchAccessPolicies',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .post('/networks/:networkId/switch/accessPolicies', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkSwitchAccessPolicyParams,
    body: NetworksModel.createNetworkSwitchAccessPolicyBody,
    response: { 201: NetworksModel.createNetworkSwitchAccessPolicyResponse201 },
    detail: {
      tags: ['switch', 'configure', 'accessPolicies'],
      summary: 'Create an access policy for a switch network',
      description:
        'Create an access policy for a switch network. If you would like to enable Meraki Authentication, set radiusServers to empty array.',
      operationId: 'createNetworkSwitchAccessPolicy',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/networks/:networkId/switch/accessPolicies/:accessPolicyNumber', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchAccessPolicyParams,
    response: { 200: NetworksModel.getNetworkSwitchAccessPolicyResponse200 },
    detail: {
      tags: ['switch', 'configure', 'accessPolicies'],
      summary: 'Return a specific access policy for a switch network',
      description: 'Return a specific access policy for a switch network',
      operationId: 'getNetworkSwitchAccessPolicy',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .put('/networks/:networkId/switch/accessPolicies/:accessPolicyNumber', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSwitchAccessPolicyParams,
    body: NetworksModel.updateNetworkSwitchAccessPolicyBody,
    response: { 200: NetworksModel.updateNetworkSwitchAccessPolicyResponse200 },
    detail: {
      tags: ['switch', 'configure', 'accessPolicies'],
      summary: 'Update an access policy for a switch network',
      description:
        'Update an access policy for a switch network. If you would like to enable Meraki Authentication, set radiusServers to empty array.',
      operationId: 'updateNetworkSwitchAccessPolicy',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .delete('/networks/:networkId/switch/accessPolicies/:accessPolicyNumber', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkSwitchAccessPolicyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['switch', 'configure', 'accessPolicies'],
      summary: 'Delete an access policy for a switch network',
      description: 'Delete an access policy for a switch network',
      operationId: 'deleteNetworkSwitchAccessPolicy',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/networks/:networkId/switch/alternateManagementInterface', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchAlternateManagementInterfaceParams,
    response: { 200: NetworksModel.getNetworkSwitchAlternateManagementInterfaceResponse200 },
    detail: {
      tags: ['switch', 'configure', 'alternateManagementInterface'],
      summary: 'Return the switch alternate management interface for the network',
      description: 'Return the switch alternate management interface for the network',
      operationId: 'getNetworkSwitchAlternateManagementInterface',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .put('/networks/:networkId/switch/alternateManagementInterface', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSwitchAlternateManagementInterfaceParams,
    body: NetworksModel.updateNetworkSwitchAlternateManagementInterfaceBody,
    response: { 200: NetworksModel.updateNetworkSwitchAlternateManagementInterfaceResponse200 },
    detail: {
      tags: ['switch', 'configure', 'alternateManagementInterface'],
      summary: 'Update the switch alternate management interface for the network',
      description: 'Update the switch alternate management interface for the network',
      operationId: 'updateNetworkSwitchAlternateManagementInterface',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/networks/:networkId/switch/dhcp/v4/servers/seen', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchDhcpV4ServersSeenParams,
    query: NetworksModel.getNetworkSwitchDhcpV4ServersSeenQuery,
    response: { 200: NetworksModel.getNetworkSwitchDhcpV4ServersSeenResponse200 },
    detail: {
      tags: ['switch', 'configure', 'dhcp', 'v4', 'servers', 'seen'],
      summary:
        "Return the network's DHCPv4 servers seen within the selected timeframe (default 1 day)",
      description:
        "Return the network's DHCPv4 servers seen within the selected timeframe (default 1 day)",
      operationId: 'getNetworkSwitchDhcpV4ServersSeen',
      security: [{ oauth2: ['switch:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/switch/dhcpServerPolicy', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchDhcpServerPolicyParams,
    response: { 200: NetworksModel.getNetworkSwitchDhcpServerPolicyResponse200 },
    detail: {
      tags: ['switch', 'configure', 'dhcpServerPolicy'],
      summary: 'Return the DHCP server settings',
      description:
        'Return the DHCP server settings. Blocked/allowed servers are only applied when default policy is allow/block, respectively',
      operationId: 'getNetworkSwitchDhcpServerPolicy',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .put('/networks/:networkId/switch/dhcpServerPolicy', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSwitchDhcpServerPolicyParams,
    body: NetworksModel.updateNetworkSwitchDhcpServerPolicyBody,
    response: { 200: NetworksModel.updateNetworkSwitchDhcpServerPolicyResponse200 },
    detail: {
      tags: ['switch', 'configure', 'dhcpServerPolicy'],
      summary: 'Update the DHCP server settings',
      description:
        'Update the DHCP server settings. Blocked/allowed servers are only applied when default policy is allow/block, respectively',
      operationId: 'updateNetworkSwitchDhcpServerPolicy',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get(
    '/networks/:networkId/switch/dhcpServerPolicy/arpInspection/trustedServers',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.getNetworkSwitchDhcpServerPolicyArpInspectionTrustedServersParams,
      query: NetworksModel.getNetworkSwitchDhcpServerPolicyArpInspectionTrustedServersQuery,
      response: {
        200: NetworksModel.getNetworkSwitchDhcpServerPolicyArpInspectionTrustedServersResponse200,
      },
      detail: {
        tags: ['switch', 'configure', 'dhcpServerPolicy', 'arpInspection', 'trustedServers'],
        summary: 'Return the list of servers trusted by Dynamic ARP Inspection on this network',
        description:
          'Return the list of servers trusted by Dynamic ARP Inspection on this network. These are also known as allow listed snoop entries',
        operationId: 'getNetworkSwitchDhcpServerPolicyArpInspectionTrustedServers',
        security: [{ oauth2: ['switch:config:read'] }],
      },
    },
  )
  .post(
    '/networks/:networkId/switch/dhcpServerPolicy/arpInspection/trustedServers',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.createNetworkSwitchDhcpServerPolicyArpInspectionTrustedServerParams,
      body: NetworksModel.createNetworkSwitchDhcpServerPolicyArpInspectionTrustedServerBody,
      response: {
        201: NetworksModel.createNetworkSwitchDhcpServerPolicyArpInspectionTrustedServerResponse201,
      },
      detail: {
        tags: ['switch', 'configure', 'dhcpServerPolicy', 'arpInspection', 'trustedServers'],
        summary: 'Add a server to be trusted by Dynamic ARP Inspection on this network',
        description: 'Add a server to be trusted by Dynamic ARP Inspection on this network',
        operationId: 'createNetworkSwitchDhcpServerPolicyArpInspectionTrustedServer',
        security: [{ oauth2: ['switch:config:write'] }],
      },
    },
  )
  .put(
    '/networks/:networkId/switch/dhcpServerPolicy/arpInspection/trustedServers/:trustedServerId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkSwitchDhcpServerPolicyArpInspectionTrustedServerParams,
      body: NetworksModel.updateNetworkSwitchDhcpServerPolicyArpInspectionTrustedServerBody,
      response: {
        200: NetworksModel.updateNetworkSwitchDhcpServerPolicyArpInspectionTrustedServerResponse200,
      },
      detail: {
        tags: ['switch', 'configure', 'dhcpServerPolicy', 'arpInspection', 'trustedServers'],
        summary: 'Update a server that is trusted by Dynamic ARP Inspection on this network',
        description: 'Update a server that is trusted by Dynamic ARP Inspection on this network',
        operationId: 'updateNetworkSwitchDhcpServerPolicyArpInspectionTrustedServer',
        security: [{ oauth2: ['switch:config:write'] }],
      },
    },
  )
  .delete(
    '/networks/:networkId/switch/dhcpServerPolicy/arpInspection/trustedServers/:trustedServerId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.deleteNetworkSwitchDhcpServerPolicyArpInspectionTrustedServerParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['switch', 'configure', 'dhcpServerPolicy', 'arpInspection', 'trustedServers'],
        summary: 'Remove a server from being trusted by Dynamic ARP Inspection on this network',
        description: 'Remove a server from being trusted by Dynamic ARP Inspection on this network',
        operationId: 'deleteNetworkSwitchDhcpServerPolicyArpInspectionTrustedServer',
        security: [{ oauth2: ['switch:config:write'] }],
      },
    },
  )
  .get(
    '/networks/:networkId/switch/dhcpServerPolicy/arpInspection/warnings/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.getNetworkSwitchDhcpServerPolicyArpInspectionWarningsByDeviceParams,
      query: NetworksModel.getNetworkSwitchDhcpServerPolicyArpInspectionWarningsByDeviceQuery,
      response: {
        200: NetworksModel.getNetworkSwitchDhcpServerPolicyArpInspectionWarningsByDeviceResponse200,
      },
      detail: {
        tags: ['switch', 'configure', 'dhcpServerPolicy', 'arpInspection', 'warnings', 'byDevice'],
        summary: 'Return the devices that have a Dynamic ARP Inspection warning and their warnings',
        description:
          'Return the devices that have a Dynamic ARP Inspection warning and their warnings',
        operationId: 'getNetworkSwitchDhcpServerPolicyArpInspectionWarningsByDevice',
        security: [{ oauth2: ['switch:config:read'] }],
      },
    },
  )
  .get('/networks/:networkId/switch/dscpToCosMappings', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchDscpToCosMappingsParams,
    response: { 200: NetworksModel.getNetworkSwitchDscpToCosMappingsResponse200 },
    detail: {
      tags: ['switch', 'configure', 'dscpToCosMappings'],
      summary: 'Return the DSCP to CoS mappings',
      description: 'Return the DSCP to CoS mappings',
      operationId: 'getNetworkSwitchDscpToCosMappings',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .put('/networks/:networkId/switch/dscpToCosMappings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSwitchDscpToCosMappingsParams,
    body: NetworksModel.updateNetworkSwitchDscpToCosMappingsBody,
    response: { 200: NetworksModel.updateNetworkSwitchDscpToCosMappingsResponse200 },
    detail: {
      tags: ['switch', 'configure', 'dscpToCosMappings'],
      summary: 'Update the DSCP to CoS mappings',
      description: 'Update the DSCP to CoS mappings',
      operationId: 'updateNetworkSwitchDscpToCosMappings',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/networks/:networkId/switch/linkAggregations', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchLinkAggregationsParams,
    response: { 200: NetworksModel.getNetworkSwitchLinkAggregationsResponse200 },
    detail: {
      tags: ['switch', 'configure', 'linkAggregations'],
      summary: 'List link aggregation groups',
      description: 'List link aggregation groups',
      operationId: 'getNetworkSwitchLinkAggregations',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .post('/networks/:networkId/switch/linkAggregations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkSwitchLinkAggregationParams,
    body: NetworksModel.createNetworkSwitchLinkAggregationBody,
    response: { 201: NetworksModel.createNetworkSwitchLinkAggregationResponse201 },
    detail: {
      tags: ['switch', 'configure', 'linkAggregations'],
      summary: 'Create a link aggregation group',
      description: 'Create a link aggregation group',
      operationId: 'createNetworkSwitchLinkAggregation',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .put(
    '/networks/:networkId/switch/linkAggregations/:linkAggregationId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkSwitchLinkAggregationParams,
      body: NetworksModel.updateNetworkSwitchLinkAggregationBody,
      response: { 200: NetworksModel.updateNetworkSwitchLinkAggregationResponse200 },
      detail: {
        tags: ['switch', 'configure', 'linkAggregations'],
        summary: 'Update a link aggregation group',
        description: 'Update a link aggregation group',
        operationId: 'updateNetworkSwitchLinkAggregation',
        security: [{ oauth2: ['switch:config:write'] }],
      },
    },
  )
  .delete('/networks/:networkId/switch/linkAggregations/:linkAggregationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkSwitchLinkAggregationParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['switch', 'configure', 'linkAggregations'],
      summary: 'Split a link aggregation group into separate ports',
      description: 'Split a link aggregation group into separate ports',
      operationId: 'deleteNetworkSwitchLinkAggregation',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/networks/:networkId/switch/mtu', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchMtuParams,
    response: { 200: NetworksModel.getNetworkSwitchMtuResponse200 },
    detail: {
      tags: ['switch', 'configure', 'mtu'],
      summary: 'Return the MTU configuration',
      description: 'Return the MTU configuration',
      operationId: 'getNetworkSwitchMtu',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .put('/networks/:networkId/switch/mtu', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSwitchMtuParams,
    body: NetworksModel.updateNetworkSwitchMtuBody,
    response: { 200: NetworksModel.updateNetworkSwitchMtuResponse200 },
    detail: {
      tags: ['switch', 'configure', 'mtu'],
      summary: 'Update the MTU configuration',
      description: 'Update the MTU configuration',
      operationId: 'updateNetworkSwitchMtu',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/networks/:networkId/switch/portSchedules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchPortSchedulesParams,
    response: { 200: NetworksModel.getNetworkSwitchPortSchedulesResponse200 },
    detail: {
      tags: ['switch', 'configure', 'portSchedules'],
      summary: 'List switch port schedules',
      description: 'List switch port schedules',
      operationId: 'getNetworkSwitchPortSchedules',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .post('/networks/:networkId/switch/portSchedules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkSwitchPortScheduleParams,
    body: NetworksModel.createNetworkSwitchPortScheduleBody,
    response: { 201: NetworksModel.createNetworkSwitchPortScheduleResponse201 },
    detail: {
      tags: ['switch', 'configure', 'portSchedules'],
      summary: 'Add a switch port schedule',
      description: 'Add a switch port schedule',
      operationId: 'createNetworkSwitchPortSchedule',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .put('/networks/:networkId/switch/portSchedules/:portScheduleId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSwitchPortScheduleParams,
    body: NetworksModel.updateNetworkSwitchPortScheduleBody,
    response: { 200: NetworksModel.updateNetworkSwitchPortScheduleResponse200 },
    detail: {
      tags: ['switch', 'configure', 'portSchedules'],
      summary: 'Update a switch port schedule',
      description: 'Update a switch port schedule',
      operationId: 'updateNetworkSwitchPortSchedule',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .delete('/networks/:networkId/switch/portSchedules/:portScheduleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkSwitchPortScheduleParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['switch', 'configure', 'portSchedules'],
      summary: 'Delete a switch port schedule',
      description: 'Delete a switch port schedule',
      operationId: 'deleteNetworkSwitchPortSchedule',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/networks/:networkId/switch/qosRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchQosRulesParams,
    response: { 200: NetworksModel.getNetworkSwitchQosRulesResponse200 },
    detail: {
      tags: ['switch', 'configure', 'qosRules'],
      summary: 'List quality of service rules',
      description: 'List quality of service rules',
      operationId: 'getNetworkSwitchQosRules',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .post('/networks/:networkId/switch/qosRules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkSwitchQosRuleParams,
    body: NetworksModel.createNetworkSwitchQosRuleBody,
    response: { 201: NetworksModel.createNetworkSwitchQosRuleResponse201 },
    detail: {
      tags: ['switch', 'configure', 'qosRules'],
      summary: 'Add a quality of service rule',
      description: 'Add a quality of service rule',
      operationId: 'createNetworkSwitchQosRule',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/networks/:networkId/switch/qosRules/order', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchQosRulesOrderParams,
    response: { 200: NetworksModel.getNetworkSwitchQosRulesOrderResponse200 },
    detail: {
      tags: ['switch', 'configure', 'qosRules', 'order'],
      summary:
        'Return the quality of service rule IDs by order in which they will be processed by the switch',
      description:
        'Return the quality of service rule IDs by order in which they will be processed by the switch',
      operationId: 'getNetworkSwitchQosRulesOrder',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .put('/networks/:networkId/switch/qosRules/order', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSwitchQosRulesOrderParams,
    body: NetworksModel.updateNetworkSwitchQosRulesOrderBody,
    response: { 200: NetworksModel.updateNetworkSwitchQosRulesOrderResponse200 },
    detail: {
      tags: ['switch', 'configure', 'qosRules', 'order'],
      summary: 'Update the order in which the rules should be processed by the switch',
      description: 'Update the order in which the rules should be processed by the switch',
      operationId: 'updateNetworkSwitchQosRulesOrder',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/networks/:networkId/switch/qosRules/:qosRuleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchQosRuleParams,
    response: { 200: NetworksModel.getNetworkSwitchQosRuleResponse200 },
    detail: {
      tags: ['switch', 'configure', 'qosRules'],
      summary: 'Return a quality of service rule',
      description: 'Return a quality of service rule',
      operationId: 'getNetworkSwitchQosRule',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .put('/networks/:networkId/switch/qosRules/:qosRuleId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSwitchQosRuleParams,
    body: NetworksModel.updateNetworkSwitchQosRuleBody,
    response: { 200: NetworksModel.updateNetworkSwitchQosRuleResponse200 },
    detail: {
      tags: ['switch', 'configure', 'qosRules'],
      summary: 'Update a quality of service rule',
      description: 'Update a quality of service rule',
      operationId: 'updateNetworkSwitchQosRule',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .delete('/networks/:networkId/switch/qosRules/:qosRuleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkSwitchQosRuleParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['switch', 'configure', 'qosRules'],
      summary: 'Delete a quality of service rule',
      description: 'Delete a quality of service rule',
      operationId: 'deleteNetworkSwitchQosRule',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/networks/:networkId/switch/routing/multicast', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchRoutingMulticastParams,
    response: { 200: NetworksModel.getNetworkSwitchRoutingMulticastResponse200 },
    detail: {
      tags: ['switch', 'configure', 'routing', 'multicast'],
      summary: 'Return multicast settings for a network',
      description: 'Return multicast settings for a network',
      operationId: 'getNetworkSwitchRoutingMulticast',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .put('/networks/:networkId/switch/routing/multicast', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSwitchRoutingMulticastParams,
    body: NetworksModel.updateNetworkSwitchRoutingMulticastBody,
    response: { 200: NetworksModel.updateNetworkSwitchRoutingMulticastResponse200 },
    detail: {
      tags: ['switch', 'configure', 'routing', 'multicast'],
      summary: 'Update multicast settings for a network',
      description: 'Update multicast settings for a network',
      operationId: 'updateNetworkSwitchRoutingMulticast',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/networks/:networkId/switch/routing/multicast/rendezvousPoints', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchRoutingMulticastRendezvousPointsParams,
    response: { 200: NetworksModel.getNetworkSwitchRoutingMulticastRendezvousPointsResponse200 },
    detail: {
      tags: ['switch', 'configure', 'routing', 'multicast', 'rendezvousPoints'],
      summary: 'List multicast rendezvous points',
      description: 'List multicast rendezvous points',
      operationId: 'getNetworkSwitchRoutingMulticastRendezvousPoints',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .post(
    '/networks/:networkId/switch/routing/multicast/rendezvousPoints',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.createNetworkSwitchRoutingMulticastRendezvousPointParams,
      body: NetworksModel.createNetworkSwitchRoutingMulticastRendezvousPointBody,
      response: {
        201: NetworksModel.createNetworkSwitchRoutingMulticastRendezvousPointResponse201,
      },
      detail: {
        tags: ['switch', 'configure', 'routing', 'multicast', 'rendezvousPoints'],
        summary: 'Create a multicast rendezvous point',
        description: 'Create a multicast rendezvous point',
        operationId: 'createNetworkSwitchRoutingMulticastRendezvousPoint',
        security: [{ oauth2: ['switch:config:write'] }],
      },
    },
  )
  .get(
    '/networks/:networkId/switch/routing/multicast/rendezvousPoints/:rendezvousPointId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.getNetworkSwitchRoutingMulticastRendezvousPointParams,
      response: { 200: NetworksModel.getNetworkSwitchRoutingMulticastRendezvousPointResponse200 },
      detail: {
        tags: ['switch', 'configure', 'routing', 'multicast', 'rendezvousPoints'],
        summary: 'Return a multicast rendezvous point',
        description: 'Return a multicast rendezvous point',
        operationId: 'getNetworkSwitchRoutingMulticastRendezvousPoint',
        security: [{ oauth2: ['switch:config:read'] }],
      },
    },
  )
  .put(
    '/networks/:networkId/switch/routing/multicast/rendezvousPoints/:rendezvousPointId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkSwitchRoutingMulticastRendezvousPointParams,
      body: NetworksModel.updateNetworkSwitchRoutingMulticastRendezvousPointBody,
      response: {
        200: NetworksModel.updateNetworkSwitchRoutingMulticastRendezvousPointResponse200,
      },
      detail: {
        tags: ['switch', 'configure', 'routing', 'multicast', 'rendezvousPoints'],
        summary: 'Update a multicast rendezvous point',
        description: 'Update a multicast rendezvous point',
        operationId: 'updateNetworkSwitchRoutingMulticastRendezvousPoint',
        security: [{ oauth2: ['switch:config:write'] }],
      },
    },
  )
  .delete(
    '/networks/:networkId/switch/routing/multicast/rendezvousPoints/:rendezvousPointId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.deleteNetworkSwitchRoutingMulticastRendezvousPointParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['switch', 'configure', 'routing', 'multicast', 'rendezvousPoints'],
        summary: 'Delete a multicast rendezvous point',
        description: 'Delete a multicast rendezvous point',
        operationId: 'deleteNetworkSwitchRoutingMulticastRendezvousPoint',
        security: [{ oauth2: ['switch:config:write'] }],
      },
    },
  )
  .get('/networks/:networkId/switch/routing/ospf', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchRoutingOspfParams,
    query: NetworksModel.getNetworkSwitchRoutingOspfQuery,
    response: { 200: NetworksModel.getNetworkSwitchRoutingOspfResponse200 },
    detail: {
      tags: ['switch', 'configure', 'routing', 'ospf'],
      summary: 'Return layer 3 OSPF routing configuration',
      description: 'Return layer 3 OSPF routing configuration',
      operationId: 'getNetworkSwitchRoutingOspf',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .put('/networks/:networkId/switch/routing/ospf', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSwitchRoutingOspfParams,
    query: NetworksModel.updateNetworkSwitchRoutingOspfQuery,
    body: NetworksModel.updateNetworkSwitchRoutingOspfBody,
    response: { 200: NetworksModel.updateNetworkSwitchRoutingOspfResponse200 },
    detail: {
      tags: ['switch', 'configure', 'routing', 'ospf'],
      summary: 'Update layer 3 OSPF routing configuration',
      description: 'Update layer 3 OSPF routing configuration',
      operationId: 'updateNetworkSwitchRoutingOspf',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/networks/:networkId/switch/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchSettingsParams,
    response: { 200: NetworksModel.getNetworkSwitchSettingsResponse200 },
    detail: {
      tags: ['switch', 'configure', 'settings'],
      summary: 'Returns the switch network settings',
      description: 'Returns the switch network settings',
      operationId: 'getNetworkSwitchSettings',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .put('/networks/:networkId/switch/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSwitchSettingsParams,
    body: NetworksModel.updateNetworkSwitchSettingsBody,
    response: { 200: NetworksModel.updateNetworkSwitchSettingsResponse200 },
    detail: {
      tags: ['switch', 'configure', 'settings'],
      summary: 'Update switch network settings',
      description: 'Update switch network settings',
      operationId: 'updateNetworkSwitchSettings',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/networks/:networkId/switch/stacks', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchStacksParams,
    response: { 200: NetworksModel.getNetworkSwitchStacksResponse200 },
    detail: {
      tags: ['switch', 'configure', 'stacks'],
      summary: 'List the switch stacks in a network',
      description: 'List the switch stacks in a network',
      operationId: 'getNetworkSwitchStacks',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .post('/networks/:networkId/switch/stacks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkSwitchStackParams,
    body: NetworksModel.createNetworkSwitchStackBody,
    response: { 200: NetworksModel.createNetworkSwitchStackResponse200 },
    detail: {
      tags: ['switch', 'configure', 'stacks'],
      summary: 'Create a switch stack',
      description: 'Create a switch stack',
      operationId: 'createNetworkSwitchStack',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/networks/:networkId/switch/stacks/:switchStackId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchStackParams,
    response: { 200: NetworksModel.getNetworkSwitchStackResponse200 },
    detail: {
      tags: ['switch', 'configure', 'stacks'],
      summary: 'Show a switch stack',
      description: 'Show a switch stack',
      operationId: 'getNetworkSwitchStack',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .put('/networks/:networkId/switch/stacks/:switchStackId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSwitchStackParams,
    body: NetworksModel.updateNetworkSwitchStackBody,
    response: { 200: NetworksModel.updateNetworkSwitchStackResponse200 },
    detail: {
      tags: ['switch', 'configure', 'stacks'],
      summary: 'Update a switch stack',
      description:
        "Update a switch stack. At least one of 'name' or 'members' must be provided. If 'members' is provided, it replaces the entire stack membership.",
      operationId: 'updateNetworkSwitchStack',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .delete('/networks/:networkId/switch/stacks/:switchStackId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkSwitchStackParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['switch', 'configure', 'stacks'],
      summary: 'Delete a stack',
      description: 'Delete a stack',
      operationId: 'deleteNetworkSwitchStack',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .post('/networks/:networkId/switch/stacks/:switchStackId/add', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.addNetworkSwitchStackParams,
    body: NetworksModel.addNetworkSwitchStackBody,
    response: { 200: NetworksModel.addNetworkSwitchStackResponse200 },
    detail: {
      tags: ['switch', 'configure', 'stacks'],
      summary: 'Add a switch to a stack',
      description: 'Add a switch to a stack',
      operationId: 'addNetworkSwitchStack',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .post('/networks/:networkId/switch/stacks/:switchStackId/remove', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.removeNetworkSwitchStackParams,
    body: NetworksModel.removeNetworkSwitchStackBody,
    response: { 200: NetworksModel.removeNetworkSwitchStackResponse200 },
    detail: {
      tags: ['switch', 'configure', 'stacks'],
      summary: 'Remove a switch from a stack',
      description: 'Remove a switch from a stack',
      operationId: 'removeNetworkSwitchStack',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.getNetworkSwitchStackRoutingInterfacesParams,
      query: NetworksModel.getNetworkSwitchStackRoutingInterfacesQuery,
      response: { 200: NetworksModel.getNetworkSwitchStackRoutingInterfacesResponse200 },
      detail: {
        tags: ['switch', 'configure', 'stacks', 'routing', 'interfaces'],
        summary: 'List layer 3 interfaces for a switch stack',
        description: 'List layer 3 interfaces for a switch stack',
        operationId: 'getNetworkSwitchStackRoutingInterfaces',
        security: [{ oauth2: ['switch:config:read'] }],
      },
    },
  )
  .post(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.createNetworkSwitchStackRoutingInterfaceParams,
      body: NetworksModel.createNetworkSwitchStackRoutingInterfaceBody,
      response: { 201: NetworksModel.createNetworkSwitchStackRoutingInterfaceResponse201 },
      detail: {
        tags: ['switch', 'configure', 'stacks', 'routing', 'interfaces'],
        summary: 'Create a layer 3 interface for a switch stack',
        description: 'Create a layer 3 interface for a switch stack',
        operationId: 'createNetworkSwitchStackRoutingInterface',
        security: [{ oauth2: ['switch:config:write'] }],
      },
    },
  )
  .get(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces/:interfaceId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.getNetworkSwitchStackRoutingInterfaceParams,
      response: { 200: NetworksModel.getNetworkSwitchStackRoutingInterfaceResponse200 },
      detail: {
        tags: ['switch', 'configure', 'stacks', 'routing', 'interfaces'],
        summary: 'Return a layer 3 interface from a switch stack',
        description: 'Return a layer 3 interface from a switch stack',
        operationId: 'getNetworkSwitchStackRoutingInterface',
        security: [{ oauth2: ['switch:config:read'] }],
      },
    },
  )
  .put(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces/:interfaceId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkSwitchStackRoutingInterfaceParams,
      body: NetworksModel.updateNetworkSwitchStackRoutingInterfaceBody,
      response: { 200: NetworksModel.updateNetworkSwitchStackRoutingInterfaceResponse200 },
      detail: {
        tags: ['switch', 'configure', 'stacks', 'routing', 'interfaces'],
        summary: 'Update a layer 3 interface for a switch stack',
        description: 'Update a layer 3 interface for a switch stack',
        operationId: 'updateNetworkSwitchStackRoutingInterface',
        security: [{ oauth2: ['switch:config:write'] }],
      },
    },
  )
  .delete(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces/:interfaceId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.deleteNetworkSwitchStackRoutingInterfaceParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['switch', 'configure', 'stacks', 'routing', 'interfaces'],
        summary: 'Delete a layer 3 interface from a switch stack',
        description: 'Delete a layer 3 interface from a switch stack',
        operationId: 'deleteNetworkSwitchStackRoutingInterface',
        security: [{ oauth2: ['switch:config:write'] }],
      },
    },
  )
  .get(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces/:interfaceId/dhcp',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.getNetworkSwitchStackRoutingInterfaceDhcpParams,
      response: { 200: NetworksModel.getNetworkSwitchStackRoutingInterfaceDhcpResponse200 },
      detail: {
        tags: ['switch', 'configure', 'stacks', 'routing', 'interfaces', 'dhcp'],
        summary: 'Return a layer 3 interface DHCP configuration for a switch stack',
        description: 'Return a layer 3 interface DHCP configuration for a switch stack',
        operationId: 'getNetworkSwitchStackRoutingInterfaceDhcp',
        security: [{ oauth2: ['switch:config:read'] }],
      },
    },
  )
  .put(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces/:interfaceId/dhcp',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkSwitchStackRoutingInterfaceDhcpParams,
      body: NetworksModel.updateNetworkSwitchStackRoutingInterfaceDhcpBody,
      response: { 200: NetworksModel.updateNetworkSwitchStackRoutingInterfaceDhcpResponse200 },
      detail: {
        tags: ['switch', 'configure', 'stacks', 'routing', 'interfaces', 'dhcp'],
        summary: 'Update a layer 3 interface DHCP configuration for a switch stack',
        description: 'Update a layer 3 interface DHCP configuration for a switch stack',
        operationId: 'updateNetworkSwitchStackRoutingInterfaceDhcp',
        security: [{ oauth2: ['switch:config:write'] }],
      },
    },
  )
  .get(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/staticRoutes',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.getNetworkSwitchStackRoutingStaticRoutesParams,
      response: { 200: NetworksModel.getNetworkSwitchStackRoutingStaticRoutesResponse200 },
      detail: {
        tags: ['switch', 'configure', 'stacks', 'routing', 'staticRoutes'],
        summary: 'List layer 3 static routes for a switch stack',
        description: 'List layer 3 static routes for a switch stack',
        operationId: 'getNetworkSwitchStackRoutingStaticRoutes',
        security: [{ oauth2: ['switch:config:read'] }],
      },
    },
  )
  .post(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/staticRoutes',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.createNetworkSwitchStackRoutingStaticRouteParams,
      body: NetworksModel.createNetworkSwitchStackRoutingStaticRouteBody,
      response: { 201: NetworksModel.createNetworkSwitchStackRoutingStaticRouteResponse201 },
      detail: {
        tags: ['switch', 'configure', 'stacks', 'routing', 'staticRoutes'],
        summary: 'Create a layer 3 static route for a switch stack',
        description: 'Create a layer 3 static route for a switch stack',
        operationId: 'createNetworkSwitchStackRoutingStaticRoute',
        security: [{ oauth2: ['switch:config:write'] }],
      },
    },
  )
  .get(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/staticRoutes/:staticRouteId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.getNetworkSwitchStackRoutingStaticRouteParams,
      response: { 200: NetworksModel.getNetworkSwitchStackRoutingStaticRouteResponse200 },
      detail: {
        tags: ['switch', 'configure', 'stacks', 'routing', 'staticRoutes'],
        summary: 'Return a layer 3 static route for a switch stack',
        description: 'Return a layer 3 static route for a switch stack',
        operationId: 'getNetworkSwitchStackRoutingStaticRoute',
        security: [{ oauth2: ['switch:config:read'] }],
      },
    },
  )
  .put(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/staticRoutes/:staticRouteId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkSwitchStackRoutingStaticRouteParams,
      body: NetworksModel.updateNetworkSwitchStackRoutingStaticRouteBody,
      response: { 200: NetworksModel.updateNetworkSwitchStackRoutingStaticRouteResponse200 },
      detail: {
        tags: ['switch', 'configure', 'stacks', 'routing', 'staticRoutes'],
        summary: 'Update a layer 3 static route for a switch stack',
        description: 'Update a layer 3 static route for a switch stack',
        operationId: 'updateNetworkSwitchStackRoutingStaticRoute',
        security: [{ oauth2: ['switch:config:write'] }],
      },
    },
  )
  .delete(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/staticRoutes/:staticRouteId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.deleteNetworkSwitchStackRoutingStaticRouteParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['switch', 'configure', 'stacks', 'routing', 'staticRoutes'],
        summary: 'Delete a layer 3 static route for a switch stack',
        description: 'Delete a layer 3 static route for a switch stack',
        operationId: 'deleteNetworkSwitchStackRoutingStaticRoute',
        security: [{ oauth2: ['switch:config:write'] }],
      },
    },
  )
  .get('/networks/:networkId/switch/stormControl', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchStormControlParams,
    response: { 200: NetworksModel.getNetworkSwitchStormControlResponse200 },
    detail: {
      tags: ['switch', 'configure', 'stormControl'],
      summary: 'Return the storm control configuration for a switch network',
      description: 'Return the storm control configuration for a switch network',
      operationId: 'getNetworkSwitchStormControl',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .put('/networks/:networkId/switch/stormControl', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSwitchStormControlParams,
    body: NetworksModel.updateNetworkSwitchStormControlBody,
    response: { 200: NetworksModel.updateNetworkSwitchStormControlResponse200 },
    detail: {
      tags: ['switch', 'configure', 'stormControl'],
      summary: 'Update the storm control configuration for a switch network',
      description: 'Update the storm control configuration for a switch network',
      operationId: 'updateNetworkSwitchStormControl',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/networks/:networkId/switch/stp', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchStpParams,
    response: { 200: NetworksModel.getNetworkSwitchStpResponse200 },
    detail: {
      tags: ['switch', 'configure', 'stp'],
      summary: 'Returns STP settings',
      description: 'Returns STP settings',
      operationId: 'getNetworkSwitchStp',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .put('/networks/:networkId/switch/stp', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSwitchStpParams,
    body: NetworksModel.updateNetworkSwitchStpBody,
    response: { 200: NetworksModel.updateNetworkSwitchStpResponse200 },
    detail: {
      tags: ['switch', 'configure', 'stp'],
      summary: 'Updates STP settings',
      description: 'Updates STP settings',
      operationId: 'updateNetworkSwitchStp',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/networks/:networkId/syslogServers', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSyslogServersParams,
    response: { 200: NetworksModel.getNetworkSyslogServersResponse200 },
    detail: {
      tags: ['networks', 'configure', 'syslogServers'],
      summary: 'List the syslog servers for a network',
      description:
        'List the syslog servers for a network. Use GET /organizations/{organizationId}/devices/syslog/servers/byNetwork instead.',
      operationId: 'getNetworkSyslogServers',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .put('/networks/:networkId/syslogServers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSyslogServersParams,
    body: NetworksModel.updateNetworkSyslogServersBody,
    response: { 200: NetworksModel.updateNetworkSyslogServersResponse200 },
    detail: {
      tags: ['networks', 'configure', 'syslogServers'],
      summary: 'Update the syslog servers for a network',
      description:
        'Update the syslog servers for a network. Use PUT /networks/{networkId}/devices/syslog/servers instead.',
      operationId: 'updateNetworkSyslogServers',
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
    },
  })
  .get('/networks/:networkId/topology/linkLayer', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkTopologyLinkLayerParams,
    response: { 200: NetworksModel.getNetworkTopologyLinkLayerResponse200 },
    detail: {
      tags: ['networks', 'monitor', 'topology', 'linkLayer'],
      summary:
        'List the LLDP and CDP information for all discovered devices and connections in a network',
      description:
        'List the LLDP and CDP information for all discovered devices and connections in a network. At least one MX or MS device must be in the network in order to build the topology.',
      operationId: 'getNetworkTopologyLinkLayer',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/traffic', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkTrafficParams,
    query: NetworksModel.getNetworkTrafficQuery,
    response: { 200: NetworksModel.getNetworkTrafficResponse200 },
    detail: {
      tags: ['networks', 'monitor', 'traffic'],
      summary: 'Return the traffic analysis data for this network',
      description:
        'Return the traffic analysis data for this network. Traffic analysis with hostname visibility must be enabled on the network.',
      operationId: 'getNetworkTraffic',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/trafficAnalysis', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkTrafficAnalysisParams,
    response: { 200: NetworksModel.getNetworkTrafficAnalysisResponse200 },
    detail: {
      tags: ['networks', 'configure', 'trafficAnalysis'],
      summary: 'Return the traffic analysis settings for a network',
      description: 'Return the traffic analysis settings for a network',
      operationId: 'getNetworkTrafficAnalysis',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/networks/:networkId/trafficAnalysis', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkTrafficAnalysisParams,
    body: NetworksModel.updateNetworkTrafficAnalysisBody,
    response: { 200: NetworksModel.updateNetworkTrafficAnalysisResponse200 },
    detail: {
      tags: ['networks', 'configure', 'trafficAnalysis'],
      summary: 'Update the traffic analysis settings for a network',
      description: 'Update the traffic analysis settings for a network',
      operationId: 'updateNetworkTrafficAnalysis',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/networks/:networkId/trafficShaping/applicationCategories', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkTrafficShapingApplicationCategoriesParams,
    response: { 200: NetworksModel.getNetworkTrafficShapingApplicationCategoriesResponse200 },
    detail: {
      tags: ['networks', 'configure', 'trafficShaping', 'applicationCategories'],
      summary: 'Returns the application categories for traffic shaping rules',
      description:
        'Returns the application categories for traffic shaping rules. Only applicable on networks with a security applicance.',
      operationId: 'getNetworkTrafficShapingApplicationCategories',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .get('/networks/:networkId/trafficShaping/dscpTaggingOptions', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkTrafficShapingDscpTaggingOptionsParams,
    response: { 200: NetworksModel.getNetworkTrafficShapingDscpTaggingOptionsResponse200 },
    detail: {
      tags: ['networks', 'configure', 'trafficShaping', 'dscpTaggingOptions'],
      summary: 'Returns the available DSCP tagging options for your traffic shaping rules.',
      description: 'Returns the available DSCP tagging options for your traffic shaping rules.',
      operationId: 'getNetworkTrafficShapingDscpTaggingOptions',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/networks/:networkId/unbind', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.unbindNetworkParams,
    body: NetworksModel.unbindNetworkBody,
    response: { 200: NetworksModel.unbindNetworkResponse200 },
    detail: {
      tags: ['networks', 'configure'],
      summary: 'Unbind a network from a template.',
      description: 'Unbind a network from a template.',
      operationId: 'unbindNetwork',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/networks/:networkId/vlanProfiles', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkVlanProfilesParams,
    response: { 200: NetworksModel.getNetworkVlanProfilesResponse200 },
    detail: {
      tags: ['networks', 'configure', 'vlanProfiles'],
      summary: 'List VLAN profiles for a network',
      description: 'List VLAN profiles for a network',
      operationId: 'getNetworkVlanProfiles',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/networks/:networkId/vlanProfiles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkVlanProfileParams,
    body: NetworksModel.createNetworkVlanProfileBody,
    response: { 200: NetworksModel.createNetworkVlanProfileResponse200 },
    detail: {
      tags: ['networks', 'configure', 'vlanProfiles'],
      summary: 'Create a VLAN profile for a network',
      description: 'Create a VLAN profile for a network',
      operationId: 'createNetworkVlanProfile',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/networks/:networkId/vlanProfiles/assignments/byDevice', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkVlanProfilesAssignmentsByDeviceParams,
    query: NetworksModel.getNetworkVlanProfilesAssignmentsByDeviceQuery,
    response: { 200: NetworksModel.getNetworkVlanProfilesAssignmentsByDeviceResponse200 },
    detail: {
      tags: ['networks', 'configure', 'vlanProfiles', 'assignments', 'byDevice'],
      summary: 'Get the assigned VLAN Profiles for devices in a network',
      description: 'Get the assigned VLAN Profiles for devices in a network',
      operationId: 'getNetworkVlanProfilesAssignmentsByDevice',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/networks/:networkId/vlanProfiles/assignments/reassign', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.reassignNetworkVlanProfilesAssignmentsParams,
    body: NetworksModel.reassignNetworkVlanProfilesAssignmentsBody,
    response: { 200: NetworksModel.reassignNetworkVlanProfilesAssignmentsResponse200 },
    detail: {
      tags: ['networks', 'configure', 'vlanProfiles', 'assignments'],
      summary: 'Update the assigned VLAN Profile for devices in a network',
      description: 'Update the assigned VLAN Profile for devices in a network',
      operationId: 'reassignNetworkVlanProfilesAssignments',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/networks/:networkId/vlanProfiles/:iname', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkVlanProfileParams,
    response: { 200: NetworksModel.getNetworkVlanProfileResponse200 },
    detail: {
      tags: ['networks', 'configure', 'vlanProfiles'],
      summary: 'Get an existing VLAN profile of a network',
      description: 'Get an existing VLAN profile of a network',
      operationId: 'getNetworkVlanProfile',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .put('/networks/:networkId/vlanProfiles/:iname', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkVlanProfileParams,
    body: NetworksModel.updateNetworkVlanProfileBody,
    response: { 200: NetworksModel.updateNetworkVlanProfileResponse200 },
    detail: {
      tags: ['networks', 'configure', 'vlanProfiles'],
      summary: 'Update an existing VLAN profile of a network',
      description: 'Update an existing VLAN profile of a network',
      operationId: 'updateNetworkVlanProfile',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .delete('/networks/:networkId/vlanProfiles/:iname', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkVlanProfileParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['networks', 'configure', 'vlanProfiles'],
      summary: 'Delete a VLAN profile of a network',
      description: 'Delete a VLAN profile of a network',
      operationId: 'deleteNetworkVlanProfile',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/networks/:networkId/webhooks/httpServers', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWebhooksHttpServersParams,
    response: { 200: NetworksModel.getNetworkWebhooksHttpServersResponse200 },
    detail: {
      tags: ['networks', 'configure', 'webhooks', 'httpServers'],
      summary: 'List the HTTP servers for a network',
      description: 'List the HTTP servers for a network',
      operationId: 'getNetworkWebhooksHttpServers',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .post('/networks/:networkId/webhooks/httpServers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkWebhooksHttpServerParams,
    body: NetworksModel.createNetworkWebhooksHttpServerBody,
    response: { 201: NetworksModel.createNetworkWebhooksHttpServerResponse201 },
    detail: {
      tags: ['networks', 'configure', 'webhooks', 'httpServers'],
      summary: 'Add an HTTP server to a network',
      description: 'Add an HTTP server to a network',
      operationId: 'createNetworkWebhooksHttpServer',
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
    },
  })
  .get('/networks/:networkId/webhooks/httpServers/:httpServerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWebhooksHttpServerParams,
    response: { 200: NetworksModel.getNetworkWebhooksHttpServerResponse200 },
    detail: {
      tags: ['networks', 'configure', 'webhooks', 'httpServers'],
      summary: 'Return an HTTP server for a network',
      description: 'Return an HTTP server for a network',
      operationId: 'getNetworkWebhooksHttpServer',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .put('/networks/:networkId/webhooks/httpServers/:httpServerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWebhooksHttpServerParams,
    body: NetworksModel.updateNetworkWebhooksHttpServerBody,
    response: { 200: NetworksModel.updateNetworkWebhooksHttpServerResponse200 },
    detail: {
      tags: ['networks', 'configure', 'webhooks', 'httpServers'],
      summary: 'Update an HTTP server',
      description: 'Update an HTTP server. To change a URL, create a new HTTP server.',
      operationId: 'updateNetworkWebhooksHttpServer',
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
    },
  })
  .delete('/networks/:networkId/webhooks/httpServers/:httpServerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkWebhooksHttpServerParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['networks', 'configure', 'webhooks', 'httpServers'],
      summary: 'Delete an HTTP server from a network',
      description: 'Delete an HTTP server from a network',
      operationId: 'deleteNetworkWebhooksHttpServer',
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
    },
  })
  .get('/networks/:networkId/webhooks/payloadTemplates', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWebhooksPayloadTemplatesParams,
    response: { 200: NetworksModel.getNetworkWebhooksPayloadTemplatesResponse200 },
    detail: {
      tags: ['networks', 'configure', 'webhooks', 'payloadTemplates'],
      summary: 'List the webhook payload templates for a network',
      description: 'List the webhook payload templates for a network',
      operationId: 'getNetworkWebhooksPayloadTemplates',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .post('/networks/:networkId/webhooks/payloadTemplates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkWebhooksPayloadTemplateParams,
    body: NetworksModel.createNetworkWebhooksPayloadTemplateBody,
    response: { 201: NetworksModel.createNetworkWebhooksPayloadTemplateResponse201 },
    detail: {
      tags: ['networks', 'configure', 'webhooks', 'payloadTemplates'],
      summary: 'Create a webhook payload template for a network',
      description: 'Create a webhook payload template for a network',
      operationId: 'createNetworkWebhooksPayloadTemplate',
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
    },
  })
  .get('/networks/:networkId/webhooks/payloadTemplates/:payloadTemplateId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWebhooksPayloadTemplateParams,
    response: { 200: NetworksModel.getNetworkWebhooksPayloadTemplateResponse200 },
    detail: {
      tags: ['networks', 'configure', 'webhooks', 'payloadTemplates'],
      summary: 'Get the webhook payload template for a network',
      description: 'Get the webhook payload template for a network',
      operationId: 'getNetworkWebhooksPayloadTemplate',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .put(
    '/networks/:networkId/webhooks/payloadTemplates/:payloadTemplateId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkWebhooksPayloadTemplateParams,
      body: NetworksModel.updateNetworkWebhooksPayloadTemplateBody,
      response: { 200: NetworksModel.updateNetworkWebhooksPayloadTemplateResponse200 },
      detail: {
        tags: ['networks', 'configure', 'webhooks', 'payloadTemplates'],
        summary: 'Update a webhook payload template for a network',
        description: 'Update a webhook payload template for a network',
        operationId: 'updateNetworkWebhooksPayloadTemplate',
        security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
      },
    },
  )
  .delete('/networks/:networkId/webhooks/payloadTemplates/:payloadTemplateId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkWebhooksPayloadTemplateParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['networks', 'configure', 'webhooks', 'payloadTemplates'],
      summary: 'Destroy a webhook payload template for a network',
      description:
        "Destroy a webhook payload template for a network. Does not work for included templates ('wpt_00001', 'wpt_00002', 'wpt_00003', 'wpt_00004', 'wpt_00005', 'wpt_00006', 'wpt_00007', 'wpt_00008' or 'wpt_00009')",
      operationId: 'deleteNetworkWebhooksPayloadTemplate',
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
    },
  })
  .post('/networks/:networkId/webhooks/webhookTests', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkWebhooksWebhookTestParams,
    body: NetworksModel.createNetworkWebhooksWebhookTestBody,
    response: { 201: NetworksModel.createNetworkWebhooksWebhookTestResponse201 },
    detail: {
      tags: ['networks', 'configure', 'webhooks', 'webhookTests'],
      summary: 'Send a test webhook for a network',
      description: 'Send a test webhook for a network',
      operationId: 'createNetworkWebhooksWebhookTest',
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
    },
  })
  .get('/networks/:networkId/webhooks/webhookTests/:webhookTestId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWebhooksWebhookTestParams,
    response: { 200: NetworksModel.getNetworkWebhooksWebhookTestResponse200 },
    detail: {
      tags: ['networks', 'configure', 'webhooks', 'webhookTests'],
      summary: 'Return the status of a webhook test for a network',
      description: 'Return the status of a webhook test for a network',
      operationId: 'getNetworkWebhooksWebhookTest',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/wireless/airMarshal', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessAirMarshalParams,
    query: NetworksModel.getNetworkWirelessAirMarshalQuery,
    response: { 200: NetworksModel.getNetworkWirelessAirMarshalResponse200 },
    detail: {
      tags: ['wireless', 'monitor', 'airMarshal'],
      summary: 'List Air Marshal scan results from a network',
      description: 'List Air Marshal scan results from a network',
      operationId: 'getNetworkWirelessAirMarshal',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .post('/networks/:networkId/wireless/airMarshal/rules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkWirelessAirMarshalRuleParams,
    body: NetworksModel.createNetworkWirelessAirMarshalRuleBody,
    response: { 201: NetworksModel.createNetworkWirelessAirMarshalRuleResponse201 },
    detail: {
      tags: ['wireless', 'configure', 'airMarshal', 'rules'],
      summary: 'Creates a new rule',
      description:
        'Creates a new rule. In an action batch, mutations execute in the submitted order and commit atomically; a failure rolls back every mutation and configuration update in that batch. Completed or failed batches cannot be executed again. Air Marshal settings updates may be included in the same batch. The created rule ID is returned in the action batch createdResources list. A later action in the same batch cannot reference that generated ID.',
      operationId: 'createNetworkWirelessAirMarshalRule',
    },
  })
  .put('/networks/:networkId/wireless/airMarshal/rules/:ruleId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWirelessAirMarshalRuleParams,
    body: NetworksModel.updateNetworkWirelessAirMarshalRuleBody,
    response: { 200: NetworksModel.updateNetworkWirelessAirMarshalRuleResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'airMarshal', 'rules'],
      summary: 'Update a rule',
      description:
        'Update a rule. In an action batch, mutations execute in the submitted order and commit atomically; a failure rolls back every mutation and configuration update in that batch. Completed or failed batches cannot be executed again. Air Marshal settings updates may be included in the same batch.',
      operationId: 'updateNetworkWirelessAirMarshalRule',
    },
  })
  .delete('/networks/:networkId/wireless/airMarshal/rules/:ruleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkWirelessAirMarshalRuleParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['wireless', 'configure', 'airMarshal', 'rules'],
      summary: 'Delete an Air Marshal rule',
      description:
        'Delete an Air Marshal rule. In an action batch, mutations execute in the submitted order and commit atomically; a failure rolls back every mutation and configuration update in that batch. Completed or failed batches cannot be executed again. Air Marshal settings updates may be included in the same batch.',
      operationId: 'deleteNetworkWirelessAirMarshalRule',
    },
  })
  .put('/networks/:networkId/wireless/airMarshal/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWirelessAirMarshalSettingsParams,
    body: NetworksModel.updateNetworkWirelessAirMarshalSettingsBody,
    response: { 200: NetworksModel.updateNetworkWirelessAirMarshalSettingsResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'airMarshal', 'settings'],
      summary: 'Updates Air Marshal settings',
      description:
        'Updates Air Marshal settings. Omitting an optional setting leaves its saved value unchanged.',
      operationId: 'updateNetworkWirelessAirMarshalSettings',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get('/networks/:networkId/wireless/alternateManagementInterface', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessAlternateManagementInterfaceParams,
    response: { 200: NetworksModel.getNetworkWirelessAlternateManagementInterfaceResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'alternateManagementInterface'],
      summary: 'Return alternate management interface and devices with IP assigned',
      description: 'Return alternate management interface and devices with IP assigned',
      operationId: 'getNetworkWirelessAlternateManagementInterface',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .put('/networks/:networkId/wireless/alternateManagementInterface', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWirelessAlternateManagementInterfaceParams,
    body: NetworksModel.updateNetworkWirelessAlternateManagementInterfaceBody,
    response: { 200: NetworksModel.updateNetworkWirelessAlternateManagementInterfaceResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'alternateManagementInterface'],
      summary: 'Update alternate management interface and device static IP',
      description: 'Update alternate management interface and device static IP',
      operationId: 'updateNetworkWirelessAlternateManagementInterface',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get('/networks/:networkId/wireless/billing', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessBillingParams,
    response: { 200: NetworksModel.getNetworkWirelessBillingResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'billing'],
      summary: 'Return the billing settings of this network',
      description: 'Return the billing settings of this network',
      operationId: 'getNetworkWirelessBilling',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .put('/networks/:networkId/wireless/billing', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWirelessBillingParams,
    body: NetworksModel.updateNetworkWirelessBillingBody,
    response: { 200: NetworksModel.updateNetworkWirelessBillingResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'billing'],
      summary: 'Update the billing settings',
      description: 'Update the billing settings',
      operationId: 'updateNetworkWirelessBilling',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get('/networks/:networkId/wireless/bluetooth/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessBluetoothSettingsParams,
    response: { 200: NetworksModel.getNetworkWirelessBluetoothSettingsResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'bluetooth', 'settings'],
      summary:
        'Return the Bluetooth settings for a network. <a href="https://documentation.meraki.com/MR/Bluetooth/Bluetooth_Low_Energy_(BLE)">Bluetooth settings</a> must be enabled on the network.',
      description:
        'Return the Bluetooth settings for a network. <a href="https://documentation.meraki.com/MR/Bluetooth/Bluetooth_Low_Energy_(BLE)">Bluetooth settings</a> must be enabled on the network.',
      operationId: 'getNetworkWirelessBluetoothSettings',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .put('/networks/:networkId/wireless/bluetooth/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWirelessBluetoothSettingsParams,
    body: NetworksModel.updateNetworkWirelessBluetoothSettingsBody,
    response: { 200: NetworksModel.updateNetworkWirelessBluetoothSettingsResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'bluetooth', 'settings'],
      summary: 'Update the Bluetooth settings for a network',
      description:
        'Update the Bluetooth settings for a network. See the docs page for <a href="https://documentation.meraki.com/MR/Bluetooth/Bluetooth_Low_Energy_(BLE)">Bluetooth settings</a>.',
      operationId: 'updateNetworkWirelessBluetoothSettings',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get('/networks/:networkId/wireless/channelUtilizationHistory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessChannelUtilizationHistoryParams,
    query: NetworksModel.getNetworkWirelessChannelUtilizationHistoryQuery,
    response: { 200: NetworksModel.getNetworkWirelessChannelUtilizationHistoryResponse200 },
    detail: {
      tags: ['wireless', 'monitor', 'channelUtilizationHistory'],
      summary: 'Return AP channel utilization over time for a device or network client',
      description: 'Return AP channel utilization over time for a device or network client',
      operationId: 'getNetworkWirelessChannelUtilizationHistory',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/wireless/clientCountHistory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessClientCountHistoryParams,
    query: NetworksModel.getNetworkWirelessClientCountHistoryQuery,
    response: { 200: NetworksModel.getNetworkWirelessClientCountHistoryResponse200 },
    detail: {
      tags: ['wireless', 'monitor', 'clientCountHistory'],
      summary: 'Return wireless client counts over time for a network, device, or network client',
      description:
        'Return wireless client counts over time for a network, device, or network client',
      operationId: 'getNetworkWirelessClientCountHistory',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/wireless/clients/connectionStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessClientsConnectionStatsParams,
    query: NetworksModel.getNetworkWirelessClientsConnectionStatsQuery,
    response: { 200: NetworksModel.getNetworkWirelessClientsConnectionStatsResponse200 },
    detail: {
      tags: ['wireless', 'monitor', 'clients', 'connectionStats'],
      summary: 'Aggregated connectivity info for this network, grouped by clients',
      description: 'Aggregated connectivity info for this network, grouped by clients',
      operationId: 'getNetworkWirelessClientsConnectionStats',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/wireless/clients/latencyStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessClientsLatencyStatsParams,
    query: NetworksModel.getNetworkWirelessClientsLatencyStatsQuery,
    response: { 200: NetworksModel.getNetworkWirelessClientsLatencyStatsResponse200 },
    detail: {
      tags: ['wireless', 'monitor', 'clients', 'latencyStats'],
      summary: 'Aggregated latency info for this network, grouped by clients',
      description: 'Aggregated latency info for this network, grouped by clients',
      operationId: 'getNetworkWirelessClientsLatencyStats',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .get(
    '/networks/:networkId/wireless/clients/:clientId/connectionStats',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.getNetworkWirelessClientConnectionStatsParams,
      query: NetworksModel.getNetworkWirelessClientConnectionStatsQuery,
      response: { 200: NetworksModel.getNetworkWirelessClientConnectionStatsResponse200 },
      detail: {
        tags: ['wireless', 'monitor', 'clients', 'connectionStats'],
        summary: 'Aggregated connectivity info for a given client on this network',
        description:
          'Aggregated connectivity info for a given client on this network. Clients are identified by their MAC.',
        operationId: 'getNetworkWirelessClientConnectionStats',
        security: [{ oauth2: ['wireless:telemetry:read'] }],
      },
    },
  )
  .get(
    '/networks/:networkId/wireless/clients/:clientId/connectivityEvents',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.getNetworkWirelessClientConnectivityEventsParams,
      query: NetworksModel.getNetworkWirelessClientConnectivityEventsQuery,
      response: { 200: NetworksModel.getNetworkWirelessClientConnectivityEventsResponse200 },
      detail: {
        tags: ['wireless', 'monitor', 'clients', 'connectivityEvents'],
        summary:
          'List the wireless connectivity events for a client within a network in the timespan.',
        description:
          'List the wireless connectivity events for a client within a network in the timespan.',
        operationId: 'getNetworkWirelessClientConnectivityEvents',
        security: [{ oauth2: ['wireless:telemetry:read'] }],
      },
    },
  )
  .get(
    '/networks/:networkId/wireless/clients/:clientId/latencyHistory',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.getNetworkWirelessClientLatencyHistoryParams,
      query: NetworksModel.getNetworkWirelessClientLatencyHistoryQuery,
      response: { 200: NetworksModel.getNetworkWirelessClientLatencyHistoryResponse200 },
      detail: {
        tags: ['wireless', 'monitor', 'clients', 'latencyHistory'],
        summary: 'Return the latency history for a client',
        description:
          'Return the latency history for a client. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP. The latency data is from a sample of 2% of packets and is grouped into 4 traffic categories: background, best effort, video, voice. Within these categories the sampled packet counters are bucketed by latency in milliseconds.',
        operationId: 'getNetworkWirelessClientLatencyHistory',
        security: [{ oauth2: ['wireless:telemetry:read'] }],
      },
    },
  )
  .get('/networks/:networkId/wireless/clients/:clientId/latencyStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessClientLatencyStatsParams,
    query: NetworksModel.getNetworkWirelessClientLatencyStatsQuery,
    response: { 200: NetworksModel.getNetworkWirelessClientLatencyStatsResponse200 },
    detail: {
      tags: ['wireless', 'monitor', 'clients', 'latencyStats'],
      summary: 'Aggregated latency info for a given client on this network',
      description:
        'Aggregated latency info for a given client on this network. Clients are identified by their MAC.',
      operationId: 'getNetworkWirelessClientLatencyStats',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/wireless/connectionStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessConnectionStatsParams,
    query: NetworksModel.getNetworkWirelessConnectionStatsQuery,
    response: { 200: NetworksModel.getNetworkWirelessConnectionStatsResponse200 },
    detail: {
      tags: ['wireless', 'monitor', 'connectionStats'],
      summary: 'Aggregated connectivity info for this network',
      description: 'Aggregated connectivity info for this network',
      operationId: 'getNetworkWirelessConnectionStats',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/wireless/dataRateHistory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessDataRateHistoryParams,
    query: NetworksModel.getNetworkWirelessDataRateHistoryQuery,
    response: { 200: NetworksModel.getNetworkWirelessDataRateHistoryResponse200 },
    detail: {
      tags: ['wireless', 'monitor', 'dataRateHistory'],
      summary: 'Return PHY data rates over time for a network, device, or network client',
      description: 'Return PHY data rates over time for a network, device, or network client',
      operationId: 'getNetworkWirelessDataRateHistory',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/wireless/devices/connectionStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessDevicesConnectionStatsParams,
    query: NetworksModel.getNetworkWirelessDevicesConnectionStatsQuery,
    response: { 200: NetworksModel.getNetworkWirelessDevicesConnectionStatsResponse200 },
    detail: {
      tags: ['wireless', 'monitor', 'devices', 'connectionStats'],
      summary: 'Aggregated connectivity info for this network, grouped by node',
      description: 'Aggregated connectivity info for this network, grouped by node',
      operationId: 'getNetworkWirelessDevicesConnectionStats',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/wireless/devices/latencyStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessDevicesLatencyStatsParams,
    query: NetworksModel.getNetworkWirelessDevicesLatencyStatsQuery,
    response: { 200: NetworksModel.getNetworkWirelessDevicesLatencyStatsResponse200 },
    detail: {
      tags: ['wireless', 'monitor', 'devices', 'latencyStats'],
      summary: 'Aggregated latency info for this network, grouped by node',
      description: 'Aggregated latency info for this network, grouped by node',
      operationId: 'getNetworkWirelessDevicesLatencyStats',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/wireless/electronicShelfLabel', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessElectronicShelfLabelParams,
    response: { 200: NetworksModel.getNetworkWirelessElectronicShelfLabelResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'electronicShelfLabel'],
      summary: 'Return the ESL settings of a wireless network',
      description: 'Return the ESL settings of a wireless network',
      operationId: 'getNetworkWirelessElectronicShelfLabel',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .put('/networks/:networkId/wireless/electronicShelfLabel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWirelessElectronicShelfLabelParams,
    body: NetworksModel.updateNetworkWirelessElectronicShelfLabelBody,
    response: { 200: NetworksModel.updateNetworkWirelessElectronicShelfLabelResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'electronicShelfLabel'],
      summary: 'Update the ESL settings of a wireless network',
      description: 'Update the ESL settings of a wireless network',
      operationId: 'updateNetworkWirelessElectronicShelfLabel',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get('/networks/:networkId/wireless/electronicShelfLabel/configuredDevices', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessElectronicShelfLabelConfiguredDevicesParams,
    response: {
      200: NetworksModel.getNetworkWirelessElectronicShelfLabelConfiguredDevicesResponse200,
    },
    detail: {
      tags: ['wireless', 'configure', 'electronicShelfLabel', 'configuredDevices'],
      summary: 'Get a list of all ESL eligible devices of a network',
      description: 'Get a list of all ESL eligible devices of a network',
      operationId: 'getNetworkWirelessElectronicShelfLabelConfiguredDevices',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .get('/networks/:networkId/wireless/ethernet/ports/profiles', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessEthernetPortsProfilesParams,
    response: { 200: NetworksModel.getNetworkWirelessEthernetPortsProfilesResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ethernet', 'ports', 'profiles'],
      summary: 'List the AP port profiles for this network',
      description: 'List the AP port profiles for this network',
      operationId: 'getNetworkWirelessEthernetPortsProfiles',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .post('/networks/:networkId/wireless/ethernet/ports/profiles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkWirelessEthernetPortsProfileParams,
    body: NetworksModel.createNetworkWirelessEthernetPortsProfileBody,
    response: { 201: NetworksModel.createNetworkWirelessEthernetPortsProfileResponse201 },
    detail: {
      tags: ['wireless', 'configure', 'ethernet', 'ports', 'profiles'],
      summary: 'Create an AP port profile',
      description: 'Create an AP port profile',
      operationId: 'createNetworkWirelessEthernetPortsProfile',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .post('/networks/:networkId/wireless/ethernet/ports/profiles/assign', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.assignNetworkWirelessEthernetPortsProfilesParams,
    body: NetworksModel.assignNetworkWirelessEthernetPortsProfilesBody,
    response: { 201: NetworksModel.assignNetworkWirelessEthernetPortsProfilesResponse201 },
    detail: {
      tags: ['wireless', 'configure', 'ethernet', 'ports', 'profiles'],
      summary: 'Assign AP port profile to list of APs',
      description: 'Assign AP port profile to list of APs',
      operationId: 'assignNetworkWirelessEthernetPortsProfiles',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .post(
    '/networks/:networkId/wireless/ethernet/ports/profiles/setDefault',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.setNetworkWirelessEthernetPortsProfilesDefaultParams,
      body: NetworksModel.setNetworkWirelessEthernetPortsProfilesDefaultBody,
      response: { 200: NetworksModel.setNetworkWirelessEthernetPortsProfilesDefaultResponse200 },
      detail: {
        tags: ['wireless', 'configure', 'ethernet', 'ports', 'profiles'],
        summary: 'Set the AP port profile to be default for this network',
        description: 'Set the AP port profile to be default for this network',
        operationId: 'setNetworkWirelessEthernetPortsProfilesDefault',
        security: [{ oauth2: ['wireless:config:write'] }],
      },
    },
  )
  .get('/networks/:networkId/wireless/ethernet/ports/profiles/:profileId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessEthernetPortsProfileParams,
    response: { 200: NetworksModel.getNetworkWirelessEthernetPortsProfileResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ethernet', 'ports', 'profiles'],
      summary: 'Show the AP port profile by ID for this network',
      description: 'Show the AP port profile by ID for this network',
      operationId: 'getNetworkWirelessEthernetPortsProfile',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .put(
    '/networks/:networkId/wireless/ethernet/ports/profiles/:profileId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkWirelessEthernetPortsProfileParams,
      body: NetworksModel.updateNetworkWirelessEthernetPortsProfileBody,
      response: { 200: NetworksModel.updateNetworkWirelessEthernetPortsProfileResponse200 },
      detail: {
        tags: ['wireless', 'configure', 'ethernet', 'ports', 'profiles'],
        summary: 'Update the AP port profile by ID for this network',
        description: 'Update the AP port profile by ID for this network',
        operationId: 'updateNetworkWirelessEthernetPortsProfile',
        security: [{ oauth2: ['wireless:config:write'] }],
      },
    },
  )
  .delete('/networks/:networkId/wireless/ethernet/ports/profiles/:profileId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkWirelessEthernetPortsProfileParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['wireless', 'configure', 'ethernet', 'ports', 'profiles'],
      summary: 'Delete an AP port profile',
      description: 'Delete an AP port profile',
      operationId: 'deleteNetworkWirelessEthernetPortsProfile',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get('/networks/:networkId/wireless/failedConnections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessFailedConnectionsParams,
    query: NetworksModel.getNetworkWirelessFailedConnectionsQuery,
    response: { 200: NetworksModel.getNetworkWirelessFailedConnectionsResponse200 },
    detail: {
      tags: ['wireless', 'monitor', 'failedConnections'],
      summary: 'List of all failed client connection events on this network in a given time range',
      description:
        'List of all failed client connection events on this network in a given time range',
      operationId: 'getNetworkWirelessFailedConnections',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/wireless/latencyHistory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessLatencyHistoryParams,
    query: NetworksModel.getNetworkWirelessLatencyHistoryQuery,
    response: { 200: NetworksModel.getNetworkWirelessLatencyHistoryResponse200 },
    detail: {
      tags: ['wireless', 'monitor', 'latencyHistory'],
      summary: 'Return average wireless latency over time for a network, device, or network client',
      description:
        'Return average wireless latency over time for a network, device, or network client',
      operationId: 'getNetworkWirelessLatencyHistory',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/wireless/latencyStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessLatencyStatsParams,
    query: NetworksModel.getNetworkWirelessLatencyStatsQuery,
    response: { 200: NetworksModel.getNetworkWirelessLatencyStatsResponse200 },
    detail: {
      tags: ['wireless', 'monitor', 'latencyStats'],
      summary: 'Aggregated latency info for this network',
      description: 'Aggregated latency info for this network',
      operationId: 'getNetworkWirelessLatencyStats',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .put('/networks/:networkId/wireless/location/scanning', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWirelessLocationScanningParams,
    body: NetworksModel.updateNetworkWirelessLocationScanningBody,
    response: { 200: NetworksModel.updateNetworkWirelessLocationScanningResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'location', 'scanning'],
      summary: 'Change scanning API settings',
      description: 'Change scanning API settings',
      operationId: 'updateNetworkWirelessLocationScanning',
      security: [{ oauth2: ['wireless:telemetry:write'] }],
    },
  })
  .get('/networks/:networkId/wireless/meshStatuses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessMeshStatusesParams,
    query: NetworksModel.getNetworkWirelessMeshStatusesQuery,
    response: { 200: NetworksModel.getNetworkWirelessMeshStatusesResponse200 },
    detail: {
      tags: ['wireless', 'monitor', 'meshStatuses'],
      summary: 'List wireless mesh statuses for repeaters',
      description: 'List wireless mesh statuses for repeaters',
      operationId: 'getNetworkWirelessMeshStatuses',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .put('/networks/:networkId/wireless/radio/rrm', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWirelessRadioRrmParams,
    body: NetworksModel.updateNetworkWirelessRadioRrmBody,
    response: { 200: NetworksModel.updateNetworkWirelessRadioRrmResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'radio', 'rrm'],
      summary: 'Update the AutoRF settings for a wireless network',
      description: 'Update the AutoRF settings for a wireless network',
      operationId: 'updateNetworkWirelessRadioRrm',
    },
  })
  .get('/networks/:networkId/wireless/rfProfiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessRfProfilesParams,
    query: NetworksModel.getNetworkWirelessRfProfilesQuery,
    response: { 200: NetworksModel.getNetworkWirelessRfProfilesResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'rfProfiles'],
      summary: 'List RF profiles for this network',
      description: 'List RF profiles for this network',
      operationId: 'getNetworkWirelessRfProfiles',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .post('/networks/:networkId/wireless/rfProfiles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkWirelessRfProfileParams,
    body: NetworksModel.createNetworkWirelessRfProfileBody,
    response: { 201: NetworksModel.createNetworkWirelessRfProfileResponse201 },
    detail: {
      tags: ['wireless', 'configure', 'rfProfiles'],
      summary: 'Creates new RF profile for this network',
      description: 'Creates new RF profile for this network',
      operationId: 'createNetworkWirelessRfProfile',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get('/networks/:networkId/wireless/rfProfiles/:rfProfileId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessRfProfileParams,
    response: { 200: NetworksModel.getNetworkWirelessRfProfileResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'rfProfiles'],
      summary: 'Return a RF profile',
      description: 'Return a RF profile',
      operationId: 'getNetworkWirelessRfProfile',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .put('/networks/:networkId/wireless/rfProfiles/:rfProfileId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWirelessRfProfileParams,
    body: NetworksModel.updateNetworkWirelessRfProfileBody,
    response: { 200: NetworksModel.updateNetworkWirelessRfProfileResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'rfProfiles'],
      summary: 'Updates specified RF profile for this network',
      description:
        'Updates specified RF profile for this network. Note: built-in RF profiles can only be assigned as a default, and its attributes are immutable',
      operationId: 'updateNetworkWirelessRfProfile',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .delete('/networks/:networkId/wireless/rfProfiles/:rfProfileId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkWirelessRfProfileParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['wireless', 'configure', 'rfProfiles'],
      summary: 'Delete a RF Profile',
      description: 'Delete a RF Profile',
      operationId: 'deleteNetworkWirelessRfProfile',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get('/networks/:networkId/wireless/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessSettingsParams,
    response: { 200: NetworksModel.getNetworkWirelessSettingsResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'settings'],
      summary: 'Return the wireless settings for a network',
      description: 'Return the wireless settings for a network',
      operationId: 'getNetworkWirelessSettings',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .put('/networks/:networkId/wireless/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWirelessSettingsParams,
    body: NetworksModel.updateNetworkWirelessSettingsBody,
    response: { 200: NetworksModel.updateNetworkWirelessSettingsResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'settings'],
      summary: 'Update the wireless settings for a network',
      description: 'Update the wireless settings for a network',
      operationId: 'updateNetworkWirelessSettings',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get('/networks/:networkId/wireless/signalQualityHistory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessSignalQualityHistoryParams,
    query: NetworksModel.getNetworkWirelessSignalQualityHistoryQuery,
    response: { 200: NetworksModel.getNetworkWirelessSignalQualityHistoryResponse200 },
    detail: {
      tags: ['wireless', 'monitor', 'signalQualityHistory'],
      summary: 'Return signal quality (SNR/RSSI) over time for a device or network client',
      description: 'Return signal quality (SNR/RSSI) over time for a device or network client',
      operationId: 'getNetworkWirelessSignalQualityHistory',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .get('/networks/:networkId/wireless/ssids', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessSsidsParams,
    response: { 200: NetworksModel.getNetworkWirelessSsidsResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids'],
      summary: 'List the MR SSIDs in a network',
      description: 'List the MR SSIDs in a network',
      operationId: 'getNetworkWirelessSsids',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .put('/networks/:networkId/wireless/ssids/owe', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWirelessSsidsOweParams,
    body: NetworksModel.updateNetworkWirelessSsidsOweBody,
    response: { 200: NetworksModel.updateNetworkWirelessSsidsOweResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'owe'],
      summary: 'Update the OWE transition pairs for a network',
      description: 'Update the OWE transition pairs for a network',
      operationId: 'updateNetworkWirelessSsidsOwe',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get('/networks/:networkId/wireless/ssids/:number', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessSsidParams,
    response: { 200: NetworksModel.getNetworkWirelessSsidResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids'],
      summary: 'Return a single MR SSID',
      description: 'Return a single MR SSID',
      operationId: 'getNetworkWirelessSsid',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .put('/networks/:networkId/wireless/ssids/:number', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWirelessSsidParams,
    body: NetworksModel.updateNetworkWirelessSsidBody,
    response: { 200: NetworksModel.updateNetworkWirelessSsidResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids'],
      summary: 'Update the attributes of an MR SSID',
      description: 'Update the attributes of an MR SSID',
      operationId: 'updateNetworkWirelessSsid',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get('/networks/:networkId/wireless/ssids/:number/bonjourForwarding', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessSsidBonjourForwardingParams,
    response: { 200: NetworksModel.getNetworkWirelessSsidBonjourForwardingResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'bonjourForwarding'],
      summary: 'List the Bonjour forwarding setting and rules for the SSID',
      description: 'List the Bonjour forwarding setting and rules for the SSID',
      operationId: 'getNetworkWirelessSsidBonjourForwarding',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .put('/networks/:networkId/wireless/ssids/:number/bonjourForwarding', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWirelessSsidBonjourForwardingParams,
    body: NetworksModel.updateNetworkWirelessSsidBonjourForwardingBody,
    response: { 200: NetworksModel.updateNetworkWirelessSsidBonjourForwardingResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'bonjourForwarding'],
      summary: 'Update the bonjour forwarding setting and rules for the SSID',
      description: 'Update the bonjour forwarding setting and rules for the SSID',
      operationId: 'updateNetworkWirelessSsidBonjourForwarding',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get('/networks/:networkId/wireless/ssids/:number/deviceTypeGroupPolicies', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessSsidDeviceTypeGroupPoliciesParams,
    response: { 200: NetworksModel.getNetworkWirelessSsidDeviceTypeGroupPoliciesResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'deviceTypeGroupPolicies'],
      summary: 'List the device type group policies for the SSID',
      description: 'List the device type group policies for the SSID',
      operationId: 'getNetworkWirelessSsidDeviceTypeGroupPolicies',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .put(
    '/networks/:networkId/wireless/ssids/:number/deviceTypeGroupPolicies',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkWirelessSsidDeviceTypeGroupPoliciesParams,
      body: NetworksModel.updateNetworkWirelessSsidDeviceTypeGroupPoliciesBody,
      response: { 200: NetworksModel.updateNetworkWirelessSsidDeviceTypeGroupPoliciesResponse200 },
      detail: {
        tags: ['wireless', 'configure', 'ssids', 'deviceTypeGroupPolicies'],
        summary: 'Update the device type group policies for the SSID',
        description: 'Update the device type group policies for the SSID',
        operationId: 'updateNetworkWirelessSsidDeviceTypeGroupPolicies',
        security: [{ oauth2: ['wireless:config:write'] }],
      },
    },
  )
  .get('/networks/:networkId/wireless/ssids/:number/eapOverride', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessSsidEapOverrideParams,
    response: { 200: NetworksModel.getNetworkWirelessSsidEapOverrideResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'eapOverride'],
      summary: 'Return the EAP overridden parameters for an SSID',
      description: 'Return the EAP overridden parameters for an SSID',
      operationId: 'getNetworkWirelessSsidEapOverride',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .put('/networks/:networkId/wireless/ssids/:number/eapOverride', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWirelessSsidEapOverrideParams,
    body: NetworksModel.updateNetworkWirelessSsidEapOverrideBody,
    response: { 200: NetworksModel.updateNetworkWirelessSsidEapOverrideResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'eapOverride'],
      summary: 'Update the EAP overridden parameters for an SSID.',
      description: 'Update the EAP overridden parameters for an SSID.',
      operationId: 'updateNetworkWirelessSsidEapOverride',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get('/networks/:networkId/wireless/ssids/:number/firewall/l3FirewallRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessSsidFirewallL3FirewallRulesParams,
    response: { 200: NetworksModel.getNetworkWirelessSsidFirewallL3FirewallRulesResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'firewall', 'l3FirewallRules'],
      summary: 'Return the L3 firewall rules for an SSID on an MR network',
      description: 'Return the L3 firewall rules for an SSID on an MR network',
      operationId: 'getNetworkWirelessSsidFirewallL3FirewallRules',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .put(
    '/networks/:networkId/wireless/ssids/:number/firewall/l3FirewallRules',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkWirelessSsidFirewallL3FirewallRulesParams,
      body: NetworksModel.updateNetworkWirelessSsidFirewallL3FirewallRulesBody,
      response: { 200: NetworksModel.updateNetworkWirelessSsidFirewallL3FirewallRulesResponse200 },
      detail: {
        tags: ['wireless', 'configure', 'ssids', 'firewall', 'l3FirewallRules'],
        summary: 'Update the L3 firewall rules of an SSID on an MR network',
        description: 'Update the L3 firewall rules of an SSID on an MR network',
        operationId: 'updateNetworkWirelessSsidFirewallL3FirewallRules',
        security: [{ oauth2: ['wireless:config:write'] }],
      },
    },
  )
  .get('/networks/:networkId/wireless/ssids/:number/firewall/l7FirewallRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessSsidFirewallL7FirewallRulesParams,
    response: { 200: NetworksModel.getNetworkWirelessSsidFirewallL7FirewallRulesResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'firewall', 'l7FirewallRules'],
      summary: 'Return the L7 firewall rules for an SSID on an MR network',
      description: 'Return the L7 firewall rules for an SSID on an MR network',
      operationId: 'getNetworkWirelessSsidFirewallL7FirewallRules',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .put(
    '/networks/:networkId/wireless/ssids/:number/firewall/l7FirewallRules',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkWirelessSsidFirewallL7FirewallRulesParams,
      body: NetworksModel.updateNetworkWirelessSsidFirewallL7FirewallRulesBody,
      response: { 200: NetworksModel.updateNetworkWirelessSsidFirewallL7FirewallRulesResponse200 },
      detail: {
        tags: ['wireless', 'configure', 'ssids', 'firewall', 'l7FirewallRules'],
        summary: 'Update the L7 firewall rules of an SSID on an MR network',
        description: 'Update the L7 firewall rules of an SSID on an MR network',
        operationId: 'updateNetworkWirelessSsidFirewallL7FirewallRules',
        security: [{ oauth2: ['wireless:config:write'] }],
      },
    },
  )
  .get('/networks/:networkId/wireless/ssids/:number/hotspot20', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessSsidHotspot20Params,
    response: { 200: NetworksModel.getNetworkWirelessSsidHotspot20Response200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'hotspot20'],
      summary: 'Return the Hotspot 2.0 settings for an SSID',
      description: 'Return the Hotspot 2.0 settings for an SSID',
      operationId: 'getNetworkWirelessSsidHotspot20',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .put('/networks/:networkId/wireless/ssids/:number/hotspot20', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWirelessSsidHotspot20Params,
    body: NetworksModel.updateNetworkWirelessSsidHotspot20Body,
    response: { 200: NetworksModel.updateNetworkWirelessSsidHotspot20Response200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'hotspot20'],
      summary: 'Update the Hotspot 2.0 settings of an SSID',
      description: 'Update the Hotspot 2.0 settings of an SSID',
      operationId: 'updateNetworkWirelessSsidHotspot20',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get('/networks/:networkId/wireless/ssids/:number/identityPsks', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessSsidIdentityPsksParams,
    response: { 200: NetworksModel.getNetworkWirelessSsidIdentityPsksResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'identityPsks'],
      summary: 'List all Identity PSKs in a wireless network',
      description: 'List all Identity PSKs in a wireless network',
      operationId: 'getNetworkWirelessSsidIdentityPsks',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .post('/networks/:networkId/wireless/ssids/:number/identityPsks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkWirelessSsidIdentityPskParams,
    body: NetworksModel.createNetworkWirelessSsidIdentityPskBody,
    response: { 201: NetworksModel.createNetworkWirelessSsidIdentityPskResponse201 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'identityPsks'],
      summary: 'Create an Identity PSK',
      description: 'Create an Identity PSK',
      operationId: 'createNetworkWirelessSsidIdentityPsk',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get(
    '/networks/:networkId/wireless/ssids/:number/identityPsks/:identityPskId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.getNetworkWirelessSsidIdentityPskParams,
      response: { 200: NetworksModel.getNetworkWirelessSsidIdentityPskResponse200 },
      detail: {
        tags: ['wireless', 'configure', 'ssids', 'identityPsks'],
        summary: 'Return an Identity PSK',
        description: 'Return an Identity PSK',
        operationId: 'getNetworkWirelessSsidIdentityPsk',
        security: [{ oauth2: ['wireless:config:read'] }],
      },
    },
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/identityPsks/:identityPskId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkWirelessSsidIdentityPskParams,
      body: NetworksModel.updateNetworkWirelessSsidIdentityPskBody,
      response: { 200: NetworksModel.updateNetworkWirelessSsidIdentityPskResponse200 },
      detail: {
        tags: ['wireless', 'configure', 'ssids', 'identityPsks'],
        summary: 'Update an Identity PSK',
        description: 'Update an Identity PSK',
        operationId: 'updateNetworkWirelessSsidIdentityPsk',
        security: [{ oauth2: ['wireless:config:write'] }],
      },
    },
  )
  .delete(
    '/networks/:networkId/wireless/ssids/:number/identityPsks/:identityPskId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.deleteNetworkWirelessSsidIdentityPskParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['wireless', 'configure', 'ssids', 'identityPsks'],
        summary: 'Delete an Identity PSK',
        description: 'Delete an Identity PSK',
        operationId: 'deleteNetworkWirelessSsidIdentityPsk',
        security: [{ oauth2: ['wireless:config:write'] }],
      },
    },
  )
  .put('/networks/:networkId/wireless/ssids/:number/openRoaming', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWirelessSsidOpenRoamingParams,
    body: NetworksModel.updateNetworkWirelessSsidOpenRoamingBody,
    response: { 200: NetworksModel.updateNetworkWirelessSsidOpenRoamingResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'openRoaming'],
      summary: 'Update the OpenRoaming setting for the SSID',
      description: 'Update the OpenRoaming setting for the SSID',
      operationId: 'updateNetworkWirelessSsidOpenRoaming',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get('/networks/:networkId/wireless/ssids/:number/overrides', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessSsidOverridesParams,
    response: { 200: NetworksModel.getNetworkWirelessSsidOverridesResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'overrides'],
      summary: 'Display the overrides for this SSID',
      description: 'Display the overrides for this SSID',
      operationId: 'getNetworkWirelessSsidOverrides',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .put('/networks/:networkId/wireless/ssids/:number/overrides', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWirelessSsidOverridesParams,
    body: NetworksModel.updateNetworkWirelessSsidOverridesBody,
    response: { 200: NetworksModel.updateNetworkWirelessSsidOverridesResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'overrides'],
      summary: 'Update the overrides for this SSID',
      description: 'Update the overrides for this SSID',
      operationId: 'updateNetworkWirelessSsidOverrides',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get('/networks/:networkId/wireless/ssids/:number/schedules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessSsidSchedulesParams,
    response: { 200: NetworksModel.getNetworkWirelessSsidSchedulesResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'schedules'],
      summary: 'List the outage schedule for the SSID',
      description: 'List the outage schedule for the SSID',
      operationId: 'getNetworkWirelessSsidSchedules',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .put('/networks/:networkId/wireless/ssids/:number/schedules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWirelessSsidSchedulesParams,
    body: NetworksModel.updateNetworkWirelessSsidSchedulesBody,
    response: { 200: NetworksModel.updateNetworkWirelessSsidSchedulesResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'schedules'],
      summary: 'Update the outage schedule for the SSID',
      description: 'Update the outage schedule for the SSID',
      operationId: 'updateNetworkWirelessSsidSchedules',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get('/networks/:networkId/wireless/ssids/:number/splash/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessSsidSplashSettingsParams,
    response: { 200: NetworksModel.getNetworkWirelessSsidSplashSettingsResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'splash', 'settings'],
      summary: 'Display the splash page settings for the given SSID',
      description: 'Display the splash page settings for the given SSID',
      operationId: 'getNetworkWirelessSsidSplashSettings',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .put('/networks/:networkId/wireless/ssids/:number/splash/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWirelessSsidSplashSettingsParams,
    body: NetworksModel.updateNetworkWirelessSsidSplashSettingsBody,
    response: { 200: NetworksModel.updateNetworkWirelessSsidSplashSettingsResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'splash', 'settings'],
      summary: 'Modify the splash page settings for the given SSID',
      description: 'Modify the splash page settings for the given SSID',
      operationId: 'updateNetworkWirelessSsidSplashSettings',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get('/networks/:networkId/wireless/ssids/:number/trafficShaping/rules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessSsidTrafficShapingRulesParams,
    response: { 200: NetworksModel.getNetworkWirelessSsidTrafficShapingRulesResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'trafficShaping', 'rules'],
      summary: 'Display the traffic shaping settings for a SSID on an MR network',
      description: 'Display the traffic shaping settings for a SSID on an MR network',
      operationId: 'getNetworkWirelessSsidTrafficShapingRules',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .put(
    '/networks/:networkId/wireless/ssids/:number/trafficShaping/rules',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkWirelessSsidTrafficShapingRulesParams,
      body: NetworksModel.updateNetworkWirelessSsidTrafficShapingRulesBody,
      response: { 200: NetworksModel.updateNetworkWirelessSsidTrafficShapingRulesResponse200 },
      detail: {
        tags: ['wireless', 'configure', 'ssids', 'trafficShaping', 'rules'],
        summary: 'Update the traffic shaping rules for an SSID on an MR network.',
        description: 'Update the traffic shaping rules for an SSID on an MR network.',
        operationId: 'updateNetworkWirelessSsidTrafficShapingRules',
        security: [{ oauth2: ['wireless:config:write'] }],
      },
    },
  )
  .get('/networks/:networkId/wireless/ssids/:number/vpn', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessSsidVpnParams,
    response: { 200: NetworksModel.getNetworkWirelessSsidVpnResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'vpn'],
      summary: 'List the VPN settings for the SSID.',
      description: 'List the VPN settings for the SSID.',
      operationId: 'getNetworkWirelessSsidVpn',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .put('/networks/:networkId/wireless/ssids/:number/vpn', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWirelessSsidVpnParams,
    body: NetworksModel.updateNetworkWirelessSsidVpnBody,
    response: { 200: NetworksModel.updateNetworkWirelessSsidVpnResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'vpn'],
      summary: 'Update the VPN settings for the SSID',
      description: 'Update the VPN settings for the SSID',
      operationId: 'updateNetworkWirelessSsidVpn',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get('/networks/:networkId/wireless/usageHistory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessUsageHistoryParams,
    query: NetworksModel.getNetworkWirelessUsageHistoryQuery,
    response: { 200: NetworksModel.getNetworkWirelessUsageHistoryResponse200 },
    detail: {
      tags: ['wireless', 'monitor', 'usageHistory'],
      summary: 'Return AP usage over time for a device or network client',
      description: 'Return AP usage over time for a device or network client',
      operationId: 'getNetworkWirelessUsageHistory',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .put('/networks/:networkId/wireless/zigbee', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWirelessZigbeeParams,
    body: NetworksModel.updateNetworkWirelessZigbeeBody,
    response: { 201: NetworksModel.updateNetworkWirelessZigbeeResponse201 },
    detail: {
      tags: ['wireless', 'configure', 'zigbee'],
      summary: 'Update Zigbee Configs for specified network',
      description: 'Update Zigbee Configs for specified network',
      operationId: 'updateNetworkWirelessZigbee',
    },
  })
