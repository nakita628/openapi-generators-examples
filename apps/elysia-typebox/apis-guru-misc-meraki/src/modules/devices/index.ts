import { Elysia } from 'elysia'
import { DevicesModel } from './model'

export const devices = new Elysia()
  .get('/devices/:serial/camera/analytics/live', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCameraAnalyticsLiveParams,
    response: { 200: DevicesModel.getDeviceCameraAnalyticsLiveResponse200 },
    detail: {
      tags: ['MV Sense'],
      summary: 'Returns live state from camera of analytics zones',
      description: 'Returns live state from camera of analytics zones',
      operationId: 'getDeviceCameraAnalyticsLive',
    },
  })
  .get('/devices/:serial/camera/analytics/overview', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCameraAnalyticsOverviewParams,
    query: DevicesModel.getDeviceCameraAnalyticsOverviewQuery,
    response: { 200: DevicesModel.getDeviceCameraAnalyticsOverviewResponse200 },
    detail: {
      tags: ['MV Sense'],
      summary: 'Returns an overview of aggregate analytics data for a timespan',
      description: 'Returns an overview of aggregate analytics data for a timespan',
      operationId: 'getDeviceCameraAnalyticsOverview',
    },
  })
  .get('/devices/:serial/camera/analytics/recent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCameraAnalyticsRecentParams,
    query: DevicesModel.getDeviceCameraAnalyticsRecentQuery,
    response: { 200: DevicesModel.getDeviceCameraAnalyticsRecentResponse200 },
    detail: {
      tags: ['MV Sense'],
      summary: 'Returns most recent record for analytics zones',
      description: 'Returns most recent record for analytics zones',
      operationId: 'getDeviceCameraAnalyticsRecent',
    },
  })
  .get('/devices/:serial/camera/analytics/zones', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCameraAnalyticsZonesParams,
    response: { 200: DevicesModel.getDeviceCameraAnalyticsZonesResponse200 },
    detail: {
      tags: ['MV Sense'],
      summary: 'Returns all configured analytic zones for this camera',
      description: 'Returns all configured analytic zones for this camera',
      operationId: 'getDeviceCameraAnalyticsZones',
    },
  })
  .get('/devices/:serial/camera/analytics/zones/:zoneId/history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCameraAnalyticsZoneHistoryParams,
    query: DevicesModel.getDeviceCameraAnalyticsZoneHistoryQuery,
    response: { 200: DevicesModel.getDeviceCameraAnalyticsZoneHistoryResponse200 },
    detail: {
      tags: ['MV Sense'],
      summary: 'Return historical records for analytic zones',
      description: 'Return historical records for analytic zones',
      operationId: 'getDeviceCameraAnalyticsZoneHistory',
    },
  })
  .get('/devices/:serial/camera/qualityAndRetentionSettings', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCameraQualityAndRetentionSettingsParams,
    response: { 200: DevicesModel.getDeviceCameraQualityAndRetentionSettingsResponse200 },
    detail: {
      tags: ['Cameras'],
      summary: 'Returns quality and retention settings for the given camera',
      description: 'Returns quality and retention settings for the given camera',
      operationId: 'getDeviceCameraQualityAndRetentionSettings',
    },
  })
  .put('/devices/:serial/camera/qualityAndRetentionSettings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceCameraQualityAndRetentionSettingsParams,
    body: DevicesModel.updateDeviceCameraQualityAndRetentionSettingsBody,
    response: { 200: DevicesModel.updateDeviceCameraQualityAndRetentionSettingsResponse200 },
    detail: {
      tags: ['Cameras'],
      summary: 'Update quality and retention settings for the given camera',
      description: 'Update quality and retention settings for the given camera',
      operationId: 'updateDeviceCameraQualityAndRetentionSettings',
    },
  })
  .get('/devices/:serial/camera/video/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCameraVideoSettingsParams,
    response: { 200: DevicesModel.getDeviceCameraVideoSettingsResponse200 },
    detail: {
      tags: ['Cameras'],
      summary: 'Returns video settings for the given camera',
      description: 'Returns video settings for the given camera',
      operationId: 'getDeviceCameraVideoSettings',
    },
  })
  .put('/devices/:serial/camera/video/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceCameraVideoSettingsParams,
    body: DevicesModel.updateDeviceCameraVideoSettingsBody,
    response: { 200: DevicesModel.updateDeviceCameraVideoSettingsResponse200 },
    detail: {
      tags: ['Cameras'],
      summary: 'Update video settings for the given camera',
      description: 'Update video settings for the given camera',
      operationId: 'updateDeviceCameraVideoSettings',
    },
  })
  .get('/devices/:serial/cellularGateway/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCellularGatewaySettingsParams,
    response: { 200: DevicesModel.getDeviceCellularGatewaySettingsResponse200 },
    detail: {
      tags: ['MG LAN settings'],
      summary: 'Show the LAN Settings of a MG',
      description: 'Show the LAN Settings of a MG',
      operationId: 'getDeviceCellularGatewaySettings',
    },
  })
  .put('/devices/:serial/cellularGateway/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceCellularGatewaySettingsParams,
    body: DevicesModel.updateDeviceCellularGatewaySettingsBody,
    response: { 200: DevicesModel.updateDeviceCellularGatewaySettingsResponse200 },
    detail: {
      tags: ['MG LAN settings'],
      summary: 'Update the LAN Settings for a single MG.',
      description: 'Update the LAN Settings for a single MG.',
      operationId: 'updateDeviceCellularGatewaySettings',
    },
  })
  .get('/devices/:serial/cellularGateway/settings/portForwardingRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCellularGatewaySettingsPortForwardingRulesParams,
    response: { 200: DevicesModel.getDeviceCellularGatewaySettingsPortForwardingRulesResponse200 },
    detail: {
      tags: ['MG port forwarding rules'],
      summary: 'Returns the port forwarding rules for a single MG.',
      description: 'Returns the port forwarding rules for a single MG.',
      operationId: 'getDeviceCellularGatewaySettingsPortForwardingRules',
    },
  })
  .put('/devices/:serial/cellularGateway/settings/portForwardingRules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceCellularGatewaySettingsPortForwardingRulesParams,
    body: DevicesModel.updateDeviceCellularGatewaySettingsPortForwardingRulesBody,
    response: {
      200: DevicesModel.updateDeviceCellularGatewaySettingsPortForwardingRulesResponse200,
    },
    detail: {
      tags: ['MG port forwarding rules'],
      summary: 'Updates the port forwarding rules for a single MG.',
      description: 'Updates the port forwarding rules for a single MG.',
      operationId: 'updateDeviceCellularGatewaySettingsPortForwardingRules',
    },
  })
  .get('/devices/:serial/clients', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceClientsParams,
    query: DevicesModel.getDeviceClientsQuery,
    response: { 200: DevicesModel.getDeviceClientsResponse200 },
    detail: {
      tags: ['Clients'],
      summary: 'List the clients of a device, up to a maximum of a month ago',
      description:
        'List the clients of a device, up to a maximum of a month ago. The usage of each client is returned in kilobytes. If the device is a switch, the switchport is returned; otherwise the switchport field is null.',
      operationId: 'getDeviceClients',
    },
  })
  .post('/devices/:serial/switch/ports/cycle', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.cycleDeviceSwitchPortsParams,
    body: DevicesModel.cycleDeviceSwitchPortsBody,
    response: { 200: DevicesModel.cycleDeviceSwitchPortsResponse200 },
    detail: {
      tags: ['Devices'],
      summary: 'Cycle a set of switch ports',
      description: 'Cycle a set of switch ports',
      operationId: 'cycleDeviceSwitchPorts',
    },
  })
  .get('/devices/:serial/switchPortStatuses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceSwitchPortStatusesParams,
    query: DevicesModel.getDeviceSwitchPortStatusesQuery,
    response: { 200: DevicesModel.getDeviceSwitchPortStatusesResponse200 },
    detail: {
      tags: ['Switch ports'],
      summary: 'Return the status for all the ports of a switch',
      description: 'Return the status for all the ports of a switch',
      operationId: 'getDeviceSwitchPortStatuses',
    },
  })
  .get('/devices/:serial/switchPortStatuses/packets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceSwitchPortStatusesPacketsParams,
    query: DevicesModel.getDeviceSwitchPortStatusesPacketsQuery,
    response: { 200: DevicesModel.getDeviceSwitchPortStatusesPacketsResponse200 },
    detail: {
      tags: ['Switch ports'],
      summary: 'Return the packet counters for all the ports of a switch',
      description: 'Return the packet counters for all the ports of a switch',
      operationId: 'getDeviceSwitchPortStatusesPackets',
    },
  })
  .put('/devices/:serial/wireless/bluetooth/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceWirelessBluetoothSettingsParams,
    body: DevicesModel.updateDeviceWirelessBluetoothSettingsBody,
    response: { 200: DevicesModel.updateDeviceWirelessBluetoothSettingsResponse200 },
    detail: {
      tags: ['Bluetooth settings'],
      summary: 'Update the bluetooth settings for a wireless device',
      description: 'Update the bluetooth settings for a wireless device',
      operationId: 'updateDeviceWirelessBluetoothSettings',
    },
  })
