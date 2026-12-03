import { Hono } from 'hono'
import {
  getNetworksNetworkIdHandler,
  putNetworksNetworkIdHandler,
  deleteNetworksNetworkIdHandler,
  getNetworksNetworkIdAlertsHistoryHandler,
  getNetworksNetworkIdAlertsSettingsHandler,
  putNetworksNetworkIdAlertsSettingsHandler,
  getNetworksNetworkIdApplianceClientsClientIdSecurityEventsHandler,
  getNetworksNetworkIdApplianceConnectivityMonitoringDestinationsHandler,
  putNetworksNetworkIdApplianceConnectivityMonitoringDestinationsHandler,
  getNetworksNetworkIdApplianceContentFilteringHandler,
  putNetworksNetworkIdApplianceContentFilteringHandler,
  getNetworksNetworkIdApplianceContentFilteringCategoriesHandler,
  putNetworksNetworkIdApplianceDevicesRedundancyHandler,
  postNetworksNetworkIdApplianceDevicesRedundancySwapHandler,
  getNetworksNetworkIdApplianceFirewallCellularFirewallRulesHandler,
  putNetworksNetworkIdApplianceFirewallCellularFirewallRulesHandler,
  getNetworksNetworkIdApplianceFirewallFirewalledServicesHandler,
  getNetworksNetworkIdApplianceFirewallFirewalledServicesServiceHandler,
  putNetworksNetworkIdApplianceFirewallFirewalledServicesServiceHandler,
  getNetworksNetworkIdApplianceFirewallInboundCellularFirewallRulesHandler,
  putNetworksNetworkIdApplianceFirewallInboundCellularFirewallRulesHandler,
  getNetworksNetworkIdApplianceFirewallInboundFirewallRulesHandler,
  putNetworksNetworkIdApplianceFirewallInboundFirewallRulesHandler,
  getNetworksNetworkIdApplianceFirewallL3FirewallRulesHandler,
  putNetworksNetworkIdApplianceFirewallL3FirewallRulesHandler,
  getNetworksNetworkIdApplianceFirewallL7FirewallRulesHandler,
  putNetworksNetworkIdApplianceFirewallL7FirewallRulesHandler,
  getNetworksNetworkIdApplianceFirewallL7FirewallRulesApplicationCategoriesHandler,
  putNetworksNetworkIdApplianceFirewallMulticastForwardingHandler,
  getNetworksNetworkIdApplianceFirewallOneToManyNatRulesHandler,
  putNetworksNetworkIdApplianceFirewallOneToManyNatRulesHandler,
  getNetworksNetworkIdApplianceFirewallOneToOneNatRulesHandler,
  putNetworksNetworkIdApplianceFirewallOneToOneNatRulesHandler,
  getNetworksNetworkIdApplianceFirewallPortForwardingRulesHandler,
  putNetworksNetworkIdApplianceFirewallPortForwardingRulesHandler,
  getNetworksNetworkIdApplianceFirewallSettingsHandler,
  putNetworksNetworkIdApplianceFirewallSettingsHandler,
  postNetworksNetworkIdApplianceInterfacesL3Handler,
  putNetworksNetworkIdApplianceInterfacesL3InterfaceIdHandler,
  deleteNetworksNetworkIdApplianceInterfacesL3InterfaceIdHandler,
  getNetworksNetworkIdAppliancePortsHandler,
  getNetworksNetworkIdAppliancePortsPortIdHandler,
  putNetworksNetworkIdAppliancePortsPortIdHandler,
  getNetworksNetworkIdAppliancePrefixesDelegatedStaticsHandler,
  postNetworksNetworkIdAppliancePrefixesDelegatedStaticsHandler,
  getNetworksNetworkIdAppliancePrefixesDelegatedStaticsStaticDelegatedPrefixIdHandler,
  putNetworksNetworkIdAppliancePrefixesDelegatedStaticsStaticDelegatedPrefixIdHandler,
  deleteNetworksNetworkIdAppliancePrefixesDelegatedStaticsStaticDelegatedPrefixIdHandler,
  getNetworksNetworkIdApplianceRfProfilesHandler,
  postNetworksNetworkIdApplianceRfProfilesHandler,
  getNetworksNetworkIdApplianceRfProfilesRfProfileIdHandler,
  putNetworksNetworkIdApplianceRfProfilesRfProfileIdHandler,
  deleteNetworksNetworkIdApplianceRfProfilesRfProfileIdHandler,
  putNetworksNetworkIdApplianceSdwanInternetPoliciesHandler,
  getNetworksNetworkIdApplianceSecurityEventsHandler,
  putNetworksNetworkIdApplianceSecurityHttpsInspectionHandler,
  getNetworksNetworkIdApplianceSecurityIntrusionHandler,
  putNetworksNetworkIdApplianceSecurityIntrusionHandler,
  getNetworksNetworkIdApplianceSecurityMalwareHandler,
  putNetworksNetworkIdApplianceSecurityMalwareHandler,
  getNetworksNetworkIdApplianceSettingsHandler,
  putNetworksNetworkIdApplianceSettingsHandler,
  getNetworksNetworkIdApplianceSingleLanHandler,
  putNetworksNetworkIdApplianceSingleLanHandler,
  getNetworksNetworkIdApplianceSsidsHandler,
  getNetworksNetworkIdApplianceSsidsNumberHandler,
  putNetworksNetworkIdApplianceSsidsNumberHandler,
  getNetworksNetworkIdApplianceStaticRoutesHandler,
  postNetworksNetworkIdApplianceStaticRoutesHandler,
  getNetworksNetworkIdApplianceStaticRoutesStaticRouteIdHandler,
  putNetworksNetworkIdApplianceStaticRoutesStaticRouteIdHandler,
  deleteNetworksNetworkIdApplianceStaticRoutesStaticRouteIdHandler,
  getNetworksNetworkIdApplianceTrafficShapingHandler,
  putNetworksNetworkIdApplianceTrafficShapingHandler,
  getNetworksNetworkIdApplianceTrafficShapingCustomPerformanceClassesHandler,
  postNetworksNetworkIdApplianceTrafficShapingCustomPerformanceClassesHandler,
  getNetworksNetworkIdApplianceTrafficShapingCustomPerformanceClassesCustomPerformanceClassIdHandler,
  putNetworksNetworkIdApplianceTrafficShapingCustomPerformanceClassesCustomPerformanceClassIdHandler,
  deleteNetworksNetworkIdApplianceTrafficShapingCustomPerformanceClassesCustomPerformanceClassIdHandler,
  getNetworksNetworkIdApplianceTrafficShapingRulesHandler,
  putNetworksNetworkIdApplianceTrafficShapingRulesHandler,
  getNetworksNetworkIdApplianceTrafficShapingUplinkBandwidthHandler,
  putNetworksNetworkIdApplianceTrafficShapingUplinkBandwidthHandler,
  getNetworksNetworkIdApplianceTrafficShapingUplinkSelectionHandler,
  putNetworksNetworkIdApplianceTrafficShapingUplinkSelectionHandler,
  putNetworksNetworkIdApplianceTrafficShapingVpnExclusionsHandler,
  postNetworksNetworkIdApplianceUmbrellaAccountConnectHandler,
  postNetworksNetworkIdApplianceUmbrellaAccountDisconnectHandler,
  putNetworksNetworkIdApplianceUmbrellaDomainsExclusionsHandler,
  postNetworksNetworkIdApplianceUmbrellaPoliciesAddHandler,
  postNetworksNetworkIdApplianceUmbrellaPoliciesRemoveHandler,
  putNetworksNetworkIdApplianceUmbrellaProtectionHandler,
  putNetworksNetworkIdApplianceUplinksNatHandler,
  getNetworksNetworkIdApplianceUplinksUsageHistoryHandler,
  getNetworksNetworkIdApplianceVlansHandler,
  postNetworksNetworkIdApplianceVlansHandler,
  getNetworksNetworkIdApplianceVlansSettingsHandler,
  putNetworksNetworkIdApplianceVlansSettingsHandler,
  getNetworksNetworkIdApplianceVlansVlanIdHandler,
  putNetworksNetworkIdApplianceVlansVlanIdHandler,
  deleteNetworksNetworkIdApplianceVlansVlanIdHandler,
  getNetworksNetworkIdApplianceVpnBgpHandler,
  putNetworksNetworkIdApplianceVpnBgpHandler,
  getNetworksNetworkIdApplianceVpnSiteToSiteVpnHandler,
  putNetworksNetworkIdApplianceVpnSiteToSiteVpnHandler,
  getNetworksNetworkIdApplianceWarmSpareHandler,
  putNetworksNetworkIdApplianceWarmSpareHandler,
  postNetworksNetworkIdApplianceWarmSpareSwapHandler,
  postNetworksNetworkIdBindHandler,
  getNetworksNetworkIdBluetoothClientsHandler,
  getNetworksNetworkIdBluetoothClientsBluetoothClientIdHandler,
  getNetworksNetworkIdCameraQualityRetentionProfilesHandler,
  postNetworksNetworkIdCameraQualityRetentionProfilesHandler,
  getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdHandler,
  putNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdHandler,
  deleteNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdHandler,
  getNetworksNetworkIdCameraSchedulesHandler,
  getNetworksNetworkIdCameraWirelessProfilesHandler,
  postNetworksNetworkIdCameraWirelessProfilesHandler,
  getNetworksNetworkIdCameraWirelessProfilesWirelessProfileIdHandler,
  putNetworksNetworkIdCameraWirelessProfilesWirelessProfileIdHandler,
  deleteNetworksNetworkIdCameraWirelessProfilesWirelessProfileIdHandler,
  postNetworksNetworkIdCampusGatewayClustersHandler,
  putNetworksNetworkIdCampusGatewayClustersClusterIdHandler,
  deleteNetworksNetworkIdCampusGatewayClustersClusterIdHandler,
  putNetworksNetworkIdCampusGatewaySsidsNumberMdnsHandler,
  getNetworksNetworkIdCellularGatewayConnectivityMonitoringDestinationsHandler,
  putNetworksNetworkIdCellularGatewayConnectivityMonitoringDestinationsHandler,
  getNetworksNetworkIdCellularGatewayDhcpHandler,
  putNetworksNetworkIdCellularGatewayDhcpHandler,
  getNetworksNetworkIdCellularGatewaySubnetPoolHandler,
  putNetworksNetworkIdCellularGatewaySubnetPoolHandler,
  getNetworksNetworkIdCellularGatewayUplinkHandler,
  putNetworksNetworkIdCellularGatewayUplinkHandler,
  getNetworksNetworkIdClientsHandler,
  getNetworksNetworkIdClientsApplicationUsageHandler,
  getNetworksNetworkIdClientsBandwidthUsageHistoryHandler,
  getNetworksNetworkIdClientsOverviewHandler,
  postNetworksNetworkIdClientsProvisionHandler,
  getNetworksNetworkIdClientsUsageHistoriesHandler,
  getNetworksNetworkIdClientsClientIdHandler,
  getNetworksNetworkIdClientsClientIdPolicyHandler,
  putNetworksNetworkIdClientsClientIdPolicyHandler,
  getNetworksNetworkIdClientsClientIdSplashAuthorizationStatusHandler,
  putNetworksNetworkIdClientsClientIdSplashAuthorizationStatusHandler,
  getNetworksNetworkIdClientsClientIdTrafficHistoryHandler,
  getNetworksNetworkIdClientsClientIdUsageHistoryHandler,
  getNetworksNetworkIdDevicesHandler,
  postNetworksNetworkIdDevicesClaimHandler,
  postNetworksNetworkIdDevicesClaimVmxHandler,
  postNetworksNetworkIdDevicesRemoveHandler,
  putNetworksNetworkIdDevicesSyslogServersHandler,
  getNetworksNetworkIdEventsHandler,
  getNetworksNetworkIdEventsEventTypesHandler,
  getNetworksNetworkIdFirmwareUpgradesHandler,
  putNetworksNetworkIdFirmwareUpgradesHandler,
  postNetworksNetworkIdFirmwareUpgradesRollbacksHandler,
  getNetworksNetworkIdFirmwareUpgradesStagedEventsHandler,
  putNetworksNetworkIdFirmwareUpgradesStagedEventsHandler,
  postNetworksNetworkIdFirmwareUpgradesStagedEventsHandler,
  postNetworksNetworkIdFirmwareUpgradesStagedEventsDeferHandler,
  postNetworksNetworkIdFirmwareUpgradesStagedEventsRollbacksHandler,
  getNetworksNetworkIdFirmwareUpgradesStagedGroupsHandler,
  postNetworksNetworkIdFirmwareUpgradesStagedGroupsHandler,
  getNetworksNetworkIdFirmwareUpgradesStagedGroupsGroupIdHandler,
  putNetworksNetworkIdFirmwareUpgradesStagedGroupsGroupIdHandler,
  deleteNetworksNetworkIdFirmwareUpgradesStagedGroupsGroupIdHandler,
  getNetworksNetworkIdFirmwareUpgradesStagedStagesHandler,
  putNetworksNetworkIdFirmwareUpgradesStagedStagesHandler,
  getNetworksNetworkIdFloorPlansHandler,
  postNetworksNetworkIdFloorPlansHandler,
  postNetworksNetworkIdFloorPlansAutoLocateJobsBatchHandler,
  postNetworksNetworkIdFloorPlansAutoLocateJobsJobIdCancelHandler,
  postNetworksNetworkIdFloorPlansAutoLocateJobsJobIdPublishHandler,
  postNetworksNetworkIdFloorPlansAutoLocateJobsJobIdRecalculateHandler,
  postNetworksNetworkIdFloorPlansDevicesBatchUpdateHandler,
  getNetworksNetworkIdFloorPlansFloorPlanIdHandler,
  putNetworksNetworkIdFloorPlansFloorPlanIdHandler,
  deleteNetworksNetworkIdFloorPlansFloorPlanIdHandler,
  getNetworksNetworkIdGroupPoliciesHandler,
  postNetworksNetworkIdGroupPoliciesHandler,
  getNetworksNetworkIdGroupPoliciesGroupPolicyIdHandler,
  putNetworksNetworkIdGroupPoliciesGroupPolicyIdHandler,
  deleteNetworksNetworkIdGroupPoliciesGroupPolicyIdHandler,
  getNetworksNetworkIdHealthAlertsHandler,
  getNetworksNetworkIdInsightApplicationsApplicationIdHealthByTimeHandler,
  getNetworksNetworkIdMerakiAuthUsersHandler,
  postNetworksNetworkIdMerakiAuthUsersHandler,
  getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdHandler,
  putNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdHandler,
  deleteNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdHandler,
  getNetworksNetworkIdMqttBrokersHandler,
  postNetworksNetworkIdMqttBrokersHandler,
  getNetworksNetworkIdMqttBrokersMqttBrokerIdHandler,
  putNetworksNetworkIdMqttBrokersMqttBrokerIdHandler,
  deleteNetworksNetworkIdMqttBrokersMqttBrokerIdHandler,
  getNetworksNetworkIdNetflowHandler,
  putNetworksNetworkIdNetflowHandler,
  getNetworksNetworkIdNetworkHealthChannelUtilizationHandler,
  getNetworksNetworkIdPiiPiiKeysHandler,
  getNetworksNetworkIdPiiRequestsHandler,
  postNetworksNetworkIdPiiRequestsHandler,
  getNetworksNetworkIdPiiRequestsRequestIdHandler,
  deleteNetworksNetworkIdPiiRequestsRequestIdHandler,
  getNetworksNetworkIdPiiSmDevicesForKeyHandler,
  getNetworksNetworkIdPiiSmOwnersForKeyHandler,
  getNetworksNetworkIdPoliciesByClientHandler,
  getNetworksNetworkIdSensorAlertsCurrentOverviewByMetricHandler,
  getNetworksNetworkIdSensorAlertsOverviewByMetricHandler,
  getNetworksNetworkIdSensorAlertsProfilesHandler,
  postNetworksNetworkIdSensorAlertsProfilesHandler,
  getNetworksNetworkIdSensorAlertsProfilesIdHandler,
  putNetworksNetworkIdSensorAlertsProfilesIdHandler,
  deleteNetworksNetworkIdSensorAlertsProfilesIdHandler,
  getNetworksNetworkIdSensorMqttBrokersHandler,
  getNetworksNetworkIdSensorMqttBrokersMqttBrokerIdHandler,
  putNetworksNetworkIdSensorMqttBrokersMqttBrokerIdHandler,
  getNetworksNetworkIdSensorRelationshipsHandler,
  getNetworksNetworkIdSettingsHandler,
  putNetworksNetworkIdSettingsHandler,
  postNetworksNetworkIdSmBypassActivationLockAttemptsHandler,
  getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptIdHandler,
  getNetworksNetworkIdSmDevicesHandler,
  postNetworksNetworkIdSmDevicesCheckinHandler,
  putNetworksNetworkIdSmDevicesFieldsHandler,
  postNetworksNetworkIdSmDevicesLockHandler,
  postNetworksNetworkIdSmDevicesModifyTagsHandler,
  postNetworksNetworkIdSmDevicesMoveHandler,
  postNetworksNetworkIdSmDevicesRebootHandler,
  postNetworksNetworkIdSmDevicesShutdownHandler,
  postNetworksNetworkIdSmDevicesWipeHandler,
  getNetworksNetworkIdSmDevicesDeviceIdCellularUsageHistoryHandler,
  getNetworksNetworkIdSmDevicesDeviceIdCertsHandler,
  getNetworksNetworkIdSmDevicesDeviceIdConnectivityHandler,
  getNetworksNetworkIdSmDevicesDeviceIdDesktopLogsHandler,
  getNetworksNetworkIdSmDevicesDeviceIdDeviceCommandLogsHandler,
  getNetworksNetworkIdSmDevicesDeviceIdDeviceProfilesHandler,
  postNetworksNetworkIdSmDevicesDeviceIdInstallAppsHandler,
  getNetworksNetworkIdSmDevicesDeviceIdNetworkAdaptersHandler,
  getNetworksNetworkIdSmDevicesDeviceIdPerformanceHistoryHandler,
  postNetworksNetworkIdSmDevicesDeviceIdRefreshDetailsHandler,
  getNetworksNetworkIdSmDevicesDeviceIdRestrictionsHandler,
  getNetworksNetworkIdSmDevicesDeviceIdSecurityCentersHandler,
  getNetworksNetworkIdSmDevicesDeviceIdSoftwaresHandler,
  postNetworksNetworkIdSmDevicesDeviceIdUnenrollHandler,
  postNetworksNetworkIdSmDevicesDeviceIdUninstallAppsHandler,
  getNetworksNetworkIdSmDevicesDeviceIdWlanListsHandler,
  getNetworksNetworkIdSmProfilesHandler,
  getNetworksNetworkIdSmTargetGroupsHandler,
  postNetworksNetworkIdSmTargetGroupsHandler,
  getNetworksNetworkIdSmTargetGroupsTargetGroupIdHandler,
  putNetworksNetworkIdSmTargetGroupsTargetGroupIdHandler,
  deleteNetworksNetworkIdSmTargetGroupsTargetGroupIdHandler,
  getNetworksNetworkIdSmTrustedAccessConfigsHandler,
  getNetworksNetworkIdSmUserAccessDevicesHandler,
  deleteNetworksNetworkIdSmUserAccessDevicesUserAccessDeviceIdHandler,
  getNetworksNetworkIdSmUsersHandler,
  getNetworksNetworkIdSmUsersUserIdDeviceProfilesHandler,
  getNetworksNetworkIdSmUsersUserIdSoftwaresHandler,
  getNetworksNetworkIdSnmpHandler,
  putNetworksNetworkIdSnmpHandler,
  getNetworksNetworkIdSplashLoginAttemptsHandler,
  postNetworksNetworkIdSplitHandler,
  getNetworksNetworkIdSwitchAccessControlListsHandler,
  putNetworksNetworkIdSwitchAccessControlListsHandler,
  getNetworksNetworkIdSwitchAccessPoliciesHandler,
  postNetworksNetworkIdSwitchAccessPoliciesHandler,
  getNetworksNetworkIdSwitchAccessPoliciesAccessPolicyNumberHandler,
  putNetworksNetworkIdSwitchAccessPoliciesAccessPolicyNumberHandler,
  deleteNetworksNetworkIdSwitchAccessPoliciesAccessPolicyNumberHandler,
  getNetworksNetworkIdSwitchAlternateManagementInterfaceHandler,
  putNetworksNetworkIdSwitchAlternateManagementInterfaceHandler,
  getNetworksNetworkIdSwitchDhcpV4ServersSeenHandler,
  getNetworksNetworkIdSwitchDhcpServerPolicyHandler,
  putNetworksNetworkIdSwitchDhcpServerPolicyHandler,
  getNetworksNetworkIdSwitchDhcpServerPolicyArpInspectionTrustedServersHandler,
  postNetworksNetworkIdSwitchDhcpServerPolicyArpInspectionTrustedServersHandler,
  putNetworksNetworkIdSwitchDhcpServerPolicyArpInspectionTrustedServersTrustedServerIdHandler,
  deleteNetworksNetworkIdSwitchDhcpServerPolicyArpInspectionTrustedServersTrustedServerIdHandler,
  getNetworksNetworkIdSwitchDhcpServerPolicyArpInspectionWarningsByDeviceHandler,
  getNetworksNetworkIdSwitchDscpToCosMappingsHandler,
  putNetworksNetworkIdSwitchDscpToCosMappingsHandler,
  getNetworksNetworkIdSwitchLinkAggregationsHandler,
  postNetworksNetworkIdSwitchLinkAggregationsHandler,
  putNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdHandler,
  deleteNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdHandler,
  getNetworksNetworkIdSwitchMtuHandler,
  putNetworksNetworkIdSwitchMtuHandler,
  getNetworksNetworkIdSwitchPortSchedulesHandler,
  postNetworksNetworkIdSwitchPortSchedulesHandler,
  putNetworksNetworkIdSwitchPortSchedulesPortScheduleIdHandler,
  deleteNetworksNetworkIdSwitchPortSchedulesPortScheduleIdHandler,
  getNetworksNetworkIdSwitchQosRulesHandler,
  postNetworksNetworkIdSwitchQosRulesHandler,
  getNetworksNetworkIdSwitchQosRulesOrderHandler,
  putNetworksNetworkIdSwitchQosRulesOrderHandler,
  getNetworksNetworkIdSwitchQosRulesQosRuleIdHandler,
  putNetworksNetworkIdSwitchQosRulesQosRuleIdHandler,
  deleteNetworksNetworkIdSwitchQosRulesQosRuleIdHandler,
  getNetworksNetworkIdSwitchRoutingMulticastHandler,
  putNetworksNetworkIdSwitchRoutingMulticastHandler,
  getNetworksNetworkIdSwitchRoutingMulticastRendezvousPointsHandler,
  postNetworksNetworkIdSwitchRoutingMulticastRendezvousPointsHandler,
  getNetworksNetworkIdSwitchRoutingMulticastRendezvousPointsRendezvousPointIdHandler,
  putNetworksNetworkIdSwitchRoutingMulticastRendezvousPointsRendezvousPointIdHandler,
  deleteNetworksNetworkIdSwitchRoutingMulticastRendezvousPointsRendezvousPointIdHandler,
  getNetworksNetworkIdSwitchRoutingOspfHandler,
  putNetworksNetworkIdSwitchRoutingOspfHandler,
  getNetworksNetworkIdSwitchSettingsHandler,
  putNetworksNetworkIdSwitchSettingsHandler,
  getNetworksNetworkIdSwitchStacksHandler,
  postNetworksNetworkIdSwitchStacksHandler,
  getNetworksNetworkIdSwitchStacksSwitchStackIdHandler,
  putNetworksNetworkIdSwitchStacksSwitchStackIdHandler,
  deleteNetworksNetworkIdSwitchStacksSwitchStackIdHandler,
  postNetworksNetworkIdSwitchStacksSwitchStackIdAddHandler,
  postNetworksNetworkIdSwitchStacksSwitchStackIdRemoveHandler,
  getNetworksNetworkIdSwitchStacksSwitchStackIdRoutingInterfacesHandler,
  postNetworksNetworkIdSwitchStacksSwitchStackIdRoutingInterfacesHandler,
  getNetworksNetworkIdSwitchStacksSwitchStackIdRoutingInterfacesInterfaceIdHandler,
  putNetworksNetworkIdSwitchStacksSwitchStackIdRoutingInterfacesInterfaceIdHandler,
  deleteNetworksNetworkIdSwitchStacksSwitchStackIdRoutingInterfacesInterfaceIdHandler,
  getNetworksNetworkIdSwitchStacksSwitchStackIdRoutingInterfacesInterfaceIdDhcpHandler,
  putNetworksNetworkIdSwitchStacksSwitchStackIdRoutingInterfacesInterfaceIdDhcpHandler,
  getNetworksNetworkIdSwitchStacksSwitchStackIdRoutingStaticRoutesHandler,
  postNetworksNetworkIdSwitchStacksSwitchStackIdRoutingStaticRoutesHandler,
  getNetworksNetworkIdSwitchStacksSwitchStackIdRoutingStaticRoutesStaticRouteIdHandler,
  putNetworksNetworkIdSwitchStacksSwitchStackIdRoutingStaticRoutesStaticRouteIdHandler,
  deleteNetworksNetworkIdSwitchStacksSwitchStackIdRoutingStaticRoutesStaticRouteIdHandler,
  getNetworksNetworkIdSwitchStormControlHandler,
  putNetworksNetworkIdSwitchStormControlHandler,
  getNetworksNetworkIdSwitchStpHandler,
  putNetworksNetworkIdSwitchStpHandler,
  getNetworksNetworkIdSyslogServersHandler,
  putNetworksNetworkIdSyslogServersHandler,
  getNetworksNetworkIdTopologyLinkLayerHandler,
  getNetworksNetworkIdTrafficHandler,
  getNetworksNetworkIdTrafficAnalysisHandler,
  putNetworksNetworkIdTrafficAnalysisHandler,
  getNetworksNetworkIdTrafficShapingApplicationCategoriesHandler,
  getNetworksNetworkIdTrafficShapingDscpTaggingOptionsHandler,
  postNetworksNetworkIdUnbindHandler,
  getNetworksNetworkIdVlanProfilesHandler,
  postNetworksNetworkIdVlanProfilesHandler,
  getNetworksNetworkIdVlanProfilesAssignmentsByDeviceHandler,
  postNetworksNetworkIdVlanProfilesAssignmentsReassignHandler,
  getNetworksNetworkIdVlanProfilesInameHandler,
  putNetworksNetworkIdVlanProfilesInameHandler,
  deleteNetworksNetworkIdVlanProfilesInameHandler,
  getNetworksNetworkIdWebhooksHttpServersHandler,
  postNetworksNetworkIdWebhooksHttpServersHandler,
  getNetworksNetworkIdWebhooksHttpServersHttpServerIdHandler,
  putNetworksNetworkIdWebhooksHttpServersHttpServerIdHandler,
  deleteNetworksNetworkIdWebhooksHttpServersHttpServerIdHandler,
  getNetworksNetworkIdWebhooksPayloadTemplatesHandler,
  postNetworksNetworkIdWebhooksPayloadTemplatesHandler,
  getNetworksNetworkIdWebhooksPayloadTemplatesPayloadTemplateIdHandler,
  putNetworksNetworkIdWebhooksPayloadTemplatesPayloadTemplateIdHandler,
  deleteNetworksNetworkIdWebhooksPayloadTemplatesPayloadTemplateIdHandler,
  postNetworksNetworkIdWebhooksWebhookTestsHandler,
  getNetworksNetworkIdWebhooksWebhookTestsWebhookTestIdHandler,
  getNetworksNetworkIdWirelessAirMarshalHandler,
  postNetworksNetworkIdWirelessAirMarshalRulesHandler,
  putNetworksNetworkIdWirelessAirMarshalRulesRuleIdHandler,
  deleteNetworksNetworkIdWirelessAirMarshalRulesRuleIdHandler,
  putNetworksNetworkIdWirelessAirMarshalSettingsHandler,
  getNetworksNetworkIdWirelessAlternateManagementInterfaceHandler,
  putNetworksNetworkIdWirelessAlternateManagementInterfaceHandler,
  getNetworksNetworkIdWirelessBillingHandler,
  putNetworksNetworkIdWirelessBillingHandler,
  getNetworksNetworkIdWirelessBluetoothSettingsHandler,
  putNetworksNetworkIdWirelessBluetoothSettingsHandler,
  getNetworksNetworkIdWirelessChannelUtilizationHistoryHandler,
  getNetworksNetworkIdWirelessClientCountHistoryHandler,
  getNetworksNetworkIdWirelessClientsConnectionStatsHandler,
  getNetworksNetworkIdWirelessClientsLatencyStatsHandler,
  getNetworksNetworkIdWirelessClientsClientIdConnectionStatsHandler,
  getNetworksNetworkIdWirelessClientsClientIdConnectivityEventsHandler,
  getNetworksNetworkIdWirelessClientsClientIdLatencyHistoryHandler,
  getNetworksNetworkIdWirelessClientsClientIdLatencyStatsHandler,
  getNetworksNetworkIdWirelessConnectionStatsHandler,
  getNetworksNetworkIdWirelessDataRateHistoryHandler,
  getNetworksNetworkIdWirelessDevicesConnectionStatsHandler,
  getNetworksNetworkIdWirelessDevicesLatencyStatsHandler,
  getNetworksNetworkIdWirelessElectronicShelfLabelHandler,
  putNetworksNetworkIdWirelessElectronicShelfLabelHandler,
  getNetworksNetworkIdWirelessElectronicShelfLabelConfiguredDevicesHandler,
  getNetworksNetworkIdWirelessEthernetPortsProfilesHandler,
  postNetworksNetworkIdWirelessEthernetPortsProfilesHandler,
  postNetworksNetworkIdWirelessEthernetPortsProfilesAssignHandler,
  postNetworksNetworkIdWirelessEthernetPortsProfilesSetDefaultHandler,
  getNetworksNetworkIdWirelessEthernetPortsProfilesProfileIdHandler,
  putNetworksNetworkIdWirelessEthernetPortsProfilesProfileIdHandler,
  deleteNetworksNetworkIdWirelessEthernetPortsProfilesProfileIdHandler,
  getNetworksNetworkIdWirelessFailedConnectionsHandler,
  getNetworksNetworkIdWirelessLatencyHistoryHandler,
  getNetworksNetworkIdWirelessLatencyStatsHandler,
  putNetworksNetworkIdWirelessLocationScanningHandler,
  getNetworksNetworkIdWirelessMeshStatusesHandler,
  putNetworksNetworkIdWirelessRadioRrmHandler,
  getNetworksNetworkIdWirelessRfProfilesHandler,
  postNetworksNetworkIdWirelessRfProfilesHandler,
  getNetworksNetworkIdWirelessRfProfilesRfProfileIdHandler,
  putNetworksNetworkIdWirelessRfProfilesRfProfileIdHandler,
  deleteNetworksNetworkIdWirelessRfProfilesRfProfileIdHandler,
  getNetworksNetworkIdWirelessSettingsHandler,
  putNetworksNetworkIdWirelessSettingsHandler,
  getNetworksNetworkIdWirelessSignalQualityHistoryHandler,
  getNetworksNetworkIdWirelessSsidsHandler,
  putNetworksNetworkIdWirelessSsidsOweHandler,
  getNetworksNetworkIdWirelessSsidsNumberHandler,
  putNetworksNetworkIdWirelessSsidsNumberHandler,
  getNetworksNetworkIdWirelessSsidsNumberBonjourForwardingHandler,
  putNetworksNetworkIdWirelessSsidsNumberBonjourForwardingHandler,
  getNetworksNetworkIdWirelessSsidsNumberDeviceTypeGroupPoliciesHandler,
  putNetworksNetworkIdWirelessSsidsNumberDeviceTypeGroupPoliciesHandler,
  getNetworksNetworkIdWirelessSsidsNumberEapOverrideHandler,
  putNetworksNetworkIdWirelessSsidsNumberEapOverrideHandler,
  getNetworksNetworkIdWirelessSsidsNumberFirewallL3FirewallRulesHandler,
  putNetworksNetworkIdWirelessSsidsNumberFirewallL3FirewallRulesHandler,
  getNetworksNetworkIdWirelessSsidsNumberFirewallL7FirewallRulesHandler,
  putNetworksNetworkIdWirelessSsidsNumberFirewallL7FirewallRulesHandler,
  getNetworksNetworkIdWirelessSsidsNumberHotspot20Handler,
  putNetworksNetworkIdWirelessSsidsNumberHotspot20Handler,
  getNetworksNetworkIdWirelessSsidsNumberIdentityPsksHandler,
  postNetworksNetworkIdWirelessSsidsNumberIdentityPsksHandler,
  getNetworksNetworkIdWirelessSsidsNumberIdentityPsksIdentityPskIdHandler,
  putNetworksNetworkIdWirelessSsidsNumberIdentityPsksIdentityPskIdHandler,
  deleteNetworksNetworkIdWirelessSsidsNumberIdentityPsksIdentityPskIdHandler,
  putNetworksNetworkIdWirelessSsidsNumberOpenRoamingHandler,
  getNetworksNetworkIdWirelessSsidsNumberOverridesHandler,
  putNetworksNetworkIdWirelessSsidsNumberOverridesHandler,
  getNetworksNetworkIdWirelessSsidsNumberSchedulesHandler,
  putNetworksNetworkIdWirelessSsidsNumberSchedulesHandler,
  getNetworksNetworkIdWirelessSsidsNumberSplashSettingsHandler,
  putNetworksNetworkIdWirelessSsidsNumberSplashSettingsHandler,
  getNetworksNetworkIdWirelessSsidsNumberTrafficShapingRulesHandler,
  putNetworksNetworkIdWirelessSsidsNumberTrafficShapingRulesHandler,
  getNetworksNetworkIdWirelessSsidsNumberVpnHandler,
  putNetworksNetworkIdWirelessSsidsNumberVpnHandler,
  getNetworksNetworkIdWirelessUsageHistoryHandler,
  putNetworksNetworkIdWirelessZigbeeHandler,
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
    '/networks/:networkId/alerts/history',
    getNetworksNetworkIdAlertsHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/alerts/settings',
    getNetworksNetworkIdAlertsSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/alerts/settings',
    putNetworksNetworkIdAlertsSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/clients/:clientId/security/events',
    getNetworksNetworkIdApplianceClientsClientIdSecurityEventsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/appliance/connectivityMonitoringDestinations',
    getNetworksNetworkIdApplianceConnectivityMonitoringDestinationsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/networks/:networkId/appliance/connectivityMonitoringDestinations',
    putNetworksNetworkIdApplianceConnectivityMonitoringDestinationsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/appliance/contentFiltering',
    getNetworksNetworkIdApplianceContentFilteringHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/contentFiltering',
    putNetworksNetworkIdApplianceContentFilteringHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/contentFiltering/categories',
    getNetworksNetworkIdApplianceContentFilteringCategoriesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/devices/redundancy',
    putNetworksNetworkIdApplianceDevicesRedundancyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/appliance/devices/redundancy/swap',
    postNetworksNetworkIdApplianceDevicesRedundancySwapHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/firewall/cellularFirewallRules',
    getNetworksNetworkIdApplianceFirewallCellularFirewallRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/firewall/cellularFirewallRules',
    putNetworksNetworkIdApplianceFirewallCellularFirewallRulesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/appliance/firewall/firewalledServices',
    getNetworksNetworkIdApplianceFirewallFirewalledServicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/firewall/firewalledServices/:service',
    getNetworksNetworkIdApplianceFirewallFirewalledServicesServiceHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/networks/:networkId/appliance/firewall/firewalledServices/:service',
    putNetworksNetworkIdApplianceFirewallFirewalledServicesServiceHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/appliance/firewall/inboundCellularFirewallRules',
    getNetworksNetworkIdApplianceFirewallInboundCellularFirewallRulesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/networks/:networkId/appliance/firewall/inboundCellularFirewallRules',
    putNetworksNetworkIdApplianceFirewallInboundCellularFirewallRulesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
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
    '/networks/:networkId/appliance/firewall/l3FirewallRules',
    getNetworksNetworkIdApplianceFirewallL3FirewallRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/firewall/l3FirewallRules',
    putNetworksNetworkIdApplianceFirewallL3FirewallRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/firewall/l7FirewallRules',
    getNetworksNetworkIdApplianceFirewallL7FirewallRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/firewall/l7FirewallRules',
    putNetworksNetworkIdApplianceFirewallL7FirewallRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/firewall/l7FirewallRules/applicationCategories',
    getNetworksNetworkIdApplianceFirewallL7FirewallRulesApplicationCategoriesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/networks/:networkId/appliance/firewall/multicastForwarding',
    putNetworksNetworkIdApplianceFirewallMulticastForwardingHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/appliance/firewall/oneToManyNatRules',
    getNetworksNetworkIdApplianceFirewallOneToManyNatRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/firewall/oneToManyNatRules',
    putNetworksNetworkIdApplianceFirewallOneToManyNatRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/firewall/oneToOneNatRules',
    getNetworksNetworkIdApplianceFirewallOneToOneNatRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/firewall/oneToOneNatRules',
    putNetworksNetworkIdApplianceFirewallOneToOneNatRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/firewall/portForwardingRules',
    getNetworksNetworkIdApplianceFirewallPortForwardingRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/firewall/portForwardingRules',
    putNetworksNetworkIdApplianceFirewallPortForwardingRulesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/appliance/firewall/settings',
    getNetworksNetworkIdApplianceFirewallSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/firewall/settings',
    putNetworksNetworkIdApplianceFirewallSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/appliance/interfaces/l3',
    postNetworksNetworkIdApplianceInterfacesL3Handler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/interfaces/l3/:interfaceId',
    putNetworksNetworkIdApplianceInterfacesL3InterfaceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/appliance/interfaces/l3/:interfaceId',
    deleteNetworksNetworkIdApplianceInterfacesL3InterfaceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/ports',
    getNetworksNetworkIdAppliancePortsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/ports/:portId',
    getNetworksNetworkIdAppliancePortsPortIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/ports/:portId',
    putNetworksNetworkIdAppliancePortsPortIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/prefixes/delegated/statics',
    getNetworksNetworkIdAppliancePrefixesDelegatedStaticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/appliance/prefixes/delegated/statics',
    postNetworksNetworkIdAppliancePrefixesDelegatedStaticsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/prefixes/delegated/statics/:staticDelegatedPrefixId',
    getNetworksNetworkIdAppliancePrefixesDelegatedStaticsStaticDelegatedPrefixIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/networks/:networkId/appliance/prefixes/delegated/statics/:staticDelegatedPrefixId',
    putNetworksNetworkIdAppliancePrefixesDelegatedStaticsStaticDelegatedPrefixIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/networks/:networkId/appliance/prefixes/delegated/statics/:staticDelegatedPrefixId',
    deleteNetworksNetworkIdAppliancePrefixesDelegatedStaticsStaticDelegatedPrefixIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/appliance/rfProfiles',
    getNetworksNetworkIdApplianceRfProfilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/appliance/rfProfiles',
    postNetworksNetworkIdApplianceRfProfilesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/rfProfiles/:rfProfileId',
    getNetworksNetworkIdApplianceRfProfilesRfProfileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/rfProfiles/:rfProfileId',
    putNetworksNetworkIdApplianceRfProfilesRfProfileIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/appliance/rfProfiles/:rfProfileId',
    deleteNetworksNetworkIdApplianceRfProfilesRfProfileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/sdwan/internetPolicies',
    putNetworksNetworkIdApplianceSdwanInternetPoliciesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/security/events',
    getNetworksNetworkIdApplianceSecurityEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/security/httpsInspection',
    putNetworksNetworkIdApplianceSecurityHttpsInspectionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/security/intrusion',
    getNetworksNetworkIdApplianceSecurityIntrusionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/security/intrusion',
    putNetworksNetworkIdApplianceSecurityIntrusionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/security/malware',
    getNetworksNetworkIdApplianceSecurityMalwareHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/security/malware',
    putNetworksNetworkIdApplianceSecurityMalwareHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/settings',
    getNetworksNetworkIdApplianceSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/settings',
    putNetworksNetworkIdApplianceSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/singleLan',
    getNetworksNetworkIdApplianceSingleLanHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/singleLan',
    putNetworksNetworkIdApplianceSingleLanHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/ssids',
    getNetworksNetworkIdApplianceSsidsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/ssids/:number',
    getNetworksNetworkIdApplianceSsidsNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/ssids/:number',
    putNetworksNetworkIdApplianceSsidsNumberHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/staticRoutes',
    getNetworksNetworkIdApplianceStaticRoutesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/appliance/staticRoutes',
    postNetworksNetworkIdApplianceStaticRoutesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/staticRoutes/:staticRouteId',
    getNetworksNetworkIdApplianceStaticRoutesStaticRouteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/staticRoutes/:staticRouteId',
    putNetworksNetworkIdApplianceStaticRoutesStaticRouteIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/appliance/staticRoutes/:staticRouteId',
    deleteNetworksNetworkIdApplianceStaticRoutesStaticRouteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/trafficShaping',
    getNetworksNetworkIdApplianceTrafficShapingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/trafficShaping',
    putNetworksNetworkIdApplianceTrafficShapingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/trafficShaping/customPerformanceClasses',
    getNetworksNetworkIdApplianceTrafficShapingCustomPerformanceClassesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/networks/:networkId/appliance/trafficShaping/customPerformanceClasses',
    postNetworksNetworkIdApplianceTrafficShapingCustomPerformanceClassesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/appliance/trafficShaping/customPerformanceClasses/:customPerformanceClassId',
    getNetworksNetworkIdApplianceTrafficShapingCustomPerformanceClassesCustomPerformanceClassIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/networks/:networkId/appliance/trafficShaping/customPerformanceClasses/:customPerformanceClassId',
    putNetworksNetworkIdApplianceTrafficShapingCustomPerformanceClassesCustomPerformanceClassIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/networks/:networkId/appliance/trafficShaping/customPerformanceClasses/:customPerformanceClassId',
    deleteNetworksNetworkIdApplianceTrafficShapingCustomPerformanceClassesCustomPerformanceClassIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/appliance/trafficShaping/rules',
    getNetworksNetworkIdApplianceTrafficShapingRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/trafficShaping/rules',
    putNetworksNetworkIdApplianceTrafficShapingRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/trafficShaping/uplinkBandwidth',
    getNetworksNetworkIdApplianceTrafficShapingUplinkBandwidthHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/trafficShaping/uplinkBandwidth',
    putNetworksNetworkIdApplianceTrafficShapingUplinkBandwidthHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/appliance/trafficShaping/uplinkSelection',
    getNetworksNetworkIdApplianceTrafficShapingUplinkSelectionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/trafficShaping/uplinkSelection',
    putNetworksNetworkIdApplianceTrafficShapingUplinkSelectionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/networks/:networkId/appliance/trafficShaping/vpnExclusions',
    putNetworksNetworkIdApplianceTrafficShapingVpnExclusionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/networks/:networkId/appliance/umbrella/account/connect',
    postNetworksNetworkIdApplianceUmbrellaAccountConnectHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/appliance/umbrella/account/disconnect',
    postNetworksNetworkIdApplianceUmbrellaAccountDisconnectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/umbrella/domains/exclusions',
    putNetworksNetworkIdApplianceUmbrellaDomainsExclusionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/appliance/umbrella/policies/add',
    postNetworksNetworkIdApplianceUmbrellaPoliciesAddHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/appliance/umbrella/policies/remove',
    postNetworksNetworkIdApplianceUmbrellaPoliciesRemoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/umbrella/protection',
    putNetworksNetworkIdApplianceUmbrellaProtectionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/uplinks/nat',
    putNetworksNetworkIdApplianceUplinksNatHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/uplinks/usageHistory',
    getNetworksNetworkIdApplianceUplinksUsageHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/vlans',
    getNetworksNetworkIdApplianceVlansHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/appliance/vlans',
    postNetworksNetworkIdApplianceVlansHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/vlans/settings',
    getNetworksNetworkIdApplianceVlansSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/vlans/settings',
    putNetworksNetworkIdApplianceVlansSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/vlans/:vlanId',
    getNetworksNetworkIdApplianceVlansVlanIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/vlans/:vlanId',
    putNetworksNetworkIdApplianceVlansVlanIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/appliance/vlans/:vlanId',
    deleteNetworksNetworkIdApplianceVlansVlanIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/vpn/bgp',
    getNetworksNetworkIdApplianceVpnBgpHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/vpn/bgp',
    putNetworksNetworkIdApplianceVpnBgpHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/vpn/siteToSiteVpn',
    getNetworksNetworkIdApplianceVpnSiteToSiteVpnHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/vpn/siteToSiteVpn',
    putNetworksNetworkIdApplianceVpnSiteToSiteVpnHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/appliance/warmSpare',
    getNetworksNetworkIdApplianceWarmSpareHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/appliance/warmSpare',
    putNetworksNetworkIdApplianceWarmSpareHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/appliance/warmSpare/swap',
    postNetworksNetworkIdApplianceWarmSpareSwapHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
  .get(
    '/networks/:networkId/camera/wirelessProfiles',
    getNetworksNetworkIdCameraWirelessProfilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/camera/wirelessProfiles',
    postNetworksNetworkIdCameraWirelessProfilesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/camera/wirelessProfiles/:wirelessProfileId',
    getNetworksNetworkIdCameraWirelessProfilesWirelessProfileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/camera/wirelessProfiles/:wirelessProfileId',
    putNetworksNetworkIdCameraWirelessProfilesWirelessProfileIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/networks/:networkId/camera/wirelessProfiles/:wirelessProfileId',
    deleteNetworksNetworkIdCameraWirelessProfilesWirelessProfileIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/networks/:networkId/campusGateway/clusters',
    postNetworksNetworkIdCampusGatewayClustersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/campusGateway/clusters/:clusterId',
    putNetworksNetworkIdCampusGatewayClustersClusterIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/campusGateway/clusters/:clusterId',
    deleteNetworksNetworkIdCampusGatewayClustersClusterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/campusGateway/ssids/:number/mdns',
    putNetworksNetworkIdCampusGatewaySsidsNumberMdnsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/cellularGateway/connectivityMonitoringDestinations',
    getNetworksNetworkIdCellularGatewayConnectivityMonitoringDestinationsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/networks/:networkId/cellularGateway/connectivityMonitoringDestinations',
    putNetworksNetworkIdCellularGatewayConnectivityMonitoringDestinationsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/cellularGateway/dhcp',
    getNetworksNetworkIdCellularGatewayDhcpHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/cellularGateway/dhcp',
    putNetworksNetworkIdCellularGatewayDhcpHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/cellularGateway/subnetPool',
    getNetworksNetworkIdCellularGatewaySubnetPoolHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/cellularGateway/subnetPool',
    putNetworksNetworkIdCellularGatewaySubnetPoolHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/cellularGateway/uplink',
    getNetworksNetworkIdCellularGatewayUplinkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/cellularGateway/uplink',
    putNetworksNetworkIdCellularGatewayUplinkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/clients',
    getNetworksNetworkIdClientsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/clients/applicationUsage',
    getNetworksNetworkIdClientsApplicationUsageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/clients/bandwidthUsageHistory',
    getNetworksNetworkIdClientsBandwidthUsageHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/clients/overview',
    getNetworksNetworkIdClientsOverviewHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/clients/provision',
    postNetworksNetworkIdClientsProvisionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/clients/usageHistories',
    getNetworksNetworkIdClientsUsageHistoriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/clients/:clientId',
    getNetworksNetworkIdClientsClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/networks/:networkId/clients/:clientId/trafficHistory',
    getNetworksNetworkIdClientsClientIdTrafficHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/clients/:clientId/usageHistory',
    getNetworksNetworkIdClientsClientIdUsageHistoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/devices',
    getNetworksNetworkIdDevicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/devices/claim',
    postNetworksNetworkIdDevicesClaimHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/devices/claim/vmx',
    postNetworksNetworkIdDevicesClaimVmxHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/devices/remove',
    postNetworksNetworkIdDevicesRemoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/devices/syslog/servers',
    putNetworksNetworkIdDevicesSyslogServersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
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
    '/networks/:networkId/firmwareUpgrades',
    getNetworksNetworkIdFirmwareUpgradesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/firmwareUpgrades',
    putNetworksNetworkIdFirmwareUpgradesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/firmwareUpgrades/rollbacks',
    postNetworksNetworkIdFirmwareUpgradesRollbacksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/firmwareUpgrades/staged/events',
    getNetworksNetworkIdFirmwareUpgradesStagedEventsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/firmwareUpgrades/staged/events',
    putNetworksNetworkIdFirmwareUpgradesStagedEventsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/firmwareUpgrades/staged/events',
    postNetworksNetworkIdFirmwareUpgradesStagedEventsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/firmwareUpgrades/staged/events/defer',
    postNetworksNetworkIdFirmwareUpgradesStagedEventsDeferHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/firmwareUpgrades/staged/events/rollbacks',
    postNetworksNetworkIdFirmwareUpgradesStagedEventsRollbacksHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/firmwareUpgrades/staged/groups',
    getNetworksNetworkIdFirmwareUpgradesStagedGroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/firmwareUpgrades/staged/groups',
    postNetworksNetworkIdFirmwareUpgradesStagedGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/firmwareUpgrades/staged/groups/:groupId',
    getNetworksNetworkIdFirmwareUpgradesStagedGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/firmwareUpgrades/staged/groups/:groupId',
    putNetworksNetworkIdFirmwareUpgradesStagedGroupsGroupIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/networks/:networkId/firmwareUpgrades/staged/groups/:groupId',
    deleteNetworksNetworkIdFirmwareUpgradesStagedGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/firmwareUpgrades/staged/stages',
    getNetworksNetworkIdFirmwareUpgradesStagedStagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/firmwareUpgrades/staged/stages',
    putNetworksNetworkIdFirmwareUpgradesStagedStagesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/floorPlans',
    getNetworksNetworkIdFloorPlansHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/floorPlans',
    postNetworksNetworkIdFloorPlansHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/floorPlans/autoLocate/jobs/batch',
    postNetworksNetworkIdFloorPlansAutoLocateJobsBatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/floorPlans/autoLocate/jobs/:jobId/cancel',
    postNetworksNetworkIdFloorPlansAutoLocateJobsJobIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/floorPlans/autoLocate/jobs/:jobId/publish',
    postNetworksNetworkIdFloorPlansAutoLocateJobsJobIdPublishHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/networks/:networkId/floorPlans/autoLocate/jobs/:jobId/recalculate',
    postNetworksNetworkIdFloorPlansAutoLocateJobsJobIdRecalculateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/networks/:networkId/floorPlans/devices/batchUpdate',
    postNetworksNetworkIdFloorPlansDevicesBatchUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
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
    '/networks/:networkId/groupPolicies',
    getNetworksNetworkIdGroupPoliciesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/groupPolicies',
    postNetworksNetworkIdGroupPoliciesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/groupPolicies/:groupPolicyId',
    getNetworksNetworkIdGroupPoliciesGroupPolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/groupPolicies/:groupPolicyId',
    putNetworksNetworkIdGroupPoliciesGroupPolicyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/groupPolicies/:groupPolicyId',
    deleteNetworksNetworkIdGroupPoliciesGroupPolicyIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/health/alerts',
    getNetworksNetworkIdHealthAlertsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/insight/applications/:applicationId/healthByTime',
    getNetworksNetworkIdInsightApplicationsApplicationIdHealthByTimeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/merakiAuthUsers',
    getNetworksNetworkIdMerakiAuthUsersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/merakiAuthUsers',
    postNetworksNetworkIdMerakiAuthUsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/merakiAuthUsers/:merakiAuthUserId',
    getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/merakiAuthUsers/:merakiAuthUserId',
    putNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/merakiAuthUsers/:merakiAuthUserId',
    deleteNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/mqttBrokers',
    getNetworksNetworkIdMqttBrokersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/mqttBrokers',
    postNetworksNetworkIdMqttBrokersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/mqttBrokers/:mqttBrokerId',
    getNetworksNetworkIdMqttBrokersMqttBrokerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/mqttBrokers/:mqttBrokerId',
    putNetworksNetworkIdMqttBrokersMqttBrokerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/mqttBrokers/:mqttBrokerId',
    deleteNetworksNetworkIdMqttBrokersMqttBrokerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/netflow',
    getNetworksNetworkIdNetflowHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/netflow',
    putNetworksNetworkIdNetflowHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/networkHealth/channelUtilization',
    getNetworksNetworkIdNetworkHealthChannelUtilizationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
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
    '/networks/:networkId/policies/byClient',
    getNetworksNetworkIdPoliciesByClientHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sensor/alerts/current/overview/byMetric',
    getNetworksNetworkIdSensorAlertsCurrentOverviewByMetricHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sensor/alerts/overview/byMetric',
    getNetworksNetworkIdSensorAlertsOverviewByMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sensor/alerts/profiles',
    getNetworksNetworkIdSensorAlertsProfilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/sensor/alerts/profiles',
    postNetworksNetworkIdSensorAlertsProfilesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sensor/alerts/profiles/:id',
    getNetworksNetworkIdSensorAlertsProfilesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/sensor/alerts/profiles/:id',
    putNetworksNetworkIdSensorAlertsProfilesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/sensor/alerts/profiles/:id',
    deleteNetworksNetworkIdSensorAlertsProfilesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sensor/mqttBrokers',
    getNetworksNetworkIdSensorMqttBrokersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sensor/mqttBrokers/:mqttBrokerId',
    getNetworksNetworkIdSensorMqttBrokersMqttBrokerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/sensor/mqttBrokers/:mqttBrokerId',
    putNetworksNetworkIdSensorMqttBrokersMqttBrokerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sensor/relationships',
    getNetworksNetworkIdSensorRelationshipsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/settings',
    getNetworksNetworkIdSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/settings',
    putNetworksNetworkIdSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/sm/bypassActivationLockAttempts',
    postNetworksNetworkIdSmBypassActivationLockAttemptsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/bypassActivationLockAttempts/:attemptId',
    getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/devices',
    getNetworksNetworkIdSmDevicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/sm/devices/checkin',
    postNetworksNetworkIdSmDevicesCheckinHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/sm/devices/fields',
    putNetworksNetworkIdSmDevicesFieldsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/sm/devices/lock',
    postNetworksNetworkIdSmDevicesLockHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/sm/devices/modifyTags',
    postNetworksNetworkIdSmDevicesModifyTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/sm/devices/move',
    postNetworksNetworkIdSmDevicesMoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/sm/devices/reboot',
    postNetworksNetworkIdSmDevicesRebootHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/sm/devices/shutdown',
    postNetworksNetworkIdSmDevicesShutdownHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/sm/devices/wipe',
    postNetworksNetworkIdSmDevicesWipeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/cellularUsageHistory',
    getNetworksNetworkIdSmDevicesDeviceIdCellularUsageHistoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/certs',
    getNetworksNetworkIdSmDevicesDeviceIdCertsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/connectivity',
    getNetworksNetworkIdSmDevicesDeviceIdConnectivityHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/desktopLogs',
    getNetworksNetworkIdSmDevicesDeviceIdDesktopLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/deviceCommandLogs',
    getNetworksNetworkIdSmDevicesDeviceIdDeviceCommandLogsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/deviceProfiles',
    getNetworksNetworkIdSmDevicesDeviceIdDeviceProfilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/sm/devices/:deviceId/installApps',
    postNetworksNetworkIdSmDevicesDeviceIdInstallAppsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/networkAdapters',
    getNetworksNetworkIdSmDevicesDeviceIdNetworkAdaptersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/performanceHistory',
    getNetworksNetworkIdSmDevicesDeviceIdPerformanceHistoryHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/networks/:networkId/sm/devices/:deviceId/refreshDetails',
    postNetworksNetworkIdSmDevicesDeviceIdRefreshDetailsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/restrictions',
    getNetworksNetworkIdSmDevicesDeviceIdRestrictionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/securityCenters',
    getNetworksNetworkIdSmDevicesDeviceIdSecurityCentersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/softwares',
    getNetworksNetworkIdSmDevicesDeviceIdSoftwaresHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/sm/devices/:deviceId/unenroll',
    postNetworksNetworkIdSmDevicesDeviceIdUnenrollHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/sm/devices/:deviceId/uninstallApps',
    postNetworksNetworkIdSmDevicesDeviceIdUninstallAppsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/devices/:deviceId/wlanLists',
    getNetworksNetworkIdSmDevicesDeviceIdWlanListsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/profiles',
    getNetworksNetworkIdSmProfilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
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
    '/networks/:networkId/sm/trustedAccessConfigs',
    getNetworksNetworkIdSmTrustedAccessConfigsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/userAccessDevices',
    getNetworksNetworkIdSmUserAccessDevicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/sm/userAccessDevices/:userAccessDeviceId',
    deleteNetworksNetworkIdSmUserAccessDevicesUserAccessDeviceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/users',
    getNetworksNetworkIdSmUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/users/:userId/deviceProfiles',
    getNetworksNetworkIdSmUsersUserIdDeviceProfilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/sm/users/:userId/softwares',
    getNetworksNetworkIdSmUsersUserIdSoftwaresHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/snmp',
    getNetworksNetworkIdSnmpHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/snmp',
    putNetworksNetworkIdSnmpHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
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
    '/networks/:networkId/switch/accessControlLists',
    getNetworksNetworkIdSwitchAccessControlListsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/switch/accessControlLists',
    putNetworksNetworkIdSwitchAccessControlListsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/switch/accessPolicies',
    getNetworksNetworkIdSwitchAccessPoliciesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/switch/accessPolicies',
    postNetworksNetworkIdSwitchAccessPoliciesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/switch/accessPolicies/:accessPolicyNumber',
    getNetworksNetworkIdSwitchAccessPoliciesAccessPolicyNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/switch/accessPolicies/:accessPolicyNumber',
    putNetworksNetworkIdSwitchAccessPoliciesAccessPolicyNumberHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/networks/:networkId/switch/accessPolicies/:accessPolicyNumber',
    deleteNetworksNetworkIdSwitchAccessPoliciesAccessPolicyNumberHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/switch/alternateManagementInterface',
    getNetworksNetworkIdSwitchAlternateManagementInterfaceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/switch/alternateManagementInterface',
    putNetworksNetworkIdSwitchAlternateManagementInterfaceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/switch/dhcp/v4/servers/seen',
    getNetworksNetworkIdSwitchDhcpV4ServersSeenHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/switch/dhcpServerPolicy',
    getNetworksNetworkIdSwitchDhcpServerPolicyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/switch/dhcpServerPolicy',
    putNetworksNetworkIdSwitchDhcpServerPolicyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/switch/dhcpServerPolicy/arpInspection/trustedServers',
    getNetworksNetworkIdSwitchDhcpServerPolicyArpInspectionTrustedServersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/networks/:networkId/switch/dhcpServerPolicy/arpInspection/trustedServers',
    postNetworksNetworkIdSwitchDhcpServerPolicyArpInspectionTrustedServersHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/networks/:networkId/switch/dhcpServerPolicy/arpInspection/trustedServers/:trustedServerId',
    putNetworksNetworkIdSwitchDhcpServerPolicyArpInspectionTrustedServersTrustedServerIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/networks/:networkId/switch/dhcpServerPolicy/arpInspection/trustedServers/:trustedServerId',
    deleteNetworksNetworkIdSwitchDhcpServerPolicyArpInspectionTrustedServersTrustedServerIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/switch/dhcpServerPolicy/arpInspection/warnings/byDevice',
    getNetworksNetworkIdSwitchDhcpServerPolicyArpInspectionWarningsByDeviceHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/switch/dscpToCosMappings',
    getNetworksNetworkIdSwitchDscpToCosMappingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/switch/dscpToCosMappings',
    putNetworksNetworkIdSwitchDscpToCosMappingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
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
    '/networks/:networkId/switch/mtu',
    getNetworksNetworkIdSwitchMtuHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/switch/mtu',
    putNetworksNetworkIdSwitchMtuHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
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
    '/networks/:networkId/switch/qosRules',
    getNetworksNetworkIdSwitchQosRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/switch/qosRules',
    postNetworksNetworkIdSwitchQosRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/switch/qosRules/order',
    getNetworksNetworkIdSwitchQosRulesOrderHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/switch/qosRules/order',
    putNetworksNetworkIdSwitchQosRulesOrderHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/switch/qosRules/:qosRuleId',
    getNetworksNetworkIdSwitchQosRulesQosRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/switch/qosRules/:qosRuleId',
    putNetworksNetworkIdSwitchQosRulesQosRuleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/switch/qosRules/:qosRuleId',
    deleteNetworksNetworkIdSwitchQosRulesQosRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/switch/routing/multicast',
    getNetworksNetworkIdSwitchRoutingMulticastHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/switch/routing/multicast',
    putNetworksNetworkIdSwitchRoutingMulticastHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/switch/routing/multicast/rendezvousPoints',
    getNetworksNetworkIdSwitchRoutingMulticastRendezvousPointsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/switch/routing/multicast/rendezvousPoints',
    postNetworksNetworkIdSwitchRoutingMulticastRendezvousPointsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/switch/routing/multicast/rendezvousPoints/:rendezvousPointId',
    getNetworksNetworkIdSwitchRoutingMulticastRendezvousPointsRendezvousPointIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/networks/:networkId/switch/routing/multicast/rendezvousPoints/:rendezvousPointId',
    putNetworksNetworkIdSwitchRoutingMulticastRendezvousPointsRendezvousPointIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/networks/:networkId/switch/routing/multicast/rendezvousPoints/:rendezvousPointId',
    deleteNetworksNetworkIdSwitchRoutingMulticastRendezvousPointsRendezvousPointIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/switch/routing/ospf',
    getNetworksNetworkIdSwitchRoutingOspfHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/switch/routing/ospf',
    putNetworksNetworkIdSwitchRoutingOspfHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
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
    '/networks/:networkId/switch/stacks',
    getNetworksNetworkIdSwitchStacksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/switch/stacks',
    postNetworksNetworkIdSwitchStacksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/switch/stacks/:switchStackId',
    getNetworksNetworkIdSwitchStacksSwitchStackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/switch/stacks/:switchStackId',
    putNetworksNetworkIdSwitchStacksSwitchStackIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/switch/stacks/:switchStackId',
    deleteNetworksNetworkIdSwitchStacksSwitchStackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/switch/stacks/:switchStackId/add',
    postNetworksNetworkIdSwitchStacksSwitchStackIdAddHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/switch/stacks/:switchStackId/remove',
    postNetworksNetworkIdSwitchStacksSwitchStackIdRemoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces',
    getNetworksNetworkIdSwitchStacksSwitchStackIdRoutingInterfacesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces',
    postNetworksNetworkIdSwitchStacksSwitchStackIdRoutingInterfacesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces/:interfaceId',
    getNetworksNetworkIdSwitchStacksSwitchStackIdRoutingInterfacesInterfaceIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces/:interfaceId',
    putNetworksNetworkIdSwitchStacksSwitchStackIdRoutingInterfacesInterfaceIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces/:interfaceId',
    deleteNetworksNetworkIdSwitchStacksSwitchStackIdRoutingInterfacesInterfaceIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces/:interfaceId/dhcp',
    getNetworksNetworkIdSwitchStacksSwitchStackIdRoutingInterfacesInterfaceIdDhcpHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/interfaces/:interfaceId/dhcp',
    putNetworksNetworkIdSwitchStacksSwitchStackIdRoutingInterfacesInterfaceIdDhcpHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/staticRoutes',
    getNetworksNetworkIdSwitchStacksSwitchStackIdRoutingStaticRoutesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/staticRoutes',
    postNetworksNetworkIdSwitchStacksSwitchStackIdRoutingStaticRoutesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/staticRoutes/:staticRouteId',
    getNetworksNetworkIdSwitchStacksSwitchStackIdRoutingStaticRoutesStaticRouteIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/staticRoutes/:staticRouteId',
    putNetworksNetworkIdSwitchStacksSwitchStackIdRoutingStaticRoutesStaticRouteIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/networks/:networkId/switch/stacks/:switchStackId/routing/staticRoutes/:staticRouteId',
    deleteNetworksNetworkIdSwitchStacksSwitchStackIdRoutingStaticRoutesStaticRouteIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/switch/stormControl',
    getNetworksNetworkIdSwitchStormControlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/switch/stormControl',
    putNetworksNetworkIdSwitchStormControlHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/switch/stp',
    getNetworksNetworkIdSwitchStpHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/switch/stp',
    putNetworksNetworkIdSwitchStpHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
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
    '/networks/:networkId/topology/linkLayer',
    getNetworksNetworkIdTopologyLinkLayerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/traffic',
    getNetworksNetworkIdTrafficHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/trafficAnalysis',
    getNetworksNetworkIdTrafficAnalysisHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/trafficAnalysis',
    putNetworksNetworkIdTrafficAnalysisHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/trafficShaping/applicationCategories',
    getNetworksNetworkIdTrafficShapingApplicationCategoriesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/trafficShaping/dscpTaggingOptions',
    getNetworksNetworkIdTrafficShapingDscpTaggingOptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/unbind',
    postNetworksNetworkIdUnbindHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/vlanProfiles',
    getNetworksNetworkIdVlanProfilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/vlanProfiles',
    postNetworksNetworkIdVlanProfilesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/vlanProfiles/assignments/byDevice',
    getNetworksNetworkIdVlanProfilesAssignmentsByDeviceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/vlanProfiles/assignments/reassign',
    postNetworksNetworkIdVlanProfilesAssignmentsReassignHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/vlanProfiles/:iname',
    getNetworksNetworkIdVlanProfilesInameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/vlanProfiles/:iname',
    putNetworksNetworkIdVlanProfilesInameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/vlanProfiles/:iname',
    deleteNetworksNetworkIdVlanProfilesInameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/webhooks/httpServers',
    getNetworksNetworkIdWebhooksHttpServersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/webhooks/httpServers',
    postNetworksNetworkIdWebhooksHttpServersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/webhooks/httpServers/:httpServerId',
    getNetworksNetworkIdWebhooksHttpServersHttpServerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/webhooks/httpServers/:httpServerId',
    putNetworksNetworkIdWebhooksHttpServersHttpServerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/webhooks/httpServers/:httpServerId',
    deleteNetworksNetworkIdWebhooksHttpServersHttpServerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/webhooks/payloadTemplates',
    getNetworksNetworkIdWebhooksPayloadTemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/webhooks/payloadTemplates',
    postNetworksNetworkIdWebhooksPayloadTemplatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/webhooks/payloadTemplates/:payloadTemplateId',
    getNetworksNetworkIdWebhooksPayloadTemplatesPayloadTemplateIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/networks/:networkId/webhooks/payloadTemplates/:payloadTemplateId',
    putNetworksNetworkIdWebhooksPayloadTemplatesPayloadTemplateIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/networks/:networkId/webhooks/payloadTemplates/:payloadTemplateId',
    deleteNetworksNetworkIdWebhooksPayloadTemplatesPayloadTemplateIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/networks/:networkId/webhooks/webhookTests',
    postNetworksNetworkIdWebhooksWebhookTestsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/webhooks/webhookTests/:webhookTestId',
    getNetworksNetworkIdWebhooksWebhookTestsWebhookTestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/airMarshal',
    getNetworksNetworkIdWirelessAirMarshalHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/wireless/airMarshal/rules',
    postNetworksNetworkIdWirelessAirMarshalRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/wireless/airMarshal/rules/:ruleId',
    putNetworksNetworkIdWirelessAirMarshalRulesRuleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/networks/:networkId/wireless/airMarshal/rules/:ruleId',
    deleteNetworksNetworkIdWirelessAirMarshalRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/wireless/airMarshal/settings',
    putNetworksNetworkIdWirelessAirMarshalSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/alternateManagementInterface',
    getNetworksNetworkIdWirelessAlternateManagementInterfaceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/wireless/alternateManagementInterface',
    putNetworksNetworkIdWirelessAlternateManagementInterfaceHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/wireless/billing',
    getNetworksNetworkIdWirelessBillingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/wireless/billing',
    putNetworksNetworkIdWirelessBillingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/bluetooth/settings',
    getNetworksNetworkIdWirelessBluetoothSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/wireless/bluetooth/settings',
    putNetworksNetworkIdWirelessBluetoothSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/channelUtilizationHistory',
    getNetworksNetworkIdWirelessChannelUtilizationHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/clientCountHistory',
    getNetworksNetworkIdWirelessClientCountHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/clients/connectionStats',
    getNetworksNetworkIdWirelessClientsConnectionStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/clients/latencyStats',
    getNetworksNetworkIdWirelessClientsLatencyStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/clients/:clientId/connectionStats',
    getNetworksNetworkIdWirelessClientsClientIdConnectionStatsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/wireless/clients/:clientId/connectivityEvents',
    getNetworksNetworkIdWirelessClientsClientIdConnectivityEventsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/wireless/clients/:clientId/latencyHistory',
    getNetworksNetworkIdWirelessClientsClientIdLatencyHistoryHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/wireless/clients/:clientId/latencyStats',
    getNetworksNetworkIdWirelessClientsClientIdLatencyStatsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/wireless/connectionStats',
    getNetworksNetworkIdWirelessConnectionStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/dataRateHistory',
    getNetworksNetworkIdWirelessDataRateHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/devices/connectionStats',
    getNetworksNetworkIdWirelessDevicesConnectionStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/devices/latencyStats',
    getNetworksNetworkIdWirelessDevicesLatencyStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/electronicShelfLabel',
    getNetworksNetworkIdWirelessElectronicShelfLabelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/wireless/electronicShelfLabel',
    putNetworksNetworkIdWirelessElectronicShelfLabelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/electronicShelfLabel/configuredDevices',
    getNetworksNetworkIdWirelessElectronicShelfLabelConfiguredDevicesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/wireless/ethernet/ports/profiles',
    getNetworksNetworkIdWirelessEthernetPortsProfilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/wireless/ethernet/ports/profiles',
    postNetworksNetworkIdWirelessEthernetPortsProfilesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/wireless/ethernet/ports/profiles/assign',
    postNetworksNetworkIdWirelessEthernetPortsProfilesAssignHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/networks/:networkId/wireless/ethernet/ports/profiles/setDefault',
    postNetworksNetworkIdWirelessEthernetPortsProfilesSetDefaultHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/wireless/ethernet/ports/profiles/:profileId',
    getNetworksNetworkIdWirelessEthernetPortsProfilesProfileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/wireless/ethernet/ports/profiles/:profileId',
    putNetworksNetworkIdWirelessEthernetPortsProfilesProfileIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/networks/:networkId/wireless/ethernet/ports/profiles/:profileId',
    deleteNetworksNetworkIdWirelessEthernetPortsProfilesProfileIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/wireless/failedConnections',
    getNetworksNetworkIdWirelessFailedConnectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/latencyHistory',
    getNetworksNetworkIdWirelessLatencyHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/latencyStats',
    getNetworksNetworkIdWirelessLatencyStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/wireless/location/scanning',
    putNetworksNetworkIdWirelessLocationScanningHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/meshStatuses',
    getNetworksNetworkIdWirelessMeshStatusesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/wireless/radio/rrm',
    putNetworksNetworkIdWirelessRadioRrmHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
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
  .get(
    '/networks/:networkId/wireless/signalQualityHistory',
    getNetworksNetworkIdWirelessSignalQualityHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/ssids',
    getNetworksNetworkIdWirelessSsidsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/wireless/ssids/owe',
    putNetworksNetworkIdWirelessSsidsOweHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number',
    getNetworksNetworkIdWirelessSsidsNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number',
    putNetworksNetworkIdWirelessSsidsNumberHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/bonjourForwarding',
    getNetworksNetworkIdWirelessSsidsNumberBonjourForwardingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/bonjourForwarding',
    putNetworksNetworkIdWirelessSsidsNumberBonjourForwardingHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/deviceTypeGroupPolicies',
    getNetworksNetworkIdWirelessSsidsNumberDeviceTypeGroupPoliciesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/deviceTypeGroupPolicies',
    putNetworksNetworkIdWirelessSsidsNumberDeviceTypeGroupPoliciesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/eapOverride',
    getNetworksNetworkIdWirelessSsidsNumberEapOverrideHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/eapOverride',
    putNetworksNetworkIdWirelessSsidsNumberEapOverrideHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/firewall/l3FirewallRules',
    getNetworksNetworkIdWirelessSsidsNumberFirewallL3FirewallRulesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/firewall/l3FirewallRules',
    putNetworksNetworkIdWirelessSsidsNumberFirewallL3FirewallRulesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/firewall/l7FirewallRules',
    getNetworksNetworkIdWirelessSsidsNumberFirewallL7FirewallRulesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/firewall/l7FirewallRules',
    putNetworksNetworkIdWirelessSsidsNumberFirewallL7FirewallRulesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/hotspot20',
    getNetworksNetworkIdWirelessSsidsNumberHotspot20Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/hotspot20',
    putNetworksNetworkIdWirelessSsidsNumberHotspot20Handler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/identityPsks',
    getNetworksNetworkIdWirelessSsidsNumberIdentityPsksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/networks/:networkId/wireless/ssids/:number/identityPsks',
    postNetworksNetworkIdWirelessSsidsNumberIdentityPsksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/identityPsks/:identityPskId',
    getNetworksNetworkIdWirelessSsidsNumberIdentityPsksIdentityPskIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/identityPsks/:identityPskId',
    putNetworksNetworkIdWirelessSsidsNumberIdentityPsksIdentityPskIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/networks/:networkId/wireless/ssids/:number/identityPsks/:identityPskId',
    deleteNetworksNetworkIdWirelessSsidsNumberIdentityPsksIdentityPskIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/openRoaming',
    putNetworksNetworkIdWirelessSsidsNumberOpenRoamingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/overrides',
    getNetworksNetworkIdWirelessSsidsNumberOverridesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/overrides',
    putNetworksNetworkIdWirelessSsidsNumberOverridesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/schedules',
    getNetworksNetworkIdWirelessSsidsNumberSchedulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/schedules',
    putNetworksNetworkIdWirelessSsidsNumberSchedulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/splash/settings',
    getNetworksNetworkIdWirelessSsidsNumberSplashSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/splash/settings',
    putNetworksNetworkIdWirelessSsidsNumberSplashSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/trafficShaping/rules',
    getNetworksNetworkIdWirelessSsidsNumberTrafficShapingRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/trafficShaping/rules',
    putNetworksNetworkIdWirelessSsidsNumberTrafficShapingRulesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/networks/:networkId/wireless/ssids/:number/vpn',
    getNetworksNetworkIdWirelessSsidsNumberVpnHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/wireless/ssids/:number/vpn',
    putNetworksNetworkIdWirelessSsidsNumberVpnHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:networkId/wireless/usageHistory',
    getNetworksNetworkIdWirelessUsageHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/networks/:networkId/wireless/zigbee',
    putNetworksNetworkIdWirelessZigbeeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
