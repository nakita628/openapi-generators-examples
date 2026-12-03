import { Hono } from 'hono'
import {
  getDevicesSerialHandler,
  putDevicesSerialHandler,
  getDevicesSerialApplianceDhcpSubnetsHandler,
  postDevicesSerialApplianceInterfacesPortsUpdateHandler,
  putDevicesSerialApplianceInterfacesPortsNumberHandler,
  getDevicesSerialAppliancePerformanceHandler,
  getDevicesSerialAppliancePrefixesDelegatedHandler,
  getDevicesSerialAppliancePrefixesDelegatedVlanAssignmentsHandler,
  getDevicesSerialApplianceRadioSettingsHandler,
  putDevicesSerialApplianceRadioSettingsHandler,
  getDevicesSerialApplianceUplinksSettingsHandler,
  putDevicesSerialApplianceUplinksSettingsHandler,
  postDevicesSerialApplianceVmxAuthenticationTokenHandler,
  postDevicesSerialBlinkLedsHandler,
  getDevicesSerialCameraAnalyticsLiveHandler,
  getDevicesSerialCameraAnalyticsOverviewHandler,
  getDevicesSerialCameraAnalyticsRecentHandler,
  getDevicesSerialCameraAnalyticsZonesHandler,
  getDevicesSerialCameraAnalyticsZonesZoneIdHistoryHandler,
  getDevicesSerialCameraClipHandler,
  getDevicesSerialCameraCustomAnalyticsHandler,
  putDevicesSerialCameraCustomAnalyticsHandler,
  postDevicesSerialCameraGenerateSnapshotHandler,
  getDevicesSerialCameraQualityAndRetentionHandler,
  putDevicesSerialCameraQualityAndRetentionHandler,
  getDevicesSerialCameraSenseHandler,
  putDevicesSerialCameraSenseHandler,
  getDevicesSerialCameraSenseObjectDetectionModelsHandler,
  getDevicesSerialCameraVideoSettingsHandler,
  putDevicesSerialCameraVideoSettingsHandler,
  getDevicesSerialCameraVideoLinkHandler,
  getDevicesSerialCameraWirelessProfilesHandler,
  putDevicesSerialCameraWirelessProfilesHandler,
  putDevicesSerialCellularGeolocationsHandler,
  getDevicesSerialCellularSimsHandler,
  putDevicesSerialCellularSimsHandler,
  postDevicesSerialCellularUplinksBandsMasksUpdateHandler,
  getDevicesSerialCellularGatewayLanHandler,
  putDevicesSerialCellularGatewayLanHandler,
  getDevicesSerialCellularGatewayPortForwardingRulesHandler,
  putDevicesSerialCellularGatewayPortForwardingRulesHandler,
  postDevicesSerialCertificatesCertificateSerialRevokeHandler,
  getDevicesSerialClientsHandler,
  postDevicesSerialLiveToolsArpTableHandler,
  getDevicesSerialLiveToolsArpTableArpTableIdHandler,
  postDevicesSerialLiveToolsCableTestHandler,
  getDevicesSerialLiveToolsCableTestIdHandler,
  postDevicesSerialLiveToolsLedsBlinkHandler,
  getDevicesSerialLiveToolsLedsBlinkLedsBlinkIdHandler,
  postDevicesSerialLiveToolsMacTableHandler,
  getDevicesSerialLiveToolsMacTableMacTableIdHandler,
  postDevicesSerialLiveToolsMulticastRoutingHandler,
  getDevicesSerialLiveToolsMulticastRoutingMulticastRoutingIdHandler,
  postDevicesSerialLiveToolsPingHandler,
  getDevicesSerialLiveToolsPingIdHandler,
  postDevicesSerialLiveToolsPingDeviceHandler,
  getDevicesSerialLiveToolsPingDeviceIdHandler,
  postDevicesSerialLiveToolsPortsCycleHandler,
  getDevicesSerialLiveToolsPortsCycleIdHandler,
  postDevicesSerialLiveToolsPortsStatusHandler,
  getDevicesSerialLiveToolsPortsStatusJobIdHandler,
  postDevicesSerialLiveToolsPowerUsageHandler,
  getDevicesSerialLiveToolsPowerUsageJobIdHandler,
  postDevicesSerialLiveToolsRouteDetailsHandler,
  getDevicesSerialLiveToolsRouteDetailsJobIdHandler,
  postDevicesSerialLiveToolsRoutingTableLookupsHandler,
  getDevicesSerialLiveToolsRoutingTableLookupsIdHandler,
  postDevicesSerialLiveToolsRoutingTableSummariesHandler,
  getDevicesSerialLiveToolsRoutingTableSummariesIdHandler,
  postDevicesSerialLiveToolsThroughputTestHandler,
  getDevicesSerialLiveToolsThroughputTestThroughputTestIdHandler,
  postDevicesSerialLiveToolsWakeOnLanHandler,
  getDevicesSerialLiveToolsWakeOnLanWakeOnLanIdHandler,
  getDevicesSerialLldpCdpHandler,
  getDevicesSerialLossAndLatencyHistoryHandler,
  getDevicesSerialManagementInterfaceHandler,
  putDevicesSerialManagementInterfaceHandler,
  postDevicesSerialRebootHandler,
  getDevicesSerialSensorCommandsHandler,
  postDevicesSerialSensorCommandsHandler,
  getDevicesSerialSensorCommandsCommandIdHandler,
  getDevicesSerialSensorRelationshipsHandler,
  putDevicesSerialSensorRelationshipsHandler,
  getDevicesSerialSwitchPortsHandler,
  postDevicesSerialSwitchPortsCycleHandler,
  getDevicesSerialSwitchPortsStatusesHandler,
  getDevicesSerialSwitchPortsStatusesPacketsHandler,
  getDevicesSerialSwitchPortsPortIdHandler,
  putDevicesSerialSwitchPortsPortIdHandler,
  getDevicesSerialSwitchRoutingInterfacesHandler,
  postDevicesSerialSwitchRoutingInterfacesHandler,
  getDevicesSerialSwitchRoutingInterfacesInterfaceIdHandler,
  putDevicesSerialSwitchRoutingInterfacesInterfaceIdHandler,
  deleteDevicesSerialSwitchRoutingInterfacesInterfaceIdHandler,
  getDevicesSerialSwitchRoutingInterfacesInterfaceIdDhcpHandler,
  putDevicesSerialSwitchRoutingInterfacesInterfaceIdDhcpHandler,
  getDevicesSerialSwitchRoutingStaticRoutesHandler,
  postDevicesSerialSwitchRoutingStaticRoutesHandler,
  getDevicesSerialSwitchRoutingStaticRoutesStaticRouteIdHandler,
  putDevicesSerialSwitchRoutingStaticRoutesStaticRouteIdHandler,
  deleteDevicesSerialSwitchRoutingStaticRoutesStaticRouteIdHandler,
  getDevicesSerialSwitchWarmSpareHandler,
  putDevicesSerialSwitchWarmSpareHandler,
  putDevicesSerialWirelessAlternateManagementInterfaceIpv6Handler,
  getDevicesSerialWirelessBluetoothSettingsHandler,
  putDevicesSerialWirelessBluetoothSettingsHandler,
  getDevicesSerialWirelessConnectionStatsHandler,
  getDevicesSerialWirelessElectronicShelfLabelHandler,
  putDevicesSerialWirelessElectronicShelfLabelHandler,
  getDevicesSerialWirelessLatencyStatsHandler,
  getDevicesSerialWirelessRadioOverridesHandler,
  putDevicesSerialWirelessRadioOverridesHandler,
  getDevicesSerialWirelessRadioSettingsHandler,
  putDevicesSerialWirelessRadioSettingsHandler,
  getDevicesSerialWirelessStatusHandler,
  postDevicesSerialWirelessZigbeeEnrollmentsHandler,
  getDevicesSerialWirelessZigbeeEnrollmentsEnrollmentIdHandler,
} from '../routes'

