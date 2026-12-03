import { Hono } from 'hono'
import {
  getNetworksNetworkIdHandler,
  putNetworksNetworkIdHandler,
  deleteNetworksNetworkIdHandler,
  getNetworksNetworkIdAccessPoliciesHandler,
  getNetworksNetworkIdAirMarshalHandler,
  getNetworksNetworkIdAlertSettingsHandler,
  putNetworksNetworkIdAlertSettingsHandler,
  getNetworksNetworkIdApplianceFirewallInboundFirewallRulesHandler,
  putNetworksNetworkIdApplianceFirewallInboundFirewallRulesHandler,
  getNetworksNetworkIdAppliancePortsHandler,
  getNetworksNetworkIdAppliancePortsAppliancePortIdHandler,
  putNetworksNetworkIdAppliancePortsAppliancePortIdHandler,
  postNetworksNetworkIdBindHandler,
  getNetworksNetworkIdBluetoothClientsHandler,
  getNetworksNetworkIdBluetoothClientsBluetoothClientIdHandler,
  getNetworksNetworkIdBluetoothSettingsHandler,
  putNetworksNetworkIdBluetoothSettingsHandler,
  getNetworksNetworkIdCameraQualityRetentionProfilesHandler,
  postNetworksNetworkIdCameraQualityRetentionProfilesHandler,
  getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdHandler,
  putNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdHandler,
  deleteNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdHandler,
  getNetworksNetworkIdCameraSchedulesHandler,
  postNetworksNetworkIdCamerasSerialSnapshotHandler,
  getNetworksNetworkIdCamerasSerialVideoLinkHandler,
  getNetworksNetworkIdCellularFirewallRulesHandler,
  putNetworksNetworkIdCellularFirewallRulesHandler,
  getNetworksNetworkIdClientsHandler,
  getNetworksNetworkIdClientsConnectionStatsHandler,
  getNetworksNetworkIdClientsLatencyStatsHandler,
  postNetworksNetworkIdClientsProvisionHandler,
  getNetworksNetworkIdClientsClientIdHandler,
  getNetworksNetworkIdClientsClientIdConnectionStatsHandler,
  getNetworksNetworkIdClientsClientIdEventsHandler,
  getNetworksNetworkIdClientsClientIdLatencyHistoryHandler,
  getNetworksNetworkIdClientsClientIdLatencyStatsHandler,
  getNetworksNetworkIdClientsClientIdPolicyHandler,
  putNetworksNetworkIdClientsClientIdPolicyHandler,
  getNetworksNetworkIdClientsClientIdSplashAuthorizationStatusHandler,
  putNetworksNetworkIdClientsClientIdSplashAuthorizationStatusHandler,
  getNetworksNetworkIdClientsClientIdUsageHistoryHandler,
  getNetworksNetworkIdConnectionStatsHandler,
  getNetworksNetworkIdContentFilteringHandler,
  putNetworksNetworkIdContentFilteringHandler,
  getNetworksNetworkIdContentFilteringCategoriesHandler,
  getNetworksNetworkIdDevicesHandler,
  postNetworksNetworkIdDevicesClaimHandler,
  getNetworksNetworkIdDevicesConnectionStatsHandler,
  getNetworksNetworkIdDevicesLatencyStatsHandler,
  getNetworksNetworkIdDevicesSerialHandler,
  putNetworksNetworkIdDevicesSerialHandler,
  getNetworksNetworkIdDevicesSerialConnectionStatsHandler,
  getNetworksNetworkIdDevicesSerialLatencyStatsHandler,
  getNetworksNetworkIdDevicesSerialLossAndLatencyHistoryHandler,
  getNetworksNetworkIdDevicesSerialPerformanceHandler,
  postNetworksNetworkIdDevicesSerialRebootHandler,
  postNetworksNetworkIdDevicesSerialRemoveHandler,
  getNetworksNetworkIdDevicesSerialUplinkHandler,
  getNetworksNetworkIdDevicesSerialWirelessStatusHandler,
  getNetworksNetworkIdEventsHandler,
  getNetworksNetworkIdEventsEventTypesHandler,
  getNetworksNetworkIdFailedConnectionsHandler,
  getNetworksNetworkIdFirewalledServicesHandler,
  getNetworksNetworkIdFirewalledServicesServiceHandler,
  putNetworksNetworkIdFirewalledServicesServiceHandler,
  getNetworksNetworkIdFloorPlansHandler,
  postNetworksNetworkIdFloorPlansHandler,
  getNetworksNetworkIdFloorPlansFloorPlanIdHandler,
  putNetworksNetworkIdFloorPlansFloorPlanIdHandler,
  deleteNetworksNetworkIdFloorPlansFloorPlanIdHandler,
  getNetworksNetworkIdL3FirewallRulesHandler,
  putNetworksNetworkIdL3FirewallRulesHandler,
  getNetworksNetworkIdL7FirewallRulesHandler,
  putNetworksNetworkIdL7FirewallRulesHandler,
  getNetworksNetworkIdL7FirewallRulesApplicationCategoriesHandler,
  getNetworksNetworkIdLatencyStatsHandler,
  getNetworksNetworkIdMerakiAuthUsersHandler,
  getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdHandler,
  getNetworksNetworkIdOneToManyNatRulesHandler,
  putNetworksNetworkIdOneToManyNatRulesHandler,
  getNetworksNetworkIdOneToOneNatRulesHandler,
  putNetworksNetworkIdOneToOneNatRulesHandler,
  getNetworksNetworkIdPiiPiiKeysHandler,
  getNetworksNetworkIdPiiRequestsHandler,
  postNetworksNetworkIdPiiRequestsHandler,
  getNetworksNetworkIdPiiRequestsRequestIdHandler,
  deleteNetworksNetworkIdPiiRequestsRequestIdHandler,
  getNetworksNetworkIdPiiSmDevicesForKeyHandler,
  getNetworksNetworkIdPiiSmOwnersForKeyHandler,
  getNetworksNetworkIdPortForwardingRulesHandler,
  putNetworksNetworkIdPortForwardingRulesHandler,
  getNetworksNetworkIdSecurityIntrusionSettingsHandler,
  putNetworksNetworkIdSecurityIntrusionSettingsHandler,
  getNetworksNetworkIdSecurityMalwareSettingsHandler,
  putNetworksNetworkIdSecurityMalwareSettingsHandler,
  getNetworksNetworkIdSecurityEventsHandler,
  getNetworksNetworkIdSiteToSiteVpnHandler,
  putNetworksNetworkIdSiteToSiteVpnHandler,
  postNetworksNetworkIdSmBypassActivationLockAttemptsHandler,
  getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptIdHandler,
  putNetworksNetworkIdSmDeviceFieldsHandler,
  putNetworksNetworkIdSmDeviceWipeHandler,
  postNetworksNetworkIdSmDeviceDeviceIdRefreshDetailsHandler,
  getNetworksNetworkIdSmDevicesHandler,
  putNetworksNetworkIdSmDevicesCheckinHandler,
  putNetworksNetworkIdSmDevicesTagsHandler,
  postNetworksNetworkIdSmDevicesDeviceIdUnenrollHandler,
  getNetworksNetworkIdSmProfilesHandler,
  getNetworksNetworkIdSmTargetGroupsHandler,
  postNetworksNetworkIdSmTargetGroupsHandler,
  getNetworksNetworkIdSmTargetGroupsTargetGroupIdHandler,
  putNetworksNetworkIdSmTargetGroupsTargetGroupIdHandler,
  deleteNetworksNetworkIdSmTargetGroupsTargetGroupIdHandler,
  getNetworksNetworkIdSmUserUserIdDeviceProfilesHandler,
  getNetworksNetworkIdSmUserUserIdSoftwaresHandler,
  getNetworksNetworkIdSmUsersHandler,
  getNetworksNetworkIdSmDeviceIdCellularUsageHistoryHandler,
  getNetworksNetworkIdSmDeviceIdCertsHandler,
  getNetworksNetworkIdSmDeviceIdDeviceProfilesHandler,
  getNetworksNetworkIdSmDeviceIdNetworkAdaptersHandler,
  getNetworksNetworkIdSmDeviceIdRestrictionsHandler,
  getNetworksNetworkIdSmDeviceIdSecurityCentersHandler,
  getNetworksNetworkIdSmDeviceIdSoftwaresHandler,
  getNetworksNetworkIdSmDeviceIdWlanListsHandler,
  getNetworksNetworkIdSnmpSettingsHandler,
  getNetworksNetworkIdSplashLoginAttemptsHandler,
  postNetworksNetworkIdSplitHandler,
  getNetworksNetworkIdSsidsHandler,
  getNetworksNetworkIdSsidsNumberHandler,
  putNetworksNetworkIdSsidsNumberHandler,
  getNetworksNetworkIdSsidsNumberL3FirewallRulesHandler,
  putNetworksNetworkIdSsidsNumberL3FirewallRulesHandler,
  getNetworksNetworkIdSsidsNumberSplashSettingsHandler,
  putNetworksNetworkIdSsidsNumberSplashSettingsHandler,
  getNetworksNetworkIdStaticRoutesHandler,
  postNetworksNetworkIdStaticRoutesHandler,
  getNetworksNetworkIdStaticRoutesStaticRouteIdHandler,
  putNetworksNetworkIdStaticRoutesStaticRouteIdHandler,
  deleteNetworksNetworkIdStaticRoutesStaticRouteIdHandler,
  postNetworksNetworkIdSwapWarmSpareHandler,
  getNetworksNetworkIdSwitchLinkAggregationsHandler,
  postNetworksNetworkIdSwitchLinkAggregationsHandler,
  putNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdHandler,
  deleteNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdHandler,
  getNetworksNetworkIdSwitchPortSchedulesHandler,
  postNetworksNetworkIdSwitchPortSchedulesHandler,
  putNetworksNetworkIdSwitchPortSchedulesPortScheduleIdHandler,
  deleteNetworksNetworkIdSwitchPortSchedulesPortScheduleIdHandler,
  getNetworksNetworkIdSwitchSettingsHandler,
  putNetworksNetworkIdSwitchSettingsHandler,
  getNetworksNetworkIdSwitchSettingsMtuHandler,
  putNetworksNetworkIdSwitchSettingsMtuHandler,
  getNetworksNetworkIdSwitchSettingsMulticastHandler,
  putNetworksNetworkIdSwitchSettingsMulticastHandler,
  getNetworksNetworkIdSwitchSettingsQosRulesHandler,
  postNetworksNetworkIdSwitchSettingsQosRulesHandler,
  getNetworksNetworkIdSwitchSettingsQosRulesOrderHandler,
  putNetworksNetworkIdSwitchSettingsQosRulesOrderHandler,
  getNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdHandler,
  putNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdHandler,
  deleteNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdHandler,
  getNetworksNetworkIdSwitchSettingsStormControlHandler,
  putNetworksNetworkIdSwitchSettingsStormControlHandler,
  getNetworksNetworkIdSwitchStacksHandler,
  postNetworksNetworkIdSwitchStacksHandler,
  getNetworksNetworkIdSwitchStacksSwitchStackIdHandler,
  deleteNetworksNetworkIdSwitchStacksSwitchStackIdHandler,
  postNetworksNetworkIdSwitchStacksSwitchStackIdAddHandler,
  postNetworksNetworkIdSwitchStacksSwitchStackIdRemoveHandler,
  getNetworksNetworkIdSyslogServersHandler,
  putNetworksNetworkIdSyslogServersHandler,
  getNetworksNetworkIdTrafficHandler,
  postNetworksNetworkIdUnbindHandler,
  getNetworksNetworkIdUplinkSettingsHandler,
  putNetworksNetworkIdUplinkSettingsHandler,
  getNetworksNetworkIdVlansHandler,
  postNetworksNetworkIdVlansHandler,
  getNetworksNetworkIdVlansVlanIdHandler,
  putNetworksNetworkIdVlansVlanIdHandler,
  deleteNetworksNetworkIdVlansVlanIdHandler,
  getNetworksNetworkIdVlansEnabledStateHandler,
  putNetworksNetworkIdVlansEnabledStateHandler,
  getNetworksNetworkIdWarmSpareSettingsHandler,
  putNetworksNetworkIdWarmSpareSettingsHandler,
  getNetworksNetworkIdWirelessRfProfilesHandler,
  postNetworksNetworkIdWirelessRfProfilesHandler,
  getNetworksNetworkIdWirelessRfProfilesRfProfileIdHandler,
  putNetworksNetworkIdWirelessRfProfilesRfProfileIdHandler,
  deleteNetworksNetworkIdWirelessRfProfilesRfProfileIdHandler,
  getNetworksNetworkIdWirelessSettingsHandler,
  putNetworksNetworkIdWirelessSettingsHandler,
  putNetworksNetworkIdSmDevicesLockHandler,
  getNetworksNetworkIdSmIdConnectivityHandler,
  getNetworksNetworkIdSmIdDesktopLogsHandler,
  getNetworksNetworkIdSmIdDeviceCommandLogsHandler,
  getNetworksNetworkIdSmIdPerformanceHistoryHandler,
} from '../routes'

