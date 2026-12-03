import { Elysia, t } from 'elysia'
import { NetworksModel } from './model'

export const networks = new Elysia()
  .get('/networks/:network_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkParams,
    response: { 200: NetworksModel.getNetworkResponse200 },
    detail: {
      tags: ['Networks'],
      summary: 'Return a network',
      description: 'Return a network',
      operationId: 'getNetwork',
    },
  })
  .put('/networks/:network_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkParams,
    body: NetworksModel.updateNetworkBody,
    response: { 200: NetworksModel.updateNetworkResponse200 },
    detail: {
      tags: ['Networks'],
      summary: 'Update a network',
      description: 'Update a network',
      operationId: 'updateNetwork',
    },
  })
  .delete('/networks/:network_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Networks'],
      summary: 'Delete a network',
      description: 'Delete a network',
      operationId: 'deleteNetwork',
    },
  })
  .get('/networks/:network_id/accessPolicies', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkAccessPoliciesParams,
    response: { 200: NetworksModel.getNetworkAccessPoliciesResponse200 },
    detail: {
      tags: ['Switch access policies'],
      summary: 'List the access policies for this network',
      description: 'List the access policies for this network. Only valid for MS networks.',
      operationId: 'getNetworkAccessPolicies',
    },
  })
  .get('/networks/:network_id/airMarshal', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkAirMarshalParams,
    query: NetworksModel.getNetworkAirMarshalQuery,
    response: { 200: NetworksModel.getNetworkAirMarshalResponse200 },
    detail: {
      tags: ['Networks'],
      summary: 'List Air Marshal scan results from a network',
      description: 'List Air Marshal scan results from a network',
      operationId: 'getNetworkAirMarshal',
    },
  })
  .get('/networks/:network_id/alertSettings', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkAlertSettingsParams,
    response: { 200: NetworksModel.getNetworkAlertSettingsResponse200 },
    detail: {
      tags: ['Alert settings'],
      summary: 'Return the alert configuration for this network',
      description: 'Return the alert configuration for this network',
      operationId: 'getNetworkAlertSettings',
    },
  })
  .put('/networks/:network_id/alertSettings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkAlertSettingsParams,
    body: NetworksModel.updateNetworkAlertSettingsBody,
    response: { 200: NetworksModel.updateNetworkAlertSettingsResponse200 },
    detail: {
      tags: ['Alert settings'],
      summary: 'Update the alert configuration for this network',
      description: 'Update the alert configuration for this network',
      operationId: 'updateNetworkAlertSettings',
    },
  })
  .get('/networks/:network_id/appliance/firewall/inboundFirewallRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkApplianceFirewallInboundFirewallRulesParams,
    response: { 200: NetworksModel.getNetworkApplianceFirewallInboundFirewallRulesResponse200 },
    detail: {
      tags: ['MX L3 inbound firewall'],
      summary: 'Return the inbound firewall rules for an MX network',
      description: 'Return the inbound firewall rules for an MX network',
      operationId: 'getNetworkApplianceFirewallInboundFirewallRules',
    },
  })
  .put('/networks/:network_id/appliance/firewall/inboundFirewallRules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkApplianceFirewallInboundFirewallRulesParams,
    body: NetworksModel.updateNetworkApplianceFirewallInboundFirewallRulesBody,
    response: { 200: NetworksModel.updateNetworkApplianceFirewallInboundFirewallRulesResponse200 },
    detail: {
      tags: ['MX L3 inbound firewall'],
      summary: 'Update the inbound firewall rules of an MX network',
      description: 'Update the inbound firewall rules of an MX network',
      operationId: 'updateNetworkApplianceFirewallInboundFirewallRules',
    },
  })
  .get('/networks/:network_id/appliancePorts', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkAppliancePortsParams,
    response: { 200: NetworksModel.getNetworkAppliancePortsResponse200 },
    detail: {
      tags: ['MX VLAN ports'],
      summary: 'List per-port VLAN settings for all ports of a MX.',
      description: 'List per-port VLAN settings for all ports of a MX.',
      operationId: 'getNetworkAppliancePorts',
    },
  })
  .get('/networks/:network_id/appliancePorts/:appliancePortId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkAppliancePortParams,
    response: { 200: NetworksModel.getNetworkAppliancePortResponse200 },
    detail: {
      tags: ['MX VLAN ports'],
      summary: 'Return per-port VLAN settings for a single MX port.',
      description: 'Return per-port VLAN settings for a single MX port.',
      operationId: 'getNetworkAppliancePort',
    },
  })
  .put('/networks/:network_id/appliancePorts/:appliancePortId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkAppliancePortParams,
    body: NetworksModel.updateNetworkAppliancePortBody,
    response: { 200: NetworksModel.updateNetworkAppliancePortResponse200 },
    detail: {
      tags: ['MX VLAN ports'],
      summary: 'Update the per-port VLAN settings for a single MX port.',
      description: 'Update the per-port VLAN settings for a single MX port.',
      operationId: 'updateNetworkAppliancePort',
    },
  })
  .post('/networks/:network_id/bind', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.bindNetworkParams,
    body: NetworksModel.bindNetworkBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Networks'],
      summary: 'Bind a network to a template.',
      description: 'Bind a network to a template.',
      operationId: 'bindNetwork',
    },
  })
  .get('/networks/:network_id/bluetoothClients', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkBluetoothClientsParams,
    query: NetworksModel.getNetworkBluetoothClientsQuery,
    response: { 200: NetworksModel.getNetworkBluetoothClientsResponse200 },
    detail: {
      tags: ['Bluetooth clients'],
      summary: 'List the Bluetooth clients seen by APs in this network',
      description: 'List the Bluetooth clients seen by APs in this network',
      operationId: 'getNetworkBluetoothClients',
    },
  })
  .get('/networks/:network_id/bluetoothClients/:bluetoothClientId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkBluetoothClientParams,
    query: NetworksModel.getNetworkBluetoothClientQuery,
    response: { 200: NetworksModel.getNetworkBluetoothClientResponse200 },
    detail: {
      tags: ['Bluetooth clients'],
      summary: 'Return a Bluetooth client',
      description:
        'Return a Bluetooth client. Bluetooth clients can be identified by their ID or their MAC.',
      operationId: 'getNetworkBluetoothClient',
    },
  })
  .get('/networks/:network_id/bluetoothSettings', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkBluetoothSettingsParams,
    response: { 200: NetworksModel.getNetworkBluetoothSettingsResponse200 },
    detail: {
      tags: ['Bluetooth settings'],
      summary:
        'Return the Bluetooth settings for a network. <a href="https://documentation.meraki.com/MR/Bluetooth/Bluetooth_Low_Energy_(BLE)">Bluetooth settings</a> must be enabled on the network.',
      description:
        'Return the Bluetooth settings for a network. <a href="https://documentation.meraki.com/MR/Bluetooth/Bluetooth_Low_Energy_(BLE)">Bluetooth settings</a> must be enabled on the network.',
      operationId: 'getNetworkBluetoothSettings',
    },
  })
  .put('/networks/:network_id/bluetoothSettings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkBluetoothSettingsParams,
    body: NetworksModel.updateNetworkBluetoothSettingsBody,
    response: { 200: NetworksModel.updateNetworkBluetoothSettingsResponse200 },
    detail: {
      tags: ['Bluetooth settings'],
      summary: 'Update the Bluetooth settings for a network',
      description:
        'Update the Bluetooth settings for a network. See the docs page for <a href="https://documentation.meraki.com/MR/Bluetooth/Bluetooth_Low_Energy_(BLE)">Bluetooth settings</a>.',
      operationId: 'updateNetworkBluetoothSettings',
    },
  })
  .get('/networks/:network_id/camera/qualityRetentionProfiles', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkCameraQualityRetentionProfilesParams,
    response: { 200: NetworksModel.getNetworkCameraQualityRetentionProfilesResponse200 },
    detail: {
      tags: ['Camera quality retention profiles'],
      summary: 'List the quality retention profiles for this network',
      description: 'List the quality retention profiles for this network',
      operationId: 'getNetworkCameraQualityRetentionProfiles',
    },
  })
  .post('/networks/:network_id/camera/qualityRetentionProfiles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkCameraQualityRetentionProfileParams,
    body: NetworksModel.createNetworkCameraQualityRetentionProfileBody,
    response: { 200: NetworksModel.createNetworkCameraQualityRetentionProfileResponse200 },
    detail: {
      tags: ['Camera quality retention profiles'],
      summary: 'Creates new quality retention profile for this network.',
      description: 'Creates new quality retention profile for this network.',
      operationId: 'createNetworkCameraQualityRetentionProfile',
    },
  })
  .get(
    '/networks/:network_id/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.getNetworkCameraQualityRetentionProfileParams,
      response: { 200: NetworksModel.getNetworkCameraQualityRetentionProfileResponse200 },
      detail: {
        tags: ['Camera quality retention profiles'],
        summary: 'Retrieve a single quality retention profile',
        description: 'Retrieve a single quality retention profile',
        operationId: 'getNetworkCameraQualityRetentionProfile',
      },
    },
  )
  .put(
    '/networks/:network_id/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkCameraQualityRetentionProfileParams,
      body: NetworksModel.updateNetworkCameraQualityRetentionProfileBody,
      response: { 200: NetworksModel.updateNetworkCameraQualityRetentionProfileResponse200 },
      detail: {
        tags: ['Camera quality retention profiles'],
        summary: 'Update an existing quality retention profile for this network.',
        description: 'Update an existing quality retention profile for this network.',
        operationId: 'updateNetworkCameraQualityRetentionProfile',
      },
    },
  )
  .delete(
    '/networks/:network_id/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.deleteNetworkCameraQualityRetentionProfileParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Camera quality retention profiles'],
        summary: 'Delete an existing quality retention profile for this network.',
        description: 'Delete an existing quality retention profile for this network.',
        operationId: 'deleteNetworkCameraQualityRetentionProfile',
      },
    },
  )
  .get('/networks/:network_id/camera/schedules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkCameraSchedulesParams,
    response: { 200: NetworksModel.getNetworkCameraSchedulesResponse200 },
    detail: {
      tags: ['Cameras'],
      summary: 'Returns a list of all camera recording schedules.',
      description: 'Returns a list of all camera recording schedules.',
      operationId: 'getNetworkCameraSchedules',
    },
  })
  .post('/networks/:network_id/cameras/:serial/snapshot', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.generateNetworkCameraSnapshotParams,
    body: NetworksModel.generateNetworkCameraSnapshotBody,
    response: { 202: NetworksModel.generateNetworkCameraSnapshotResponse202 },
    detail: {
      tags: ['Cameras'],
      summary:
        'Generate a snapshot of what the camera sees at the specified time and return a link to that image.',
      description:
        'Generate a snapshot of what the camera sees at the specified time and return a link to that image.',
      operationId: 'generateNetworkCameraSnapshot',
    },
  })
  .get('/networks/:network_id/cameras/:serial/videoLink', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkCameraVideoLinkParams,
    query: NetworksModel.getNetworkCameraVideoLinkQuery,
    response: { 200: NetworksModel.getNetworkCameraVideoLinkResponse200 },
    detail: {
      tags: ['Cameras'],
      summary: 'Returns video link to the specified camera',
      description:
        'Returns video link to the specified camera. If a timestamp is supplied, it links to that timestamp.',
      operationId: 'getNetworkCameraVideoLink',
    },
  })
  .get('/networks/:network_id/cellularFirewallRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkCellularFirewallRulesParams,
    response: { 200: NetworksModel.getNetworkCellularFirewallRulesResponse200 },
    detail: {
      tags: ['MX cellular firewall'],
      summary: 'Return the cellular firewall rules for an MX network',
      description: 'Return the cellular firewall rules for an MX network',
      operationId: 'getNetworkCellularFirewallRules',
    },
  })
  .put('/networks/:network_id/cellularFirewallRules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkCellularFirewallRulesParams,
    body: NetworksModel.updateNetworkCellularFirewallRulesBody,
    response: { 200: NetworksModel.updateNetworkCellularFirewallRulesResponse200 },
    detail: {
      tags: ['MX cellular firewall'],
      summary: 'Update the cellular firewall rules of an MX network',
      description: 'Update the cellular firewall rules of an MX network',
      operationId: 'updateNetworkCellularFirewallRules',
    },
  })
  .get('/networks/:network_id/clients', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkClientsParams,
    query: NetworksModel.getNetworkClientsQuery,
    response: { 200: NetworksModel.getNetworkClientsResponse200 },
    detail: {
      tags: ['Clients'],
      summary: 'List the clients that have used this network in the timespan',
      description: 'List the clients that have used this network in the timespan',
      operationId: 'getNetworkClients',
    },
  })
  .get('/networks/:network_id/clients/connectionStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkClientsConnectionStatsParams,
    query: NetworksModel.getNetworkClientsConnectionStatsQuery,
    response: { 200: NetworksModel.getNetworkClientsConnectionStatsResponse200 },
    detail: {
      tags: ['Wireless health'],
      summary: 'Aggregated connectivity info for this network, grouped by clients',
      description: 'Aggregated connectivity info for this network, grouped by clients',
      operationId: 'getNetworkClientsConnectionStats',
    },
  })
  .get('/networks/:network_id/clients/latencyStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkClientsLatencyStatsParams,
    query: NetworksModel.getNetworkClientsLatencyStatsQuery,
    response: { 200: NetworksModel.getNetworkClientsLatencyStatsResponse200 },
    detail: {
      tags: ['Wireless health'],
      summary: 'Aggregated latency info for this network, grouped by clients',
      description: 'Aggregated latency info for this network, grouped by clients',
      operationId: 'getNetworkClientsLatencyStats',
    },
  })
  .post('/networks/:network_id/clients/provision', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.provisionNetworkClientsParams,
    body: NetworksModel.provisionNetworkClientsBody,
    response: { 201: NetworksModel.provisionNetworkClientsResponse201 },
    detail: {
      tags: ['Clients'],
      summary: 'Provisions a client with a name and policy',
      description:
        'Provisions a client with a name and policy. Clients can be provisioned before they associate to the network.',
      operationId: 'provisionNetworkClients',
    },
  })
  .get('/networks/:network_id/clients/:clientId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkClientParams,
    response: { 200: NetworksModel.getNetworkClientResponse200 },
    detail: {
      tags: ['Clients'],
      summary: 'Return the client associated with the given identifier',
      description:
        'Return the client associated with the given identifier. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.',
      operationId: 'getNetworkClient',
    },
  })
  .get('/networks/:network_id/clients/:clientId/connectionStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkClientConnectionStatsParams,
    query: NetworksModel.getNetworkClientConnectionStatsQuery,
    response: { 200: NetworksModel.getNetworkClientConnectionStatsResponse200 },
    detail: {
      tags: ['Wireless health'],
      summary: 'Aggregated connectivity info for a given client on this network',
      description:
        'Aggregated connectivity info for a given client on this network. Clients are identified by their MAC.',
      operationId: 'getNetworkClientConnectionStats',
    },
  })
  .get('/networks/:network_id/clients/:clientId/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkClientEventsParams,
    query: NetworksModel.getNetworkClientEventsQuery,
    response: { 200: NetworksModel.getNetworkClientEventsResponse200 },
    detail: {
      tags: ['Clients'],
      summary: 'Return the events associated with this client',
      description:
        'Return the events associated with this client. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.',
      operationId: 'getNetworkClientEvents',
    },
  })
  .get('/networks/:network_id/clients/:clientId/latencyHistory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkClientLatencyHistoryParams,
    query: NetworksModel.getNetworkClientLatencyHistoryQuery,
    response: { 200: NetworksModel.getNetworkClientLatencyHistoryResponse200 },
    detail: {
      tags: ['Clients'],
      summary: 'Return the latency history for a client',
      description:
        'Return the latency history for a client. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP. The latency data is from a sample of 2% of packets and is grouped into 4 traffic categories: background, best effort, video, voice. Within these categories the sampled packet counters are bucketed by latency in milliseconds.',
      operationId: 'getNetworkClientLatencyHistory',
    },
  })
  .get('/networks/:network_id/clients/:clientId/latencyStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkClientLatencyStatsParams,
    query: NetworksModel.getNetworkClientLatencyStatsQuery,
    response: { 200: NetworksModel.getNetworkClientLatencyStatsResponse200 },
    detail: {
      tags: ['Wireless health'],
      summary: 'Aggregated latency info for a given client on this network',
      description:
        'Aggregated latency info for a given client on this network. Clients are identified by their MAC.',
      operationId: 'getNetworkClientLatencyStats',
    },
  })
  .get('/networks/:network_id/clients/:clientId/policy', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkClientPolicyParams,
    response: { 200: NetworksModel.getNetworkClientPolicyResponse200 },
    detail: {
      tags: ['Clients'],
      summary: 'Return the policy assigned to a client on the network',
      description:
        'Return the policy assigned to a client on the network. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.',
      operationId: 'getNetworkClientPolicy',
    },
  })
  .put('/networks/:network_id/clients/:clientId/policy', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkClientPolicyParams,
    body: NetworksModel.updateNetworkClientPolicyBody,
    response: { 200: NetworksModel.updateNetworkClientPolicyResponse200 },
    detail: {
      tags: ['Clients'],
      summary: 'Update the policy assigned to a client on the network',
      description:
        'Update the policy assigned to a client on the network. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.',
      operationId: 'updateNetworkClientPolicy',
    },
  })
  .get('/networks/:network_id/clients/:clientId/splashAuthorizationStatus', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkClientSplashAuthorizationStatusParams,
    response: { 200: NetworksModel.getNetworkClientSplashAuthorizationStatusResponse200 },
    detail: {
      tags: ['Clients'],
      summary:
        "Return the splash authorization for a client, for each SSID they've associated with through splash",
      description:
        "Return the splash authorization for a client, for each SSID they've associated with through splash. Only enabled SSIDs with Click-through splash enabled will be included. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.",
      operationId: 'getNetworkClientSplashAuthorizationStatus',
    },
  })
  .put(
    '/networks/:network_id/clients/:clientId/splashAuthorizationStatus',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkClientSplashAuthorizationStatusParams,
      body: NetworksModel.updateNetworkClientSplashAuthorizationStatusBody,
      response: { 200: NetworksModel.updateNetworkClientSplashAuthorizationStatusResponse200 },
      detail: {
        tags: ['Clients'],
        summary: "Update a client's splash authorization",
        description:
          "Update a client's splash authorization. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.",
        operationId: 'updateNetworkClientSplashAuthorizationStatus',
      },
    },
  )
  .get('/networks/:network_id/clients/:clientId/usageHistory', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkClientUsageHistoryParams,
    response: { 200: NetworksModel.getNetworkClientUsageHistoryResponse200 },
    detail: {
      tags: ['Clients'],
      summary: "Return the client's daily usage history",
      description:
        "Return the client's daily usage history. Usage data is in kilobytes. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.",
      operationId: 'getNetworkClientUsageHistory',
    },
  })
  .get('/networks/:network_id/connectionStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkConnectionStatsParams,
    query: NetworksModel.getNetworkConnectionStatsQuery,
    response: { 200: NetworksModel.getNetworkConnectionStatsResponse200 },
    detail: {
      tags: ['Wireless health'],
      summary: 'Aggregated connectivity info for this network',
      description: 'Aggregated connectivity info for this network',
      operationId: 'getNetworkConnectionStats',
    },
  })
  .get('/networks/:network_id/contentFiltering', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkContentFilteringParams,
    response: { 200: NetworksModel.getNetworkContentFilteringResponse200 },
    detail: {
      tags: ['Content filtering rules'],
      summary: 'Return the content filtering settings for an MX network',
      description: 'Return the content filtering settings for an MX network',
      operationId: 'getNetworkContentFiltering',
    },
  })
  .put('/networks/:network_id/contentFiltering', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkContentFilteringParams,
    body: NetworksModel.updateNetworkContentFilteringBody,
    response: { 200: NetworksModel.updateNetworkContentFilteringResponse200 },
    detail: {
      tags: ['Content filtering rules'],
      summary: 'Update the content filtering settings for an MX network',
      description: 'Update the content filtering settings for an MX network',
      operationId: 'updateNetworkContentFiltering',
    },
  })
  .get('/networks/:network_id/contentFiltering/categories', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkContentFilteringCategoriesParams,
    response: { 200: NetworksModel.getNetworkContentFilteringCategoriesResponse200 },
    detail: {
      tags: ['Content filtering categories'],
      summary: 'List all available content filtering categories for an MX network',
      description: 'List all available content filtering categories for an MX network',
      operationId: 'getNetworkContentFilteringCategories',
    },
  })
  .get('/networks/:network_id/devices', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkDevicesParams,
    response: { 200: NetworksModel.getNetworkDevicesResponse200 },
    detail: {
      tags: ['Devices'],
      summary: 'List the devices in a network',
      description: 'List the devices in a network',
      operationId: 'getNetworkDevices',
    },
  })
  .post('/networks/:network_id/devices/claim', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.claimNetworkDevicesParams,
    body: NetworksModel.claimNetworkDevicesBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Devices'],
      summary:
        'Claim devices into a network. (Note: for recently claimed devices, it may take a few minutes for API requests against that device to succeed)',
      description:
        'Claim devices into a network. (Note: for recently claimed devices, it may take a few minutes for API requests against that device to succeed)',
      operationId: 'claimNetworkDevices',
    },
  })
  .get('/networks/:network_id/devices/connectionStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkDevicesConnectionStatsParams,
    query: NetworksModel.getNetworkDevicesConnectionStatsQuery,
    response: { 200: NetworksModel.getNetworkDevicesConnectionStatsResponse200 },
    detail: {
      tags: ['Wireless health'],
      summary: 'Aggregated connectivity info for this network, grouped by node',
      description: 'Aggregated connectivity info for this network, grouped by node',
      operationId: 'getNetworkDevicesConnectionStats',
    },
  })
  .get('/networks/:network_id/devices/latencyStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkDevicesLatencyStatsParams,
    query: NetworksModel.getNetworkDevicesLatencyStatsQuery,
    response: { 200: NetworksModel.getNetworkDevicesLatencyStatsResponse200 },
    detail: {
      tags: ['Wireless health'],
      summary: 'Aggregated latency info for this network, grouped by node',
      description: 'Aggregated latency info for this network, grouped by node',
      operationId: 'getNetworkDevicesLatencyStats',
    },
  })
  .get('/networks/:network_id/devices/:serial', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkDeviceParams,
    response: { 200: NetworksModel.getNetworkDeviceResponse200 },
    detail: {
      tags: ['Devices'],
      summary: 'Return a single device',
      description: 'Return a single device',
      operationId: 'getNetworkDevice',
    },
  })
  .put('/networks/:network_id/devices/:serial', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkDeviceParams,
    body: NetworksModel.updateNetworkDeviceBody,
    response: { 200: NetworksModel.updateNetworkDeviceResponse200 },
    detail: {
      tags: ['Devices'],
      summary: 'Update the attributes of a device',
      description: 'Update the attributes of a device',
      operationId: 'updateNetworkDevice',
    },
  })
  .get('/networks/:network_id/devices/:serial/connectionStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkDeviceConnectionStatsParams,
    query: NetworksModel.getNetworkDeviceConnectionStatsQuery,
    response: { 200: NetworksModel.getNetworkDeviceConnectionStatsResponse200 },
    detail: {
      tags: ['Wireless health'],
      summary: 'Aggregated connectivity info for a given AP on this network',
      description: 'Aggregated connectivity info for a given AP on this network',
      operationId: 'getNetworkDeviceConnectionStats',
    },
  })
  .get('/networks/:network_id/devices/:serial/latencyStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkDeviceLatencyStatsParams,
    query: NetworksModel.getNetworkDeviceLatencyStatsQuery,
    response: { 200: NetworksModel.getNetworkDeviceLatencyStatsResponse200 },
    detail: {
      tags: ['Wireless health'],
      summary: 'Aggregated latency info for a given AP on this network',
      description: 'Aggregated latency info for a given AP on this network',
      operationId: 'getNetworkDeviceLatencyStats',
    },
  })
  .get('/networks/:network_id/devices/:serial/lossAndLatencyHistory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkDeviceLossAndLatencyHistoryParams,
    query: NetworksModel.getNetworkDeviceLossAndLatencyHistoryQuery,
    response: { 200: NetworksModel.getNetworkDeviceLossAndLatencyHistoryResponse200 },
    detail: {
      tags: ['Devices'],
      summary:
        'Get the uplink loss percentage and latency in milliseconds for a wired network device.',
      description:
        'Get the uplink loss percentage and latency in milliseconds for a wired network device.',
      operationId: 'getNetworkDeviceLossAndLatencyHistory',
    },
  })
  .get('/networks/:network_id/devices/:serial/performance', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkDevicePerformanceParams,
    response: { 200: NetworksModel.getNetworkDevicePerformanceResponse200 },
    detail: {
      tags: ['Devices'],
      summary: 'Return the performance score for a single MX',
      description:
        'Return the performance score for a single MX. Only primary MX devices supported. If no data is available, a 204 error code is returned.',
      operationId: 'getNetworkDevicePerformance',
    },
  })
  .post('/networks/:network_id/devices/:serial/reboot', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.rebootNetworkDeviceParams,
    response: { 200: NetworksModel.rebootNetworkDeviceResponse200 },
    detail: {
      tags: ['Devices'],
      summary: 'Reboot a device',
      description: 'Reboot a device',
      operationId: 'rebootNetworkDevice',
    },
  })
  .post('/networks/:network_id/devices/:serial/remove', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.removeNetworkDeviceParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Devices'],
      summary: 'Remove a single device',
      description: 'Remove a single device',
      operationId: 'removeNetworkDevice',
    },
  })
  .get('/networks/:network_id/devices/:serial/uplink', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkDeviceUplinkParams,
    response: { 200: NetworksModel.getNetworkDeviceUplinkResponse200 },
    detail: {
      tags: ['Devices'],
      summary: 'Return the uplink information for a device.',
      description: 'Return the uplink information for a device.',
      operationId: 'getNetworkDeviceUplink',
    },
  })
  .get('/networks/:network_id/devices/:serial/wireless/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkDeviceWirelessStatusParams,
    response: { 200: NetworksModel.getNetworkDeviceWirelessStatusResponse200 },
    detail: {
      tags: ['SSIDs'],
      summary: 'Return the SSID statuses of an access point',
      description: 'Return the SSID statuses of an access point',
      operationId: 'getNetworkDeviceWirelessStatus',
    },
  })
  .get('/networks/:network_id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkEventsParams,
    query: NetworksModel.getNetworkEventsQuery,
    response: { 200: NetworksModel.getNetworkEventsResponse200 },
    detail: {
      tags: ['Events'],
      summary: 'List the events for the network',
      description: 'List the events for the network',
      operationId: 'getNetworkEvents',
    },
  })
  .get('/networks/:network_id/events/eventTypes', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkEventsEventTypesParams,
    response: { 200: NetworksModel.getNetworkEventsEventTypesResponse200 },
    detail: {
      tags: ['Events'],
      summary: 'List the event type to human-readable description',
      description: 'List the event type to human-readable description',
      operationId: 'getNetworkEventsEventTypes',
    },
  })
  .get('/networks/:network_id/failedConnections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkFailedConnectionsParams,
    query: NetworksModel.getNetworkFailedConnectionsQuery,
    response: { 200: NetworksModel.getNetworkFailedConnectionsResponse200 },
    detail: {
      tags: ['Wireless health'],
      summary: 'List of all failed client connection events on this network in a given time range',
      description:
        'List of all failed client connection events on this network in a given time range',
      operationId: 'getNetworkFailedConnections',
    },
  })
  .get('/networks/:network_id/firewalledServices', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkFirewalledServicesParams,
    response: { 200: NetworksModel.getNetworkFirewalledServicesResponse200 },
    detail: {
      tags: ['Firewalled services'],
      summary: 'List the appliance services and their accessibility rules',
      description: 'List the appliance services and their accessibility rules',
      operationId: 'getNetworkFirewalledServices',
    },
  })
  .get('/networks/:network_id/firewalledServices/:service', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkFirewalledServiceParams,
    response: { 200: NetworksModel.getNetworkFirewalledServiceResponse200 },
    detail: {
      tags: ['Firewalled services'],
      summary: "Return the accessibility settings of the given service ('ICMP', 'web', or 'SNMP')",
      description:
        "Return the accessibility settings of the given service ('ICMP', 'web', or 'SNMP')",
      operationId: 'getNetworkFirewalledService',
    },
  })
  .put('/networks/:network_id/firewalledServices/:service', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkFirewalledServiceParams,
    body: NetworksModel.updateNetworkFirewalledServiceBody,
    response: { 200: NetworksModel.updateNetworkFirewalledServiceResponse200 },
    detail: {
      tags: ['Firewalled services'],
      summary:
        "Updates the accessibility settings for the given service ('ICMP', 'web', or 'SNMP')",
      description:
        "Updates the accessibility settings for the given service ('ICMP', 'web', or 'SNMP')",
      operationId: 'updateNetworkFirewalledService',
    },
  })
  .get('/networks/:network_id/floorPlans', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkFloorPlansParams,
    response: { 200: NetworksModel.getNetworkFloorPlansResponse200 },
    detail: {
      tags: ['Floor plans'],
      summary: 'List the floor plans that belong to your network',
      description: 'List the floor plans that belong to your network',
      operationId: 'getNetworkFloorPlans',
    },
  })
  .post('/networks/:network_id/floorPlans', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkFloorPlanParams,
    body: NetworksModel.createNetworkFloorPlanBody,
    response: { 201: NetworksModel.createNetworkFloorPlanResponse201 },
    detail: {
      tags: ['Floor plans'],
      summary: 'Upload a floor plan',
      description: 'Upload a floor plan',
      operationId: 'createNetworkFloorPlan',
    },
  })
  .get('/networks/:network_id/floorPlans/:floorPlanId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkFloorPlanParams,
    response: { 200: NetworksModel.getNetworkFloorPlanResponse200 },
    detail: {
      tags: ['Floor plans'],
      summary: 'Find a floor plan by ID',
      description: 'Find a floor plan by ID',
      operationId: 'getNetworkFloorPlan',
    },
  })
  .put('/networks/:network_id/floorPlans/:floorPlanId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkFloorPlanParams,
    body: NetworksModel.updateNetworkFloorPlanBody,
    response: { 200: NetworksModel.updateNetworkFloorPlanResponse200 },
    detail: {
      tags: ['Floor plans'],
      summary: "Update a floor plan's geolocation and other meta data",
      description: "Update a floor plan's geolocation and other meta data",
      operationId: 'updateNetworkFloorPlan',
    },
  })
  .delete('/networks/:network_id/floorPlans/:floorPlanId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkFloorPlanParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Floor plans'],
      summary: 'Destroy a floor plan',
      description: 'Destroy a floor plan',
      operationId: 'deleteNetworkFloorPlan',
    },
  })
  .get('/networks/:network_id/l3FirewallRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkL3FirewallRulesParams,
    response: { 200: NetworksModel.getNetworkL3FirewallRulesResponse200 },
    detail: {
      tags: ['MX L3 outbound firewall'],
      summary: 'Return the L3 firewall rules for an MX network',
      description: 'Return the L3 firewall rules for an MX network',
      operationId: 'getNetworkL3FirewallRules',
    },
  })
  .put('/networks/:network_id/l3FirewallRules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkL3FirewallRulesParams,
    body: NetworksModel.updateNetworkL3FirewallRulesBody,
    response: { 200: NetworksModel.updateNetworkL3FirewallRulesResponse200 },
    detail: {
      tags: ['MX L3 outbound firewall'],
      summary: 'Update the L3 firewall rules of an MX network',
      description: 'Update the L3 firewall rules of an MX network',
      operationId: 'updateNetworkL3FirewallRules',
    },
  })
  .get('/networks/:network_id/l7FirewallRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkL7FirewallRulesParams,
    response: { 200: NetworksModel.getNetworkL7FirewallRulesResponse200 },
    detail: {
      tags: ['MX L7 firewall'],
      summary: 'List the MX L7 firewall rules for an MX network',
      description: 'List the MX L7 firewall rules for an MX network',
      operationId: 'getNetworkL7FirewallRules',
    },
  })
  .put('/networks/:network_id/l7FirewallRules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkL7FirewallRulesParams,
    body: NetworksModel.updateNetworkL7FirewallRulesBody,
    response: { 200: NetworksModel.updateNetworkL7FirewallRulesResponse200 },
    detail: {
      tags: ['MX L7 firewall'],
      summary: 'Update the MX L7 firewall rules for an MX network',
      description: 'Update the MX L7 firewall rules for an MX network',
      operationId: 'updateNetworkL7FirewallRules',
    },
  })
  .get('/networks/:network_id/l7FirewallRules/applicationCategories', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkL7FirewallRulesApplicationCategoriesParams,
    response: { 200: NetworksModel.getNetworkL7FirewallRulesApplicationCategoriesResponse200 },
    detail: {
      tags: ['MX L7 application categories'],
      summary:
        'Return the L7 firewall application categories and their associated applications for an MX network',
      description:
        'Return the L7 firewall application categories and their associated applications for an MX network',
      operationId: 'getNetworkL7FirewallRulesApplicationCategories',
    },
  })
  .get('/networks/:network_id/latencyStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkLatencyStatsParams,
    query: NetworksModel.getNetworkLatencyStatsQuery,
    response: { 200: NetworksModel.getNetworkLatencyStatsResponse200 },
    detail: {
      tags: ['Wireless health'],
      summary: 'Aggregated latency info for this network',
      description: 'Aggregated latency info for this network',
      operationId: 'getNetworkLatencyStats',
    },
  })
  .get('/networks/:network_id/merakiAuthUsers', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkMerakiAuthUsersParams,
    response: { 200: NetworksModel.getNetworkMerakiAuthUsersResponse200 },
    detail: {
      tags: ['Meraki auth users'],
      summary:
        'List the splash or RADIUS users configured under Meraki Authentication for a network',
      description:
        'List the splash or RADIUS users configured under Meraki Authentication for a network',
      operationId: 'getNetworkMerakiAuthUsers',
    },
  })
  .get('/networks/:network_id/merakiAuthUsers/:merakiAuthUserId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkMerakiAuthUserParams,
    response: { 200: NetworksModel.getNetworkMerakiAuthUserResponse200 },
    detail: {
      tags: ['Meraki auth users'],
      summary: 'Return the Meraki Auth splash or RADIUS user',
      description: 'Return the Meraki Auth splash or RADIUS user',
      operationId: 'getNetworkMerakiAuthUser',
    },
  })
  .get('/networks/:network_id/oneToManyNatRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkOneToManyNatRulesParams,
    response: { 200: NetworksModel.getNetworkOneToManyNatRulesResponse200 },
    detail: {
      tags: ['MX 1:Many NAT rules'],
      summary: 'Return the 1:Many NAT mapping rules for an MX network',
      description: 'Return the 1:Many NAT mapping rules for an MX network',
      operationId: 'getNetworkOneToManyNatRules',
    },
  })
  .put('/networks/:network_id/oneToManyNatRules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkOneToManyNatRulesParams,
    body: NetworksModel.updateNetworkOneToManyNatRulesBody,
    response: { 200: NetworksModel.updateNetworkOneToManyNatRulesResponse200 },
    detail: {
      tags: ['MX 1:Many NAT rules'],
      summary: 'Set the 1:Many NAT mapping rules for an MX network',
      description: 'Set the 1:Many NAT mapping rules for an MX network',
      operationId: 'updateNetworkOneToManyNatRules',
    },
  })
  .get('/networks/:network_id/oneToOneNatRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkOneToOneNatRulesParams,
    response: { 200: NetworksModel.getNetworkOneToOneNatRulesResponse200 },
    detail: {
      tags: ['MX 1:1 NAT rules'],
      summary: 'Return the 1:1 NAT mapping rules for an MX network',
      description: 'Return the 1:1 NAT mapping rules for an MX network',
      operationId: 'getNetworkOneToOneNatRules',
    },
  })
  .put('/networks/:network_id/oneToOneNatRules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkOneToOneNatRulesParams,
    body: NetworksModel.updateNetworkOneToOneNatRulesBody,
    response: { 200: NetworksModel.updateNetworkOneToOneNatRulesResponse200 },
    detail: {
      tags: ['MX 1:1 NAT rules'],
      summary: 'Set the 1:1 NAT mapping rules for an MX network',
      description: 'Set the 1:1 NAT mapping rules for an MX network',
      operationId: 'updateNetworkOneToOneNatRules',
    },
  })
  .get('/networks/:network_id/pii/piiKeys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkPiiPiiKeysParams,
    query: NetworksModel.getNetworkPiiPiiKeysQuery,
    response: { 200: NetworksModel.getNetworkPiiPiiKeysResponse200 },
    detail: {
      tags: ['PII'],
      summary:
        'List the keys required to access Personally Identifiable Information (PII) for a given identifier',
      description:
        'List the keys required to access Personally Identifiable Information (PII) for a given identifier. Exactly one identifier will be accepted. If the organization contains org-wide Systems Manager users matching the key provided then there will be an entry with the key "0" containing the applicable keys.\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/piiKeys\n```',
      operationId: 'getNetworkPiiPiiKeys',
    },
  })
  .get('/networks/:network_id/pii/requests', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkPiiRequestsParams,
    response: { 200: NetworksModel.getNetworkPiiRequestsResponse200 },
    detail: {
      tags: ['PII'],
      summary: 'List the PII requests for this network or organization',
      description:
        'List the PII requests for this network or organization\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/requests\n```',
      operationId: 'getNetworkPiiRequests',
    },
  })
  .post('/networks/:network_id/pii/requests', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkPiiRequestParams,
    body: NetworksModel.createNetworkPiiRequestBody,
    response: { 201: NetworksModel.createNetworkPiiRequestResponse201 },
    detail: {
      tags: ['PII'],
      summary: 'Submit a new delete or restrict processing PII request',
      description:
        'Submit a new delete or restrict processing PII request\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/requests\n```',
      operationId: 'createNetworkPiiRequest',
    },
  })
  .get('/networks/:network_id/pii/requests/:requestId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkPiiRequestParams,
    response: { 200: NetworksModel.getNetworkPiiRequestResponse200 },
    detail: {
      tags: ['PII'],
      summary: 'Return a PII request',
      description:
        'Return a PII request\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/requests/{requestId}\n```',
      operationId: 'getNetworkPiiRequest',
    },
  })
  .delete('/networks/:network_id/pii/requests/:requestId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkPiiRequestParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['PII'],
      summary: 'Delete a restrict processing PII request',
      description:
        'Delete a restrict processing PII request\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/requests/{requestId}\n```',
      operationId: 'deleteNetworkPiiRequest',
    },
  })
  .get('/networks/:network_id/pii/smDevicesForKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkPiiSmDevicesForKeyParams,
    query: NetworksModel.getNetworkPiiSmDevicesForKeyQuery,
    response: { 200: NetworksModel.getNetworkPiiSmDevicesForKeyResponse200 },
    detail: {
      tags: ['PII'],
      summary:
        'Given a piece of Personally Identifiable Information (PII), return the Systems Manager device ID(s) associated with that identifier',
      description:
        'Given a piece of Personally Identifiable Information (PII), return the Systems Manager device ID(s) associated with that identifier. These device IDs can be used with the Systems Manager API endpoints to retrieve device details. Exactly one identifier will be accepted.\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/smDevicesForKey\n```',
      operationId: 'getNetworkPiiSmDevicesForKey',
    },
  })
  .get('/networks/:network_id/pii/smOwnersForKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkPiiSmOwnersForKeyParams,
    query: NetworksModel.getNetworkPiiSmOwnersForKeyQuery,
    response: { 200: NetworksModel.getNetworkPiiSmOwnersForKeyResponse200 },
    detail: {
      tags: ['PII'],
      summary:
        'Given a piece of Personally Identifiable Information (PII), return the Systems Manager owner ID(s) associated with that identifier',
      description:
        'Given a piece of Personally Identifiable Information (PII), return the Systems Manager owner ID(s) associated with that identifier. These owner IDs can be used with the Systems Manager API endpoints to retrieve owner details. Exactly one identifier will be accepted.\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/smOwnersForKey\n```',
      operationId: 'getNetworkPiiSmOwnersForKey',
    },
  })
  .get('/networks/:network_id/portForwardingRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkPortForwardingRulesParams,
    response: { 200: NetworksModel.getNetworkPortForwardingRulesResponse200 },
    detail: {
      tags: ['MX port forwarding rules'],
      summary: 'Return the port forwarding rules for an MX network',
      description: 'Return the port forwarding rules for an MX network',
      operationId: 'getNetworkPortForwardingRules',
    },
  })
  .put('/networks/:network_id/portForwardingRules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkPortForwardingRulesParams,
    body: NetworksModel.updateNetworkPortForwardingRulesBody,
    response: { 200: NetworksModel.updateNetworkPortForwardingRulesResponse200 },
    detail: {
      tags: ['MX port forwarding rules'],
      summary: 'Update the port forwarding rules for an MX network',
      description: 'Update the port forwarding rules for an MX network',
      operationId: 'updateNetworkPortForwardingRules',
    },
  })
  .get('/networks/:network_id/security/intrusionSettings', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSecurityIntrusionSettingsParams,
    response: { 200: NetworksModel.getNetworkSecurityIntrusionSettingsResponse200 },
    detail: {
      tags: ['Intrusion settings'],
      summary: 'Returns all supported intrusion settings for an MX network',
      description: 'Returns all supported intrusion settings for an MX network',
      operationId: 'getNetworkSecurityIntrusionSettings',
    },
  })
  .put('/networks/:network_id/security/intrusionSettings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSecurityIntrusionSettingsParams,
    body: NetworksModel.updateNetworkSecurityIntrusionSettingsBody,
    response: { 200: NetworksModel.updateNetworkSecurityIntrusionSettingsResponse200 },
    detail: {
      tags: ['Intrusion settings'],
      summary: 'Set the supported intrusion settings for an MX network',
      description: 'Set the supported intrusion settings for an MX network',
      operationId: 'updateNetworkSecurityIntrusionSettings',
    },
  })
  .get('/networks/:network_id/security/malwareSettings', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSecurityMalwareSettingsParams,
    response: { 200: NetworksModel.getNetworkSecurityMalwareSettingsResponse200 },
    detail: {
      tags: ['Malware settings'],
      summary: 'Returns all supported malware settings for an MX network',
      description: 'Returns all supported malware settings for an MX network',
      operationId: 'getNetworkSecurityMalwareSettings',
    },
  })
  .put('/networks/:network_id/security/malwareSettings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSecurityMalwareSettingsParams,
    body: NetworksModel.updateNetworkSecurityMalwareSettingsBody,
    response: { 200: NetworksModel.updateNetworkSecurityMalwareSettingsResponse200 },
    detail: {
      tags: ['Malware settings'],
      summary: 'Set the supported malware settings for an MX network',
      description: 'Set the supported malware settings for an MX network',
      operationId: 'updateNetworkSecurityMalwareSettings',
    },
  })
  .get('/networks/:network_id/securityEvents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSecurityEventsParams,
    query: NetworksModel.getNetworkSecurityEventsQuery,
    response: { 200: NetworksModel.getNetworkSecurityEventsResponse200 },
    detail: {
      tags: ['Security events'],
      summary: 'List the security events (intrusion detection only) for a network',
      description: 'List the security events (intrusion detection only) for a network',
      operationId: 'getNetworkSecurityEvents',
    },
  })
  .get('/networks/:network_id/siteToSiteVpn', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSiteToSiteVpnParams,
    response: { 200: NetworksModel.getNetworkSiteToSiteVpnResponse200 },
    detail: {
      tags: ['Networks'],
      summary: 'Return the site-to-site VPN settings of a network',
      description: 'Return the site-to-site VPN settings of a network. Only valid for MX networks.',
      operationId: 'getNetworkSiteToSiteVpn',
    },
  })
  .put('/networks/:network_id/siteToSiteVpn', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSiteToSiteVpnParams,
    body: NetworksModel.updateNetworkSiteToSiteVpnBody,
    response: { 200: NetworksModel.updateNetworkSiteToSiteVpnResponse200 },
    detail: {
      tags: ['Networks'],
      summary: 'Update the site-to-site VPN settings of a network',
      description:
        'Update the site-to-site VPN settings of a network. Only valid for MX networks in NAT mode.',
      operationId: 'updateNetworkSiteToSiteVpn',
    },
  })
  .post('/networks/:network_id/sm/bypassActivationLockAttempts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkSmBypassActivationLockAttemptParams,
    body: NetworksModel.createNetworkSmBypassActivationLockAttemptBody,
    response: { 201: NetworksModel.createNetworkSmBypassActivationLockAttemptResponse201 },
    detail: {
      tags: ['SM'],
      summary: 'Bypass activation lock attempt',
      description: 'Bypass activation lock attempt',
      operationId: 'createNetworkSmBypassActivationLockAttempt',
    },
  })
  .get('/networks/:network_id/sm/bypassActivationLockAttempts/:attemptId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmBypassActivationLockAttemptParams,
    response: { 200: NetworksModel.getNetworkSmBypassActivationLockAttemptResponse200 },
    detail: {
      tags: ['SM'],
      summary: 'Bypass activation lock attempt status',
      description: 'Bypass activation lock attempt status',
      operationId: 'getNetworkSmBypassActivationLockAttempt',
    },
  })
  .put('/networks/:network_id/sm/device/fields', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSmDeviceFieldsParams,
    body: NetworksModel.updateNetworkSmDeviceFieldsBody,
    response: { 200: NetworksModel.updateNetworkSmDeviceFieldsResponse200 },
    detail: {
      tags: ['SM'],
      summary: 'Modify the fields of a device',
      description: 'Modify the fields of a device',
      operationId: 'updateNetworkSmDeviceFields',
    },
  })
  .put('/networks/:network_id/sm/device/wipe', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.wipeNetworkSmDeviceParams,
    body: NetworksModel.wipeNetworkSmDeviceBody,
    response: { 200: NetworksModel.wipeNetworkSmDeviceResponse200 },
    detail: {
      tags: ['SM'],
      summary: 'Wipe a device',
      description: 'Wipe a device',
      operationId: 'wipeNetworkSmDevice',
    },
  })
  .post('/networks/:network_id/sm/device/:deviceId/refreshDetails', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.refreshNetworkSmDeviceDetailsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['SM'],
      summary: 'Refresh the details of a device',
      description: 'Refresh the details of a device',
      operationId: 'refreshNetworkSmDeviceDetails',
    },
  })
  .get('/networks/:network_id/sm/devices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmDevicesParams,
    query: NetworksModel.getNetworkSmDevicesQuery,
    response: { 200: NetworksModel.getNetworkSmDevicesResponse200 },
    detail: {
      tags: ['SM'],
      summary:
        'List the devices enrolled in an SM network with various specified fields and filters',
      description:
        'List the devices enrolled in an SM network with various specified fields and filters',
      operationId: 'getNetworkSmDevices',
    },
  })
  .put('/networks/:network_id/sm/devices/checkin', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.checkinNetworkSmDevicesParams,
    body: NetworksModel.checkinNetworkSmDevicesBody,
    response: { 200: NetworksModel.checkinNetworkSmDevicesResponse200 },
    detail: {
      tags: ['SM'],
      summary: 'Force check-in a set of devices',
      description: 'Force check-in a set of devices',
      operationId: 'checkinNetworkSmDevices',
    },
  })
  .put('/networks/:network_id/sm/devices/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSmDevicesTagsParams,
    body: NetworksModel.updateNetworkSmDevicesTagsBody,
    response: { 200: NetworksModel.updateNetworkSmDevicesTagsResponse200 },
    detail: {
      tags: ['SM'],
      summary: 'Add, delete, or update the tags of a set of devices',
      description: 'Add, delete, or update the tags of a set of devices',
      operationId: 'updateNetworkSmDevicesTags',
    },
  })
  .post('/networks/:network_id/sm/devices/:deviceId/unenroll', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.unenrollNetworkSmDeviceParams,
    response: { 200: NetworksModel.unenrollNetworkSmDeviceResponse200 },
    detail: {
      tags: ['SM'],
      summary: 'Unenroll a device',
      description: 'Unenroll a device',
      operationId: 'unenrollNetworkSmDevice',
    },
  })
  .get('/networks/:network_id/sm/profiles', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmProfilesParams,
    response: { 200: NetworksModel.getNetworkSmProfilesResponse200 },
    detail: {
      tags: ['SM'],
      summary: 'List all the profiles in the network',
      description: 'List all the profiles in the network',
      operationId: 'getNetworkSmProfiles',
    },
  })
  .get('/networks/:network_id/sm/targetGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmTargetGroupsParams,
    query: NetworksModel.getNetworkSmTargetGroupsQuery,
    response: { 200: NetworksModel.getNetworkSmTargetGroupsResponse200 },
    detail: {
      tags: ['Named tag scope'],
      summary: 'List the target groups in this network',
      description: 'List the target groups in this network',
      operationId: 'getNetworkSmTargetGroups',
    },
  })
  .post('/networks/:network_id/sm/targetGroups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkSmTargetGroupParams,
    body: NetworksModel.createNetworkSmTargetGroupBody,
    response: { 201: NetworksModel.createNetworkSmTargetGroupResponse201 },
    detail: {
      tags: ['Named tag scope'],
      summary: 'Add a target group',
      description: 'Add a target group',
      operationId: 'createNetworkSmTargetGroup',
    },
  })
  .get('/networks/:network_id/sm/targetGroups/:targetGroupId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmTargetGroupParams,
    query: NetworksModel.getNetworkSmTargetGroupQuery,
    response: { 200: NetworksModel.getNetworkSmTargetGroupResponse200 },
    detail: {
      tags: ['Named tag scope'],
      summary: 'Return a target group',
      description: 'Return a target group',
      operationId: 'getNetworkSmTargetGroup',
    },
  })
  .put('/networks/:network_id/sm/targetGroups/:targetGroupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSmTargetGroupParams,
    body: NetworksModel.updateNetworkSmTargetGroupBody,
    response: { 200: NetworksModel.updateNetworkSmTargetGroupResponse200 },
    detail: {
      tags: ['Named tag scope'],
      summary: 'Update a target group',
      description: 'Update a target group',
      operationId: 'updateNetworkSmTargetGroup',
    },
  })
  .delete('/networks/:network_id/sm/targetGroups/:targetGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkSmTargetGroupParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Named tag scope'],
      summary: 'Delete a target group from a network',
      description: 'Delete a target group from a network',
      operationId: 'deleteNetworkSmTargetGroup',
    },
  })
  .get('/networks/:network_id/sm/user/:userId/deviceProfiles', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmUserDeviceProfilesParams,
    response: { 200: NetworksModel.getNetworkSmUserDeviceProfilesResponse200 },
    detail: {
      tags: ['SM'],
      summary: 'Get the profiles associated with a user',
      description: 'Get the profiles associated with a user',
      operationId: 'getNetworkSmUserDeviceProfiles',
    },
  })
  .get('/networks/:network_id/sm/user/:userId/softwares', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmUserSoftwaresParams,
    response: { 200: NetworksModel.getNetworkSmUserSoftwaresResponse200 },
    detail: {
      tags: ['SM'],
      summary: 'Get a list of softwares associated with a user',
      description: 'Get a list of softwares associated with a user',
      operationId: 'getNetworkSmUserSoftwares',
    },
  })
  .get('/networks/:network_id/sm/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmUsersParams,
    query: NetworksModel.getNetworkSmUsersQuery,
    response: { 200: NetworksModel.getNetworkSmUsersResponse200 },
    detail: {
      tags: ['SM'],
      summary: 'List the owners in an SM network with various specified fields and filters',
      description: 'List the owners in an SM network with various specified fields and filters',
      operationId: 'getNetworkSmUsers',
    },
  })
  .get('/networks/:network_id/sm/:deviceId/cellularUsageHistory', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmCellularUsageHistoryParams,
    response: { 200: NetworksModel.getNetworkSmCellularUsageHistoryResponse200 },
    detail: {
      tags: ['SM'],
      summary: "Return the client's daily cellular data usage history",
      description:
        "Return the client's daily cellular data usage history. Usage data is in kilobytes.",
      operationId: 'getNetworkSmCellularUsageHistory',
    },
  })
  .get('/networks/:network_id/sm/:deviceId/certs', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmCertsParams,
    response: { 200: NetworksModel.getNetworkSmCertsResponse200 },
    detail: {
      tags: ['SM'],
      summary: 'List the certs on a device',
      description: 'List the certs on a device',
      operationId: 'getNetworkSmCerts',
    },
  })
  .get('/networks/:network_id/sm/:deviceId/deviceProfiles', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmDeviceProfilesParams,
    response: { 200: NetworksModel.getNetworkSmDeviceProfilesResponse200 },
    detail: {
      tags: ['SM'],
      summary: 'Get the profiles associated with a device',
      description: 'Get the profiles associated with a device',
      operationId: 'getNetworkSmDeviceProfiles',
    },
  })
  .get('/networks/:network_id/sm/:deviceId/networkAdapters', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmNetworkAdaptersParams,
    response: { 200: NetworksModel.getNetworkSmNetworkAdaptersResponse200 },
    detail: {
      tags: ['SM'],
      summary: 'List the network adapters of a device',
      description: 'List the network adapters of a device',
      operationId: 'getNetworkSmNetworkAdapters',
    },
  })
  .get('/networks/:network_id/sm/:deviceId/restrictions', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmRestrictionsParams,
    response: { 200: NetworksModel.getNetworkSmRestrictionsResponse200 },
    detail: {
      tags: ['SM'],
      summary: 'List the restrictions on a device',
      description: 'List the restrictions on a device',
      operationId: 'getNetworkSmRestrictions',
    },
  })
  .get('/networks/:network_id/sm/:deviceId/securityCenters', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmSecurityCentersParams,
    response: { 200: NetworksModel.getNetworkSmSecurityCentersResponse200 },
    detail: {
      tags: ['SM'],
      summary: 'List the security centers on a device',
      description: 'List the security centers on a device',
      operationId: 'getNetworkSmSecurityCenters',
    },
  })
  .get('/networks/:network_id/sm/:deviceId/softwares', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmSoftwaresParams,
    response: { 200: NetworksModel.getNetworkSmSoftwaresResponse200 },
    detail: {
      tags: ['SM'],
      summary: 'Get a list of softwares associated with a device',
      description: 'Get a list of softwares associated with a device',
      operationId: 'getNetworkSmSoftwares',
    },
  })
  .get('/networks/:network_id/sm/:deviceId/wlanLists', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmWlanListsParams,
    response: { 200: NetworksModel.getNetworkSmWlanListsResponse200 },
    detail: {
      tags: ['SM'],
      summary: 'List the saved SSID names on a device',
      description: 'List the saved SSID names on a device',
      operationId: 'getNetworkSmWlanLists',
    },
  })
  .get('/networks/:network_id/snmpSettings', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSnmpSettingsParams,
    response: { 200: NetworksModel.getNetworkSnmpSettingsResponse200 },
    detail: {
      tags: ['SNMP settings'],
      summary: 'Return the SNMP settings for a network',
      description: 'Return the SNMP settings for a network',
      operationId: 'getNetworkSnmpSettings',
    },
  })
  .get('/networks/:network_id/splashLoginAttempts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSplashLoginAttemptsParams,
    query: NetworksModel.getNetworkSplashLoginAttemptsQuery,
    response: { 200: NetworksModel.getNetworkSplashLoginAttemptsResponse200 },
    detail: {
      tags: ['Splash login attempts'],
      summary: 'List the splash login attempts for a network',
      description: 'List the splash login attempts for a network',
      operationId: 'getNetworkSplashLoginAttempts',
    },
  })
  .post('/networks/:network_id/split', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.splitNetworkParams,
    response: { 200: NetworksModel.splitNetworkResponse200 },
    detail: {
      tags: ['Networks'],
      summary: 'Split a combined network into individual networks for each type of device',
      description: 'Split a combined network into individual networks for each type of device',
      operationId: 'splitNetwork',
    },
  })
  .get('/networks/:network_id/ssids', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSsidsParams,
    response: { 200: NetworksModel.getNetworkSsidsResponse200 },
    detail: {
      tags: ['SSIDs'],
      summary: 'List the SSIDs in a network',
      description:
        'List the SSIDs in a network. Supports networks with access points or wireless-enabled security appliances and teleworker gateways.',
      operationId: 'getNetworkSsids',
    },
  })
  .get('/networks/:network_id/ssids/:number', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSsidParams,
    response: { 200: NetworksModel.getNetworkSsidResponse200 },
    detail: {
      tags: ['SSIDs'],
      summary: 'Return a single SSID',
      description: 'Return a single SSID',
      operationId: 'getNetworkSsid',
    },
  })
  .put('/networks/:network_id/ssids/:number', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSsidParams,
    body: NetworksModel.updateNetworkSsidBody,
    response: { 200: NetworksModel.updateNetworkSsidResponse200 },
    detail: {
      tags: ['SSIDs'],
      summary: 'Update the attributes of an SSID',
      description: 'Update the attributes of an SSID',
      operationId: 'updateNetworkSsid',
    },
  })
  .get('/networks/:network_id/ssids/:number/l3FirewallRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSsidL3FirewallRulesParams,
    response: { 200: NetworksModel.getNetworkSsidL3FirewallRulesResponse200 },
    detail: {
      tags: ['MR L3 firewall'],
      summary: 'Return the L3 firewall rules for an SSID on an MR network',
      description: 'Return the L3 firewall rules for an SSID on an MR network',
      operationId: 'getNetworkSsidL3FirewallRules',
    },
  })
  .put('/networks/:network_id/ssids/:number/l3FirewallRules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSsidL3FirewallRulesParams,
    body: NetworksModel.updateNetworkSsidL3FirewallRulesBody,
    response: { 200: NetworksModel.updateNetworkSsidL3FirewallRulesResponse200 },
    detail: {
      tags: ['MR L3 firewall'],
      summary: 'Update the L3 firewall rules of an SSID on an MR network',
      description: 'Update the L3 firewall rules of an SSID on an MR network',
      operationId: 'updateNetworkSsidL3FirewallRules',
    },
  })
  .get('/networks/:network_id/ssids/:number/splashSettings', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSsidSplashSettingsParams,
    response: { 200: NetworksModel.getNetworkSsidSplashSettingsResponse200 },
    detail: {
      tags: ['Splash settings'],
      summary: 'Display the splash page settings for the given SSID',
      description: 'Display the splash page settings for the given SSID',
      operationId: 'getNetworkSsidSplashSettings',
    },
  })
  .put('/networks/:network_id/ssids/:number/splashSettings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSsidSplashSettingsParams,
    body: NetworksModel.updateNetworkSsidSplashSettingsBody,
    response: { 200: NetworksModel.updateNetworkSsidSplashSettingsResponse200 },
    detail: {
      tags: ['Splash settings'],
      summary: 'Modify the splash page settings for the given SSID',
      description: 'Modify the splash page settings for the given SSID',
      operationId: 'updateNetworkSsidSplashSettings',
    },
  })
  .get('/networks/:network_id/staticRoutes', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkStaticRoutesParams,
    response: { 200: NetworksModel.getNetworkStaticRoutesResponse200 },
    detail: {
      tags: ['MX static routes'],
      summary: 'List the static routes for an MX or teleworker network',
      description: 'List the static routes for an MX or teleworker network',
      operationId: 'getNetworkStaticRoutes',
    },
  })
  .post('/networks/:network_id/staticRoutes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkStaticRouteParams,
    body: NetworksModel.createNetworkStaticRouteBody,
    response: { 201: NetworksModel.createNetworkStaticRouteResponse201 },
    detail: {
      tags: ['MX static routes'],
      summary: 'Add a static route for an MX or teleworker network',
      description: 'Add a static route for an MX or teleworker network',
      operationId: 'createNetworkStaticRoute',
    },
  })
  .get('/networks/:network_id/staticRoutes/:staticRouteId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkStaticRouteParams,
    response: { 200: NetworksModel.getNetworkStaticRouteResponse200 },
    detail: {
      tags: ['MX static routes'],
      summary: 'Return a static route for an MX or teleworker network',
      description: 'Return a static route for an MX or teleworker network',
      operationId: 'getNetworkStaticRoute',
    },
  })
  .put('/networks/:network_id/staticRoutes/:staticRouteId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkStaticRouteParams,
    body: NetworksModel.updateNetworkStaticRouteBody,
    response: { 200: NetworksModel.updateNetworkStaticRouteResponse200 },
    detail: {
      tags: ['MX static routes'],
      summary: 'Update a static route for an MX or teleworker network',
      description: 'Update a static route for an MX or teleworker network',
      operationId: 'updateNetworkStaticRoute',
    },
  })
  .delete('/networks/:network_id/staticRoutes/:staticRouteId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkStaticRouteParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['MX static routes'],
      summary: 'Delete a static route from an MX or teleworker network',
      description: 'Delete a static route from an MX or teleworker network',
      operationId: 'deleteNetworkStaticRoute',
    },
  })
  .post('/networks/:network_id/swapWarmSpare', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.swapNetworkWarmSpareParams,
    response: { 200: NetworksModel.swapNetworkWarmSpareResponse200 },
    detail: {
      tags: ['MX warm spare settings'],
      summary: 'Swap MX primary and warm spare appliances',
      description: 'Swap MX primary and warm spare appliances',
      operationId: 'swapNetworkWarmSpare',
    },
  })
  .get('/networks/:network_id/switch/linkAggregations', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchLinkAggregationsParams,
    response: { 200: NetworksModel.getNetworkSwitchLinkAggregationsResponse200 },
    detail: {
      tags: ['Link aggregations'],
      summary: 'List link aggregation groups',
      description: 'List link aggregation groups',
      operationId: 'getNetworkSwitchLinkAggregations',
    },
  })
  .post('/networks/:network_id/switch/linkAggregations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkSwitchLinkAggregationParams,
    body: NetworksModel.createNetworkSwitchLinkAggregationBody,
    response: { 201: NetworksModel.createNetworkSwitchLinkAggregationResponse201 },
    detail: {
      tags: ['Link aggregations'],
      summary: 'Create a link aggregation group',
      description: 'Create a link aggregation group',
      operationId: 'createNetworkSwitchLinkAggregation',
    },
  })
  .put(
    '/networks/:network_id/switch/linkAggregations/:linkAggregationId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: NetworksModel.updateNetworkSwitchLinkAggregationParams,
      body: NetworksModel.updateNetworkSwitchLinkAggregationBody,
      response: { 200: NetworksModel.updateNetworkSwitchLinkAggregationResponse200 },
      detail: {
        tags: ['Link aggregations'],
        summary: 'Update a link aggregation group',
        description: 'Update a link aggregation group',
        operationId: 'updateNetworkSwitchLinkAggregation',
      },
    },
  )
  .delete('/networks/:network_id/switch/linkAggregations/:linkAggregationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkSwitchLinkAggregationParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Link aggregations'],
      summary: 'Split a link aggregation group into separate ports',
      description: 'Split a link aggregation group into separate ports',
      operationId: 'deleteNetworkSwitchLinkAggregation',
    },
  })
  .get('/networks/:network_id/switch/portSchedules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchPortSchedulesParams,
    response: { 200: NetworksModel.getNetworkSwitchPortSchedulesResponse200 },
    detail: {
      tags: ['Switch port schedules'],
      summary: 'List switch port schedules',
      description: 'List switch port schedules',
      operationId: 'getNetworkSwitchPortSchedules',
    },
  })
  .post('/networks/:network_id/switch/portSchedules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkSwitchPortScheduleParams,
    body: NetworksModel.createNetworkSwitchPortScheduleBody,
    response: { 201: NetworksModel.createNetworkSwitchPortScheduleResponse201 },
    detail: {
      tags: ['Switch port schedules'],
      summary: 'Add a switch port schedule',
      description: 'Add a switch port schedule',
      operationId: 'createNetworkSwitchPortSchedule',
    },
  })
  .put('/networks/:network_id/switch/portSchedules/:portScheduleId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSwitchPortScheduleParams,
    body: NetworksModel.updateNetworkSwitchPortScheduleBody,
    response: { 200: NetworksModel.updateNetworkSwitchPortScheduleResponse200 },
    detail: {
      tags: ['Switch port schedules'],
      summary: 'Update a switch port schedule',
      description: 'Update a switch port schedule',
      operationId: 'updateNetworkSwitchPortSchedule',
    },
  })
  .delete('/networks/:network_id/switch/portSchedules/:portScheduleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkSwitchPortScheduleParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Switch port schedules'],
      summary: 'Delete a switch port schedule',
      description: 'Delete a switch port schedule',
      operationId: 'deleteNetworkSwitchPortSchedule',
    },
  })
  .get('/networks/:network_id/switch/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchSettingsParams,
    response: { 200: NetworksModel.getNetworkSwitchSettingsResponse200 },
    detail: {
      tags: ['Switch settings'],
      summary: 'Returns the switch network settings',
      description: 'Returns the switch network settings',
      operationId: 'getNetworkSwitchSettings',
    },
  })
  .put('/networks/:network_id/switch/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSwitchSettingsParams,
    body: NetworksModel.updateNetworkSwitchSettingsBody,
    response: { 200: NetworksModel.updateNetworkSwitchSettingsResponse200 },
    detail: {
      tags: ['Switch settings'],
      summary: 'Update switch network settings',
      description: 'Update switch network settings',
      operationId: 'updateNetworkSwitchSettings',
    },
  })
  .get('/networks/:network_id/switch/settings/mtu', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchSettingsMtuParams,
    response: { 200: NetworksModel.getNetworkSwitchSettingsMtuResponse200 },
    detail: {
      tags: ['Switch settings'],
      summary: 'Return the MTU configuration',
      description: 'Return the MTU configuration',
      operationId: 'getNetworkSwitchSettingsMtu',
    },
  })
  .put('/networks/:network_id/switch/settings/mtu', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSwitchSettingsMtuParams,
    body: NetworksModel.updateNetworkSwitchSettingsMtuBody,
    response: { 200: NetworksModel.updateNetworkSwitchSettingsMtuResponse200 },
    detail: {
      tags: ['Switch settings'],
      summary: 'Update the MTU configuration',
      description: 'Update the MTU configuration',
      operationId: 'updateNetworkSwitchSettingsMtu',
    },
  })
  .get('/networks/:network_id/switch/settings/multicast', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchSettingsMulticastParams,
    response: { 200: NetworksModel.getNetworkSwitchSettingsMulticastResponse200 },
    detail: {
      tags: ['Switch settings'],
      summary: 'Return multicast settings for a network',
      description: 'Return multicast settings for a network',
      operationId: 'getNetworkSwitchSettingsMulticast',
    },
  })
  .put('/networks/:network_id/switch/settings/multicast', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSwitchSettingsMulticastParams,
    body: NetworksModel.updateNetworkSwitchSettingsMulticastBody,
    response: { 200: NetworksModel.updateNetworkSwitchSettingsMulticastResponse200 },
    detail: {
      tags: ['Switch settings'],
      summary: 'Update multicast settings for a network',
      description: 'Update multicast settings for a network',
      operationId: 'updateNetworkSwitchSettingsMulticast',
    },
  })
  .get('/networks/:network_id/switch/settings/qosRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchSettingsQosRulesParams,
    response: { 200: NetworksModel.getNetworkSwitchSettingsQosRulesResponse200 },
    detail: {
      tags: ['Switch settings'],
      summary: 'List quality of service rules',
      description: 'List quality of service rules',
      operationId: 'getNetworkSwitchSettingsQosRules',
    },
  })
  .post('/networks/:network_id/switch/settings/qosRules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkSwitchSettingsQosRuleParams,
    body: NetworksModel.createNetworkSwitchSettingsQosRuleBody,
    response: { 201: NetworksModel.createNetworkSwitchSettingsQosRuleResponse201 },
    detail: {
      tags: ['Switch settings'],
      summary: 'Add a quality of service rule',
      description: 'Add a quality of service rule',
      operationId: 'createNetworkSwitchSettingsQosRule',
    },
  })
  .get('/networks/:network_id/switch/settings/qosRules/order', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchSettingsQosRulesOrderParams,
    response: { 200: NetworksModel.getNetworkSwitchSettingsQosRulesOrderResponse200 },
    detail: {
      tags: ['Switch settings'],
      summary:
        'Return the quality of service rule IDs by order in which they will be processed by the switch',
      description:
        'Return the quality of service rule IDs by order in which they will be processed by the switch',
      operationId: 'getNetworkSwitchSettingsQosRulesOrder',
    },
  })
  .put('/networks/:network_id/switch/settings/qosRules/order', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSwitchSettingsQosRulesOrderParams,
    body: NetworksModel.updateNetworkSwitchSettingsQosRulesOrderBody,
    response: { 200: NetworksModel.updateNetworkSwitchSettingsQosRulesOrderResponse200 },
    detail: {
      tags: ['Switch settings'],
      summary: 'Update the order in which the rules should be processed by the switch',
      description: 'Update the order in which the rules should be processed by the switch',
      operationId: 'updateNetworkSwitchSettingsQosRulesOrder',
    },
  })
  .get('/networks/:network_id/switch/settings/qosRules/:qosRuleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchSettingsQosRuleParams,
    response: { 200: NetworksModel.getNetworkSwitchSettingsQosRuleResponse200 },
    detail: {
      tags: ['Switch settings'],
      summary: 'Return a quality of service rule',
      description: 'Return a quality of service rule',
      operationId: 'getNetworkSwitchSettingsQosRule',
    },
  })
  .put('/networks/:network_id/switch/settings/qosRules/:qosRuleId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSwitchSettingsQosRuleParams,
    body: NetworksModel.updateNetworkSwitchSettingsQosRuleBody,
    response: { 200: NetworksModel.updateNetworkSwitchSettingsQosRuleResponse200 },
    detail: {
      tags: ['Switch settings'],
      summary: 'Update a quality of service rule',
      description: 'Update a quality of service rule',
      operationId: 'updateNetworkSwitchSettingsQosRule',
    },
  })
  .delete('/networks/:network_id/switch/settings/qosRules/:qosRuleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkSwitchSettingsQosRuleParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Switch settings'],
      summary: 'Delete a quality of service rule',
      description: 'Delete a quality of service rule',
      operationId: 'deleteNetworkSwitchSettingsQosRule',
    },
  })
  .get('/networks/:network_id/switch/settings/stormControl', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchSettingsStormControlParams,
    response: { 200: NetworksModel.getNetworkSwitchSettingsStormControlResponse200 },
    detail: {
      tags: ['Switch settings'],
      summary: 'Return the storm control configuration for a switch network',
      description: 'Return the storm control configuration for a switch network',
      operationId: 'getNetworkSwitchSettingsStormControl',
    },
  })
  .put('/networks/:network_id/switch/settings/stormControl', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSwitchSettingsStormControlParams,
    body: NetworksModel.updateNetworkSwitchSettingsStormControlBody,
    response: { 200: NetworksModel.updateNetworkSwitchSettingsStormControlResponse200 },
    detail: {
      tags: ['Switch settings'],
      summary: 'Update the storm control configuration for a switch network',
      description: 'Update the storm control configuration for a switch network',
      operationId: 'updateNetworkSwitchSettingsStormControl',
    },
  })
  .get('/networks/:network_id/switchStacks', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchStacksParams,
    response: { 200: NetworksModel.getNetworkSwitchStacksResponse200 },
    detail: {
      tags: ['Switch stacks'],
      summary: 'List the switch stacks in a network',
      description: 'List the switch stacks in a network',
      operationId: 'getNetworkSwitchStacks',
    },
  })
  .post('/networks/:network_id/switchStacks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkSwitchStackParams,
    body: NetworksModel.createNetworkSwitchStackBody,
    response: { 201: NetworksModel.createNetworkSwitchStackResponse201 },
    detail: {
      tags: ['Switch stacks'],
      summary: 'Create a stack',
      description: 'Create a stack',
      operationId: 'createNetworkSwitchStack',
    },
  })
  .get('/networks/:network_id/switchStacks/:switchStackId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSwitchStackParams,
    response: { 200: NetworksModel.getNetworkSwitchStackResponse200 },
    detail: {
      tags: ['Switch stacks'],
      summary: 'Show a switch stack',
      description: 'Show a switch stack',
      operationId: 'getNetworkSwitchStack',
    },
  })
  .delete('/networks/:network_id/switchStacks/:switchStackId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkSwitchStackParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Switch stacks'],
      summary: 'Delete a stack',
      description: 'Delete a stack',
      operationId: 'deleteNetworkSwitchStack',
    },
  })
  .post('/networks/:network_id/switchStacks/:switchStackId/add', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.addNetworkSwitchStackParams,
    body: NetworksModel.addNetworkSwitchStackBody,
    response: { 200: NetworksModel.addNetworkSwitchStackResponse200 },
    detail: {
      tags: ['Switch stacks'],
      summary: 'Add a switch to a stack',
      description: 'Add a switch to a stack',
      operationId: 'addNetworkSwitchStack',
    },
  })
  .post('/networks/:network_id/switchStacks/:switchStackId/remove', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.removeNetworkSwitchStackParams,
    body: NetworksModel.removeNetworkSwitchStackBody,
    response: { 200: NetworksModel.removeNetworkSwitchStackResponse200 },
    detail: {
      tags: ['Switch stacks'],
      summary: 'Remove a switch from a stack',
      description: 'Remove a switch from a stack',
      operationId: 'removeNetworkSwitchStack',
    },
  })
  .get('/networks/:network_id/syslogServers', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSyslogServersParams,
    response: { 200: NetworksModel.getNetworkSyslogServersResponse200 },
    detail: {
      tags: ['Syslog servers'],
      summary: 'List the syslog servers for a network',
      description: 'List the syslog servers for a network',
      operationId: 'getNetworkSyslogServers',
    },
  })
  .put('/networks/:network_id/syslogServers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkSyslogServersParams,
    body: NetworksModel.updateNetworkSyslogServersBody,
    response: { 200: NetworksModel.updateNetworkSyslogServersResponse200 },
    detail: {
      tags: ['Syslog servers'],
      summary: 'Update the syslog servers for a network',
      description: 'Update the syslog servers for a network',
      operationId: 'updateNetworkSyslogServers',
    },
  })
  .get('/networks/:network_id/traffic', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkTrafficParams,
    query: NetworksModel.getNetworkTrafficQuery,
    response: { 200: NetworksModel.getNetworkTrafficResponse200 },
    detail: {
      tags: ['Networks'],
      summary: 'Return the traffic analysis data for this network',
      description:
        'Return the traffic analysis data for this network. Traffic analysis with hostname visibility must be enabled on the network.',
      operationId: 'getNetworkTraffic',
    },
  })
  .post('/networks/:network_id/unbind', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.unbindNetworkParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Networks'],
      summary: 'Unbind a network from a template.',
      description: 'Unbind a network from a template.',
      operationId: 'unbindNetwork',
    },
  })
  .get('/networks/:network_id/uplinkSettings', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkUplinkSettingsParams,
    response: { 200: NetworksModel.getNetworkUplinkSettingsResponse200 },
    detail: {
      tags: ['Traffic shaping uplink settings'],
      summary: 'Returns the uplink settings for your MX network.',
      description: 'Returns the uplink settings for your MX network.',
      operationId: 'getNetworkUplinkSettings',
    },
  })
  .put('/networks/:network_id/uplinkSettings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkUplinkSettingsParams,
    body: NetworksModel.updateNetworkUplinkSettingsBody,
    response: { 200: NetworksModel.updateNetworkUplinkSettingsResponse200 },
    detail: {
      tags: ['Traffic shaping uplink settings'],
      summary: 'Updates the uplink settings for your MX network.',
      description: 'Updates the uplink settings for your MX network.',
      operationId: 'updateNetworkUplinkSettings',
    },
  })
  .get('/networks/:network_id/vlans', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkVlansParams,
    response: { 200: NetworksModel.getNetworkVlansResponse200 },
    detail: {
      tags: ['VLANs'],
      summary: 'List the VLANs for an MX network',
      description: 'List the VLANs for an MX network',
      operationId: 'getNetworkVlans',
    },
  })
  .post('/networks/:network_id/vlans', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkVlanParams,
    body: NetworksModel.createNetworkVlanBody,
    response: { 201: NetworksModel.createNetworkVlanResponse201 },
    detail: {
      tags: ['VLANs'],
      summary: 'Add a VLAN',
      description: 'Add a VLAN',
      operationId: 'createNetworkVlan',
    },
  })
  .get('/networks/:network_id/vlans/:vlanId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkVlanParams,
    response: { 200: NetworksModel.getNetworkVlanResponse200 },
    detail: {
      tags: ['VLANs'],
      summary: 'Return a VLAN',
      description: 'Return a VLAN',
      operationId: 'getNetworkVlan',
    },
  })
  .put('/networks/:network_id/vlans/:vlanId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkVlanParams,
    body: NetworksModel.updateNetworkVlanBody,
    response: { 200: NetworksModel.updateNetworkVlanResponse200 },
    detail: {
      tags: ['VLANs'],
      summary: 'Update a VLAN',
      description: 'Update a VLAN',
      operationId: 'updateNetworkVlan',
    },
  })
  .delete('/networks/:network_id/vlans/:vlanId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkVlanParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['VLANs'],
      summary: 'Delete a VLAN from a network',
      description: 'Delete a VLAN from a network',
      operationId: 'deleteNetworkVlan',
    },
  })
  .get('/networks/:network_id/vlansEnabledState', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkVlansEnabledStateParams,
    response: { 200: NetworksModel.getNetworkVlansEnabledStateResponse200 },
    detail: {
      tags: ['VLANs'],
      summary: 'Returns the enabled status of VLANs for the network',
      description: 'Returns the enabled status of VLANs for the network',
      operationId: 'getNetworkVlansEnabledState',
    },
  })
  .put('/networks/:network_id/vlansEnabledState', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkVlansEnabledStateParams,
    body: NetworksModel.updateNetworkVlansEnabledStateBody,
    response: { 200: NetworksModel.updateNetworkVlansEnabledStateResponse200 },
    detail: {
      tags: ['VLANs'],
      summary: 'Enable/Disable VLANs for the given network',
      description: 'Enable/Disable VLANs for the given network',
      operationId: 'updateNetworkVlansEnabledState',
    },
  })
  .get('/networks/:network_id/warmSpareSettings', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWarmSpareSettingsParams,
    response: { 200: NetworksModel.getNetworkWarmSpareSettingsResponse200 },
    detail: {
      tags: ['MX warm spare settings'],
      summary: 'Return MX warm spare settings',
      description: 'Return MX warm spare settings',
      operationId: 'getNetworkWarmSpareSettings',
    },
  })
  .put('/networks/:network_id/warmSpareSettings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWarmSpareSettingsParams,
    body: NetworksModel.updateNetworkWarmSpareSettingsBody,
    response: { 200: NetworksModel.updateNetworkWarmSpareSettingsResponse200 },
    detail: {
      tags: ['MX warm spare settings'],
      summary: 'Update MX warm spare settings',
      description: 'Update MX warm spare settings',
      operationId: 'updateNetworkWarmSpareSettings',
    },
  })
  .get('/networks/:network_id/wireless/rfProfiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessRfProfilesParams,
    query: NetworksModel.getNetworkWirelessRfProfilesQuery,
    response: { 200: NetworksModel.getNetworkWirelessRfProfilesResponse200 },
    detail: {
      tags: ['Radio settings'],
      summary: 'List the non-basic RF profiles for this network',
      description: 'List the non-basic RF profiles for this network',
      operationId: 'getNetworkWirelessRfProfiles',
    },
  })
  .post('/networks/:network_id/wireless/rfProfiles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.createNetworkWirelessRfProfileParams,
    body: NetworksModel.createNetworkWirelessRfProfileBody,
    response: { 201: NetworksModel.createNetworkWirelessRfProfileResponse201 },
    detail: {
      tags: ['Radio settings'],
      summary: 'Creates new RF profile for this network',
      description: 'Creates new RF profile for this network',
      operationId: 'createNetworkWirelessRfProfile',
    },
  })
  .get('/networks/:network_id/wireless/rfProfiles/:rfProfileId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessRfProfileParams,
    response: { 200: NetworksModel.getNetworkWirelessRfProfileResponse200 },
    detail: {
      tags: ['Radio settings'],
      summary: 'Return a RF profile',
      description: 'Return a RF profile',
      operationId: 'getNetworkWirelessRfProfile',
    },
  })
  .put('/networks/:network_id/wireless/rfProfiles/:rfProfileId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWirelessRfProfileParams,
    body: NetworksModel.updateNetworkWirelessRfProfileBody,
    response: { 200: NetworksModel.updateNetworkWirelessRfProfileResponse200 },
    detail: {
      tags: ['Radio settings'],
      summary: 'Updates specified RF profile for this network',
      description: 'Updates specified RF profile for this network',
      operationId: 'updateNetworkWirelessRfProfile',
    },
  })
  .delete('/networks/:network_id/wireless/rfProfiles/:rfProfileId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.deleteNetworkWirelessRfProfileParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Radio settings'],
      summary: 'Delete a RF Profile',
      description: 'Delete a RF Profile',
      operationId: 'deleteNetworkWirelessRfProfile',
    },
  })
  .get('/networks/:network_id/wireless/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkWirelessSettingsParams,
    response: { 200: NetworksModel.getNetworkWirelessSettingsResponse200 },
    detail: {
      tags: ['Wireless settings'],
      summary: 'Return the wireless settings for a network',
      description: 'Return the wireless settings for a network',
      operationId: 'getNetworkWirelessSettings',
    },
  })
  .put('/networks/:network_id/wireless/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.updateNetworkWirelessSettingsParams,
    body: NetworksModel.updateNetworkWirelessSettingsBody,
    response: { 200: NetworksModel.updateNetworkWirelessSettingsResponse200 },
    detail: {
      tags: ['Wireless settings'],
      summary: 'Update the wireless settings for a network',
      description: 'Update the wireless settings for a network',
      operationId: 'updateNetworkWirelessSettings',
    },
  })
  .put('/networks/:network_id/sm/devices/lock', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.lockNetworkSmDevicesParams,
    body: NetworksModel.lockNetworkSmDevicesBody,
    response: { 200: NetworksModel.lockNetworkSmDevicesResponse200 },
    detail: {
      tags: ['SM'],
      summary: 'Lock a set of devices',
      description: 'Lock a set of devices',
      operationId: 'lockNetworkSmDevices',
    },
  })
  .get('/networks/:network_id/sm/:deviceId/connectivity', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmConnectivityParams,
    query: NetworksModel.getNetworkSmConnectivityQuery,
    response: { 200: NetworksModel.getNetworkSmConnectivityResponse200 },
    detail: {
      tags: ['SM'],
      summary:
        'Returns historical connectivity data (whether a device is regularly checking in to Dashboard).',
      description:
        'Returns historical connectivity data (whether a device is regularly checking in to Dashboard).',
      operationId: 'getNetworkSmConnectivity',
    },
  })
  .get('/networks/:network_id/sm/:deviceId/desktopLogs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmDesktopLogsParams,
    query: NetworksModel.getNetworkSmDesktopLogsQuery,
    response: { 200: NetworksModel.getNetworkSmDesktopLogsResponse200 },
    detail: {
      tags: ['SM'],
      summary:
        'Return historical records of various Systems Manager network connection details for desktop devices.',
      description:
        'Return historical records of various Systems Manager network connection details for desktop devices.',
      operationId: 'getNetworkSmDesktopLogs',
    },
  })
  .get('/networks/:network_id/sm/:deviceId/deviceCommandLogs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmDeviceCommandLogsParams,
    query: NetworksModel.getNetworkSmDeviceCommandLogsQuery,
    response: { 200: NetworksModel.getNetworkSmDeviceCommandLogsResponse200 },
    detail: {
      tags: ['SM'],
      summary: 'Return historical records of commands sent to Systems Manager devices',
      description:
        'Return historical records of commands sent to Systems Manager devices. Note that this will include the name of the Dashboard user who initiated the command if it was generated by a Dashboard admin rather than the automatic behavior of the system; you may wish to filter this out of any reports.',
      operationId: 'getNetworkSmDeviceCommandLogs',
    },
  })
  .get('/networks/:network_id/sm/:deviceId/performanceHistory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworkSmPerformanceHistoryParams,
    query: NetworksModel.getNetworkSmPerformanceHistoryQuery,
    response: { 200: NetworksModel.getNetworkSmPerformanceHistoryResponse200 },
    detail: {
      tags: ['SM'],
      summary:
        'Return historical records of various Systems Manager client metrics for desktop devices.',
      description:
        'Return historical records of various Systems Manager client metrics for desktop devices.',
      operationId: 'getNetworkSmPerformanceHistory',
    },
  })