export const devicesHandler = new Hono()
  .get(
    '/devices/:serial',
    getDevicesSerialHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial',
    putDevicesSerialHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/appliance/dhcp/subnets',
    getDevicesSerialApplianceDhcpSubnetsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/appliance/interfaces/ports/update',
    postDevicesSerialApplianceInterfacesPortsUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/appliance/interfaces/ports/:number',
    putDevicesSerialApplianceInterfacesPortsNumberHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/appliance/performance',
    getDevicesSerialAppliancePerformanceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/appliance/prefixes/delegated',
    getDevicesSerialAppliancePrefixesDelegatedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/appliance/prefixes/delegated/vlanAssignments',
    getDevicesSerialAppliancePrefixesDelegatedVlanAssignmentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/appliance/radio/settings',
    getDevicesSerialApplianceRadioSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/appliance/radio/settings',
    putDevicesSerialApplianceRadioSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/appliance/uplinks/settings',
    getDevicesSerialApplianceUplinksSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/appliance/uplinks/settings',
    putDevicesSerialApplianceUplinksSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/appliance/vmx/authenticationToken',
    postDevicesSerialApplianceVmxAuthenticationTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/blinkLeds',
    postDevicesSerialBlinkLedsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/camera/analytics/live',
    getDevicesSerialCameraAnalyticsLiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/camera/analytics/overview',
    getDevicesSerialCameraAnalyticsOverviewHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/camera/analytics/recent',
    getDevicesSerialCameraAnalyticsRecentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/camera/analytics/zones',
    getDevicesSerialCameraAnalyticsZonesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/camera/analytics/zones/:zoneId/history',
    getDevicesSerialCameraAnalyticsZonesZoneIdHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/camera/clip',
    getDevicesSerialCameraClipHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/camera/customAnalytics',
    getDevicesSerialCameraCustomAnalyticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/camera/customAnalytics',
    putDevicesSerialCameraCustomAnalyticsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/camera/generateSnapshot',
    postDevicesSerialCameraGenerateSnapshotHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/camera/qualityAndRetention',
    getDevicesSerialCameraQualityAndRetentionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/camera/qualityAndRetention',
    putDevicesSerialCameraQualityAndRetentionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/camera/sense',
    getDevicesSerialCameraSenseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/camera/sense',
    putDevicesSerialCameraSenseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/camera/sense/objectDetectionModels',
    getDevicesSerialCameraSenseObjectDetectionModelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/camera/video/settings',
    getDevicesSerialCameraVideoSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/camera/video/settings',
    putDevicesSerialCameraVideoSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/camera/videoLink',
    getDevicesSerialCameraVideoLinkHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/camera/wirelessProfiles',
    getDevicesSerialCameraWirelessProfilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/camera/wirelessProfiles',
    putDevicesSerialCameraWirelessProfilesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/cellular/geolocations',
    putDevicesSerialCellularGeolocationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/cellular/sims',
    getDevicesSerialCellularSimsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/cellular/sims',
    putDevicesSerialCellularSimsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/cellular/uplinks/bands/masks/update',
    postDevicesSerialCellularUplinksBandsMasksUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/cellularGateway/lan',
    getDevicesSerialCellularGatewayLanHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/cellularGateway/lan',
    putDevicesSerialCellularGatewayLanHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/cellularGateway/portForwardingRules',
    getDevicesSerialCellularGatewayPortForwardingRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/cellularGateway/portForwardingRules',
    putDevicesSerialCellularGatewayPortForwardingRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/certificates/:certificateSerial/revoke',
    postDevicesSerialCertificatesCertificateSerialRevokeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/clients',
    getDevicesSerialClientsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/liveTools/arpTable',
    postDevicesSerialLiveToolsArpTableHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/liveTools/arpTable/:arpTableId',
    getDevicesSerialLiveToolsArpTableArpTableIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/liveTools/cableTest',
    postDevicesSerialLiveToolsCableTestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/liveTools/cableTest/:id',
    getDevicesSerialLiveToolsCableTestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/liveTools/leds/blink',
    postDevicesSerialLiveToolsLedsBlinkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/liveTools/leds/blink/:ledsBlinkId',
    getDevicesSerialLiveToolsLedsBlinkLedsBlinkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/liveTools/macTable',
    postDevicesSerialLiveToolsMacTableHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/liveTools/macTable/:macTableId',
    getDevicesSerialLiveToolsMacTableMacTableIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/liveTools/multicastRouting',
    postDevicesSerialLiveToolsMulticastRoutingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/liveTools/multicastRouting/:multicastRoutingId',
    getDevicesSerialLiveToolsMulticastRoutingMulticastRoutingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/liveTools/ping',
    postDevicesSerialLiveToolsPingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/liveTools/ping/:id',
    getDevicesSerialLiveToolsPingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/liveTools/pingDevice',
    postDevicesSerialLiveToolsPingDeviceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/liveTools/pingDevice/:id',
    getDevicesSerialLiveToolsPingDeviceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/liveTools/ports/cycle',
    postDevicesSerialLiveToolsPortsCycleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/liveTools/ports/cycle/:id',
    getDevicesSerialLiveToolsPortsCycleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/liveTools/ports/status',
    postDevicesSerialLiveToolsPortsStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/liveTools/ports/status/:jobId',
    getDevicesSerialLiveToolsPortsStatusJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/liveTools/power/usage',
    postDevicesSerialLiveToolsPowerUsageHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/liveTools/power/usage/:jobId',
    getDevicesSerialLiveToolsPowerUsageJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/liveTools/route/details',
    postDevicesSerialLiveToolsRouteDetailsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/liveTools/route/details/:jobId',
    getDevicesSerialLiveToolsRouteDetailsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/liveTools/routingTable/lookups',
    postDevicesSerialLiveToolsRoutingTableLookupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/liveTools/routingTable/lookups/:id',
    getDevicesSerialLiveToolsRoutingTableLookupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/liveTools/routingTable/summaries',
    postDevicesSerialLiveToolsRoutingTableSummariesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/liveTools/routingTable/summaries/:id',
    getDevicesSerialLiveToolsRoutingTableSummariesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/liveTools/throughputTest',
    postDevicesSerialLiveToolsThroughputTestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/liveTools/throughputTest/:throughputTestId',
    getDevicesSerialLiveToolsThroughputTestThroughputTestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/liveTools/wakeOnLan',
    postDevicesSerialLiveToolsWakeOnLanHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/liveTools/wakeOnLan/:wakeOnLanId',
    getDevicesSerialLiveToolsWakeOnLanWakeOnLanIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/lldpCdp',
    getDevicesSerialLldpCdpHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/lossAndLatencyHistory',
    getDevicesSerialLossAndLatencyHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/managementInterface',
    getDevicesSerialManagementInterfaceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/managementInterface',
    putDevicesSerialManagementInterfaceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/reboot',
    postDevicesSerialRebootHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/sensor/commands',
    getDevicesSerialSensorCommandsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/sensor/commands',
    postDevicesSerialSensorCommandsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/sensor/commands/:commandId',
    getDevicesSerialSensorCommandsCommandIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/sensor/relationships',
    getDevicesSerialSensorRelationshipsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/sensor/relationships',
    putDevicesSerialSensorRelationshipsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/switch/ports',
    getDevicesSerialSwitchPortsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/switch/ports/cycle',
    postDevicesSerialSwitchPortsCycleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/switch/ports/statuses',
    getDevicesSerialSwitchPortsStatusesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/switch/ports/statuses/packets',
    getDevicesSerialSwitchPortsStatusesPacketsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/switch/ports/:portId',
    getDevicesSerialSwitchPortsPortIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/switch/ports/:portId',
    putDevicesSerialSwitchPortsPortIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/switch/routing/interfaces',
    getDevicesSerialSwitchRoutingInterfacesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/switch/routing/interfaces',
    postDevicesSerialSwitchRoutingInterfacesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/switch/routing/interfaces/:interfaceId',
    getDevicesSerialSwitchRoutingInterfacesInterfaceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/switch/routing/interfaces/:interfaceId',
    putDevicesSerialSwitchRoutingInterfacesInterfaceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/devices/:serial/switch/routing/interfaces/:interfaceId',
    deleteDevicesSerialSwitchRoutingInterfacesInterfaceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/switch/routing/interfaces/:interfaceId/dhcp',
    getDevicesSerialSwitchRoutingInterfacesInterfaceIdDhcpHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/switch/routing/interfaces/:interfaceId/dhcp',
    putDevicesSerialSwitchRoutingInterfacesInterfaceIdDhcpHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/switch/routing/staticRoutes',
    getDevicesSerialSwitchRoutingStaticRoutesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/switch/routing/staticRoutes',
    postDevicesSerialSwitchRoutingStaticRoutesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/switch/routing/staticRoutes/:staticRouteId',
    getDevicesSerialSwitchRoutingStaticRoutesStaticRouteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/switch/routing/staticRoutes/:staticRouteId',
    putDevicesSerialSwitchRoutingStaticRoutesStaticRouteIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/devices/:serial/switch/routing/staticRoutes/:staticRouteId',
    deleteDevicesSerialSwitchRoutingStaticRoutesStaticRouteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/switch/warmSpare',
    getDevicesSerialSwitchWarmSpareHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/switch/warmSpare',
    putDevicesSerialSwitchWarmSpareHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/wireless/alternateManagementInterface/ipv6',
    putDevicesSerialWirelessAlternateManagementInterfaceIpv6Handler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/devices/:serial/wireless/bluetooth/settings',
    getDevicesSerialWirelessBluetoothSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/wireless/bluetooth/settings',
    putDevicesSerialWirelessBluetoothSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/wireless/connectionStats',
    getDevicesSerialWirelessConnectionStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/wireless/electronicShelfLabel',
    getDevicesSerialWirelessElectronicShelfLabelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/wireless/electronicShelfLabel',
    putDevicesSerialWirelessElectronicShelfLabelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/wireless/latencyStats',
    getDevicesSerialWirelessLatencyStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/wireless/radio/overrides',
    getDevicesSerialWirelessRadioOverridesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/wireless/radio/overrides',
    putDevicesSerialWirelessRadioOverridesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/wireless/radio/settings',
    getDevicesSerialWirelessRadioSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/wireless/radio/settings',
    putDevicesSerialWirelessRadioSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/wireless/status',
    getDevicesSerialWirelessStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/wireless/zigbee/enrollments',
    postDevicesSerialWirelessZigbeeEnrollmentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/wireless/zigbee/enrollments/:enrollmentId',
    getDevicesSerialWirelessZigbeeEnrollmentsEnrollmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