export const networksHandler = new Hono()
  .get(
    '/networks/:networkId',
    getNetworksNetworkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId',
    putNetworksNetworkIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId',
    deleteNetworksNetworkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/accessPolicies',
    getNetworksNetworkIdAccessPoliciesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/airMarshal',
    getNetworksNetworkIdAirMarshalHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/alertSettings',
    getNetworksNetworkIdAlertSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/alertSettings',
    putNetworksNetworkIdAlertSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/firewall/inboundFirewallRules',
    getNetworksNetworkIdApplianceFirewallInboundFirewallRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/firewall/inboundFirewallRules',
    putNetworksNetworkIdApplianceFirewallInboundFirewallRulesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/appliancePorts',
    getNetworksNetworkIdAppliancePortsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliancePorts/:appliancePortId',
    getNetworksNetworkIdAppliancePortsAppliancePortIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliancePorts/:appliancePortId',
    putNetworksNetworkIdAppliancePortsAppliancePortIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/bind',
    postNetworksNetworkIdBindHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/bluetoothClients',
    getNetworksNetworkIdBluetoothClientsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/bluetoothClients/:bluetoothClientId',
    getNetworksNetworkIdBluetoothClientsBluetoothClientIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/bluetoothSettings',
    getNetworksNetworkIdBluetoothSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/bluetoothSettings',
    putNetworksNetworkIdBluetoothSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/camera/qualityRetentionProfiles',
    getNetworksNetworkIdCameraQualityRetentionProfilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/camera/qualityRetentionProfiles',
    postNetworksNetworkIdCameraQualityRetentionProfilesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/networks/:networkId/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    putNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/networks/:networkId/camera/qualityRetentionProfiles/:qualityRetentionProfileId',
    deleteNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/camera/schedules',
    getNetworksNetworkIdCameraSchedulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/cameras/:serial/snapshot',
    postNetworksNetworkIdCamerasSerialSnapshotHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/cameras/:serial/videoLink',
    getNetworksNetworkIdCamerasSerialVideoLinkHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/cellularFirewallRules',
    getNetworksNetworkIdCellularFirewallRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/cellularFirewallRules',
    putNetworksNetworkIdCellularFirewallRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/clients',
    getNetworksNetworkIdClientsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/clients/connectionStats',
    getNetworksNetworkIdClientsConnectionStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/clients/latencyStats',
    getNetworksNetworkIdClientsLatencyStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/clients/provision',
    postNetworksNetworkIdClientsProvisionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/clients/:clientId',
    getNetworksNetworkIdClientsClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/clients/:clientId/connectionStats',
    getNetworksNetworkIdClientsClientIdConnectionStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/clients/:clientId/events',
    getNetworksNetworkIdClientsClientIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/clients/:clientId/latencyHistory',
    getNetworksNetworkIdClientsClientIdLatencyHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/clients/:clientId/latencyStats',
    getNetworksNetworkIdClientsClientIdLatencyStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/clients/:clientId/policy',
    getNetworksNetworkIdClientsClientIdPolicyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/clients/:clientId/policy',
    putNetworksNetworkIdClientsClientIdPolicyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/clients/:clientId/splashAuthorizationStatus',
    getNetworksNetworkIdClientsClientIdSplashAuthorizationStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/clients/:clientId/splashAuthorizationStatus',
    putNetworksNetworkIdClientsClientIdSplashAuthorizationStatusHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/clients/:clientId/usageHistory',
    getNetworksNetworkIdClientsClientIdUsageHistoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/connectionStats',
    getNetworksNetworkIdConnectionStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/contentFiltering',
    getNetworksNetworkIdContentFilteringHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/contentFiltering',
    putNetworksNetworkIdContentFilteringHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/contentFiltering/categories',
    getNetworksNetworkIdContentFilteringCategoriesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/devices',
    getNetworksNetworkIdDevicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/devices/claim',
    postNetworksNetworkIdDevicesClaimHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/devices/connectionStats',
    getNetworksNetworkIdDevicesConnectionStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/devices/latencyStats',
    getNetworksNetworkIdDevicesLatencyStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/devices/:serial',
    getNetworksNetworkIdDevicesSerialHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/devices/:serial',
    putNetworksNetworkIdDevicesSerialHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/devices/:serial/connectionStats',
    getNetworksNetworkIdDevicesSerialConnectionStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/devices/:serial/latencyStats',
    getNetworksNetworkIdDevicesSerialLatencyStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/devices/:serial/lossAndLatencyHistory',
    getNetworksNetworkIdDevicesSerialLossAndLatencyHistoryHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/devices/:serial/performance',
    getNetworksNetworkIdDevicesSerialPerformanceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/devices/:serial/reboot',
    postNetworksNetworkIdDevicesSerialRebootHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/devices/:serial/remove',
    postNetworksNetworkIdDevicesSerialRemoveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/devices/:serial/uplink',
    getNetworksNetworkIdDevicesSerialUplinkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/devices/:serial/wireless/status',
    getNetworksNetworkIdDevicesSerialWirelessStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/events',
    getNetworksNetworkIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/events/eventTypes',
    getNetworksNetworkIdEventsEventTypesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/failedConnections',
    getNetworksNetworkIdFailedConnectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/firewalledServices',
    getNetworksNetworkIdFirewalledServicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/firewalledServices/:service',
    getNetworksNetworkIdFirewalledServicesServiceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/firewalledServices/:service',
    putNetworksNetworkIdFirewalledServicesServiceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/floorPlans',
    getNetworksNetworkIdFloorPlansHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/floorPlans',
    postNetworksNetworkIdFloorPlansHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/floorPlans/:floorPlanId',
    getNetworksNetworkIdFloorPlansFloorPlanIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/floorPlans/:floorPlanId',
    putNetworksNetworkIdFloorPlansFloorPlanIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/floorPlans/:floorPlanId',
    deleteNetworksNetworkIdFloorPlansFloorPlanIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/l3FirewallRules',
    getNetworksNetworkIdL3FirewallRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/l3FirewallRules',
    putNetworksNetworkIdL3FirewallRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/l7FirewallRules',
    getNetworksNetworkIdL7FirewallRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/l7FirewallRules',
    putNetworksNetworkIdL7FirewallRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/l7FirewallRules/applicationCategories',
    getNetworksNetworkIdL7FirewallRulesApplicationCategoriesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/latencyStats',
    getNetworksNetworkIdLatencyStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/merakiAuthUsers',
    getNetworksNetworkIdMerakiAuthUsersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/merakiAuthUsers/:merakiAuthUserId',
    getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/oneToManyNatRules',
    getNetworksNetworkIdOneToManyNatRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/oneToManyNatRules',
    putNetworksNetworkIdOneToManyNatRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/oneToOneNatRules',
    getNetworksNetworkIdOneToOneNatRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/oneToOneNatRules',
    putNetworksNetworkIdOneToOneNatRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/pii/piiKeys',
    getNetworksNetworkIdPiiPiiKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/pii/requests',
    getNetworksNetworkIdPiiRequestsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/pii/requests',
    postNetworksNetworkIdPiiRequestsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/pii/requests/:requestId',
    getNetworksNetworkIdPiiRequestsRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/pii/requests/:requestId',
    deleteNetworksNetworkIdPiiRequestsRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/pii/smDevicesForKey',
    getNetworksNetworkIdPiiSmDevicesForKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/pii/smOwnersForKey',
    getNetworksNetworkIdPiiSmOwnersForKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/portForwardingRules',
    getNetworksNetworkIdPortForwardingRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/portForwardingRules',
    putNetworksNetworkIdPortForwardingRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/security/intrusionSettings',
    getNetworksNetworkIdSecurityIntrusionSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/security/intrusionSettings',
    putNetworksNetworkIdSecurityIntrusionSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/security/malwareSettings',
    getNetworksNetworkIdSecurityMalwareSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/security/malwareSettings',
    putNetworksNetworkIdSecurityMalwareSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/securityEvents',
    getNetworksNetworkIdSecurityEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/siteToSiteVpn',
    getNetworksNetworkIdSiteToSiteVpnHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/siteToSiteVpn',
    putNetworksNetworkIdSiteToSiteVpnHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/sm/bypassActivationLockAttempts',
    postNetworksNetworkIdSmBypassActivationLockAttemptsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/bypassActivationLockAttempts/:attemptId',
    getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/sm/device/fields',
    putNetworksNetworkIdSmDeviceFieldsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/sm/device/wipe',
    putNetworksNetworkIdSmDeviceWipeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/sm/device/:deviceId/refreshDetails',
    postNetworksNetworkIdSmDeviceDeviceIdRefreshDetailsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/devices',
    getNetworksNetworkIdSmDevicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/sm/devices/checkin',
    putNetworksNetworkIdSmDevicesCheckinHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/sm/devices/tags',
    putNetworksNetworkIdSmDevicesTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/sm/devices/:deviceId/unenroll',
    postNetworksNetworkIdSmDevicesDeviceIdUnenrollHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/profiles',
    getNetworksNetworkIdSmProfilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/targetGroups',
    getNetworksNetworkIdSmTargetGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/sm/targetGroups',
    postNetworksNetworkIdSmTargetGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/targetGroups/:targetGroupId',
    getNetworksNetworkIdSmTargetGroupsTargetGroupIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/sm/targetGroups/:targetGroupId',
    putNetworksNetworkIdSmTargetGroupsTargetGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/sm/targetGroups/:targetGroupId',
    deleteNetworksNetworkIdSmTargetGroupsTargetGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/user/:userId/deviceProfiles',
    getNetworksNetworkIdSmUserUserIdDeviceProfilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/user/:userId/softwares',
    getNetworksNetworkIdSmUserUserIdSoftwaresHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/users',
    getNetworksNetworkIdSmUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/:deviceId/cellularUsageHistory',
    getNetworksNetworkIdSmDeviceIdCellularUsageHistoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/:deviceId/certs',
    getNetworksNetworkIdSmDeviceIdCertsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/:deviceId/deviceProfiles',
    getNetworksNetworkIdSmDeviceIdDeviceProfilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/:deviceId/networkAdapters',
    getNetworksNetworkIdSmDeviceIdNetworkAdaptersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/:deviceId/restrictions',
    getNetworksNetworkIdSmDeviceIdRestrictionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/:deviceId/securityCenters',
    getNetworksNetworkIdSmDeviceIdSecurityCentersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/:deviceId/softwares',
    getNetworksNetworkIdSmDeviceIdSoftwaresHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/:deviceId/wlanLists',
    getNetworksNetworkIdSmDeviceIdWlanListsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/snmpSettings',
    getNetworksNetworkIdSnmpSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/splashLoginAttempts',
    getNetworksNetworkIdSplashLoginAttemptsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/split',
    postNetworksNetworkIdSplitHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/ssids',
    getNetworksNetworkIdSsidsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/ssids/:number',
    getNetworksNetworkIdSsidsNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/ssids/:number',
    putNetworksNetworkIdSsidsNumberHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/ssids/:number/l3FirewallRules',
    getNetworksNetworkIdSsidsNumberL3FirewallRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/ssids/:number/l3FirewallRules',
    putNetworksNetworkIdSsidsNumberL3FirewallRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/ssids/:number/splashSettings',
    getNetworksNetworkIdSsidsNumberSplashSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/ssids/:number/splashSettings',
    putNetworksNetworkIdSsidsNumberSplashSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/staticRoutes',
    getNetworksNetworkIdStaticRoutesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/staticRoutes',
    postNetworksNetworkIdStaticRoutesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/staticRoutes/:staticRouteId',
    getNetworksNetworkIdStaticRoutesStaticRouteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/staticRoutes/:staticRouteId',
    putNetworksNetworkIdStaticRoutesStaticRouteIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/staticRoutes/:staticRouteId',
    deleteNetworksNetworkIdStaticRoutesStaticRouteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/swapWarmSpare',
    postNetworksNetworkIdSwapWarmSpareHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/switch/linkAggregations',
    getNetworksNetworkIdSwitchLinkAggregationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/switch/linkAggregations',
    postNetworksNetworkIdSwitchLinkAggregationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/switch/linkAggregations/:linkAggregationId',
    putNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/networks/:networkId/switch/linkAggregations/:linkAggregationId',
    deleteNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/switch/portSchedules',
    getNetworksNetworkIdSwitchPortSchedulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/switch/portSchedules',
    postNetworksNetworkIdSwitchPortSchedulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/switch/portSchedules/:portScheduleId',
    putNetworksNetworkIdSwitchPortSchedulesPortScheduleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/switch/portSchedules/:portScheduleId',
    deleteNetworksNetworkIdSwitchPortSchedulesPortScheduleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/switch/settings',
    getNetworksNetworkIdSwitchSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/switch/settings',
    putNetworksNetworkIdSwitchSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/switch/settings/mtu',
    getNetworksNetworkIdSwitchSettingsMtuHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/switch/settings/mtu',
    putNetworksNetworkIdSwitchSettingsMtuHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/switch/settings/multicast',
    getNetworksNetworkIdSwitchSettingsMulticastHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/switch/settings/multicast',
    putNetworksNetworkIdSwitchSettingsMulticastHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/switch/settings/qosRules',
    getNetworksNetworkIdSwitchSettingsQosRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/switch/settings/qosRules',
    postNetworksNetworkIdSwitchSettingsQosRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/switch/settings/qosRules/order',
    getNetworksNetworkIdSwitchSettingsQosRulesOrderHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/switch/settings/qosRules/order',
    putNetworksNetworkIdSwitchSettingsQosRulesOrderHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/switch/settings/qosRules/:qosRuleId',
    getNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/switch/settings/qosRules/:qosRuleId',
    putNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/switch/settings/qosRules/:qosRuleId',
    deleteNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/switch/settings/stormControl',
    getNetworksNetworkIdSwitchSettingsStormControlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/switch/settings/stormControl',
    putNetworksNetworkIdSwitchSettingsStormControlHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/switchStacks',
    getNetworksNetworkIdSwitchStacksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/switchStacks',
    postNetworksNetworkIdSwitchStacksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/switchStacks/:switchStackId',
    getNetworksNetworkIdSwitchStacksSwitchStackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/switchStacks/:switchStackId',
    deleteNetworksNetworkIdSwitchStacksSwitchStackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/switchStacks/:switchStackId/add',
    postNetworksNetworkIdSwitchStacksSwitchStackIdAddHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/switchStacks/:switchStackId/remove',
    postNetworksNetworkIdSwitchStacksSwitchStackIdRemoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/syslogServers',
    getNetworksNetworkIdSyslogServersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/syslogServers',
    putNetworksNetworkIdSyslogServersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/traffic',
    getNetworksNetworkIdTrafficHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/unbind',
    postNetworksNetworkIdUnbindHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/uplinkSettings',
    getNetworksNetworkIdUplinkSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/uplinkSettings',
    putNetworksNetworkIdUplinkSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/vlans',
    getNetworksNetworkIdVlansHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/vlans',
    postNetworksNetworkIdVlansHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/vlans/:vlanId',
    getNetworksNetworkIdVlansVlanIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/vlans/:vlanId',
    putNetworksNetworkIdVlansVlanIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/vlans/:vlanId',
    deleteNetworksNetworkIdVlansVlanIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/vlansEnabledState',
    getNetworksNetworkIdVlansEnabledStateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/vlansEnabledState',
    putNetworksNetworkIdVlansEnabledStateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/warmSpareSettings',
    getNetworksNetworkIdWarmSpareSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/warmSpareSettings',
    putNetworksNetworkIdWarmSpareSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/rfProfiles',
    getNetworksNetworkIdWirelessRfProfilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/wireless/rfProfiles',
    postNetworksNetworkIdWirelessRfProfilesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/rfProfiles/:rfProfileId',
    getNetworksNetworkIdWirelessRfProfilesRfProfileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/wireless/rfProfiles/:rfProfileId',
    putNetworksNetworkIdWirelessRfProfilesRfProfileIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/wireless/rfProfiles/:rfProfileId',
    deleteNetworksNetworkIdWirelessRfProfilesRfProfileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/settings',
    getNetworksNetworkIdWirelessSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/wireless/settings',
    putNetworksNetworkIdWirelessSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:network_id/sm/devices/lock',
    putNetworksNetworkIdSmDevicesLockHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:network_id/sm/:id/connectivity',
    getNetworksNetworkIdSmIdConnectivityHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:network_id/sm/:id/desktopLogs',
    getNetworksNetworkIdSmIdDesktopLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:network_id/sm/:id/deviceCommandLogs',
    getNetworksNetworkIdSmIdDeviceCommandLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:network_id/sm/:id/performanceHistory',
    getNetworksNetworkIdSmIdPerformanceHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
