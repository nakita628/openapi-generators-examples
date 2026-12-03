import { Elysia, t } from 'elysia'
import {
  AssetOfInterestSchema,
  InstallerDevicesSchema,
  ModelArrayStringSchema,
  ModelMlSchema,
  ModelObjectDeviceIdSchema,
  ModelObjectEmailSchema,
  ModelObjectMacsArrayStringSchema,
  MspSchema,
  OrgSiteSleWanResponseSchema,
  OrgSiteSleWifiResponseSchema,
  OrgSiteSleWiredResponseSchema,
  AcctServerSchema,
  AdminSchema,
  AlarmSchema,
  AlarmtemplateSchema,
  AnomalySchema,
  ApAeroscoutSchema,
  ApBleSchema,
  ApClientBridgeSchema,
  ApIotSchema,
  ApIotInputSchema,
  ApIotOutputSchema,
  ApIpSchema,
  ApLedSchema,
  ApMeshSchema,
  ApPortConfigSchema,
  ApRadioSchema,
  ApRadioBandSchema,
  ApSwitchSchema,
  ApSwitchSettingSchema,
  ApUsbSchema,
  ApitokenSchema,
  AptemplateSchema,
  AssetSchema,
  AssetFilterSchema,
  AuthServerSchema,
  AutoPreemptionSchema,
  BeaconSchema,
  CaptureSchema,
  CoaServerSchema,
  ConstDeviceApSchema,
  ConstDeviceGatewaySchema,
  ConstDeviceSwitchSchema,
  ConstDeviceUnknownSchema,
  CurdUiSettingsSchema,
  DeliverySchema,
  DeviceApSchema,
  DeviceGatewaySchema,
  DeviceOtherSchema,
  DeviceSearchApSchema,
  DeviceSearchSwitchGatewaySchema,
  DeviceSwitchSchema,
  DeviceSwitchVcSchema,
  DeviceUpgradeSchema,
  DeviceUpgradeResponseSchema,
  DeviceprofileSchema,
  EventCallSchema,
  EventsClientSchema,
  EventsDeviceApSchema,
  EventsRogueSchema,
  EventsSkyatpSchema,
  GatewaytemplateSchema,
  GatewaytemplateTunnelConfigsSchema,
  GuestSchema,
  InventorySchema,
  JunosAclPoliciesSchema,
  JunosAclTagsSchema,
  JunosBgpConfigSchema,
  JunosDhcpSnoopingSchema,
  JunosDhcpdSchema,
  JunosEvpnConfigSchema,
  JunosEvpnOptionsSchema,
  JunosEvpnTopologySchema,
  JunosIdpConfigSchema,
  JunosIpConfigSchema,
  JunosIpConfigGatewaySchema,
  JunosNetworksSchema,
  JunosOobIpConfigSchema,
  JunosOspfAreasSchema,
  JunosOspfConfigSchema,
  JunosOtherIpConfigsSchema,
  JunosPortConfigSchema,
  JunosPortConfigGatewaySchema,
  JunosPortMirrorSchema,
  JunosPortUsagesSchema,
  JunosPortUsagesDynamicSchema,
  JunosRadiusConfigSchema,
  JunosRoutingPolicySchema,
  JunosSnmpConfigSchema,
  JunosStormControlSchema,
  JunosVrfConfigSchema,
  JunosVrfInstanceSchema,
  JunosVrrpConfigSchema,
  JunosVrrpGroupSchema,
  LicenseSchema,
  MapSchema,
  MapNodeSchema,
  MxclusterSchema,
  MxclusterNacSchema,
  MxclusterRadsecSchema,
  MxedgeSchema,
  MxedgeDasSchema,
  MxedgeMgmtSchema,
  MxedgeUpgradeResponseSchema,
  MxtunnelSchema,
  NacRuleSchema,
  NacRuleMatchingSchema,
  NacTagSchema,
  NetworkSchema,
  NetworktemplateSchema,
  NoteSchema,
  OauthAppStatusSchema,
  OrgSchema,
  OrgAutoRulesSchema,
  OrgDeviceUpgradeResponseSchema,
  OrgInfoSchema,
  OrgSettingSchema,
  OrggroupSchema,
  PortalTemplateSchema,
  PrivilegesSchema,
  PskSchema,
  PskPortalSchema,
  RadsecSchema,
  RemoteSyslogSchema,
  ResponseInventorySchema,
  RfdiagSchema,
  RfdiagResponseSchema,
  RftemplateSchema,
  RrmSchema,
  RrmBandSchema,
  RrmBandMetricSchema,
  RssizoneSchema,
  SdkinviteSchema,
  SdktemplateSchema,
  SecpolicySchema,
  ServiceSchema,
  ServicePolicySchema,
  SimpleAlertSchema,
  SiteSchema,
  SiteAutoUpgradeSchema,
  SiteEngagementSchema,
  SiteGatewaySchema,
  SiteMxtunnelSchema,
  SiteOccupancyAnalyticsSchema,
  SiteRogueSchema,
  SiteSettingSchema,
  SiteSsrSchema,
  SiteSwitchSchema,
  SiteTuntermMonitoringSchema,
  SiteWidsSchema,
  SiteWifiSchema,
  SiteZoneOccupancyAlertSchema,
  SitegroupSchema,
  SitetemplateSchema,
  SleClassifierSummarySchema,
  SleHistogramSchema,
  SleImpactSummarySchema,
  SleImpactedApplicationsSchema,
  SleImpactedApsSchema,
  SleImpactedChassisSchema,
  SleImpactedClientsSchema,
  SleImpactedGatewaysSchema,
  SleImpactedInterfacesSchema,
  SleImpactedSwitchesSchema,
  SleImpactedUsersSchema,
  SleSummarySchema,
  SleThresholdSchema,
  SsoSchema,
  SsoroleSchema,
  SsrUpgradeResponseSchema,
  StatsAssetSchema,
  StatsBeaconSchema,
  StatsBgpSchema,
  StatsCallSchema,
  StatsClientSchema,
  StatsClientDetailSchema,
  StatsClientWiredSchema,
  StatsDeviceApSchema,
  StatsDeviceGatewaySchema,
  StatsDeviceOtherSchema,
  StatsDeviceSwitchSchema,
  StatsMxedgeSchema,
  StatsMxtunnelSchema,
  StatsOrgSchema,
  StatsSdkclientSchema,
  StatsSdkclientDetailsSchema,
  StatsSiteSchema,
  StatsSwitchPortSchema,
  StatsUnconnectedClientsSchema,
  StatsWantunnelSchema,
  StatsWxruleSchema,
  StatsZoneSchema,
  StatsZoneDetailsSchema,
  TacacsSchema,
  TemplateSchema,
  TemplateGatewayMatchingSchema,
  TemplateSwitchMatchingSchema,
  TicketSchema,
  VbeaconSchema,
  VpnSchema,
  WebhookSchema,
  WiredClientResponseSchema,
  WlanSchema,
  WlanAirwatchSchema,
  WlanAppQosSchema,
  WlanAuthSchema,
  WlanBonjourSchema,
  WlanCiscoCwaSchema,
  WlanDataratesSchema,
  WlanHotspot20Schema,
  WlanPortalSchema,
  WlanPortalTemplateSchema,
  WxlanRuleSchema,
  WxlanTagSchema,
  WxlanTunnelSchema,
  ZoneSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AssetOfInterest: AssetOfInterestSchema,
    InstallerDevices: InstallerDevicesSchema,
    ModelArrayString: ModelArrayStringSchema,
    ModelMl: ModelMlSchema,
    ModelObjectDeviceId: ModelObjectDeviceIdSchema,
    ModelObjectEmail: ModelObjectEmailSchema,
    ModelObjectMacsArrayString: ModelObjectMacsArrayStringSchema,
    Msp: MspSchema,
    OrgSiteSleWanResponse: OrgSiteSleWanResponseSchema,
    OrgSiteSleWifiResponse: OrgSiteSleWifiResponseSchema,
    OrgSiteSleWiredResponse: OrgSiteSleWiredResponseSchema,
    AcctServer: AcctServerSchema,
    Admin: AdminSchema,
    Alarm: AlarmSchema,
    Alarmtemplate: AlarmtemplateSchema,
    Anomaly: AnomalySchema,
    ApAeroscout: ApAeroscoutSchema,
    ApBle: ApBleSchema,
    ApClientBridge: ApClientBridgeSchema,
    ApIot: ApIotSchema,
    ApIotInput: ApIotInputSchema,
    ApIotOutput: ApIotOutputSchema,
    ApIp: ApIpSchema,
    ApLed: ApLedSchema,
    ApMesh: ApMeshSchema,
    ApPortConfig: ApPortConfigSchema,
    ApRadio: ApRadioSchema,
    ApRadioBand: ApRadioBandSchema,
    ApSwitch: ApSwitchSchema,
    ApSwitchSetting: ApSwitchSettingSchema,
    ApUsb: ApUsbSchema,
    Apitoken: ApitokenSchema,
    Aptemplate: AptemplateSchema,
    Asset: AssetSchema,
    AssetFilter: AssetFilterSchema,
    AuthServer: AuthServerSchema,
    AutoPreemption: AutoPreemptionSchema,
    Beacon: BeaconSchema,
    Capture: CaptureSchema,
    CoaServer: CoaServerSchema,
    ConstDeviceAp: ConstDeviceApSchema,
    ConstDeviceGateway: ConstDeviceGatewaySchema,
    ConstDeviceSwitch: ConstDeviceSwitchSchema,
    ConstDeviceUnknown: ConstDeviceUnknownSchema,
    CurdUiSettings: CurdUiSettingsSchema,
    Delivery: DeliverySchema,
    DeviceAp: DeviceApSchema,
    DeviceGateway: DeviceGatewaySchema,
    DeviceOther: DeviceOtherSchema,
    DeviceSearchAp: DeviceSearchApSchema,
    DeviceSearchSwitchGateway: DeviceSearchSwitchGatewaySchema,
    DeviceSwitch: DeviceSwitchSchema,
    DeviceSwitchVc: DeviceSwitchVcSchema,
    DeviceUpgrade: DeviceUpgradeSchema,
    DeviceUpgradeResponse: DeviceUpgradeResponseSchema,
    Deviceprofile: DeviceprofileSchema,
    EventCall: EventCallSchema,
    EventsClient: EventsClientSchema,
    EventsDeviceAp: EventsDeviceApSchema,
    EventsRogue: EventsRogueSchema,
    EventsSkyatp: EventsSkyatpSchema,
    Gatewaytemplate: GatewaytemplateSchema,
    GatewaytemplateTunnelConfigs: GatewaytemplateTunnelConfigsSchema,
    Guest: GuestSchema,
    Inventory: InventorySchema,
    JunosAclPolicies: JunosAclPoliciesSchema,
    JunosAclTags: JunosAclTagsSchema,
    JunosBgpConfig: JunosBgpConfigSchema,
    JunosDhcpSnooping: JunosDhcpSnoopingSchema,
    JunosDhcpd: JunosDhcpdSchema,
    JunosEvpnConfig: JunosEvpnConfigSchema,
    JunosEvpnOptions: JunosEvpnOptionsSchema,
    JunosEvpnTopology: JunosEvpnTopologySchema,
    JunosIdpConfig: JunosIdpConfigSchema,
    JunosIpConfig: JunosIpConfigSchema,
    JunosIpConfigGateway: JunosIpConfigGatewaySchema,
    JunosNetworks: JunosNetworksSchema,
    JunosOobIpConfig: JunosOobIpConfigSchema,
    JunosOspfAreas: JunosOspfAreasSchema,
    JunosOspfConfig: JunosOspfConfigSchema,
    JunosOtherIpConfigs: JunosOtherIpConfigsSchema,
    JunosPortConfig: JunosPortConfigSchema,
    JunosPortConfigGateway: JunosPortConfigGatewaySchema,
    JunosPortMirror: JunosPortMirrorSchema,
    JunosPortUsages: JunosPortUsagesSchema,
    JunosPortUsagesDynamic: JunosPortUsagesDynamicSchema,
    JunosRadiusConfig: JunosRadiusConfigSchema,
    JunosRoutingPolicy: JunosRoutingPolicySchema,
    JunosSnmpConfig: JunosSnmpConfigSchema,
    JunosStormControl: JunosStormControlSchema,
    JunosVrfConfig: JunosVrfConfigSchema,
    JunosVrfInstance: JunosVrfInstanceSchema,
    JunosVrrpConfig: JunosVrrpConfigSchema,
    JunosVrrpGroup: JunosVrrpGroupSchema,
    License: LicenseSchema,
    Map: MapSchema,
    MapNode: MapNodeSchema,
    Mxcluster: MxclusterSchema,
    MxclusterNac: MxclusterNacSchema,
    MxclusterRadsec: MxclusterRadsecSchema,
    Mxedge: MxedgeSchema,
    MxedgeDas: MxedgeDasSchema,
    MxedgeMgmt: MxedgeMgmtSchema,
    MxedgeUpgradeResponse: MxedgeUpgradeResponseSchema,
    Mxtunnel: MxtunnelSchema,
    NacRule: NacRuleSchema,
    NacRuleMatching: NacRuleMatchingSchema,
    NacTag: NacTagSchema,
    Network: NetworkSchema,
    Networktemplate: NetworktemplateSchema,
    Note: NoteSchema,
    OauthAppStatus: OauthAppStatusSchema,
    Org: OrgSchema,
    OrgAutoRules: OrgAutoRulesSchema,
    OrgDeviceUpgradeResponse: OrgDeviceUpgradeResponseSchema,
    OrgInfo: OrgInfoSchema,
    OrgSetting: OrgSettingSchema,
    Orggroup: OrggroupSchema,
    PortalTemplate: PortalTemplateSchema,
    Privileges: PrivilegesSchema,
    Psk: PskSchema,
    PskPortal: PskPortalSchema,
    Radsec: RadsecSchema,
    RemoteSyslog: RemoteSyslogSchema,
    ResponseInventory: ResponseInventorySchema,
    Rfdiag: RfdiagSchema,
    RfdiagResponse: RfdiagResponseSchema,
    Rftemplate: RftemplateSchema,
    Rrm: RrmSchema,
    RrmBand: RrmBandSchema,
    RrmBandMetric: RrmBandMetricSchema,
    Rssizone: RssizoneSchema,
    Sdkinvite: SdkinviteSchema,
    Sdktemplate: SdktemplateSchema,
    Secpolicy: SecpolicySchema,
    Service: ServiceSchema,
    ServicePolicy: ServicePolicySchema,
    SimpleAlert: SimpleAlertSchema,
    Site: SiteSchema,
    SiteAutoUpgrade: SiteAutoUpgradeSchema,
    SiteEngagement: SiteEngagementSchema,
    SiteGateway: SiteGatewaySchema,
    SiteMxtunnel: SiteMxtunnelSchema,
    SiteOccupancyAnalytics: SiteOccupancyAnalyticsSchema,
    SiteRogue: SiteRogueSchema,
    SiteSetting: SiteSettingSchema,
    SiteSsr: SiteSsrSchema,
    SiteSwitch: SiteSwitchSchema,
    SiteTuntermMonitoring: SiteTuntermMonitoringSchema,
    SiteWids: SiteWidsSchema,
    SiteWifi: SiteWifiSchema,
    SiteZoneOccupancyAlert: SiteZoneOccupancyAlertSchema,
    Sitegroup: SitegroupSchema,
    Sitetemplate: SitetemplateSchema,
    SleClassifierSummary: SleClassifierSummarySchema,
    SleHistogram: SleHistogramSchema,
    SleImpactSummary: SleImpactSummarySchema,
    SleImpactedApplications: SleImpactedApplicationsSchema,
    SleImpactedAps: SleImpactedApsSchema,
    SleImpactedChassis: SleImpactedChassisSchema,
    SleImpactedClients: SleImpactedClientsSchema,
    SleImpactedGateways: SleImpactedGatewaysSchema,
    SleImpactedInterfaces: SleImpactedInterfacesSchema,
    SleImpactedSwitches: SleImpactedSwitchesSchema,
    SleImpactedUsers: SleImpactedUsersSchema,
    SleSummary: SleSummarySchema,
    SleThreshold: SleThresholdSchema,
    Sso: SsoSchema,
    Ssorole: SsoroleSchema,
    SsrUpgradeResponse: SsrUpgradeResponseSchema,
    StatsAsset: StatsAssetSchema,
    StatsBeacon: StatsBeaconSchema,
    StatsBgp: StatsBgpSchema,
    StatsCall: StatsCallSchema,
    StatsClient: StatsClientSchema,
    StatsClientDetail: StatsClientDetailSchema,
    StatsClientWired: StatsClientWiredSchema,
    StatsDeviceAp: StatsDeviceApSchema,
    StatsDeviceGateway: StatsDeviceGatewaySchema,
    StatsDeviceOther: StatsDeviceOtherSchema,
    StatsDeviceSwitch: StatsDeviceSwitchSchema,
    StatsMxedge: StatsMxedgeSchema,
    StatsMxtunnel: StatsMxtunnelSchema,
    StatsOrg: StatsOrgSchema,
    StatsSdkclient: StatsSdkclientSchema,
    StatsSdkclientDetails: StatsSdkclientDetailsSchema,
    StatsSite: StatsSiteSchema,
    StatsSwitchPort: StatsSwitchPortSchema,
    StatsUnconnectedClients: StatsUnconnectedClientsSchema,
    StatsWantunnel: StatsWantunnelSchema,
    StatsWxrule: StatsWxruleSchema,
    StatsZone: StatsZoneSchema,
    StatsZoneDetails: StatsZoneDetailsSchema,
    Tacacs: TacacsSchema,
    Template: TemplateSchema,
    TemplateGatewayMatching: TemplateGatewayMatchingSchema,
    TemplateSwitchMatching: TemplateSwitchMatchingSchema,
    Ticket: TicketSchema,
    Vbeacon: VbeaconSchema,
    Vpn: VpnSchema,
    Webhook: WebhookSchema,
    WiredClientResponse: WiredClientResponseSchema,
    Wlan: WlanSchema,
    WlanAirwatch: WlanAirwatchSchema,
    WlanAppQos: WlanAppQosSchema,
    WlanAuth: WlanAuthSchema,
    WlanBonjour: WlanBonjourSchema,
    WlanCiscoCwa: WlanCiscoCwaSchema,
    WlanDatarates: WlanDataratesSchema,
    WlanHotspot20: WlanHotspot20Schema,
    WlanPortal: WlanPortalSchema,
    WlanPortalTemplate: WlanPortalTemplateSchema,
    WxlanRule: WxlanRuleSchema,
    WxlanTag: WxlanTagSchema,
    WxlanTunnel: WxlanTunnelSchema,
    Zone: ZoneSchema,
  })
  .get('/api/v1/const/alarm_defs', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getAlarmDefinitionsResponse200 },
    detail: {
      tags: ['Constants'],
      summary: 'getAlarmDefinitions',
      description:
        'Get brief definitions of all the supported alarm types.  The example field contains an example payload as you would recieve in the alarm webhook output.',
      operationId: 'getAlarmDefinitions',
    },
  })
  .get('/api/v1/const/ap_channels', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApChannelsQuery,
    response: { 200: ApiModel.getApChannelsResponse200 },
    detail: {
      tags: ['Constants'],
      summary: 'getApChannels',
      description: 'Get List of Available channels per country code',
      operationId: 'getApChannels',
    },
  })
  .get('/api/v1/const/ap_led_status', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApLedDefinitionResponse200 },
    detail: {
      tags: ['Constants'],
      summary: 'getApLedDefinition',
      description: 'Get AP LED definition',
      operationId: 'getApLedDefinition',
    },
  })
  .get('/api/v1/const/applications', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApplicationsResponse200 },
    detail: {
      tags: ['Constants'],
      summary: 'getApplications',
      description: 'Get a list of applications that Juniper-Mist APs recognize',
      operationId: 'getApplications',
    },
  })
  .get('/api/v1/const/call_events', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getCallEventsDefinitionsResponse200 },
    detail: {
      tags: ['Constants'],
      summary: 'getCallEventsDefinitions',
      description: 'Get Call Event Definitions',
      operationId: 'getCallEventsDefinitions',
    },
  })
  .get('/api/v1/const/client_events', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getClientEventsDefinitionsResponse200 },
    detail: {
      tags: ['Constants'],
      summary: 'getClientEventsDefinitions',
      description: 'Get List of available Client Events',
      operationId: 'getClientEventsDefinitions',
    },
  })
  .get('/api/v1/const/countries', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getCountryCodesResponse200 },
    detail: {
      tags: ['Constants'],
      summary: 'getCountryCodes',
      description: 'Get List of available Country Codes',
      operationId: 'getCountryCodes',
    },
  })
  .get('/api/v1/const/default_gateway_config', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getGetawayDefaultConfigQuery,
    response: { 200: ApiModel.getGetawayDefaultConfigResponse200 },
    detail: {
      tags: ['Constants'],
      summary: 'getGetawayDefaultConfig',
      description: 'Generate Default Gateway Config',
      operationId: 'getGetawayDefaultConfig',
    },
  })
  .get('/api/v1/const/device_events', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getDeviceEventsDefinitionsResponse200 },
    detail: {
      tags: ['Constants'],
      summary: 'getDeviceEventsDefinitions',
      description: 'Get list of device events',
      operationId: 'getDeviceEventsDefinitions',
    },
  })
  .get('/api/v1/const/device_models', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getDeviceModelsResponse200 },
    detail: {
      tags: ['Constants'],
      summary: 'getDeviceModels',
      description: 'Get a list of AP device models for the Mist Site',
      operationId: 'getDeviceModels',
    },
  })
  .get('/api/v1/const/insight_metrics', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getSiteAvailableInsightMetricsResponse200 },
    detail: {
      tags: ['Constants'],
      summary: 'getSiteAvailableInsightMetrics',
      description: 'Get Available Insight Metrics',
      operationId: 'getSiteAvailableInsightMetrics',
    },
  })
  .get('/api/v1/const/languages', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getSiteLanguagesResponse200 },
    detail: {
      tags: ['Constants'],
      summary: 'getSiteLanguages',
      description: 'Get Languages',
      operationId: 'getSiteLanguages',
    },
  })
  .get('/api/v1/const/mxedge_events', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getMxEdgeEventsDefinitionsResponse200 },
    detail: {
      tags: ['Constants'],
      summary: 'getMxEdgeEventsDefinitions',
      description: 'Get List of available MX Edge Events',
      operationId: 'getMxEdgeEventsDefinitions',
    },
  })
  .get('/api/v1/const/mxedge_models', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getMxEdgeModelsResponse200 },
    detail: {
      tags: ['Constants'],
      summary: 'getMxEdgeModels',
      description: 'get available Mx Edge models',
      operationId: 'getMxEdgeModels',
    },
  })
  .get('/api/v1/const/system_events', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getSystemEventsDefinitionsResponse200 },
    detail: {
      tags: ['Constants'],
      summary: 'getSystemEventsDefinitions',
      description: 'Get list of available system events',
      operationId: 'getSystemEventsDefinitions',
    },
  })
  .get('/api/v1/const/traffic_types', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getTrafficTypesResponse200 },
    detail: {
      tags: ['Constants'],
      summary: 'getTrafficTypes',
      description: 'Get List of identified traffic',
      operationId: 'getTrafficTypes',
    },
  })
  .get('/api/v1/installer/orgs/:org_id/alarmtemplates', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getInstallerAlarmTemplatesParams,
    response: { 200: ApiModel.getInstallerAlarmTemplatesResponse200 },
    detail: {
      tags: ['Installer'],
      summary: 'getInstallerAlarmTemplates',
      description: 'Get the list of alarm templates',
      operationId: 'getInstallerAlarmTemplates',
    },
  })
  .get('/api/v1/installer/orgs/:org_id/deviceprofiles', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getInstallerDeviceProfiles_WIP_Params,
    response: { 200: ApiModel.getInstallerDeviceProfiles_WIP_Response200 },
    detail: {
      tags: ['Installer'],
      summary: 'getInstallerDeviceProfiles_WIP_',
      description: 'Get Device Profiles',
      operationId: 'getInstallerDeviceProfiles_WIP_',
    },
  })
  .get('/api/v1/installer/orgs/:org_id/devices', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getInstallerListOfRenctlyClaimedDevicesParams,
    response: { 200: ApiModel.getInstallerListOfRenctlyClaimedDevicesResponse200 },
    detail: {
      tags: ['Installer'],
      summary: 'getInstallerListOfRenctlyClaimedDevices',
      description: 'Get recently claimed devices',
      operationId: 'getInstallerListOfRenctlyClaimedDevices',
    },
  })
  .post('/api/v1/installer/orgs/:org_id/devices', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.claimInstallerDevicesParams,
    body: 'ModelArrayString',
    response: { 200: ApiModel.claimInstallerDevicesResponse200, 400: t.Void() },
    detail: {
      tags: ['Installer'],
      summary: 'claimInstallerDevices',
      description: 'This mirrors `POST /api/v1/orgs/{org_id}/inventory` (see Inventory API)',
      operationId: 'claimInstallerDevices',
    },
  })
  .put('/api/v1/installer/orgs/:org_id/devices/:device_mac', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.provisionInstallerDevicesParams,
    body: 'InstallerDevices',
    response: {
      200: ApiModel.provisionInstallerDevicesResponse200,
      400: ApiModel.provisionInstallerDevicesResponse400,
      404: ApiModel.provisionInstallerDevicesResponse404,
    },
    detail: {
      tags: ['Installer'],
      summary: 'provisionInstallerDevices',
      description:
        'Provision or Replace a device \n\nIf replacing_mac is in the request payload, other attributes are ignored, we attempt to replace existing device (with mac replacing_mac) with the inventory device being configured. The replacement device must be in the inventory but not assigned, and the replacing_mac device must be assigned to a site, and satisfy grace period requirements. The Device replaced will become unassigned.',
      operationId: 'provisionInstallerDevices',
    },
  })
  .delete('/api/v1/installer/orgs/:org_id/devices/:device_mac', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unassignInstallerRecentlyClaimedDeviceParams,
    response: { 200: ApiModel.unassignInstallerRecentlyClaimedDeviceResponse200 },
    detail: {
      tags: ['Installer'],
      summary: 'unassignInstallerRecentlyClaimedDevice',
      description: 'Unassign recently claimed devices',
      operationId: 'unassignInstallerRecentlyClaimedDevice',
    },
  })
  .post('/api/v1/installer/orgs/:org_id/devices/:device_mac/locate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.startInstallerLocateDeviceParams,
    body: ApiModel.startInstallerLocateDeviceBody,
    response: { 200: ApiModel.startInstallerLocateDeviceResponse200 },
    detail: {
      tags: ['Installer'],
      summary: 'startInstallerLocateDevice',
      description:
        'Locate a Device by blinking it’s LED, it’s a persisted state that has to be stopped by calling Stop Locating API',
      operationId: 'startInstallerLocateDevice',
    },
  })
  .post('/api/v1/installer/orgs/:org_id/devices/:device_mac/unlocate', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.stopInstallerLocateDeviceParams,
    response: { 200: ApiModel.stopInstallerLocateDeviceResponse200 },
    detail: {
      tags: ['Installer'],
      summary: 'stopInstallerLocateDevice',
      description: 'Stop it',
      operationId: 'stopInstallerLocateDevice',
    },
  })
  .post(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac/:image_name',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.addInstallerDeviceImageParams,
      body: ApiModel.addInstallerDeviceImageBody,
      response: { 200: ApiModel.addInstallerDeviceImageResponse200 },
      detail: {
        tags: ['Installer'],
        summary: 'addInstallerDeviceImage',
        description: 'Add image',
        operationId: 'addInstallerDeviceImage',
      },
    },
  )
  .delete('/api/v1/installer/orgs/:org_id/devices/:device_mac/:image_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteInstallerDeviceImageParams,
    response: { 200: ApiModel.deleteInstallerDeviceImageResponse200 },
    detail: {
      tags: ['Installer'],
      summary: 'deleteInstallerDeviceImage',
      description: 'delete image',
      operationId: 'deleteInstallerDeviceImage',
    },
  })
  .get('/api/v1/installer/orgs/:org_id/rftemplates', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getInstallerRfTemplatesNamesParams,
    response: { 200: ApiModel.getInstallerRfTemplatesNamesResponse200 },
    detail: {
      tags: ['Installer'],
      summary: 'getInstallerRfTemplatesNames',
      description: 'Get RF Template',
      operationId: 'getInstallerRfTemplatesNames',
    },
  })
  .get('/api/v1/installer/orgs/:org_id/secpolicies', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getInstallerSecPoliciesParams,
    response: { 200: ApiModel.getInstallerSecPoliciesResponse200 },
    detail: {
      tags: ['Installer'],
      summary: 'getInstallerSecPolicies',
      description: 'Get Secuity Policies',
      operationId: 'getInstallerSecPolicies',
    },
  })
  .get('/api/v1/installer/orgs/:org_id/sitegroups', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getInstallerSiteGroupsParams,
    response: { 200: ApiModel.getInstallerSiteGroupsResponse200 },
    detail: {
      tags: ['Installer'],
      summary: 'getInstallerSiteGroups',
      description: 'Get Site Groups',
      operationId: 'getInstallerSiteGroups',
    },
  })
  .get('/api/v1/installer/orgs/:org_id/sites', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getInstallerSitesParams,
    response: { 200: ApiModel.getInstallerSitesResponse200 },
    detail: {
      tags: ['Installer'],
      summary: 'getInstallerSites',
      description: 'Get Sites',
      operationId: 'getInstallerSites',
    },
  })
  .put('/api/v1/installer/orgs/:org_id/sites/:site_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrUpdateInstallerSitesParams,
    body: 'Site',
    response: { 200: ApiModel.createOrUpdateInstallerSitesResponse200 },
    detail: {
      tags: ['Installer'],
      summary: 'createOrUpdateInstallerSites',
      description:
        'Often the Installers are asked to assign Devices to Sites. The Sites can either be pre-created or created/modified by the Installer. If this is an update, the same grace period also applies.',
      operationId: 'createOrUpdateInstallerSites',
    },
  })
  .get('/api/v1/installer/orgs/:org_id/sites/:site_name/maps', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getInstallerMapsParams,
    response: { 200: ApiModel.getInstallerMapsResponse200 },
    detail: {
      tags: ['Installer'],
      summary: 'getInstallerMaps',
      description: 'Get Maps',
      operationId: 'getInstallerMaps',
    },
  })
  .post('/api/v1/installer/orgs/:org_id/sites/:site_name/maps/import', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.importInstallerMapParams,
    body: ApiModel.importInstallerMapBody,
    response: { 200: ApiModel.importInstallerMapResponse200 },
    detail: {
      tags: ['Installer'],
      summary: 'importInstallerMap',
      description:
        'Import data from files is a multipart POST which has an file, an optional json, and an optional csv, to create floorplan, assign & place ap if name or mac matches',
      operationId: 'importInstallerMap',
    },
  })
  .put('/api/v1/installer/orgs/:org_id/sites/:site_name/maps/:map_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateInstallerMapParams,
    body: 'Map',
    response: { 200: 'Map' },
    detail: {
      tags: ['Installer'],
      summary: 'updateInstallerMap',
      description: 'Update map',
      operationId: 'updateInstallerMap',
    },
  })
  .post('/api/v1/installer/orgs/:org_id/sites/:site_name/maps/:map_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createInstallerMapParams,
    body: 'Map',
    response: { 200: 'Map' },
    detail: {
      tags: ['Installer'],
      summary: 'createInstallerMap',
      description: 'Create a MAP',
      operationId: 'createInstallerMap',
    },
  })
  .delete('/api/v1/installer/orgs/:org_id/sites/:site_name/maps/:map_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteInstallerMapParams,
    response: { 200: ApiModel.deleteInstallerMapResponse200 },
    detail: {
      tags: ['Installer'],
      summary: 'deleteInstallerMap',
      description: 'Delete Map',
      operationId: 'deleteInstallerMap',
    },
  })
  .get('/api/v1/installer/sites/:site_name/optimize', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.optimizeInstallerRrmParams,
    response: { 200: ApiModel.optimizeInstallerRrmResponse200 },
    detail: {
      tags: ['Installer'],
      summary: 'optimizeInstallerRrm',
      description:
        'After installation is considered complete (APs are placed on maps, all powered up), you can trigger an optimize operation where RRM will kick in (and maybe other things in the future) before it’s automatically scheduled.',
      operationId: 'optimizeInstallerRrm',
    },
  })
  .post('/api/v1/invite/verify/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.verifyAdminInviteParams,
    response: {
      200: ApiModel.verifyAdminInviteResponse200,
      404: ApiModel.verifyAdminInviteResponse404,
    },
    detail: {
      tags: ['Admin'],
      summary: 'verifyAdminInvite',
      description:
        '**Note**: another call to ```GET /api/v1/self``` is required to see the new set of privileges',
      operationId: 'verifyAdminInvite',
    },
  })
  .post('/api/v1/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.loginBody,
    response: { 200: ApiModel.loginResponse200, 400: ApiModel.loginResponse400 },
    detail: {
      tags: ['Login'],
      summary: 'login',
      description: 'Log in with email/password',
      operationId: 'login',
    },
  })
  .post('/api/v1/login/lookup', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ModelObjectEmail',
    response: { 200: ApiModel.lookupResponse200, 404: t.Void() },
    detail: {
      tags: ['Login'],
      summary: 'lookup',
      description: 'Login Lookup',
      operationId: 'lookup',
    },
  })
  .get('/api/v1/login/oauth/:provider', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOAuth2AuthorizationUrlForLoginParams,
    query: ApiModel.getOAuth2AuthorizationUrlForLoginQuery,
    response: { 200: ApiModel.getOAuth2AuthorizationUrlForLoginResponse200 },
    detail: {
      tags: ['Login With OAuth2'],
      summary: 'getOAuth2AuthorizationUrlForLogin',
      description: 'Obtain Authorization URL for Login',
      operationId: 'getOAuth2AuthorizationUrlForLogin',
    },
  })
  .post('/api/v1/login/oauth/:provider', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.loginOAuth2Params,
    body: ApiModel.loginOAuth2Body,
    response: { 200: ApiModel.loginOAuth2Response200 },
    detail: {
      tags: ['Login With OAuth2'],
      summary: 'loginOAuth2',
      description: 'Login via OAuth2',
      operationId: 'loginOAuth2',
    },
  })
  .delete('/api/v1/login/oauth/:provider', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unlinkOAuth2ProviderParams,
    response: { 200: ApiModel.unlinkOAuth2ProviderResponse200 },
    detail: {
      tags: ['Login With OAuth2'],
      summary: 'unlinkOAuth2Provider',
      description: 'Unlink OAuth2 Provider',
      operationId: 'unlinkOAuth2Provider',
    },
  })
  .post('/api/v1/login/two_factor', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.twoFactorBody,
    response: { 200: ApiModel.twoFactorResponse200, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Login With OAuth2'],
      summary: 'twoFactor',
      description: 'Send 2FA Code',
      operationId: 'twoFactor',
    },
  })
  .post('/api/v1/logout', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.logoutResponse200 },
    detail: { tags: ['Login'], summary: 'logout', description: 'Logout', operationId: 'logout' },
  })
  .post('/api/v1/mobile/verify/:secret', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.activateSdkInviteParams,
    body: 'ModelObjectDeviceId',
    response: { 200: ApiModel.activateSdkInviteResponse200 },
    detail: {
      tags: ['Mobile'],
      summary: 'activateSdkInvite',
      description: 'Verify secret',
      operationId: 'activateSdkInvite',
    },
  })
  .post('/api/v1/msps', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Msp',
    response: { 200: 'Msp' },
    detail: {
      tags: ['Msps'],
      summary: 'createMsp',
      description: 'Create MSP account',
      operationId: 'createMsp',
    },
  })
  .get('/api/v1/msps/:msp_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMspDetailsParams,
    response: { 200: 'Msp' },
    detail: {
      tags: ['Msps Admins'],
      summary: 'getMspDetails',
      description: 'Get MSP Detail',
      operationId: 'getMspDetails',
    },
  })
  .put('/api/v1/msps/:msp_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateMspParams,
    body: 'Msp',
    response: { 200: 'Msp' },
    detail: {
      tags: ['Msps'],
      summary: 'updateMsp',
      description: 'Update MSP',
      operationId: 'updateMsp',
    },
  })
  .delete('/api/v1/msps/:msp_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteMspParams,
    response: { 200: ApiModel.deleteMspResponse200 },
    detail: {
      tags: ['Msps'],
      summary: 'deleteMsp',
      description:
        'Deleting MSP removes the MSP and OrgGroup under the MSP as well as all privileges associated with them. It does not remove any Org or Admins',
      operationId: 'deleteMsp',
    },
  })
  .get('/api/v1/msps/:msp_id/admins', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMspAdminsParams,
    response: { 200: ApiModel.getMspAdminsResponse200 },
    detail: {
      tags: ['Msps Admins'],
      summary: 'getMspAdmins',
      description: 'Get MSP Admins',
      operationId: 'getMspAdmins',
    },
  })
  .get('/api/v1/msps/:msp_id/admins/:admin_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMspAdminParams,
    response: { 200: 'Admin' },
    detail: {
      tags: ['Msps Admins'],
      summary: 'getMspAdmin',
      description: 'Get MSP Admins',
      operationId: 'getMspAdmin',
    },
  })
  .put('/api/v1/msps/:msp_id/admins/:admin_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateMspAdminParams,
    body: 'Admin',
    response: { 200: 'Admin' },
    detail: {
      tags: ['Msps Admins'],
      summary: 'updateMspAdmin',
      description: 'Update MSP Admin',
      operationId: 'updateMspAdmin',
    },
  })
  .delete('/api/v1/msps/:msp_id/admins/:admin_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.revokeMspAdminParams,
    response: { 200: ApiModel.revokeMspAdminResponse200 },
    detail: {
      tags: ['Msps Admins'],
      summary: 'revokeMspAdmin',
      description:
        'This removes all privileges this admin has against the MSP. This goes deep all the way to the sites',
      operationId: 'revokeMspAdmin',
    },
  })
  .post('/api/v1/msps/:msp_id/claim', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.claimMspLicenceParams,
    body: ApiModel.claimMspLicenceBody,
    response: { 200: ApiModel.claimMspLicenceResponse200, 400: t.Void() },
    detail: {
      tags: ['Msps Licenses'],
      summary: 'claimMspLicence',
      description: 'Claim an Order by Activation Code',
      operationId: 'claimMspLicence',
    },
  })
  .get('/api/v1/msps/:msp_id/insights/:metric', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMspSleParams,
    query: ApiModel.getMspSleQuery,
    response: { 200: ApiModel.getMspSleResponse200 },
    detail: {
      tags: ['Msps SLEs'],
      summary: 'getMspSle',
      description: 'Get MSP SLEs (all/worst Orgs ...)',
      operationId: 'getMspSle',
    },
  })
  .get('/api/v1/msps/:msp_id/inventory/:device_mac', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMspInventoryByMacParams,
    response: { 200: ApiModel.getMspInventoryByMacResponse200 },
    detail: {
      tags: ['Msps Inventory'],
      summary: 'getMspInventoryByMac',
      description: 'Get Inventoy By device MAC address',
      operationId: 'getMspInventoryByMac',
    },
  })
  .post('/api/v1/msps/:msp_id/invites', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.inviteMspAdminParams,
    body: 'Admin',
    response: { 200: 'Admin' },
    detail: {
      tags: ['Msps Invites'],
      summary: 'inviteMspAdmin',
      description:
        'Invite MSP Admin\n\n**Note**: An email will also be sent to the user with a link to https://manage.mist.com/verify/invite?token=:token',
      operationId: 'inviteMspAdmin',
    },
  })
  .put('/api/v1/msps/:msp_id/invites/:invite_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateMspAdminInviteParams,
    body: 'Admin',
    response: { 200: 'Admin' },
    detail: {
      tags: ['Msps Invites'],
      summary: 'updateMspAdminInvite',
      description: 'Update MSP admin invite',
      operationId: 'updateMspAdminInvite',
    },
  })
  .delete('/api/v1/msps/:msp_id/invites/:invite_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.uninviteMspAdminParams,
    response: { 200: ApiModel.uninviteMspAdminResponse200 },
    detail: {
      tags: ['Msps Invites'],
      summary: 'uninviteMspAdmin',
      description: 'Delete admin invite',
      operationId: 'uninviteMspAdmin',
    },
  })
  .get('/api/v1/msps/:msp_id/licenses', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMspLicensesParams,
    response: { 200: 'License' },
    detail: {
      tags: ['Msps Licenses'],
      summary: 'getMspLicenses',
      description: 'Get Msp Licenses',
      operationId: 'getMspLicenses',
    },
  })
  .put('/api/v1/msps/:msp_id/licenses', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.moveOrDeleteMspLicenseToAnotherOrgParams,
    body: ApiModel.moveOrDeleteMspLicenseToAnotherOrgBody,
    response: { 200: ApiModel.moveOrDeleteMspLicenseToAnotherOrgResponse200 },
    detail: {
      tags: ['Msps Licenses'],
      summary: 'moveOrDeleteMspLicenseToAnotherOrg',
      description: 'Move or Delete MSP Licenses',
      operationId: 'moveOrDeleteMspLicenseToAnotherOrg',
    },
  })
  .post('/api/v1/msps/:msp_id/logo', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postMspLogoParams,
    body: ApiModel.postMspLogoBody,
    response: { 200: ApiModel.postMspLogoResponse200 },
    detail: {
      tags: ['Msps Logo'],
      summary: 'postMspLogo',
      description: 'Upload Logo (only for advanced msp tier)',
      operationId: 'postMspLogo',
    },
  })
  .delete('/api/v1/msps/:msp_id/logo', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteMspLogoParams,
    response: { 200: ApiModel.deleteMspLogoResponse200 },
    detail: {
      tags: ['Msps Logo'],
      summary: 'deleteMspLogo',
      description: 'Delete MSP Logo',
      operationId: 'deleteMspLogo',
    },
  })
  .get('/api/v1/msps/:msp_id/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMspLogsParams,
    query: ApiModel.getMspLogsQuery,
    response: { 200: ApiModel.getMspLogsResponse200 },
    detail: {
      tags: ['Msps Logs'],
      summary: 'getMspLogs',
      description: 'Get a list of change logs for the current MSP',
      operationId: 'getMspLogs',
    },
  })
  .get('/api/v1/msps/:msp_id/logs/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countMspLogsParams,
    query: ApiModel.countMspLogsQuery,
    response: { 200: ApiModel.countMspLogsResponse200 },
    detail: {
      tags: ['Msps Logs'],
      summary: 'countMspLogs',
      description: 'Count by Distinct Attributes of Audit Logs',
      operationId: 'countMspLogs',
    },
  })
  .get('/api/v1/msps/:msp_id/orggroups', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMspOrgGroupsParams,
    response: { 200: ApiModel.getMspOrgGroupsResponse200 },
    detail: {
      tags: ['Msps Org Groups'],
      summary: 'getMspOrgGroups',
      description: 'Get MSP Org Groups',
      operationId: 'getMspOrgGroups',
    },
  })
  .post('/api/v1/msps/:msp_id/orggroups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createMspOrgGroupParams,
    body: 'Orggroup',
    response: { 200: 'Orggroup' },
    detail: {
      tags: ['Msps Org Groups'],
      summary: 'createMspOrgGroup',
      description: 'Create MSP Org Group',
      operationId: 'createMspOrgGroup',
    },
  })
  .get('/api/v1/msps/:msp_id/orggroups/:orggroup_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMspOrgGroupParams,
    response: { 200: 'Orggroup' },
    detail: {
      tags: ['Msps Org Groups'],
      summary: 'getMspOrgGroup',
      description: 'Get MSP Org Group Details',
      operationId: 'getMspOrgGroup',
    },
  })
  .put('/api/v1/msps/:msp_id/orggroups/:orggroup_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateMspOrgGroupParams,
    body: 'Orggroup',
    response: { 200: 'Orggroup' },
    detail: {
      tags: ['Msps Org Groups'],
      summary: 'updateMspOrgGroup',
      description: 'Update MSP Org Group',
      operationId: 'updateMspOrgGroup',
    },
  })
  .delete('/api/v1/msps/:msp_id/orggroups/:orggroup_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteMspOrgGroupParams,
    response: { 200: ApiModel.deleteMspOrgGroupResponse200 },
    detail: {
      tags: ['Msps Org Groups'],
      summary: 'deleteMspOrgGroup',
      description: 'Delete MSP Org Group',
      operationId: 'deleteMspOrgGroup',
    },
  })
  .get('/api/v1/msps/:msp_id/orgs', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMspOrgsParams,
    response: { 200: ApiModel.getMspOrgsResponse200 },
    detail: {
      tags: ['Msps Orgs'],
      summary: 'getMspOrgs',
      description: 'Get MSP Orgs',
      operationId: 'getMspOrgs',
    },
  })
  .put('/api/v1/msps/:msp_id/orgs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.manageMspOrgsParams,
    body: ApiModel.manageMspOrgsBody,
    response: { 200: ApiModel.manageMspOrgsResponse200 },
    detail: {
      tags: ['Msps Orgs'],
      summary: 'manageMspOrgs',
      description: 'Assign or Unassign Orgs to an MSP account',
      operationId: 'manageMspOrgs',
    },
  })
  .post('/api/v1/msps/:msp_id/orgs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createMspOrgParams,
    body: 'Org',
    response: { 200: 'Org' },
    detail: {
      tags: ['Msps Orgs'],
      summary: 'createMspOrg',
      description: 'Create an Org under MSP',
      operationId: 'createMspOrg',
    },
  })
  .get('/api/v1/msps/:msp_id/orgs/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchMspOrgsParams,
    query: ApiModel.searchMspOrgsQuery,
    response: { 200: ApiModel.searchMspOrgsResponse200 },
    detail: {
      tags: ['Msps Orgs'],
      summary: 'searchMspOrgs',
      description: 'Search Org in MSP',
      operationId: 'searchMspOrgs',
    },
  })
  .get('/api/v1/msps/:msp_id/orgs/:org_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMspOrgParams,
    response: { 200: 'Org' },
    detail: {
      tags: ['Msps Orgs'],
      summary: 'getMspOrg',
      description: 'Get MSP Org Details',
      operationId: 'getMspOrg',
    },
  })
  .get('/api/v1/msps/:msp_id/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchMspOrgGroupParams,
    query: ApiModel.searchMspOrgGroupQuery,
    response: { 200: ApiModel.searchMspOrgGroupResponse200 },
    detail: {
      tags: ['Msps Search'],
      summary: 'searchMspOrgGroup',
      description: 'Search in MSP Orgs',
      operationId: 'searchMspOrgGroup',
    },
  })
  .get('/api/v1/msps/:msp_id/ssoroles', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMspSsoRolesParams,
    response: { 200: ApiModel.getMspSsoRolesResponse200 },
    detail: {
      tags: ['Msps SSO Roles'],
      summary: 'getMspSsoRoles',
      description: 'Get MSP SSO Roles',
      operationId: 'getMspSsoRoles',
    },
  })
  .post('/api/v1/msps/:msp_id/ssoroles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createMspSsoRoleParams,
    body: 'Ssorole',
    response: { 200: 'Ssorole' },
    detail: {
      tags: ['Msps SSO Roles'],
      summary: 'createMspSsoRole',
      description: 'Create MSP Role',
      operationId: 'createMspSsoRole',
    },
  })
  .put('/api/v1/msps/:msp_id/ssoroles/:ssorole_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateMspSsoRoleParams,
    body: 'Ssorole',
    response: { 200: 'Ssorole' },
    detail: {
      tags: ['Msps SSO Roles'],
      summary: 'updateMspSsoRole',
      description: 'Update SSO Role',
      operationId: 'updateMspSsoRole',
    },
  })
  .delete('/api/v1/msps/:msp_id/ssoroles/:ssorole_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteMspSsoRoleParams,
    response: { 200: ApiModel.deleteMspSsoRoleResponse200 },
    detail: {
      tags: ['Msps SSO Roles'],
      summary: 'deleteMspSsoRole',
      description: 'Delete MSP SSO Roles',
      operationId: 'deleteMspSsoRole',
    },
  })
  .get('/api/v1/msps/:msp_id/ssos', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMspSsoParams,
    response: { 200: ApiModel.getMspSsoResponse200 },
    detail: {
      tags: ['Msps SSO'],
      summary: 'getMspSso',
      description: 'Get MSP SSO Config',
      operationId: 'getMspSso',
    },
  })
  .post('/api/v1/msps/:msp_id/ssos', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createMspSsoParams,
    body: 'Sso',
    response: { 200: 'Sso' },
    detail: {
      tags: ['Msps SSO'],
      summary: 'createMspSso',
      description: 'Create MSP SSO profile',
      operationId: 'createMspSso',
    },
  })
  .put('/api/v1/msps/:msp_id/ssos/:sso_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateMspSsoParams,
    body: 'Sso',
    response: { 200: 'Sso' },
    detail: {
      tags: ['Msps SSO'],
      summary: 'updateMspSso',
      description: 'Update MSP SSO config',
      operationId: 'updateMspSso',
    },
  })
  .delete('/api/v1/msps/:msp_id/ssos/:sso_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteMspSsoParams,
    response: { 200: ApiModel.deleteMspSsoResponse200 },
    detail: {
      tags: ['Msps SSO'],
      summary: 'deleteMspSso',
      description: 'Delete MSP SSO Config',
      operationId: 'deleteMspSso',
    },
  })
  .get('/api/v1/msps/:msp_id/ssos/:sso_id/failures', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMspSsoLatestFailuresParams,
    response: { 200: ApiModel.getMspSsoLatestFailuresResponse200 },
    detail: {
      tags: ['Msps SSO'],
      summary: 'getMspSsoLatestFailures',
      description: 'Get MSP SSO Latest Failures',
      operationId: 'getMspSsoLatestFailures',
    },
  })
  .get('/api/v1/msps/:msp_id/ssos/:sso_id/metadata', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMspSsoSamlMetadataParams,
    response: { 200: ApiModel.getMspSsoSamlMetadataResponse200 },
    detail: {
      tags: ['Msps SSO'],
      summary: 'getMspSsoSamlMetadata',
      description: 'Get MSP SSO SAML Metadata',
      operationId: 'getMspSsoSamlMetadata',
    },
  })
  .get('/api/v1/msps/:msp_id/ssos/:sso_id/metadata.xml', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.downloadMspSsoSamlMetadataParams,
    response: { 200: ApiModel.downloadMspSsoSamlMetadataResponse200 },
    detail: {
      tags: ['Msps SSO'],
      summary: 'downloadMspSsoSamlMetadata',
      description:
        'Download MSP SSO SAML Metadata\n\nExample of metadata.xml:\n```xml\n<?xml version="1.0" encoding="UTF-8"?><md:EntityDescriptor xmlns:md="urn:oasis:names:tc:SAML:2.0:metadata" entityID="https://api.mist.com/api/v1/saml/5hdF5g/login" validUntil="2027-10-12T21:59:01Z" xmlns:ds="http://www.w3.org/2000/09/xmldsig#">\n    <md:SPSSODescriptor AuthnRequestsSigned="false" WantAssertionsSigned="true" protocolSupportEnumeration="urn:oasis:names:tc:SAML:2.0:protocol">\n        <md:SingleLogoutService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://api.mist.com/api/v1/saml/5hdF5g/logout" />\n        <md:NameIDFormat>urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified</md:NameIDFormat>\n        <md:AssertionConsumerService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://api.mist.com/api/v1/saml/5hdF5g/login" index="0" isDefault="true"/>\n        <md:AttributeConsumingService index="0">\n            <md:ServiceName xml:lang="en-US">Mist</md:ServiceName>\n            <md:RequestedAttribute Name="Role" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:basic" isRequired="true"/>\n            <md:RequestedAttribute Name="FirstName" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:basic" isRequired="false"/>\n            <md:RequestedAttribute Name="LastName" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:basic" isRequired="false"/>\n        </md:AttributeConsumingService>\n    </md:SPSSODescriptor>\n</md:EntityDescriptor>\n```',
      operationId: 'downloadMspSsoSamlMetadata',
    },
  })
  .get('/api/v1/msps/:msp_id/stats/licenses', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMspOrgLicensesParams,
    response: { 200: 'License' },
    detail: {
      tags: ['Msps Stats'],
      summary: 'getMspOrgLicenses',
      description: 'Get MSP Licences',
      operationId: 'getMspOrgLicenses',
    },
  })
  .get('/api/v1/msps/:msp_id/stats/orgs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMspOrgStatsParams,
    query: ApiModel.getMspOrgStatsQuery,
    response: { 200: ApiModel.getMspOrgStatsResponse200 },
    detail: {
      tags: ['Msps Stats'],
      summary: 'getMspOrgStats',
      description: 'Get MSP Orgs Stats',
      operationId: 'getMspOrgStats',
    },
  })
  .get('/api/v1/msps/:msp_id/tickets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMspTicketsParams,
    query: ApiModel.getMspTicketsQuery,
    response: { 200: ApiModel.getMspTicketsResponse200 },
    detail: {
      tags: ['Msps Tickets'],
      summary: 'getMspTickets',
      description: 'Get Tickets of a MSP',
      operationId: 'getMspTickets',
    },
  })
  .get('/api/v1/msps/:msp_id/tickets/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countMspTicketsParams,
    query: ApiModel.countMspTicketsQuery,
    response: { 200: ApiModel.countMspTicketsResponse200 },
    detail: {
      tags: ['Msps Tickets'],
      summary: 'countMspTickets',
      description: 'Count tickets',
      operationId: 'countMspTickets',
    },
  })
  .post('/api/v1/orgs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Org',
    response: { 200: 'Org' },
    detail: {
      tags: ['Orgs'],
      summary: 'createOrg',
      description:
        'Org admin can invite people to manage the org. Furthermore, he can dictate the level of security those accounts are. The check is enforced when the invited admin tries to “accept” the invitation and every time the admin tries to login',
      operationId: 'createOrg',
    },
  })
  .get('/api/v1/orgs/:org_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgInfoParams,
    response: { 200: 'OrgInfo' },
    detail: {
      tags: ['Orgs'],
      summary: 'getOrg',
      description: 'Get Organization information',
      operationId: 'getOrgInfo',
    },
  })
  .put('/api/v1/orgs/:org_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgParams,
    body: 'Org',
    response: { 200: 'Org' },
    detail: {
      tags: ['Orgs'],
      summary: 'updateOrg',
      description: 'Update Org',
      operationId: 'updateOrg',
    },
  })
  .delete('/api/v1/orgs/:org_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgParams,
    response: { 200: ApiModel.deleteOrgResponse200 },
    detail: {
      tags: ['Orgs'],
      summary: 'deleteOrg',
      description: 'Delete Org',
      operationId: 'deleteOrg',
    },
  })
  .get('/api/v1/orgs/:org_id/128routers/register_cmd', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrg128TRegistrationCommandsParams,
    response: { 200: ApiModel.getOrg128TRegistrationCommandsResponse200 },
    detail: {
      tags: ['Orgs 128T'],
      summary: 'getOrg128TRegistrationCommands',
      description: '128T devices can be managed/adopted by Mist.',
      operationId: 'getOrg128TRegistrationCommands',
    },
  })
  .get('/api/v1/orgs/:org_id/admins', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgAdminsParams,
    response: { 200: ApiModel.getOrgAdminsResponse200 },
    detail: {
      tags: ['Orgs Admins'],
      summary: 'getOrgAdmins',
      description: 'Get a list of people who can manage the Site/Org under the Org',
      operationId: 'getOrgAdmins',
    },
  })
  .put('/api/v1/orgs/:org_id/admins/:admin_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgAdminParams,
    body: 'Admin',
    response: { 200: 'Admin' },
    detail: {
      tags: ['Orgs Admins'],
      summary: 'updateOrgAdmin',
      description: 'Invite Org Admin',
      operationId: 'updateOrgAdmin',
    },
  })
  .delete('/api/v1/orgs/:org_id/admins/:admin_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.revokeOrgAdminParams,
    response: { 200: ApiModel.revokeOrgAdminResponse200 },
    detail: {
      tags: ['Orgs Admins'],
      summary: 'revokeOrgAdmin',
      description: 'This removes all privileges this admin has against the org',
      operationId: 'revokeOrgAdmin',
    },
  })
  .post('/api/v1/orgs/:org_id/alarms/ack', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.multiAckOrgAlarmsParams,
    body: ApiModel.multiAckOrgAlarmsBody,
    response: { 200: ApiModel.multiAckOrgAlarmsResponse200 },
    detail: {
      tags: ['Orgs Alarms'],
      summary: 'multiAckOrgAlarms',
      description: 'Ack multiple Org Alarms',
      operationId: 'multiAckOrgAlarms',
    },
  })
  .post('/api/v1/orgs/:org_id/alarms/ack_all', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ackOrgAllAlarmsParams,
    body: 'Note',
    response: { 200: ApiModel.ackOrgAllAlarmsResponse200 },
    detail: {
      tags: ['Orgs Alarms'],
      summary: 'ackOrgAllAlarms',
      description:
        'Ack all Org Alarms\n\n**N.B.**: Batch size for multiple alarm ack and unack has to be less or or equal to 1000.',
      operationId: 'ackOrgAllAlarms',
    },
  })
  .get('/api/v1/orgs/:org_id/alarms/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countOrgAlarmsParams,
    query: ApiModel.countOrgAlarmsQuery,
    response: { 200: ApiModel.countOrgAlarmsResponse200 },
    detail: {
      tags: ['Orgs Alarms'],
      summary: 'countOrgAlarms',
      description: 'Count Org Alarms',
      operationId: 'countOrgAlarms',
    },
  })
  .get('/api/v1/orgs/:org_id/alarms/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchOrgAlarmsParams,
    query: ApiModel.searchOrgAlarmsQuery,
    response: { 200: ApiModel.searchOrgAlarmsResponse200 },
    detail: {
      tags: ['Orgs Alarms'],
      summary: 'searchOrgAlarms',
      description: 'Search Org Alarms',
      operationId: 'searchOrgAlarms',
    },
  })
  .post('/api/v1/orgs/:org_id/alarms/unack', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.multiUnackOrgAlarmsParams,
    body: ApiModel.multiUnackOrgAlarmsBody,
    response: { 200: ApiModel.multiUnackOrgAlarmsResponse200 },
    detail: {
      tags: ['Orgs Alarms'],
      summary: 'multiUnackOrgAlarms',
      description: 'Unack multiple Org Alarms',
      operationId: 'multiUnackOrgAlarms',
    },
  })
  .post('/api/v1/orgs/:org_id/alarms/unack_all', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unackOrgAllArlarmsParams,
    body: 'Note',
    response: { 200: ApiModel.unackOrgAllArlarmsResponse200 },
    detail: {
      tags: ['Orgs Alarms'],
      summary: 'unackOrgAllArlarms',
      description:
        'Unack all Org Alarms\n\n**N.B.**: Batch size for multiple alarm ack and unack has to be less or or equal to 1000.',
      operationId: 'unackOrgAllArlarms',
    },
  })
  .post('/api/v1/orgs/:org_id/alarms/:alarm_id/ack', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ackOrgAlarmParams,
    body: 'Note',
    response: { 200: ApiModel.ackOrgAlarmResponse200 },
    detail: {
      tags: ['Orgs Alarms'],
      summary: 'ackOrgAlarm',
      description: 'Ack Org Alarm',
      operationId: 'ackOrgAlarm',
    },
  })
  .get('/api/v1/orgs/:org_id/alarmtemplates', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgAlarmTemplatesParams,
    response: { 200: ApiModel.getOrgAlarmTemplatesResponse200 },
    detail: {
      tags: ['Orgs Alarm Templates'],
      summary: 'getOrgAlarmTemplates',
      description: 'Get Org Alarm Templates',
      operationId: 'getOrgAlarmTemplates',
    },
  })
  .post('/api/v1/orgs/:org_id/alarmtemplates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgAlarmTemplateParams,
    body: 'Alarmtemplate',
    response: { 200: 'Alarmtemplate' },
    detail: {
      tags: ['Orgs Alarm Templates'],
      summary: 'createOrgAlarmTemplate',
      description:
        'Available rules can be found in Orgs>Consts>getAlarmDefs\n\nThe delivery dict is only required if different from the template delivery settings.',
      operationId: 'createOrgAlarmTemplate',
    },
  })
  .post('/api/v1/orgs/:org_id/alarmtemplates/suppress', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.suppressOrgAlarmParams,
    body: ApiModel.suppressOrgAlarmBody,
    response: { 200: ApiModel.suppressOrgAlarmResponse200 },
    detail: {
      tags: ['Orgs Alarm Templates'],
      summary: 'suppressOrgAlarm',
      description:
        'In certain situations, for example, scheduled maintanance, you may want to suspend alarms to be triggered for a period of time.',
      operationId: 'suppressOrgAlarm',
    },
  })
  .get('/api/v1/orgs/:org_id/alarmtemplates/:alarmtemplate_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgAlarmTemplateParams,
    response: { 200: 'Alarmtemplate' },
    detail: {
      tags: ['Orgs Alarm Templates'],
      summary: 'getOrgAlarmTemplate',
      description: 'Get Org Alarm Template Details',
      operationId: 'getOrgAlarmTemplate',
    },
  })
  .put('/api/v1/orgs/:org_id/alarmtemplates/:alarmtemplate_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgAlarmTemplateParams,
    body: 'Alarmtemplate',
    response: { 200: 'Alarmtemplate' },
    detail: {
      tags: ['Orgs Alarm Templates'],
      summary: 'updateOrgAlarmTemplate',
      description: 'Update Org Alarm Template',
      operationId: 'updateOrgAlarmTemplate',
    },
  })
  .delete('/api/v1/orgs/:org_id/alarmtemplates/:alarmtemplate_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgAlarmTemplateParams,
    response: { 200: ApiModel.deleteOrgAlarmTemplateResponse200 },
    detail: {
      tags: ['Orgs Alarm Templates'],
      summary: 'deleteOrgAlarmTemplate',
      description: 'Delete Org Alarm Template',
      operationId: 'deleteOrgAlarmTemplate',
    },
  })
  .get('/api/v1/orgs/:org_id/apitokens', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgApiTokensParams,
    response: { 200: ApiModel.getOrgApiTokensResponse200 },
    detail: {
      tags: ['Orgs API Tokens'],
      summary: 'getOrgApiTokens',
      description: 'get organization api tokens',
      operationId: 'getOrgApiTokens',
    },
  })
  .post('/api/v1/orgs/:org_id/apitokens', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgApiTokenParams,
    body: ApiModel.createOrgApiTokenBody,
    response: { 200: 'Apitoken' },
    detail: {
      tags: ['Orgs API Tokens'],
      summary: 'createOrgApiToken',
      description:
        'Create Org API Token\nNote that the token key is only available during creation time.',
      operationId: 'createOrgApiToken',
    },
  })
  .get('/api/v1/orgs/:org_id/apitokens/:apitoken_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgApiTokenParams,
    response: { 200: 'Apitoken' },
    detail: {
      tags: ['Orgs API Tokens'],
      summary: 'getOrgApiToken',
      description: 'Get Org API Token',
      operationId: 'getOrgApiToken',
    },
  })
  .put('/api/v1/orgs/:org_id/apitokens/:apitoken_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgApiTokenParams,
    body: 'Apitoken',
    response: { 200: 'Apitoken' },
    detail: {
      tags: ['Orgs API Tokens'],
      summary: 'updateOrgApiToken',
      description: 'Update Org API Token',
      operationId: 'updateOrgApiToken',
    },
  })
  .delete('/api/v1/orgs/:org_id/apitokens/:apitoken_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgApiTokenParams,
    response: { 200: ApiModel.deleteOrgApiTokenResponse200 },
    detail: {
      tags: ['Orgs API Tokens'],
      summary: 'deleteOrgApiToken',
      description: 'Delete Org API Token',
      operationId: 'deleteOrgApiToken',
    },
  })
  .get('/api/v1/orgs/:org_id/aptemplates', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgAptemplatesParams,
    response: { 200: ApiModel.getOrgAptemplatesResponse200 },
    detail: {
      tags: ['Orgs AP Templates'],
      summary: 'getOrgAptemplates',
      description: 'Get AP Templates',
      operationId: 'getOrgAptemplates',
    },
  })
  .post('/api/v1/orgs/:org_id/aptemplates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgAptemplateParams,
    body: 'Aptemplate',
    response: { 200: 'Aptemplate' },
    detail: {
      tags: ['Orgs AP Templates'],
      summary: 'createOrgAptemplate',
      description: 'Create Org AP Template',
      operationId: 'createOrgAptemplate',
    },
  })
  .get('/api/v1/orgs/:org_id/aptemplates/:aptemplate_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgAptemplateParams,
    response: { 200: 'Aptemplate' },
    detail: {
      tags: ['Orgs AP Templates'],
      summary: 'getOrgAptemplate',
      description: 'Get AP Template',
      operationId: 'getOrgAptemplate',
    },
  })
  .put('/api/v1/orgs/:org_id/aptemplates/:aptemplate_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgAptemplateParams,
    body: 'Aptemplate',
    response: { 200: 'Aptemplate' },
    detail: {
      tags: ['Orgs AP Templates'],
      summary: 'updateOrgAptemplate',
      description: 'Update AP Template',
      operationId: 'updateOrgAptemplate',
    },
  })
  .delete('/api/v1/orgs/:org_id/aptemplates/:aptemplate_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgAptemplateParams,
    response: { 200: ApiModel.deleteOrgAptemplateResponse200 },
    detail: {
      tags: ['Orgs AP Templates'],
      summary: 'deleteOrgAptemplate',
      description: 'Delete existing AP Template',
      operationId: 'deleteOrgAptemplate',
    },
  })
  .get('/api/v1/orgs/:org_id/assetfilters', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgAssetFiltersParams,
    response: { 200: ApiModel.getOrgAssetFiltersResponse200 },
    detail: {
      tags: ['Orgs Asset Filters'],
      summary: 'getOrgAssetFilters',
      description:
        'Get the list of all BLE asset filters for the given site. Each asset filter in the list operates independently. For a filter object to match an asset, all of the filter properties must match (logical ‘AND’ of each filter property). For example, the “Visitor Tags” filter below will match an asset when both the “ibeacon\\_uuid” and “ibeacon_major” properties match the asset. All non-matching assets are ignored.',
      operationId: 'getOrgAssetFilters',
    },
  })
  .post('/api/v1/orgs/:org_id/assetfilters', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgAssetFiltersParams,
    body: 'AssetFilter',
    response: { 200: 'AssetFilter' },
    detail: {
      tags: ['Orgs Asset Filters'],
      summary: 'createOrgAssetFilters',
      description:
        'Create Asset Filter\n\nCreates a single BLE asset filter for the given site. Any subset of filter properties can be included in the filter. A matching asset must meet the conditions of all given filter properties (logical ‘AND’).',
      operationId: 'createOrgAssetFilters',
    },
  })
  .get('/api/v1/orgs/:org_id/assetfilters/:assetfilter_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgAssetFilterParams,
    response: { 200: 'AssetFilter' },
    detail: {
      tags: ['Orgs Asset Filters'],
      summary: 'getOrgAssetFilter',
      description: 'Get Org Asset Filter Details',
      operationId: 'getOrgAssetFilter',
    },
  })
  .put('/api/v1/orgs/:org_id/assetfilters/:assetfilter_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgAssetFiltersParams,
    body: 'AssetFilter',
    response: { 200: 'AssetFilter' },
    detail: {
      tags: ['Orgs Asset Filters'],
      summary: 'updateOrgAssetFilters',
      description: 'Updates an existing BLE asset filter for the given site.',
      operationId: 'updateOrgAssetFilters',
    },
  })
  .delete('/api/v1/orgs/:org_id/assetfilters/:assetfilter_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgAssetFilterParams,
    response: { 200: ApiModel.deleteOrgAssetFilterResponse200 },
    detail: {
      tags: ['Orgs Asset Filters'],
      summary: 'deleteOrgAssetFilter',
      description: 'Deletes an existing BLE asset filter for the given site.',
      operationId: 'deleteOrgAssetFilter',
    },
  })
  .get('/api/v1/orgs/:org_id/assets', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgAssetsParams,
    response: { 200: ApiModel.getOrgAssetsResponse200 },
    detail: {
      tags: ['Orgs Assets'],
      summary: 'getOrgAssets',
      description: 'Get Org Assets',
      operationId: 'getOrgAssets',
    },
  })
  .post('/api/v1/orgs/:org_id/assets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgAssetParams,
    body: 'Asset',
    response: { 200: 'Asset' },
    detail: {
      tags: ['Orgs Assets'],
      summary: 'createOrgAsset',
      description: 'Create Org Asset',
      operationId: 'createOrgAsset',
    },
  })
  .post('/api/v1/orgs/:org_id/assets/import', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.importOrgAssetsParams,
    body: ApiModel.importOrgAssetsBody,
    response: { 200: ApiModel.importOrgAssetsResponse200 },
    detail: {
      tags: ['Orgs Assets'],
      summary: 'importOrgAssets',
      description:
        'Impert Org Assets. \n\nIt can be done via a CSV file or a JSON payload.\n\n#### CSV File Format\n```csv\nname,mac\n"asset_name",5c5b53010101\n``` ',
      operationId: 'importOrgAssets',
    },
  })
  .get('/api/v1/orgs/:org_id/assets/:asset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgAssetParams,
    response: { 200: 'Asset' },
    detail: {
      tags: ['Orgs Assets'],
      summary: 'getOrgAsset',
      description: 'Get Org Asset Details',
      operationId: 'getOrgAsset',
    },
  })
  .put('/api/v1/orgs/:org_id/assets/:asset_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgAssetParams,
    body: 'Asset',
    response: { 200: 'Asset' },
    detail: {
      tags: ['Orgs Assets'],
      summary: 'updateOrgAsset',
      description: 'Update Org Asset',
      operationId: 'updateOrgAsset',
    },
  })
  .delete('/api/v1/orgs/:org_id/assets/:asset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgAssetParams,
    response: { 200: ApiModel.deleteOrgAssetResponse200, 201: t.Void() },
    detail: {
      tags: ['Orgs Assets'],
      summary: 'deleteOrgAsset',
      description: 'Delete Org Asset',
      operationId: 'deleteOrgAsset',
    },
  })
  .get('/api/v1/orgs/:org_id/call/events/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countOrgCallEventsParams,
    query: ApiModel.countOrgCallEventsQuery,
    response: { 200: ApiModel.countOrgCallEventsResponse200 },
    detail: {
      tags: ['Orgs Calls'],
      summary: 'countOrgCallEvents',
      description: 'Count Org Call Events',
      operationId: 'countOrgCallEvents',
    },
  })
  .get('/api/v1/orgs/:org_id/call/events/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchOrgCallEventsParams,
    query: ApiModel.searchOrgCallEventsQuery,
    response: { 200: ApiModel.searchOrgCallEventsResponse200 },
    detail: {
      tags: ['Orgs Calls'],
      summary: 'searchOrgCallEvents',
      description: 'Search Org Call Events',
      operationId: 'searchOrgCallEvents',
    },
  })
  .get('/api/v1/orgs/:org_id/cert', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgCertificatesParams,
    response: { 200: ApiModel.getOrgCertificatesResponse200 },
    detail: {
      tags: ['Orgs Cert'],
      summary: 'getOrgCertificates',
      description: 'Get Org Certificates',
      operationId: 'getOrgCertificates',
    },
  })
  .post('/api/v1/orgs/:org_id/cert/regenerate', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.clearOrgCertificatesParams,
    response: { 200: ApiModel.clearOrgCertificatesResponse200 },
    detail: {
      tags: ['Orgs Cert'],
      summary: 'clearOrgCertificates',
      description: 'Clear Org Certificates',
      operationId: 'clearOrgCertificates',
    },
  })
  .post('/api/v1/orgs/:org_id/claim', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.claimOrgLicenseParams,
    body: ApiModel.claimOrgLicenseBody,
    response: { 200: ApiModel.claimOrgLicenseResponse200, 400: t.Void() },
    detail: {
      tags: ['Orgs Claim'],
      summary: 'claimOrgLicense',
      description: 'Claim Org licenses / activation codes',
      operationId: 'claimOrgLicense',
    },
  })
  .get('/api/v1/orgs/:org_id/clients/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countOrgClientsWirelessParams,
    query: ApiModel.countOrgClientsWirelessQuery,
    response: { 200: ApiModel.countOrgClientsWirelessResponse200 },
    detail: {
      tags: ['Orgs Clients'],
      summary: 'countOrgClientsWireless',
      description: 'Count Org Wireless Clients',
      operationId: 'countOrgClientsWireless',
    },
  })
  .get('/api/v1/orgs/:org_id/clients/events/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchOrgClientsEventsParams,
    query: ApiModel.searchOrgClientsEventsQuery,
    response: { 200: ApiModel.searchOrgClientsEventsResponse200 },
    detail: {
      tags: ['Orgs Clients'],
      summary: 'searchOrgClientsEvents',
      description: 'Get Org Clients Events',
      operationId: 'searchOrgClientsEvents',
    },
  })
  .get('/api/v1/orgs/:org_id/clients/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchOrgClientsWirelessParams,
    query: ApiModel.searchOrgClientsWirelessQuery,
    response: { 200: ApiModel.searchOrgClientsWirelessResponse200 },
    detail: {
      tags: ['Orgs Clients'],
      summary: 'searchOrgClientsWireless',
      description: 'Search Org Wireless Clients',
      operationId: 'searchOrgClientsWireless',
    },
  })
  .get('/api/v1/orgs/:org_id/clients/sessions/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countOrgWirelessClientsSessionsParams,
    query: ApiModel.countOrgWirelessClientsSessionsQuery,
    response: { 200: ApiModel.countOrgWirelessClientsSessionsResponse200 },
    detail: {
      tags: ['Orgs Clients'],
      summary: 'getMxEdgeModels',
      description: 'Count Org Wireless Clients Sessions',
      operationId: 'countOrgWirelessClientsSessions',
    },
  })
  .get('/api/v1/orgs/:org_id/clients/sessions/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchOrgClientWirelessSessionsParams,
    query: ApiModel.searchOrgClientWirelessSessionsQuery,
    response: { 200: ApiModel.searchOrgClientWirelessSessionsResponse200 },
    detail: {
      tags: ['Orgs Clients'],
      summary: 'searchOrgClientWirelessSessions',
      description: 'Search Org Wireless Clients Sessions',
      operationId: 'searchOrgClientWirelessSessions',
    },
  })
  .post('/api/v1/orgs/:org_id/clone', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.cloneOrgParams,
    body: ApiModel.cloneOrgBody,
    response: { 200: 'Org' },
    detail: {
      tags: ['Orgs'],
      summary: 'cloneOrg',
      description:
        'Create an Org by cloning from another one. Org Settings, Templates, Wxlan Tags, Wxlan Tunnels, Wxlan Rules, Org Wlans will be copied. Sites and Site Groups will not be copied, and therefore, the copied template will not be applied to any site/sitegroups.',
      operationId: 'cloneOrg',
    },
  })
  .get('/api/v1/orgs/:org_id/crl', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgCrlFileParams,
    response: { 200: ApiModel.getOrgCrlFileResponse200 },
    detail: {
      tags: ['Orgs CRL'],
      summary: 'getOrgCrlFile',
      description: 'Get Org CRL File',
      operationId: 'getOrgCrlFile',
    },
  })
  .post('/api/v1/orgs/:org_id/crl/truncate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.truncateOrgCrlFileParams,
    body: ApiModel.truncateOrgCrlFileBody,
    response: { 200: ApiModel.truncateOrgCrlFileResponse200 },
    detail: {
      tags: ['Orgs Cert'],
      summary: 'truncateOrgCrlFile',
      description:
        'By default, all certs used by recently unclaimed devices within 9 month will be included in CRL. If the list grows too big, you can truncate it',
      operationId: 'truncateOrgCrlFile',
    },
  })
  .get('/api/v1/orgs/:org_id/deviceprofiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgDeviceProfilesParams,
    query: ApiModel.getOrgDeviceProfilesQuery,
    response: { 200: ApiModel.getOrgDeviceProfilesResponse200 },
    detail: {
      tags: ['Orgs Device Profiles'],
      summary: 'getOrgDeviceProfiles',
      description: 'Get Org Device Profiles',
      operationId: 'getOrgDeviceProfiles',
    },
  })
  .post('/api/v1/orgs/:org_id/deviceprofiles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgDeviceProfilesParams,
    body: 'Deviceprofile',
    response: { 200: 'Deviceprofile' },
    detail: {
      tags: ['Orgs Device Profiles'],
      summary: 'createOrgDeviceProfiles',
      description: 'Create Device Profile',
      operationId: 'createOrgDeviceProfiles',
    },
  })
  .get('/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgDeviceProfileParams,
    response: { 200: 'Deviceprofile' },
    detail: {
      tags: ['Orgs Device Profiles'],
      summary: 'getOrgDeviceProfile',
      description: 'Get Org device Profile Details',
      operationId: 'getOrgDeviceProfile',
    },
  })
  .put('/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgDeviceProfileParams,
    body: 'Deviceprofile',
    response: { 200: 'Deviceprofile' },
    detail: {
      tags: ['Orgs Device Profiles'],
      summary: 'updateOrgDeviceProfiles',
      description: 'Update Org Device Profile',
      operationId: 'updateOrgDeviceProfile',
    },
  })
  .delete('/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgDeviceProfileParams,
    response: { 200: ApiModel.deleteOrgDeviceProfileResponse200 },
    detail: {
      tags: ['Orgs Device Profiles'],
      summary: 'deleteOrgDeviceProfile',
      description: 'Delete Org Device Profile',
      operationId: 'deleteOrgDeviceProfile',
    },
  })
  .post('/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id/assign', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.assignOrgDeviceProfileToDevicesParams,
    body: 'ModelObjectMacsArrayString',
    response: { 200: ApiModel.assignOrgDeviceProfileToDevicesResponse200 },
    detail: {
      tags: ['Orgs Device Profiles'],
      summary: 'assignOrgDeviceProfileToDevices',
      description: 'Assign Org Device Profile to Devices',
      operationId: 'assignOrgDeviceProfileToDevices',
    },
  })
  .post(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id/unassign',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.unassignOrgDeviceProfilesFromDevicesParams,
      body: 'ModelObjectMacsArrayString',
      response: { 200: ApiModel.unassignOrgDeviceProfilesFromDevicesResponse200 },
      detail: {
        tags: ['Orgs Device Profiles'],
        summary: 'unassignOrgDeviceProfilesFromDevices',
        description: 'Unassign Org Device Profile from Devices',
        operationId: 'unassignOrgDeviceProfilesFromDevices',
      },
    },
  )
  .get('/api/v1/orgs/:org_id/devices', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgDevicesParams,
    response: { 200: ApiModel.getOrgDevicesResponse200 },
    detail: {
      tags: ['Orgs Devices'],
      summary: 'getOrgDevices',
      description: 'Get Org Devices',
      operationId: 'getOrgDevices',
    },
  })
  .get('/api/v1/orgs/:org_id/devices/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countOrgDevicesParams,
    query: ApiModel.countOrgDevicesQuery,
    response: { 200: ApiModel.countOrgDevicesResponse200 },
    detail: {
      tags: ['Orgs Devices'],
      summary: 'countOrgDevices',
      description: 'Count Org Devices',
      operationId: 'countOrgDevices',
    },
  })
  .get('/api/v1/orgs/:org_id/devices/events/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countOrgDevicesEventsParams,
    query: ApiModel.countOrgDevicesEventsQuery,
    response: { 200: ApiModel.countOrgDevicesEventsResponse200 },
    detail: {
      tags: ['Orgs Devices'],
      summary: 'countOrgDevicesEvents',
      description: 'Count Org Devices Events',
      operationId: 'countOrgDevicesEvents',
    },
  })
  .get('/api/v1/orgs/:org_id/devices/events/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchOrgDevicesEventsParams,
    query: ApiModel.searchOrgDevicesEventsQuery,
    response: { 200: ApiModel.searchOrgDevicesEventsResponse200 },
    detail: {
      tags: ['Orgs Devices'],
      summary: 'searchOrgDevicesEvents',
      description: 'Search Org Devices Events',
      operationId: 'searchOrgDevicesEvents',
    },
  })
  .get('/api/v1/orgs/:org_id/devices/last_config/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countOrgDeviceLastConfigsParams,
    query: ApiModel.countOrgDeviceLastConfigsQuery,
    response: { 200: ApiModel.countOrgDeviceLastConfigsResponse200 },
    detail: {
      tags: ['Orgs Devices'],
      summary: 'countOrgDeviceLastConfigs',
      description:
        'Counts the number of entries in device config history for distinct field with given filters',
      operationId: 'countOrgDeviceLastConfigs',
    },
  })
  .get('/api/v1/orgs/:org_id/devices/last_config/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchOrgDeviceLastConfigsParams,
    query: ApiModel.searchOrgDeviceLastConfigsQuery,
    response: { 200: ApiModel.searchOrgDeviceLastConfigsResponse200 },
    detail: {
      tags: ['Orgs Devices'],
      summary: 'searchOrgDeviceLastConfigs',
      description: 'Search Device Last Configs',
      operationId: 'searchOrgDeviceLastConfigs',
    },
  })
  .get('/api/v1/orgs/:org_id/devices/radio_macs', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgApsMacsParams,
    response: { 200: ApiModel.getOrgApsMacsResponse200 },
    detail: {
      tags: ['Orgs Devices'],
      summary: 'getOrgApsMacs',
      description: 'Get Org AP Device Mac and Radio MACs',
      operationId: 'getOrgApsMacs',
    },
  })
  .get('/api/v1/orgs/:org_id/devices/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchOrgDevicesParams,
    query: ApiModel.searchOrgDevicesQuery,
    response: { 200: ApiModel.searchOrgDevicesResponse200 },
    detail: {
      tags: ['Orgs Devices'],
      summary: 'searchOrgDevices',
      description: 'Search Org Devices',
      operationId: 'searchOrgDevices',
    },
  })
  .get('/api/v1/orgs/:org_id/devices/upgrade', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgMultiSitesDevicesUpgradesParams,
    response: { 200: ApiModel.getOrgMultiSitesDevicesUpgradesResponse200 },
    detail: {
      tags: ['Orgs Devices'],
      summary: 'getOrgMultiSitesDevicesUpgrades',
      description: 'get Site multi devces upgrades',
      operationId: 'getOrgMultiSitesDevicesUpgrades',
    },
  })
  .post('/api/v1/orgs/:org_id/devices/upgrade', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.upgradeOrgMultiSitesDevicesParams,
    body: 'DeviceUpgrade',
    response: { 200: ApiModel.upgradeOrgMultiSitesDevicesResponse200 },
    detail: {
      tags: ['Orgs Devices'],
      summary: 'upgradeOrgMultiSitesDevices',
      description: 'Upgrade Multiple Sites',
      operationId: 'upgradeOrgMultiSitesDevices',
    },
  })
  .get('/api/v1/orgs/:org_id/devices/upgrade/:upgrade_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgMultiSitesUpgradeParams,
    response: { 200: 'OrgDeviceUpgradeResponse' },
    detail: {
      tags: ['Orgs Devices'],
      summary: 'getOrgMultiSitesUpgrade',
      description: 'Get Multi Site Upgrade',
      operationId: 'getOrgMultiSitesUpgrade',
    },
  })
  .get('/api/v1/orgs/:org_id/evpn_topologies', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgEvpnTopologiesParams,
    response: { 200: 'JunosEvpnTopology' },
    detail: {
      tags: ['Orgs Devices EVPN'],
      summary: 'getOrgEvpnTopologies',
      description: 'Get the existing EVPN topology',
      operationId: 'getOrgEvpnTopologies',
    },
  })
  .post('/api/v1/orgs/:org_id/evpn_topologies', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgEvpnTopologyParams,
    body: 'JunosEvpnTopology',
    response: { 200: 'JunosEvpnTopology' },
    detail: {
      tags: ['Orgs Devices EVPN'],
      summary: 'createOrgEvpnTopology',
      description:
        'While all the `evpn_id` / `downlink_ips` can be specifidd by hand, the easiest way is to call the `build_vpn_topology` API, allowing you to examine the diff, and update it yourself. You can also simply call it with `overwrite=true` which will apply the updates for you.\n\n**Notes:**\n1. You can use `core` / `distribution` / `access` to create a CLOS topology\n2. You can also use `core` / `distribution` to form a 2-tier EVPN topology where ESI-Lag is configured distribution to connect to access switches\n3. In a small/medium campus, `collapsed-core` can be used where core switches are the inter-connected to do EVPN\n4. The API uses a few pre-defined parameters and best-practices to generate the configs. It can be customized by using `evpn_options` in Site Setting / Network Template. (e.g. a different subnet for the underlay)\n\n#### Collapsed Core\nIn a small-medium campus, EVPN can also be enabled only at the core switches (up to 4) by assigning all participating switches with `collapsed-core role`. When there are more than 2 switches, a ring-like topology will be formed.\n\n#### ESI-Lag\nIf the access switchess does not have EVPN support, you can take advantage of EVPN by setting up ESI-Lag on distribution switches\n\n#### Leaf / Access / Collapsed-Core\nFor leaf nodes in a EVPN topology, you’d have to configure the IPs for networks that would participate in EVPN. Optionally, VRFs to isolate traffic from one tenant verus another',
      operationId: 'createOrgEvpnTopology',
    },
  })
  .get('/api/v1/orgs/:org_id/evpn_topologies/:evpn_topology_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgEvpnTolopogyParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Orgs Devices EVPN'],
      summary: 'getOrgEvpnTolopogy',
      description: 'Get One EVPN Topology Detail',
      operationId: 'getOrgEvpnTolopogy',
    },
  })
  .put('/api/v1/orgs/:org_id/evpn_topologies/:evpn_topology_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgEvpnTopologyParams,
    body: 'JunosEvpnTopology',
    response: { 200: 'JunosEvpnTopology' },
    detail: {
      tags: ['Orgs Devices EVPN'],
      summary: 'updateOrgEvpnTopology',
      description: 'Update the EVPN Topolgy',
      operationId: 'updateOrgEvpnTopology',
    },
  })
  .delete('/api/v1/orgs/:org_id/evpn_topologies/:evpn_topology_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgEvpnTopologyParams,
    response: { 200: ApiModel.deleteOrgEvpnTopologyResponse200 },
    detail: {
      tags: ['Orgs Devices EVPN'],
      summary: 'deleteOrgEvpnTopology',
      description: 'Delete the Org EVPN Topology',
      operationId: 'deleteOrgEvpnTopology',
    },
  })
  .get('/api/v1/orgs/:org_id/gatewaytemplates', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgGatewayTemplatesParams,
    response: { 200: ApiModel.getOrgGatewayTemplatesResponse200 },
    detail: {
      tags: ['Orgs Gateway Templates'],
      summary: 'getOrgGatewayTemplates',
      description: 'Get Organization Gateway Templates',
      operationId: 'getOrgGatewayTemplates',
    },
  })
  .post('/api/v1/orgs/:org_id/gatewaytemplates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgGatewayTemplateParams,
    body: 'Gatewaytemplate',
    response: { 200: 'Gatewaytemplate' },
    detail: {
      tags: ['Orgs Gateway Templates'],
      summary: 'createOrgGatewayTemplate',
      description: 'Create Org Gateway Template',
      operationId: 'createOrgGatewayTemplate',
    },
  })
  .get('/api/v1/orgs/:org_id/gatewaytemplates/:gatewaytemplate_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgGatewayTemplateParams,
    response: { 200: 'Gatewaytemplate' },
    detail: {
      tags: ['Orgs Gateway Templates'],
      summary: 'getOrgGatewayTemplate',
      description: 'Get Organization Gateway Template details',
      operationId: 'getOrgGatewayTemplate',
    },
  })
  .put('/api/v1/orgs/:org_id/gatewaytemplates/:gatewaytemplate_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgGatewayTemplateParams,
    body: 'Gatewaytemplate',
    response: { 200: 'Gatewaytemplate' },
    detail: {
      tags: ['Orgs Gateway Templates'],
      summary: 'updateOrgGatewayTemplate',
      description: 'Update Organization Gateway Template',
      operationId: 'updateOrgGatewayTemplate',
    },
  })
  .delete('/api/v1/orgs/:org_id/gatewaytemplates/:gatewaytemplate_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgGatewayTemplateParams,
    response: { 200: ApiModel.deleteOrgGatewayTemplateResponse200 },
    detail: {
      tags: ['Orgs Gateway Templates'],
      summary: 'deleteOrgGatewayTemplate',
      description: 'Delete Organization Gateway Template',
      operationId: 'deleteOrgGatewayTemplate',
    },
  })
  .get('/api/v1/orgs/:org_id/guests', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgGuestAuthorizationsParams,
    response: { 200: ApiModel.getOrgGuestAuthorizationsResponse200 },
    detail: {
      tags: ['Orgs Guests'],
      summary: 'getOrgGuestAuthorizations',
      description: 'Get Org Guest Authorizations',
      operationId: 'getOrgGuestAuthorizations',
    },
  })
  .get('/api/v1/orgs/:org_id/guests/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countOrgGuestAuthorizationsParams,
    query: ApiModel.countOrgGuestAuthorizationsQuery,
    response: { 200: ApiModel.countOrgGuestAuthorizationsResponse200 },
    detail: {
      tags: ['Orgs Guests'],
      summary: 'countOrgGuestAuthorizations',
      description: 'Count Org Authorized Guest',
      operationId: 'countOrgGuestAuthorizations',
    },
  })
  .get('/api/v1/orgs/:org_id/guests/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchOrgGuestAuthorizationParams,
    query: ApiModel.searchOrgGuestAuthorizationQuery,
    response: { 200: ApiModel.searchOrgGuestAuthorizationResponse200 },
    detail: {
      tags: ['Orgs Guests'],
      summary: 'searchOrgGuestAuthorization',
      description: 'Search Authorized Guest',
      operationId: 'searchOrgGuestAuthorization',
    },
  })
  .get('/api/v1/orgs/:org_id/guests/:guest_mac', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgGuestAuthorizationParams,
    response: { 200: 'Guest' },
    detail: {
      tags: ['Orgs Guests'],
      summary: 'getOrgGuestAuthorization',
      description: 'Get Guest Authorization',
      operationId: 'getOrgGuestAuthorization',
    },
  })
  .put('/api/v1/orgs/:org_id/guests/:guest_mac', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgGuestAuthorizationParams,
    body: 'Guest',
    response: { 200: 'Guest' },
    detail: {
      tags: ['Orgs Guests'],
      summary: 'updateOrgGuestAuthorization',
      description: 'Update Guest Authorization',
      operationId: 'updateOrgGuestAuthorization',
    },
  })
  .delete('/api/v1/orgs/:org_id/guests/:guest_mac', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgGuestAuthorizationParams,
    response: { 200: ApiModel.deleteOrgGuestAuthorizationResponse200 },
    detail: {
      tags: ['Orgs Guests'],
      summary: 'deleteOrgGuestAuthorization',
      description: 'Delete Guest Authorization',
      operationId: 'deleteOrgGuestAuthorization',
    },
  })
  .get('/api/v1/orgs/:org_id/insights/sites-sle', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgSitesSleParams,
    query: ApiModel.getOrgSitesSleQuery,
    response: { 200: ApiModel.getOrgSitesSleResponse200 },
    detail: {
      tags: ['Orgs SLEs'],
      summary: 'getOrgSitesSle',
      description: 'Get Org Sites SLE',
      operationId: 'getOrgSitesSle',
    },
  })
  .get('/api/v1/orgs/:org_id/insights/:metric', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgSleParams,
    query: ApiModel.getOrgSleQuery,
    response: { 200: ApiModel.getOrgSleResponse200 },
    detail: {
      tags: ['Orgs SLEs'],
      summary: 'getOrgSle',
      description: 'Get Org SLEs (all/worst sites, Mx Edges, ...)',
      operationId: 'getOrgSle',
    },
  })
  .get('/api/v1/orgs/:org_id/inventory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgInventoryParams,
    query: ApiModel.getOrgInventoryQuery,
    response: { 200: ApiModel.getOrgInventoryResponse200 },
    detail: {
      tags: ['Orgs Inventory'],
      summary: 'getOrgInventory',
      description:
        'Get Org Inventory\n\n### VC (Virtual-Chassis) Management\nIdeally VC should be managed as a single device - where - one managed entity where config / monitoring is anchored against (with a stable identify MAC) - all members appears in the inventory\n\nIn our implementation, we strive to achieve that without manual user configurations by \n1. during claim or adoption a VC, we require FPC0 to exist and will use its MAC as identify for the entire chassis\n2. other VC members will be automatically populated when they’re all present\n\nThe perceivable result is \n1. from `/sites/:site_id/stats/devices/:fpc0_mac` API, you’d see the VC where module_stat contains the VC members \n2. from `/orgs/:org_id/inventory?vc=true` API, you’d see all VC members with vc_mac pointing to the FPC0',
      operationId: 'getOrgInventory',
    },
  })
  .put('/api/v1/orgs/:org_id/inventory', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgInventoryAssignmentParams,
    body: ApiModel.updateOrgInventoryAssignmentBody,
    response: { 200: ApiModel.updateOrgInventoryAssignmentResponse200 },
    detail: {
      tags: ['Orgs Inventory'],
      summary: 'updateOrgInventoryAssignment',
      description: 'Update Org Inventory',
      operationId: 'updateOrgInventoryAssignment',
    },
  })
  .post('/api/v1/orgs/:org_id/inventory', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addOrgInventoryParams,
    body: ApiModel.addOrgInventoryBody,
    response: { 200: 'ResponseInventory', 400: ApiModel.addOrgInventoryResponse400 },
    detail: {
      tags: ['Orgs Inventory'],
      summary: 'addOrgInventory',
      description: 'Add Device to Org Inventory',
      operationId: 'addOrgInventory',
    },
  })
  .post('/api/v1/orgs/:org_id/inventory/reevaluate_auto_assignment', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.reevaluateOrgAutoAssignmentParams,
    body: ApiModel.reevaluateOrgAutoAssignmentBody,
    response: { 200: ApiModel.reevaluateOrgAutoAssignmentResponse200 },
    detail: {
      tags: ['Orgs Inventory'],
      summary: 'reevaluateOrgAutoAssignment',
      description: 'Reevaluate Auto Assignment',
      operationId: 'reevaluateOrgAutoAssignment',
    },
  })
  .post('/api/v1/orgs/:org_id/inventory/replace', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceOrgDevicesParams,
    body: ApiModel.replaceOrgDevicesBody,
    response: { 200: ApiModel.replaceOrgDevicesResponse200 },
    detail: {
      tags: ['Orgs Inventory'],
      summary: 'replaceOrgDevices',
      description:
        'It’s a common request we get from the customers. When a AP HW has problem and need a replacement, they would want to copy the existing attributes (Device Config) of this old AP to the new one. It can be done by providing the MAC of a device that’s currently in the inventory but not assigned. The Device replaced will become unassigned.\n\n**Note:** For Gateway devices only like-for-like replacements (can only replace a SRX320 with a SRX320 and not some otehr model) are allowed.',
      operationId: 'replaceOrgDevices',
    },
  })
  .post('/api/v1/orgs/:org_id/invites', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.inviteOrgAdminParams,
    body: 'Admin',
    response: { 200: ApiModel.inviteOrgAdminResponse200 },
    detail: {
      tags: ['Orgs Invites'],
      summary: 'inviteOrgAdmin',
      description:
        'If the request is successful, an email will also be sent to the user with a link to ```https://manage.mist.com/verify/invite?token=:token&expire=1459632743&org=OrgName```',
      operationId: 'inviteOrgAdmin',
    },
  })
  .put('/api/v1/orgs/:org_id/invites/:invite_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgAdminInviteParams,
    body: 'Admin',
    response: { 200: ApiModel.updateOrgAdminInviteResponse200 },
    detail: {
      tags: ['Orgs Invites'],
      summary: 'updateOrgAdminInvite',
      description: 'Update Admin Invite',
      operationId: 'updateOrgAdminInvite',
    },
  })
  .delete('/api/v1/orgs/:org_id/invites/:invite_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.uninviteOrgAdminParams,
    response: { 200: ApiModel.uninviteOrgAdminResponse200 },
    detail: {
      tags: ['Orgs Invites'],
      summary: 'uninviteOrgAdmin',
      description: 'Delete Admin Invite',
      operationId: 'uninviteOrgAdmin',
    },
  })
  .get('/api/v1/orgs/:org_id/jsi/devices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgJsiDevicesParams,
    query: ApiModel.getOrgJsiDevicesQuery,
    response: { 200: ApiModel.getOrgJsiDevicesResponse200 },
    detail: {
      tags: ['Orgs JSI'],
      summary: 'getOrgJsiDevices',
      description: 'Get all devices that connected to JSI',
      operationId: 'getOrgJsiDevices',
    },
  })
  .get('/api/v1/orgs/:org_id/jsi/devices/outbound_ssh_cmd', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.adoptOrgJsiDeviceParams,
    response: { 200: ApiModel.adoptOrgJsiDeviceResponse200 },
    detail: {
      tags: ['Orgs JSI'],
      summary: 'adoptOrgJsiDevice',
      description: 'Adopt JSI devices\n',
      operationId: 'adoptOrgJsiDevice',
    },
  })
  .post('/api/v1/orgs/:org_id/jsi/devices/:device_mac/shell', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgJsiDeviceShellSessionParams,
    response: { 200: ApiModel.createOrgJsiDeviceShellSessionResponse200 },
    detail: {
      tags: ['Orgs JSI'],
      summary: 'createOrgJsiDeviceShellSession',
      description: 'Create Shell Session',
      operationId: 'createOrgJsiDeviceShellSession',
    },
  })
  .post('/api/v1/orgs/:org_id/jsi/devices/:device_mac/upgrade', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.upgradeOrgJsiDeviceParams,
    body: ApiModel.upgradeOrgJsiDeviceBody,
    response: { 200: ApiModel.upgradeOrgJsiDeviceResponse200 },
    detail: {
      tags: ['Orgs JSI'],
      summary: 'upgradeOrgJsiDevice',
      description: 'Upgrade',
      operationId: 'upgradeOrgJsiDevice',
    },
  })
  .get('/api/v1/orgs/:org_id/jsi/inventory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgJsiPastPurchasesParams,
    query: ApiModel.getOrgJsiPastPurchasesQuery,
    response: {
      200: ApiModel.getOrgJsiPastPurchasesResponse200,
      400: ApiModel.getOrgJsiPastPurchasesResponse400,
    },
    detail: {
      tags: ['Orgs JSI'],
      summary: 'getOrgJsiPastPurchases',
      description: 'This gets all devices purchased from the accounts associated with the Org',
      operationId: 'getOrgJsiPastPurchases',
    },
  })
  .get('/api/v1/orgs/:org_id/junos/register_cmd', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgJunosDevicesRegistrationCommandsParams,
    response: { 200: ApiModel.getOrgJunosDevicesRegistrationCommandsResponse200 },
    detail: {
      tags: ['Orgs Devices'],
      summary: 'getOrgJunosDevicesRegistrationCommands',
      description: 'Junos devices running mist agents can be managed/adopted by Mist.',
      operationId: 'getOrgJunosDevicesRegistrationCommands',
    },
  })
  .get('/api/v1/orgs/:org_id/licenses', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgLicencesSummaryParams,
    response: { 200: 'License' },
    detail: {
      tags: ['Orgs Licenses'],
      summary: 'getOrgLicencesSummary',
      description: 'Get the list of licenses',
      operationId: 'getOrgLicencesSummary',
    },
  })
  .put('/api/v1/orgs/:org_id/licenses', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.moveOrDeleteOrgLicenseToAnotherOrgParams,
    body: ApiModel.moveOrDeleteOrgLicenseToAnotherOrgBody,
    response: { 200: ApiModel.moveOrDeleteOrgLicenseToAnotherOrgResponse200 },
    detail: {
      tags: ['Orgs Licenses'],
      summary: 'moveOrDeleteOrgLicenseToAnotherOrg',
      description:
        'Move, Undo Move or Delete Org License to Another Org\nIf the admin has admin privilege against the `org_id` and `dst_org_id`, he can move some of the licenses to another Org. Given that: \n1. the specified license is currently active \n2. there’s enough licenses left in the specified license (by subscription_id) \n3. there will still be enough entitled licenses for the type of license after the amendment',
      operationId: 'moveOrDeleteOrgLicenseToAnotherOrg',
    },
  })
  .get('/api/v1/orgs/:org_id/licenses/usages', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgLicencesBySiteParams,
    response: { 200: ApiModel.getOrgLicencesBySiteResponse200 },
    detail: {
      tags: ['Orgs Licenses'],
      summary: 'getOrgLicencesBySite',
      description:
        'Get Licenses Usage by Sites\nThis shows license usage (i.e. needed) based on the features enabled for the site.',
      operationId: 'getOrgLicencesBySite',
    },
  })
  .get('/api/v1/orgs/:org_id/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgLogsParams,
    query: ApiModel.getOrgLogsQuery,
    response: { 200: ApiModel.getOrgLogsResponse200 },
    detail: {
      tags: ['Orgs Logs'],
      summary: 'getOrgLogs',
      description: 'Get a list of change logs for the current Org',
      operationId: 'getOrgLogs',
    },
  })
  .get('/api/v1/orgs/:org_id/logs/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countOrgLogsByDistinctAttributesParams,
    query: ApiModel.countOrgLogsByDistinctAttributesQuery,
    response: { 200: ApiModel.countOrgLogsByDistinctAttributesResponse200 },
    detail: {
      tags: ['Orgs Logs'],
      summary: 'countOrgLogsByDistinctAttributes',
      description: 'Count by Distinct Attributes of Audit Logs',
      operationId: 'countOrgLogsByDistinctAttributes',
    },
  })
  .post('/api/v1/orgs/:org_id/maps/import', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.importOrgMapsParams,
    body: ApiModel.importOrgMapsBody,
    response: { 200: ApiModel.importOrgMapsResponse200 },
    detail: {
      tags: ['Orgs Maps'],
      summary: 'importOrgMaps',
      description:
        'Import data from files is a multipart POST which has an file, an optional json, and an optional csv, to create floorplan, assign matching inventory to specific site, place ap if name or mac matches\n\n# CSV File Format\n```csv\nVendor AP name,Mist AP Mac\nUS Office AP-2 - 5c:5b:35:00:00:02,5c5b35000002\n``` ',
      operationId: 'importOrgMaps',
    },
  })
  .get('/api/v1/orgs/:org_id/mxclusters', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgMxEdgeClustersParams,
    response: { 200: ApiModel.getOrgMxEdgeClustersResponse200 },
    detail: {
      tags: ['Orgs MxClusters'],
      summary: 'getOrgMxEdgeClusters',
      description: 'Get MxEdge Clusters',
      operationId: 'getOrgMxEdgeClusters',
    },
  })
  .post('/api/v1/orgs/:org_id/mxclusters', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgMxEdgeClusterParams,
    body: 'Mxcluster',
    response: { 200: 'Mxcluster' },
    detail: {
      tags: ['Orgs MxClusters'],
      summary: 'createOrgMxEdgeCluster',
      description: 'Create MxCluster',
      operationId: 'createOrgMxEdgeCluster',
    },
  })
  .get('/api/v1/orgs/:org_id/mxclusters/:mxcluster_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgMxEdgeClusterParams,
    response: { 200: 'Mxcluster' },
    detail: {
      tags: ['Orgs MxClusters'],
      summary: 'getOrgMxEdgeCluster',
      description: 'Get Org MxEdge Cluster Details',
      operationId: 'getOrgMxEdgeCluster',
    },
  })
  .put('/api/v1/orgs/:org_id/mxclusters/:mxcluster_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgMxEdgeClusterParams,
    body: 'Mxcluster',
    response: { 200: 'Mxcluster' },
    detail: {
      tags: ['Orgs MxClusters'],
      summary: 'updateOrgMxEdgeCluster',
      description: 'Update Org MxEdge Cluster',
      operationId: 'updateOrgMxEdgeCluster',
    },
  })
  .delete('/api/v1/orgs/:org_id/mxclusters/:mxcluster_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgMxEdgeClusterParams,
    response: { 200: ApiModel.deleteOrgMxEdgeClusterResponse200 },
    detail: {
      tags: ['Orgs MxClusters'],
      summary: 'deleteOrgMxEdgeCluster',
      description: 'Delete Org MXEdge Cluster',
      operationId: 'deleteOrgMxEdgeCluster',
    },
  })
  .get('/api/v1/orgs/:org_id/mxedges', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgMxEdgesParams,
    query: ApiModel.getOrgMxEdgesQuery,
    response: { 200: ApiModel.getOrgMxEdgesResponse200 },
    detail: {
      tags: ['Orgs MxEdges'],
      summary: 'getOrgMxEdges',
      description: 'Get Org MxEdges',
      operationId: 'getOrgMxEdges',
    },
  })
  .post('/api/v1/orgs/:org_id/mxedges', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgMxEdgeParams,
    body: 'Mxedge',
    response: { 200: 'Mxedge' },
    detail: {
      tags: ['Orgs MxEdges'],
      summary: 'createOrgMxEdge',
      description: 'Create MxEdge',
      operationId: 'createOrgMxEdge',
    },
  })
  .post('/api/v1/orgs/:org_id/mxedges/assign', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.assignOrgMxEdgeToSiteParams,
    body: ApiModel.assignOrgMxEdgeToSiteBody,
    response: { 200: ApiModel.assignOrgMxEdgeToSiteResponse200 },
    detail: {
      tags: ['Orgs MxEdges'],
      summary: 'assignOrgMxEdgeToSite',
      description: 'Assign Org MxEdge to Site',
      operationId: 'assignOrgMxEdgeToSite',
    },
  })
  .post('/api/v1/orgs/:org_id/mxedges/claim', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.claimOrgMxEdgeParams,
    body: ApiModel.claimOrgMxEdgeBody,
    response: { 200: ApiModel.claimOrgMxEdgeResponse200 },
    detail: {
      tags: ['Orgs MxEdges'],
      summary: 'claimOrgMxEdge',
      description:
        'For a Mist Edge in default state, it will show a random claim code like `135-546-673` which you can “claim” it into your Org',
      operationId: 'claimOrgMxEdge',
    },
  })
  .post('/api/v1/orgs/:org_id/mxedges/unassign', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unassignOrgMxEdgeFromSiteParams,
    body: ApiModel.unassignOrgMxEdgeFromSiteBody,
    response: { 200: ApiModel.unassignOrgMxEdgeFromSiteResponse200 },
    detail: {
      tags: ['Orgs MxEdges'],
      summary: 'unassignOrgMxEdgeFromSite',
      description: 'Unassign Org MxEdge from Site',
      operationId: 'unassignOrgMxEdgeFromSite',
    },
  })
  .get('/api/v1/orgs/:org_id/mxedges/upgrade', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgMxEdgeUpgradesParams,
    response: { 200: ApiModel.getOrgMxEdgeUpgradesResponse200 },
    detail: {
      tags: ['Orgs MxEdges'],
      summary: 'getOrgMxEdgeUpgrades',
      description: 'Get Mist Edge Upgrades',
      operationId: 'getOrgMxEdgeUpgrades',
    },
  })
  .post('/api/v1/orgs/:org_id/mxedges/upgrade', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.upgradeOrgMxEdgesParams,
    body: ApiModel.upgradeOrgMxEdgesBody,
    response: { 200: ApiModel.upgradeOrgMxEdgesResponse200 },
    detail: {
      tags: ['Orgs MxEdges'],
      summary: 'upgradeOrgMxEdges',
      description: 'Upgrade Mist Edges',
      operationId: 'upgradeOrgMxEdges',
    },
  })
  .get('/api/v1/orgs/:org_id/mxedges/upgrade/:upgrade_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgMxEdgeUpgradeParams,
    response: { 200: 'MxedgeUpgradeResponse' },
    detail: {
      tags: ['Orgs MxEdges'],
      summary: 'getOrgMxEdgeUpgrade',
      description: 'Get Mist Edge Upgrade',
      operationId: 'getOrgMxEdgeUpgrade',
    },
  })
  .get('/api/v1/orgs/:org_id/mxedges/version', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgMxEdgeUpgradeInfoParams,
    query: ApiModel.getOrgMxEdgeUpgradeInfoQuery,
    response: { 200: ApiModel.getOrgMxEdgeUpgradeInfoResponse200 },
    detail: {
      tags: ['Orgs MxEdges'],
      summary: 'getOrgMxEdgeUpgradeInfo',
      description: 'Get Mist Edge Upgrade Information',
      operationId: 'getOrgMxEdgeUpgradeInfo',
    },
  })
  .get('/api/v1/orgs/:org_id/mxedges/:mxedge_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgMxEdgeParams,
    response: { 200: 'Mxedge' },
    detail: {
      tags: ['Orgs MxEdges'],
      summary: 'getOrgMxEdge',
      description: 'Get Org MxEdge details',
      operationId: 'getOrgMxEdge',
    },
  })
  .put('/api/v1/orgs/:org_id/mxedges/:mxedge_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgMxEdgeParams,
    body: 'Mxedge',
    response: { 200: 'Mxedge' },
    detail: {
      tags: ['Orgs MxEdges'],
      summary: 'updateOrgMxEdge',
      description: 'Update Org MxEdge',
      operationId: 'updateOrgMxEdge',
    },
  })
  .delete('/api/v1/orgs/:org_id/mxedges/:mxedge_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgMxEdgeParams,
    response: { 200: ApiModel.deleteOrgMxEdgeResponse200 },
    detail: {
      tags: ['Orgs MxEdges'],
      summary: 'deleteOrgMxEdge',
      description: 'Delete Org MxEdge',
      operationId: 'deleteOrgMxEdge',
    },
  })
  .post('/api/v1/orgs/:org_id/mxedges/:mxedge_id/restart', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.restartOrgMxEdgeParams,
    response: { 200: ApiModel.restartOrgMxEdgeResponse200 },
    detail: {
      tags: ['Orgs MxEdges'],
      summary: 'restartOrgMxEdge',
      description:
        'In the case where a Mist Edge is replaced, you would need to unregister it. Which disconnects the currently the connected Mist Edge and allow another to register.',
      operationId: 'restartOrgMxEdge',
    },
  })
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/services/tunterm/bounce_port',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.bounceOrgMxEdgeDataPortsParams,
      body: ApiModel.bounceOrgMxEdgeDataPortsBody,
      response: { 200: ApiModel.bounceOrgMxEdgeDataPortsResponse200 },
      detail: {
        tags: ['Orgs MxEdges'],
        summary: 'bounceOrgMxEdgeDataPorts',
        description: 'Bounce TunTerm Data Ports',
        operationId: 'bounceOrgMxEdgeDataPorts',
      },
    },
  )
  .post('/api/v1/orgs/:org_id/mxedges/:mxedge_id/services/:name/:action', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.controlOrgMxEdgeServicesParams,
    response: { 200: ApiModel.controlOrgMxEdgeServicesResponse200 },
    detail: {
      tags: ['Orgs MxEdges'],
      summary: 'controlOrgMxEdgeServices',
      description: 'Control Services on a Mist Edge',
      operationId: 'controlOrgMxEdgeServices',
    },
  })
  .post('/api/v1/orgs/:org_id/mxedges/:mxedge_id/support', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.uploadOrgMxEdgeSupportFilesParams,
    response: { 200: ApiModel.uploadOrgMxEdgeSupportFilesResponse200 },
    detail: {
      tags: ['Orgs MxEdges'],
      summary: 'uploadOrgMxEdgeSupportFiles',
      description: 'Support / Upload Mist Edge support files',
      operationId: 'uploadOrgMxEdgeSupportFiles',
    },
  })
  .post('/api/v1/orgs/:org_id/mxedges/:mxedge_id/unregister', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unregisterOrgMxEdgeParams,
    response: { 200: ApiModel.unregisterOrgMxEdgeResponse200 },
    detail: {
      tags: ['Orgs MxEdges'],
      summary: 'unregisterOrgMxEdge',
      description:
        'In the case where a Mist Edge is replaced, you would need to unregister it. Which disconnects the currently the connected Mist Edge and allow another to register.',
      operationId: 'unregisterOrgMxEdge',
    },
  })
  .post('/api/v1/orgs/:org_id/mxedges/:mxedge_id/upgrade', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.upgradeOrgMxEdgeParams,
    body: ApiModel.upgradeOrgMxEdgeBody,
    response: { 200: ApiModel.upgradeOrgMxEdgeResponse200 },
    detail: {
      tags: ['Orgs MxEdges'],
      summary: 'upgradeOrgMxEdge',
      description: 'Upgrade MxEdge',
      operationId: 'upgradeOrgMxEdge',
    },
  })
  .get('/api/v1/orgs/:org_id/mxtunnels', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgMxTunnelsParams,
    response: { 200: ApiModel.getOrgMxTunnelsResponse200 },
    detail: {
      tags: ['Orgs MxTunnels'],
      summary: 'getOrgMxTunnels',
      description: 'Get Org MxTiunnels',
      operationId: 'getOrgMxTunnels',
    },
  })
  .post('/api/v1/orgs/:org_id/mxtunnels', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgMxTunnelParams,
    body: 'Mxtunnel',
    response: { 200: 'Mxtunnel' },
    detail: {
      tags: ['Orgs MxTunnels'],
      summary: 'createOrgMxTunnel',
      description: 'Create MxTunnel',
      operationId: 'createOrgMxTunnel',
    },
  })
  .get('/api/v1/orgs/:org_id/mxtunnels/:mxtunnel_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgMxTunnelParams,
    response: { 200: 'Mxtunnel' },
    detail: {
      tags: ['Orgs MxTunnels'],
      summary: 'getOrgMxTunnel',
      description: 'Get Org MxTunnel Details',
      operationId: 'getOrgMxTunnel',
    },
  })
  .put('/api/v1/orgs/:org_id/mxtunnels/:mxtunnel_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgMxTunnelParams,
    body: 'Mxtunnel',
    response: { 200: 'Mxtunnel' },
    detail: {
      tags: ['Orgs MxTunnels'],
      summary: 'updateOrgMxTunnel',
      description: 'Update Org MxTunnel',
      operationId: 'updateOrgMxTunnel',
    },
  })
  .delete('/api/v1/orgs/:org_id/mxtunnels/:mxtunnel_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgMxTunnelParams,
    response: { 200: ApiModel.deleteOrgMxTunnelResponse200 },
    detail: {
      tags: ['Orgs MxTunnels'],
      summary: 'deleteOrgMxTunnel',
      description: 'Delete Org MxTunnel',
      operationId: 'deleteOrgMxTunnel',
    },
  })
  .get('/api/v1/orgs/:org_id/nacrules', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgNacRulesParams,
    response: { 200: ApiModel.getOrgNacRulesResponse200 },
    detail: {
      tags: ['Orgs NAC'],
      summary: 'getOrgNacRules',
      description: 'get Org NAC Rules',
      operationId: 'getOrgNacRules',
    },
  })
  .post('/api/v1/orgs/:org_id/nacrules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgNacRuleParams,
    body: 'NacRule',
    response: { 200: 'NacRule' },
    detail: {
      tags: ['Orgs NAC'],
      summary: 'createOrgNacRule',
      description: 'create Org NAC Rule',
      operationId: 'createOrgNacRule',
    },
  })
  .get('/api/v1/orgs/:org_id/nacrules/:nacrule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgNacRuleParams,
    response: { 200: 'NacRule' },
    detail: {
      tags: ['Orgs NAC'],
      summary: 'getOrgNacRule',
      description: 'Get Org NAC Rule',
      operationId: 'getOrgNacRule',
    },
  })
  .put('/api/v1/orgs/:org_id/nacrules/:nacrule_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgNacRuleParams,
    body: 'NacRule',
    response: { 200: 'NacRule' },
    detail: {
      tags: ['Orgs NAC'],
      summary: 'updateOrgNacRule',
      description: 'Update Org NAC Rule',
      operationId: 'updateOrgNacRule',
    },
  })
  .delete('/api/v1/orgs/:org_id/nacrules/:nacrule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgNacRuleParams,
    response: { 200: ApiModel.deleteOrgNacRuleResponse200 },
    detail: {
      tags: ['Orgs NAC'],
      summary: 'deleteOrgNacRule',
      description: 'Delete Org NAC Rule',
      operationId: 'deleteOrgNacRule',
    },
  })
  .get('/api/v1/orgs/:org_id/nactags', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgNacTagsParams,
    response: { 200: ApiModel.getOrgNacTagsResponse200 },
    detail: {
      tags: ['Orgs NAC'],
      summary: 'getOrgNacTags',
      description: 'Get Org NAC Tags',
      operationId: 'getOrgNacTags',
    },
  })
  .post('/api/v1/orgs/:org_id/nactags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgNacTagParams,
    body: 'NacTag',
    response: { 200: 'NacTag' },
    detail: {
      tags: ['Orgs NAC'],
      summary: 'createOrgNacTag',
      description: 'Create Org NAC Tag',
      operationId: 'createOrgNacTag',
    },
  })
  .get('/api/v1/orgs/:org_id/nactags/:nactag_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgNacTagParams,
    response: { 200: 'NacTag' },
    detail: {
      tags: ['Orgs NAC'],
      summary: 'getOrgNacTag',
      description: 'Get Org NAC Tag',
      operationId: 'getOrgNacTag',
    },
  })
  .put('/api/v1/orgs/:org_id/nactags/:nactag_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgNacTagParams,
    body: 'NacTag',
    response: { 200: 'NacTag' },
    detail: {
      tags: ['Orgs NAC'],
      summary: 'updateOrgNacTag',
      description: 'Update Org NAC Tag ',
      operationId: 'updateOrgNacTag',
    },
  })
  .delete('/api/v1/orgs/:org_id/nactags/:nactag_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteOrgNacTagParams,
    response: { 200: ApiModel.DeleteOrgNacTagResponse200 },
    detail: {
      tags: ['Orgs NAC'],
      summary: 'DeleteOrgNacTag',
      description: 'Delete Org NAC Tag',
      operationId: 'DeleteOrgNacTag',
    },
  })
  .get('/api/v1/orgs/:org_id/networks', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgNetworksParams,
    response: { 200: ApiModel.getOrgNetworksResponse200 },
    detail: {
      tags: ['Orgs Networks'],
      summary: 'getOrgNetworks',
      description: 'Get Organization Networks',
      operationId: 'getOrgNetworks',
    },
  })
  .post('/api/v1/orgs/:org_id/networks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgNetworkParams,
    body: 'Network',
    response: { 200: 'Network' },
    detail: {
      tags: ['Orgs Networks'],
      summary: 'createOrgNetwork',
      description: 'Create Organization Network',
      operationId: 'createOrgNetwork',
    },
  })
  .get('/api/v1/orgs/:org_id/networks/:network_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgNetworkParams,
    response: { 200: 'Network' },
    detail: {
      tags: ['Orgs Gateway Templates'],
      summary: 'getOrgNetwork',
      description: 'Get Organization Network Details',
      operationId: 'getOrgNetwork',
    },
  })
  .put('/api/v1/orgs/:org_id/networks/:network_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgNetworkParams,
    body: 'Network',
    response: { 200: 'Network' },
    detail: {
      tags: ['Orgs Networks'],
      summary: 'updateOrgNetwork',
      description: 'Update Organization Network',
      operationId: 'updateOrgNetwork',
    },
  })
  .delete('/api/v1/orgs/:org_id/networks/:network_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgNetworkParams,
    response: { 200: ApiModel.deleteOrgNetworkResponse200 },
    detail: {
      tags: ['Orgs Networks'],
      summary: 'deleteOrgNetwork',
      description: 'Delete Organization Network',
      operationId: 'deleteOrgNetwork',
    },
  })
  .get('/api/v1/orgs/:org_id/networktemplates', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgNetworkTemplatesParams,
    response: { 200: ApiModel.getOrgNetworkTemplatesResponse200 },
    detail: {
      tags: ['Orgs Network Templates'],
      summary: 'getOrgNetworkTemplates',
      description: 'Get Org Network Templates',
      operationId: 'getOrgNetworkTemplates',
    },
  })
  .post('/api/v1/orgs/:org_id/networktemplates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgNetworkTemplateParams,
    body: 'Networktemplate',
    response: { 200: 'Networktemplate' },
    detail: {
      tags: ['Orgs Network Templates'],
      summary: 'createOrgNetworkTemplate',
      description: 'Update Org Network Templates',
      operationId: 'createOrgNetworkTemplate',
    },
  })
  .get('/api/v1/orgs/:org_id/networktemplates/:networktemplate_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgNetworkTemplateParams,
    response: { 200: 'Networktemplate' },
    detail: {
      tags: ['Orgs Network Templates'],
      summary: 'getOrgNetworkTemplate',
      description: 'Get Org Network Templates Details',
      operationId: 'getOrgNetworkTemplate',
    },
  })
  .put('/api/v1/orgs/:org_id/networktemplates/:networktemplate_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgNetworkTemplatesParams,
    body: 'Networktemplate',
    response: { 200: 'Networktemplate' },
    detail: {
      tags: ['Orgs Network Templates'],
      summary: 'updateOrgNetworkTemplates',
      description: 'Update Org Network Template',
      operationId: 'updateOrgNetworkTemplates',
    },
  })
  .delete('/api/v1/orgs/:org_id/networktemplates/:networktemplate_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgNetworkTemplateParams,
    response: { 200: ApiModel.deleteOrgNetworkTemplateResponse200 },
    detail: {
      tags: ['Orgs Network Templates'],
      summary: 'deleteOrgNetworkTemplate',
      description: 'Delete Org Network Template',
      operationId: 'deleteOrgNetworkTemplate',
    },
  })
  .get('/api/v1/orgs/:org_id/ocdevices/outbound_ssh_cmd', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgJuniperDevicesCommandParams,
    query: ApiModel.getOrgJuniperDevicesCommandQuery,
    response: { 200: ApiModel.getOrgJuniperDevicesCommandResponse200 },
    detail: {
      tags: ['Orgs Devices'],
      summary: 'getOrgJuniperDevicesCommand',
      description:
        'Get Org Juniper Devices command\n\nJuniper devices can be managed/adopted by Mist. Currently outbound-ssh + netconf is used.\nA few lines of CLI commands are generated per-Org, allowing the Juniper devices to phone home to Mist.',
      operationId: 'getOrgJuniperDevicesCommand',
    },
  })
  .get('/api/v1/orgs/:org_id/otherdevices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgOtherDevicesParams,
    query: ApiModel.getOrgOtherDevicesQuery,
    response: { 200: ApiModel.getOrgOtherDevicesResponse200 },
    detail: {
      tags: ['Orgs Devices Others'],
      summary: 'getOrgOtherDevices',
      description: 'Get Org other devices (3rd party devices)',
      operationId: 'getOrgOtherDevices',
    },
  })
  .put('/api/v1/orgs/:org_id/otherdevices', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgOtherDevicesParams,
    body: ApiModel.updateOrgOtherDevicesBody,
    response: { 200: ApiModel.updateOrgOtherDevicesResponse200 },
    detail: {
      tags: ['Orgs Devices Others'],
      summary: 'updateOrgOtherDevices',
      description:
        'If the Site / Device cannot be identified, a manual association can be made. Either a site_id or a device_mac needs to be provided.',
      operationId: 'updateOrgOtherDevices',
    },
  })
  .get('/api/v1/orgs/:org_id/otherdevices/:device_mac', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgOtherDeviceParams,
    response: { 200: 'DeviceOther' },
    detail: {
      tags: ['Orgs Devices Others'],
      summary: 'getOrgOtherDevice',
      description: 'Get Org other device (3rd party device)',
      operationId: 'getOrgOtherDevice',
    },
  })
  .put('/api/v1/orgs/:org_id/otherdevices/:device_mac', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgOtherDeviceParams,
    body: ApiModel.updateOrgOtherDeviceBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Orgs Devices Others'],
      summary: 'updateOrgOtherDevice',
      description: 'If the Site / Device cannot be identified, a manual association can be made',
      operationId: 'updateOrgOtherDevice',
    },
  })
  .delete('/api/v1/orgs/:org_id/otherdevices/:device_mac', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgOtherDeviceParams,
    response: { 200: ApiModel.deleteOrgOtherDeviceResponse200 },
    detail: {
      tags: ['Orgs Devices Others'],
      summary: 'deleteOrgOtherDevice',
      description: 'Delete OtherDevice',
      operationId: 'deleteOrgOtherDevice',
    },
  })
  .get('/api/v1/orgs/:org_id/pma/dashboards', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgPmaDashboardsParams,
    response: { 200: ApiModel.getOrgPmaDashboardsResponse200 },
    detail: {
      tags: ['Orgs Premium Analytics'],
      summary: 'getOrgPmaDashboards',
      description: 'This all the premium analytics dashboards for this Org',
      operationId: 'getOrgPmaDashboards',
    },
  })
  .get('/api/v1/orgs/:org_id/pskportals', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgPskPortalsParams,
    response: { 200: ApiModel.getOrgPskPortalsResponse200 },
    detail: {
      tags: ['Orgs Psk Portals'],
      summary: 'getOrgPskPortals',
      description:
        'get Org Psk Portals\n\nPSK Self-Service Portals are for \n1. **WIFI users** who want to connect to a WLAN with personal PSK, they’re told to connect to a URL\nwhere they can login (likely through company’s SSO) and get the WIFI Name / Passphrase - required input fields name, email so we can generate PSK \n2. **PSK Admins** (they don’t have access to normal Network Admin Portal)',
      operationId: 'getOrgPskPortals',
    },
  })
  .post('/api/v1/orgs/:org_id/pskportals', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgPskPortalParams,
    body: 'PskPortal',
    response: { 200: 'PskPortal' },
    detail: {
      tags: ['Orgs Psk Portals'],
      summary: 'createOrgPskPortal',
      description: 'Create Org Psk Portal',
      operationId: 'createOrgPskPortal',
    },
  })
  .get('/api/v1/orgs/:org_id/pskportals/:pskportal_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgPskPortalParams,
    response: { 200: 'PskPortal' },
    detail: {
      tags: ['Orgs Psk Portals'],
      summary: 'getOrgPskPortal',
      description: 'get Org Psk Portal Details',
      operationId: 'getOrgPskPortal',
    },
  })
  .put('/api/v1/orgs/:org_id/pskportals/:pskportal_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgPskPortalParams,
    body: 'PskPortal',
    response: { 200: 'PskPortal' },
    detail: {
      tags: ['Orgs Psk Portals'],
      summary: 'updateOrgPskPortal',
      description: 'update Org Psk Portal',
      operationId: 'updateOrgPskPortal',
    },
  })
  .delete('/api/v1/orgs/:org_id/pskportals/:pskportal_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgPskPortalParams,
    response: { 200: ApiModel.deleteOrgPskPortalResponse200 },
    detail: {
      tags: ['Orgs Psk Portals'],
      summary: 'deleteOrgPskPortal',
      description: 'Delete Org Psk Portal',
      operationId: 'deleteOrgPskPortal',
    },
  })
  .get('/api/v1/orgs/:org_id/psks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgPsksParams,
    query: ApiModel.getOrgPsksQuery,
    response: { 200: ApiModel.getOrgPsksResponse200 },
    detail: {
      tags: ['Orgs Psks'],
      summary: 'getOrgPsks',
      description: 'Get Org Psks',
      operationId: 'getOrgPsks',
    },
  })
  .put('/api/v1/orgs/:org_id/psks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgMultiPsksParams,
    body: ApiModel.updateOrgMultiPsksBody,
    response: { 200: ApiModel.updateOrgMultiPsksResponse200 },
    detail: {
      tags: ['Orgs Psks'],
      summary: 'updateOrgMultiPsks',
      description: 'Update multi PSKs',
      operationId: 'updateOrgMultiPsks',
    },
  })
  .post('/api/v1/orgs/:org_id/psks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgPskParams,
    query: ApiModel.createOrgPskQuery,
    body: 'Psk',
    response: { 200: 'Psk' },
    detail: {
      tags: ['Orgs Psks'],
      summary: 'createOrgPsk',
      description: 'Create Org PSK',
      operationId: 'createOrgPsk',
    },
  })
  .post('/api/v1/orgs/:org_id/psks/import', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.importOrgPsksParams,
    body: ApiModel.importOrgPsksBody,
    response: { 200: ApiModel.importOrgPsksResponse200 },
    detail: {
      tags: ['Orgs Psks'],
      summary: 'importOrgPsks',
      description:
        'Import PSK from CSV file or JSON\n\n## CSV File Format\n```\nPSK Import CSV File Format:\nname,ssid,passphrase,usage,vlan_id,mac,max_usage,role,expire_time,notify_expiry,expiry_notification_time,notify_on_create_or_edit,email\nCommon,warehouse,foryoureyesonly,single,35,a31425f31278,0,student,1618594236\nJustin,reception,visible,multi,1002,200,teacher,1618594236\nCommon2,ssid,1245678-xx,single,35,a31425f31278,0,student,1618594236,true,7,true,admin@test.com\n```',
      operationId: 'importOrgPsks',
    },
  })
  .get('/api/v1/orgs/:org_id/psks/:psk_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgPskParams,
    response: { 200: 'Psk' },
    detail: {
      tags: ['Orgs Psks'],
      summary: 'getOrgPsk',
      description: 'Get Org PSK Details',
      operationId: 'getOrgPsk',
    },
  })
  .put('/api/v1/orgs/:org_id/psks/:psk_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgPskParams,
    body: 'Psk',
    response: { 200: 'Psk' },
    detail: {
      tags: ['Orgs Psks'],
      summary: 'updateOrgPsk',
      description: 'Update Org PSK ',
      operationId: 'updateOrgPsk',
    },
  })
  .delete('/api/v1/orgs/:org_id/psks/:psk_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgPskParams,
    response: { 200: ApiModel.deleteOrgPskResponse200 },
    detail: {
      tags: ['Orgs Psks'],
      summary: 'deleteOrgPsk',
      description: 'Delete Org PSK',
      operationId: 'deleteOrgPsk',
    },
  })
  .post('/api/v1/orgs/:org_id/psks/:psk_id/delete_old_passphrase', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgPskOldPassphraseParams,
    body: ApiModel.deleteOrgPskOldPassphraseBody,
    response: { 200: 'Psk' },
    detail: {
      tags: ['Orgs Psks'],
      summary: 'deleteOrgPskOldPassphrase',
      description:
        'Delete `old_passphrase` from PSK. \nIf successful, response is same as GET, returns the PSK with `old_passphrase` removed.',
      operationId: 'deleteOrgPskOldPassphrase',
    },
  })
  .get('/api/v1/orgs/:org_id/rftemplates', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgRfTemplatesParams,
    response: { 200: ApiModel.getOrgRfTemplatesResponse200 },
    detail: {
      tags: ['Orgs RF Templates'],
      summary: 'getOrgRfTemplates',
      description: 'Get Org RF Template',
      operationId: 'getOrgRfTemplates',
    },
  })
  .post('/api/v1/orgs/:org_id/rftemplates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgRfTemplateParams,
    body: 'Rftemplate',
    response: { 200: 'Rftemplate' },
    detail: {
      tags: ['Orgs RF Templates'],
      summary: 'createOrgRfTemplate',
      description: 'Create Org RF Template',
      operationId: 'createOrgRfTemplate',
    },
  })
  .get('/api/v1/orgs/:org_id/rftemplates/:rftemplate_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgRfTemplateParams,
    response: { 200: 'Rftemplate' },
    detail: {
      tags: ['Orgs RF Templates'],
      summary: 'getOrgRfTemplate',
      description: 'Get Org RF Template Details',
      operationId: 'getOrgRfTemplate',
    },
  })
  .put('/api/v1/orgs/:org_id/rftemplates/:rftemplate_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgRfTemplateParams,
    body: 'Rftemplate',
    response: { 200: 'Rftemplate' },
    detail: {
      tags: ['Orgs RF Templates'],
      summary: 'updateOrgRfTemplate',
      description: 'Update Org RF Template ',
      operationId: 'updateOrgRfTemplate',
    },
  })
  .delete('/api/v1/orgs/:org_id/rftemplates/:rftemplate_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgRfTemplateParams,
    response: { 200: ApiModel.deleteOrgRfTemplateResponse200 },
    detail: {
      tags: ['Orgs RF Templates'],
      summary: 'deleteOrgRfTemplate',
      description: 'Delete Org RF Template',
      operationId: 'deleteOrgRfTemplate',
    },
  })
  .put('/api/v1/orgs/:org_id/sdkclients/:sdkclient_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSdkClientParams,
    body: ApiModel.updateSdkClientBody,
    response: { 200: ApiModel.updateSdkClientResponse200 },
    detail: {
      tags: ['Orgs SDK Clients'],
      summary: 'updateSdkClient',
      description: 'Update SDK Client',
      operationId: 'updateSdkClient',
    },
  })
  .get('/api/v1/orgs/:org_id/sdkinvites', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSdkInvitesParams,
    response: { 200: ApiModel.getSdkInvitesResponse200 },
    detail: {
      tags: ['Orgs SDK Invites'],
      summary: 'getSdkInvites',
      description: 'Get SDK Invites',
      operationId: 'getSdkInvites',
    },
  })
  .post('/api/v1/orgs/:org_id/sdkinvites', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSdkInviteParams,
    body: 'Sdkinvite',
    response: { 200: 'Sdkinvite' },
    detail: {
      tags: ['Orgs SDK Invites'],
      summary: 'createSdkInvite',
      description: 'Create SDK Invite',
      operationId: 'createSdkInvite',
    },
  })
  .get('/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSdkInviteParams,
    response: { 200: 'Sdkinvite' },
    detail: {
      tags: ['Orgs SDK Invites'],
      summary: 'getSdkInvite',
      description: 'Get SDK Invite Details',
      operationId: 'getSdkInvite',
    },
  })
  .put('/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSdkInviteParams,
    body: 'Sdkinvite',
    response: { 200: 'Sdkinvite' },
    detail: {
      tags: ['Orgs SDK Invites'],
      summary: 'updateSdkInvite',
      description: 'Update SDK Invite',
      operationId: 'updateSdkInvite',
    },
  })
  .delete('/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.revokeSdkInviteParams,
    response: { 200: ApiModel.revokeSdkInviteResponse200 },
    detail: {
      tags: ['Orgs SDK Invites'],
      summary: 'revokeSdkInvite',
      description: 'Revoke SDK Invite',
      operationId: 'revokeSdkInvite',
    },
  })
  .post('/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id/email', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.sendSdkInviteEmailParams,
    body: 'ModelObjectEmail',
    response: { 200: ApiModel.sendSdkInviteEmailResponse200 },
    detail: {
      tags: ['Orgs SDK Invites'],
      summary: 'sendSdkInviteEmail',
      description: 'Send SDK Invite by Email',
      operationId: 'sendSdkInviteEmail',
    },
  })
  .get('/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id/qrcode', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSdkInviteQrCodeParams,
    response: { 200: ApiModel.getSdkInviteQrCodeResponse200 },
    detail: {
      tags: ['Orgs SDK Invites'],
      summary: 'getSdkInviteQrCode',
      description: 'Revoke SDK Invite',
      operationId: 'getSdkInviteQrCode',
    },
  })
  .post('/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id/sms', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.sendSdkInviteSmsParams,
    body: ApiModel.sendSdkInviteSmsBody,
    response: { 200: ApiModel.sendSdkInviteSmsResponse200 },
    detail: {
      tags: ['Orgs SDK Invites'],
      summary: 'sendSdkInviteSms',
      description: 'Send SDK Invite by SMS',
      operationId: 'sendSdkInviteSms',
    },
  })
  .get('/api/v1/orgs/:org_id/sdktemplates', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSdkTemplatesParams,
    response: { 200: ApiModel.getSdkTemplatesResponse200 },
    detail: {
      tags: ['Orgs SDK Templates'],
      summary: 'getSdkTemplates',
      description: 'Get SDK Templates',
      operationId: 'getSdkTemplates',
    },
  })
  .post('/api/v1/orgs/:org_id/sdktemplates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSdkTemplateParams,
    body: 'Sdktemplate',
    response: { 200: 'Sdktemplate' },
    detail: {
      tags: ['Orgs SDK Templates'],
      summary: 'createSdkTemplate',
      description: 'Create SDK Template',
      operationId: 'createSdkTemplate',
    },
  })
  .get('/api/v1/orgs/:org_id/sdktemplates/:sdktemplate_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSdkTemplateParams,
    response: { 200: 'Sdktemplate' },
    detail: {
      tags: ['Orgs SDK Templates'],
      summary: 'getSdkTemplate',
      description: 'Get SDK Template Details',
      operationId: 'getSdkTemplate',
    },
  })
  .put('/api/v1/orgs/:org_id/sdktemplates/:sdktemplate_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSdkTemplateParams,
    body: 'Sdktemplate',
    response: { 200: 'Sdktemplate' },
    detail: {
      tags: ['Orgs SDK Templates'],
      summary: 'updateSdkTemplate',
      description: 'Update SDK Template',
      operationId: 'updateSdkTemplate',
    },
  })
  .delete('/api/v1/orgs/:org_id/sdktemplates/:sdktemplate_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSdkTemplateParams,
    response: { 200: ApiModel.deleteSdkTemplateResponse200 },
    detail: {
      tags: ['Orgs SDK Templates'],
      summary: 'deleteSdkTemplate',
      description: 'Delete SDK Template',
      operationId: 'deleteSdkTemplate',
    },
  })
  .get('/api/v1/orgs/:org_id/secpolicies', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgSecPoliciesParams,
    response: { 200: ApiModel.getOrgSecPoliciesResponse200 },
    detail: {
      tags: ['Orgs SecPolicies'],
      summary: 'getOrgSecPolicies',
      description: 'Get Org Security Policies',
      operationId: 'getOrgSecPolicies',
    },
  })
  .post('/api/v1/orgs/:org_id/secpolicies', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgSecPoliciesParams,
    body: 'Secpolicy',
    response: { 200: 'Secpolicy' },
    detail: {
      tags: ['Orgs SecPolicies'],
      summary: 'createOrgSecPolicies',
      description: 'Create Org Security Policy',
      operationId: 'createOrgSecPolicies',
    },
  })
  .get('/api/v1/orgs/:org_id/secpolicies/:secpolicy_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgSecPolicyParams,
    response: { 200: 'Secpolicy' },
    detail: {
      tags: ['Orgs SecPolicies'],
      summary: 'getOrgSecPolicy',
      description: 'Get Org Security Policy',
      operationId: 'getOrgSecPolicy',
    },
  })
  .put('/api/v1/orgs/:org_id/secpolicies/:secpolicy_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgSecPoliciesParams,
    body: 'Secpolicy',
    response: { 200: 'Secpolicy' },
    detail: {
      tags: ['Orgs SecPolicies'],
      summary: 'updateOrgSecPolicies',
      description: 'Update Org Security Policy',
      operationId: 'updateOrgSecPolicies',
    },
  })
  .delete('/api/v1/orgs/:org_id/secpolicies/:secpolicy_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgSecPolicyParams,
    response: { 200: ApiModel.deleteOrgSecPolicyResponse200 },
    detail: {
      tags: ['Orgs SecPolicies'],
      summary: 'deleteOrgSecPolicy',
      description: 'Delete Org Security Policy',
      operationId: 'deleteOrgSecPolicy',
    },
  })
  .get('/api/v1/orgs/:org_id/servicepolicies', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgServicePoliciesParams,
    response: { 200: ApiModel.getOrgServicePoliciesResponse200 },
    detail: {
      tags: ['Orgs Service Policies'],
      summary: 'getOrgServicePolicies',
      description: 'Get Org Service Policies',
      operationId: 'getOrgServicePolicies',
    },
  })
  .post('/api/v1/orgs/:org_id/servicepolicies', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgServicePolicyParams,
    body: 'ServicePolicy',
    response: { 200: 'ServicePolicy' },
    detail: {
      tags: ['Orgs Service Policies'],
      summary: 'createOrgServicePolicy',
      description: 'Create Org Serrvice Policy',
      operationId: 'createOrgServicePolicy',
    },
  })
  .get('/api/v1/orgs/:org_id/servicepolicies/:servicepolicy_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgServicePolicyParams,
    response: { 200: 'ServicePolicy' },
    detail: {
      tags: ['Orgs Service Policies'],
      summary: 'getOrgServicePolicy',
      description: 'Get Org Service Policy Details',
      operationId: 'getOrgServicePolicy',
    },
  })
  .put('/api/v1/orgs/:org_id/servicepolicies/:servicepolicy_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgServicePolicyParams,
    body: 'ServicePolicy',
    response: { 200: 'ServicePolicy' },
    detail: {
      tags: ['Orgs Service Policies'],
      summary: 'updateOrgServicePolicy',
      description: 'Update Org Serrvice Policy',
      operationId: 'updateOrgServicePolicy',
    },
  })
  .delete('/api/v1/orgs/:org_id/servicepolicies/:servicepolicy_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgServicePolicyParams,
    response: { 200: ApiModel.deleteOrgServicePolicyResponse200 },
    detail: {
      tags: ['Orgs Service Policies'],
      summary: 'deleteOrgServicePolicy',
      description: 'Delete Org Service Policuy',
      operationId: 'deleteOrgServicePolicy',
    },
  })
  .get('/api/v1/orgs/:org_id/services', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgServicesParams,
    response: { 200: ApiModel.getOrgServicesResponse200 },
    detail: {
      tags: ['Orgs Services'],
      summary: 'getOrgServices',
      description: 'Get Org Services',
      operationId: 'getOrgServices',
    },
  })
  .post('/api/v1/orgs/:org_id/services', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgServiceParams,
    body: 'Service',
    response: { 200: 'Service' },
    detail: {
      tags: ['Orgs Services'],
      summary: 'createOrgService',
      description: 'Create getOrgServices Service',
      operationId: 'createOrgService',
    },
  })
  .get('/api/v1/orgs/:org_id/services/:service_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgServiceParams,
    response: { 200: 'Service' },
    detail: {
      tags: ['Orgs Services'],
      summary: 'getOrgService',
      description: 'Get Org Service',
      operationId: 'getOrgService',
    },
  })
  .put('/api/v1/orgs/:org_id/services/:service_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgServiceParams,
    body: 'Service',
    response: { 200: 'Service' },
    detail: {
      tags: ['Orgs Services'],
      summary: 'updateOrgService',
      description: 'update Org Service',
      operationId: 'updateOrgService',
    },
  })
  .delete('/api/v1/orgs/:org_id/services/:service_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgServiceParams,
    response: { 200: ApiModel.deleteOrgServiceResponse200 },
    detail: {
      tags: ['Orgs Services'],
      summary: 'deleteOrgService',
      description: 'deleteOrgService',
      operationId: 'deleteOrgService',
    },
  })
  .get('/api/v1/orgs/:org_id/setting', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgSettingsParams,
    response: { 200: 'OrgSetting' },
    detail: {
      tags: ['Orgs Setting'],
      summary: 'getOrgSettings',
      description: 'Get Org Settings',
      operationId: 'getOrgSettings',
    },
  })
  .put('/api/v1/orgs/:org_id/setting', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgSettingsParams,
    body: 'OrgSetting',
    response: { 200: 'OrgSetting' },
    detail: {
      tags: ['Orgs Setting'],
      summary: 'updateOrgSettings',
      description: 'Update Org Settings',
      operationId: 'updateOrgSettings',
    },
  })
  .post('/api/v1/orgs/:org_id/setting/blacklist', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgClientsBlocklistParams,
    body: 'ModelObjectMacsArrayString',
    response: { 200: ApiModel.createOrgClientsBlocklistResponse200 },
    detail: {
      tags: ['Orgs Setting'],
      summary: 'createOrgClientsBlocklist',
      description:
        'Create Org Blacklist Client List. \n\nIf there is already a blacklist, this API will replace it with the new one. \n\nMax number of blacklist clients is 1000. \n\nRetrieve the current blacklisted clients from `blacklist_url` under Org:Setting\n',
      operationId: 'createOrgClientsBlocklist',
    },
  })
  .delete('/api/v1/orgs/:org_id/setting/blacklist', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgClientsBlocklistParams,
    response: { 200: ApiModel.deleteOrgClientsBlocklistResponse200 },
    detail: {
      tags: ['Orgs Setting'],
      summary: 'deleteOrgClientsBlocklist',
      description: 'Delete Org Blacklist Station Clients',
      operationId: 'deleteOrgClientsBlocklist',
    },
  })
  .post('/api/v1/orgs/:org_id/setting/cradlepoint/setup', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.setupOrgCradlepointConnectionToMistParams,
    body: ApiModel.setupOrgCradlepointConnectionToMistBody,
    response: { 200: ApiModel.setupOrgCradlepointConnectionToMistResponse200 },
    detail: {
      tags: ['Orgs Devices Others'],
      summary: 'setupOrgCradlepointConnectionToMist',
      description: 'This sets up cradlepoint webhooks to send events to Mist',
      operationId: 'setupOrgCradlepointConnectionToMist',
    },
  })
  .post('/api/v1/orgs/:org_id/setting/cradlepoint/sync', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.syncOrgCradlepointRoutersParams,
    response: { 200: ApiModel.syncOrgCradlepointRoutersResponse200 },
    detail: {
      tags: ['Orgs Devices Others'],
      summary: 'syncOrgCradlepointRouters',
      description:
        'This syncs cradlepoint devices with Mist. We’ll also attempt to use the LLDP data from cradlepoint to identify the linkage against Mist Site / Device',
      operationId: 'syncOrgCradlepointRouters',
    },
  })
  .post('/api/v1/orgs/:org_id/setting/juniper/link_accounts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.linkOrgToJuniperJuniperAccountParams,
    body: ApiModel.linkOrgToJuniperJuniperAccountBody,
    response: {
      200: ApiModel.linkOrgToJuniperJuniperAccountResponse200,
      400: ApiModel.linkOrgToJuniperJuniperAccountResponse400,
    },
    detail: {
      tags: ['Orgs'],
      summary: 'linkOrgToJuniperJuniperAccount',
      description: 'Link Juniper Accounts',
      operationId: 'linkOrgToJuniperJuniperAccount',
    },
  })
  .delete('/api/v1/orgs/:org_id/setting/juniper/linked_account', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unlinkOrgFromJuniperCustomerIdParams,
    body: ApiModel.unlinkOrgFromJuniperCustomerIdBody,
    response: { 200: ApiModel.unlinkOrgFromJuniperCustomerIdResponse200 },
    detail: {
      tags: ['Orgs'],
      summary: 'unlinkOrgFromJuniperCustomerId',
      description: 'Unlink Juniper Customer ID',
      operationId: 'unlinkOrgFromJuniperCustomerId',
    },
  })
  .post('/api/v1/orgs/:org_id/setting/pcap_bucket/setup', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.setOrgCustomBucketParams,
    body: ApiModel.setOrgCustomBucketBody,
    response: { 200: ApiModel.setOrgCustomBucketResponse200 },
    detail: {
      tags: ['Orgs Setting'],
      summary: 'setOrgCustomBucket',
      description:
        'Provide Customer Bucket Name\n\nSetting up Custom PCAP Bucket Involves the following:\n* provide the bucket name\n* we’ll attempt to write a file MIST_TOKEN\n* you have to verify the ownership of the bucket by providing the content of the MIST_TOKEN',
      operationId: 'setOrgCustomBucket',
    },
  })
  .post('/api/v1/orgs/:org_id/setting/pcap_bucket/verify', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.verifyOrgCustomBucketParams,
    body: ApiModel.verifyOrgCustomBucketBody,
    response: { 200: ApiModel.verifyOrgCustomBucketResponse200 },
    detail: {
      tags: ['Orgs Setting'],
      summary: 'verifyOrgCustomBucket',
      description:
        'Verify Customer PCAP Bucket\n\n**Note**: If successful, a “VERIFIED” file will be created in the bucket',
      operationId: 'verifyOrgCustomBucket',
    },
  })
  .post('/api/v1/orgs/:org_id/setting/zscaler/setup', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.setupOrgZscalerCredentialParams,
    body: ApiModel.setupOrgZscalerCredentialBody,
    response: { 200: ApiModel.setupOrgZscalerCredentialResponse200 },
    detail: {
      tags: ['Orgs Devices Zscaler'],
      summary: 'setupOrgZscalerCredential',
      description: 'To setup Zscaler credential\n',
      operationId: 'setupOrgZscalerCredential',
    },
  })
  .get('/api/v1/orgs/:org_id/setting/:app_name/link', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgOauthAppLinkedStatus_deprecatedParams,
    query: ApiModel.getOrgOauthAppLinkedStatus_deprecatedQuery,
    response: { 200: 'OauthAppStatus' },
    detail: {
      tags: ['Orgs OAuth'],
      summary: 'getOrgOauthAppLinkedStatusAndUrl_deprecated',
      description:
        'Kept for backward compatibility. \nUse `/api/v1/orgs/{org_id}/setting/{app_name}/link` instead.\n\nGet Org Level OAuth Application Linked Status',
      operationId: 'getOrgOauthAppLinkedStatus_deprecated',
    },
  })
  .delete('/api/v1/orgs/:org_id/setting/:app_name/link', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgOauthAppAuthorization_deprecatedParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Orgs OAuth'],
      summary: 'deleteOrgOauthAppAuthorization',
      description:
        'Kept for backward compatibility. \nUse `/api/v1/orgs/{org_id}/setting/{app_name}/link` instead.\n\nDelete Org Level OAuth Application Authorization With Mist Portal',
      operationId: 'deleteOrgOauthAppAuthorization_deprecated',
    },
  })
  .get('/api/v1/orgs/:org_id/setting/:app_name/link_accounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgOauthAppLinkedStatusParams,
    query: ApiModel.getOrgOauthAppLinkedStatusQuery,
    response: { 200: 'OauthAppStatus' },
    detail: {
      tags: ['Orgs OAuth'],
      summary: 'getOrgOauthAppLinkedStatusAndUrl',
      description: 'Get Org Level OAuth Application Linked Status',
      operationId: 'getOrgOauthAppLinkedStatus',
    },
  })
  .delete('/api/v1/orgs/:org_id/setting/:app_name/link_accounts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgOauthAppAuthorizationParams,
    body: ApiModel.deleteOrgOauthAppAuthorizationBody,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Orgs OAuth'],
      summary: 'deleteOrgOauthAppAuthorization',
      description: 'Delete Org Level OAuth Application Authorization With Mist Portal',
      operationId: 'deleteOrgOauthAppAuthorization',
    },
  })
  .get('/api/v1/orgs/:org_id/sitegroups', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgSiteGroupsParams,
    response: { 200: ApiModel.getOrgSiteGroupsResponse200 },
    detail: {
      tags: ['Orgs Sitegroups'],
      summary: 'getOrgSiteGroups',
      description: 'Get Org Site Groups',
      operationId: 'getOrgSiteGroups',
    },
  })
  .post('/api/v1/orgs/:org_id/sitegroups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgSiteGroupParams,
    body: 'Sitegroup',
    response: { 200: 'Sitegroup' },
    detail: {
      tags: ['Orgs Sitegroups'],
      summary: 'createOrgSiteGroup',
      description: 'Create Org Site Group',
      operationId: 'createOrgSiteGroup',
    },
  })
  .get('/api/v1/orgs/:org_id/sitegroups/:sitegroup_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgSiteGroupParams,
    response: { 200: 'Sitegroup' },
    detail: {
      tags: ['Orgs Sitegroups'],
      summary: 'getOrgSiteGroup',
      description: 'Get Org Site Group',
      operationId: 'getOrgSiteGroup',
    },
  })
  .put('/api/v1/orgs/:org_id/sitegroups/:sitegroup_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgSiteGroupParams,
    body: ApiModel.updateOrgSiteGroupBody,
    response: { 200: 'Sitegroup' },
    detail: {
      tags: ['Orgs Sitegroups'],
      summary: 'updateOrgSiteGroup',
      description: 'Update Org Site Group',
      operationId: 'updateOrgSiteGroup',
    },
  })
  .delete('/api/v1/orgs/:org_id/sitegroups/:sitegroup_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgSiteGroupParams,
    response: { 200: ApiModel.deleteOrgSiteGroupResponse200 },
    detail: {
      tags: ['Orgs Sitegroups'],
      summary: 'deleteOrgSiteGroup',
      description: 'Delete Org Site Group',
      operationId: 'deleteOrgSiteGroup',
    },
  })
  .get('/api/v1/orgs/:org_id/sites', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgSitesParams,
    query: ApiModel.getOrgSitesQuery,
    response: { 200: ApiModel.getOrgSitesResponse200 },
    detail: {
      tags: ['Orgs Sites'],
      summary: 'getOrgSites',
      description: 'Get Org Sites',
      operationId: 'getOrgSites',
    },
  })
  .post('/api/v1/orgs/:org_id/sites', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgSiteParams,
    body: 'Site',
    response: { 200: 'Site' },
    detail: {
      tags: ['Orgs Sites'],
      summary: 'createOrgSite',
      description: 'Create Org Site',
      operationId: 'createOrgSite',
    },
  })
  .get('/api/v1/orgs/:org_id/sites/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countOrgSitesParams,
    query: ApiModel.countOrgSitesQuery,
    response: { 200: ApiModel.countOrgSitesResponse200 },
    detail: {
      tags: ['Orgs Sites'],
      summary: 'countOrgSites',
      description: 'Count Sites',
      operationId: 'countOrgSites',
    },
  })
  .get('/api/v1/orgs/:org_id/sites/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchOrgSitesParams,
    query: ApiModel.searchOrgSitesQuery,
    response: { 200: ApiModel.searchOrgSitesResponse200 },
    detail: {
      tags: ['Orgs Sites'],
      summary: 'searchOrgSites',
      description: 'Search Sites',
      operationId: 'searchOrgSites',
    },
  })
  .post('/api/v1/orgs/:org_id/sites/:site_name/maps/import', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.importOrgMapToSiteParams,
    body: ApiModel.importOrgMapToSiteBody,
    response: { 200: ApiModel.importOrgMapToSiteResponse200 },
    detail: {
      tags: ['Orgs Sites'],
      summary: 'importOrgMapToSite',
      description:
        'Import data from files is a multipart POST which has an file, an optional json, and an optional csv, to create floorplan, assign matching inventory to specific site, place ap if name or mac matches\n\n#### Request\n\n```\n"json": a JSON string describing your upload\n"file": a binary file\n```',
      operationId: 'importOrgMapToSite',
    },
  })
  .get('/api/v1/orgs/:org_id/sitetemplates', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgSiteTemplatesParams,
    response: { 200: ApiModel.getOrgSiteTemplatesResponse200 },
    detail: {
      tags: ['Orgs Site Templates'],
      summary: 'getOrgSiteTemplates',
      description: 'get Org Site Templates',
      operationId: 'getOrgSiteTemplates',
    },
  })
  .post('/api/v1/orgs/:org_id/sitetemplates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgSiteTemplatesParams,
    body: 'Sitetemplate',
    response: { 200: 'Sitetemplate' },
    detail: {
      tags: ['Orgs Site Templates'],
      summary: 'createOrgSiteTemplates',
      description: 'Create Org Site Template',
      operationId: 'createOrgSiteTemplates',
    },
  })
  .get('/api/v1/orgs/:org_id/sitetemplates/:sitetemplate_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgSiteTemplateParams,
    response: { 200: 'Sitetemplate' },
    detail: {
      tags: ['Orgs Site Templates'],
      summary: 'getOrgSiteTemplate',
      description: 'Get Org Site Template',
      operationId: 'getOrgSiteTemplate',
    },
  })
  .put('/api/v1/orgs/:org_id/sitetemplates/:sitetemplate_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgSiteTemplateParams,
    body: 'Sitetemplate',
    response: { 200: 'Sitetemplate' },
    detail: {
      tags: ['Orgs Site Templates'],
      summary: 'updateOrgSiteTemplate',
      description: 'Update Org Site Template',
      operationId: 'updateOrgSiteTemplate',
    },
  })
  .delete('/api/v1/orgs/:org_id/sitetemplates/:sitetemplate_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgSiteTemplateParams,
    response: { 200: ApiModel.deleteOrgSiteTemplateResponse200 },
    detail: {
      tags: ['Orgs Site Templates'],
      summary: 'deleteOrgSiteTemplate',
      description: 'Delete Org Site Template',
      operationId: 'deleteOrgSiteTemplate',
    },
  })
  .get('/api/v1/orgs/:org_id/ssoroles', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgSsoRolesParams,
    response: { 200: ApiModel.getOrgSsoRolesResponse200 },
    detail: {
      tags: ['Orgs SSO Roles'],
      summary: 'getOrgSsoRoles',
      description: 'Get Org SSO Roles',
      operationId: 'getOrgSsoRoles',
    },
  })
  .post('/api/v1/orgs/:org_id/ssoroles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgSsoRoleParams,
    body: 'Ssorole',
    response: { 200: 'Ssorole' },
    detail: {
      tags: ['Orgs SSO Roles'],
      summary: 'createOrgSsoRole',
      description: 'Create Org SSO Role',
      operationId: 'createOrgSsoRole',
    },
  })
  .get('/api/v1/orgs/:org_id/ssoroles/:ssorole_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgSsoRoleParams,
    response: { 200: 'Ssorole' },
    detail: {
      tags: ['Orgs SSO Roles'],
      summary: 'getOrgSsoRole',
      description: 'Get Org SSO Role Details',
      operationId: 'getOrgSsoRole',
    },
  })
  .put('/api/v1/orgs/:org_id/ssoroles/:ssorole_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgSsoRoleParams,
    body: 'Ssorole',
    response: { 200: 'Ssorole' },
    detail: {
      tags: ['Orgs SSO Roles'],
      summary: 'updateOrgSsoRole',
      description: 'Update Org SSO Role',
      operationId: 'updateOrgSsoRole',
    },
  })
  .delete('/api/v1/orgs/:org_id/ssoroles/:ssorole_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgSsoRoleParams,
    response: { 200: ApiModel.deleteOrgSsoRoleResponse200 },
    detail: {
      tags: ['Orgs SSO Roles'],
      summary: 'deleteOrgSsoRole',
      description: 'Delete Org SSO Role',
      operationId: 'deleteOrgSsoRole',
    },
  })
  .get('/api/v1/orgs/:org_id/ssos', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgSsosParams,
    response: { 200: ApiModel.getOrgSsosResponse200 },
    detail: {
      tags: ['Orgs SSO'],
      summary: 'getOrgSsos',
      description: 'Get Org SSO Configuration',
      operationId: 'getOrgSsos',
    },
  })
  .post('/api/v1/orgs/:org_id/ssos', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgSsoParams,
    body: 'Sso',
    response: { 200: 'Sso' },
    detail: {
      tags: ['Orgs SSO'],
      summary: 'createOrgSso',
      description: 'Create Org SSO Configuration',
      operationId: 'createOrgSso',
    },
  })
  .get('/api/v1/orgs/:org_id/ssos/:sso_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgSsoParams,
    response: { 200: 'Sso' },
    detail: {
      tags: ['Orgs SSO'],
      summary: 'getOrgSso',
      description: 'Get Org SSO Configuration Details',
      operationId: 'getOrgSso',
    },
  })
  .put('/api/v1/orgs/:org_id/ssos/:sso_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgSsoParams,
    body: 'Sso',
    response: { 200: 'Sso' },
    detail: {
      tags: ['Orgs SSO'],
      summary: 'updateOrgSso',
      description: 'Update Org SSO Configuration',
      operationId: 'updateOrgSso',
    },
  })
  .delete('/api/v1/orgs/:org_id/ssos/:sso_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgSsoParams,
    response: { 200: ApiModel.deleteOrgSsoResponse200 },
    detail: {
      tags: ['Orgs SSO'],
      summary: 'deleteOrgSso',
      description: 'Delete Org SSO Configuration',
      operationId: 'deleteOrgSso',
    },
  })
  .get('/api/v1/orgs/:org_id/ssos/:sso_id/failures', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgSsoLatestFailuresParams,
    query: ApiModel.getOrgSsoLatestFailuresQuery,
    response: { 200: ApiModel.getOrgSsoLatestFailuresResponse200 },
    detail: {
      tags: ['Orgs SSO'],
      summary: 'getOrgSsoLatestFailures',
      description: 'Get Org SSO Latest Failures',
      operationId: 'getOrgSsoLatestFailures',
    },
  })
  .get('/api/v1/orgs/:org_id/ssos/:sso_id/metadata', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgSsoSamlMetadataParams,
    response: { 200: ApiModel.getOrgSsoSamlMetadataResponse200 },
    detail: {
      tags: ['Orgs SSO'],
      summary: 'getOrgSsoSamlMetadata',
      description: 'Get Org SSO SAML Metadata',
      operationId: 'getOrgSsoSamlMetadata',
    },
  })
  .get('/api/v1/orgs/:org_id/ssos/:sso_id/metadata.xml', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.downloadOrgSsoSamlMetadataParams,
    response: { 200: ApiModel.downloadOrgSsoSamlMetadataResponse200 },
    detail: {
      tags: ['Orgs SSO'],
      summary: 'downloadOrgSsoSamlMetadata',
      description:
        'Download Org SSO SAML Metdata\n\nExample of metadata.xml:\n```xml\n<?xml version="1.0" encoding="UTF-8"?><md:EntityDescriptor xmlns:md="urn:oasis:names:tc:SAML:2.0:metadata" entityID="https://api.mist.com/api/v1/saml/5hdF5g/login" validUntil="2027-10-12T21:59:01Z" xmlns:ds="http://www.w3.org/2000/09/xmldsig#">\n    <md:SPSSODescriptor AuthnRequestsSigned="false" WantAssertionsSigned="true" protocolSupportEnumeration="urn:oasis:names:tc:SAML:2.0:protocol">\n        <md:SingleLogoutService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://api.mist.com/api/v1/saml/5hdF5g/logout" />\n        <md:NameIDFormat>urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified</md:NameIDFormat>\n        <md:AssertionConsumerService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://api.mist.com/api/v1/saml/5hdF5g/login" index="0" isDefault="true"/>\n        <md:AttributeConsumingService index="0">\n            <md:ServiceName xml:lang="en-US">Mist</md:ServiceName>\n            <md:RequestedAttribute Name="Role" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:basic" isRequired="true"/>\n            <md:RequestedAttribute Name="FirstName" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:basic" isRequired="false"/>\n            <md:RequestedAttribute Name="LastName" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:basic" isRequired="false"/>\n        </md:AttributeConsumingService>\n    </md:SPSSODescriptor>\n</md:EntityDescriptor>\n```',
      operationId: 'downloadOrgSsoSamlMetadata',
    },
  })
  .get('/api/v1/orgs/:org_id/ssr/upgrade', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgSsrUpgradesParams,
    response: { 200: ApiModel.getOrgSsrUpgradesResponse200 },
    detail: {
      tags: ['Orgs Devices SSR'],
      summary: 'getOrgSsrUpgrades',
      description: 'Get Org SSR Upgrades',
      operationId: 'getOrgSsrUpgrades',
    },
  })
  .post('/api/v1/orgs/:org_id/ssr/upgrade', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.upgradeOrgSsrsParams,
    body: ApiModel.upgradeOrgSsrsBody,
    response: { 200: 'SsrUpgradeResponse' },
    detail: {
      tags: ['Orgs Devices SSR'],
      summary: 'upgradeOrgSsrs',
      description: 'Upgrade Org SSRs',
      operationId: 'upgradeOrgSsrs',
    },
  })
  .post('/api/v1/orgs/:org_id/ssr/upgrade/:upgrade_id/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.cancelOrgSsrUpgradeParams,
    body: ApiModel.cancelOrgSsrUpgradeBody,
    response: { 200: ApiModel.cancelOrgSsrUpgradeResponse200 },
    detail: {
      tags: ['Orgs Devices SSR'],
      summary: 'cancelOrgSsrUpgrade',
      description:
        'Best effort to cancel an upgrade. Devices which are already upgraded wont be touched↵\n',
      operationId: 'cancelOrgSsrUpgrade',
    },
  })
  .get('/api/v1/orgs/:org_id/ssr/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgSsrUpgradeInfoParams,
    query: ApiModel.getOrgSsrUpgradeInfoQuery,
    response: { 200: ApiModel.getOrgSsrUpgradeInfoResponse200 },
    detail: {
      tags: ['Orgs Devices'],
      summary: 'getOrgSsrUpgradeInfo',
      description: 'Get Org SSD Ugprade information',
      operationId: 'getOrgSsrUpgradeInfo',
    },
  })
  .get('/api/v1/orgs/:org_id/stats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgStatsParams,
    query: ApiModel.getOrgStatsQuery,
    response: { 200: 'StatsOrg' },
    detail: {
      tags: ['Orgs Stats'],
      summary: 'getOrgStats',
      description: 'Get Org Stats',
      operationId: 'getOrgStats',
    },
  })
  .get('/api/v1/orgs/:org_id/stats/assets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgAssetsStatsParams,
    query: ApiModel.getOrgAssetsStatsQuery,
    response: { 200: ApiModel.getOrgAssetsStatsResponse200 },
    detail: {
      tags: ['Orgs Stats'],
      summary: 'getOrgAssetsStats',
      description: 'Get Org Assets Stats',
      operationId: 'getOrgAssetsStats',
    },
  })
  .get('/api/v1/orgs/:org_id/stats/assets/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countOrgAssetsByDistanceFieldParams,
    query: ApiModel.countOrgAssetsByDistanceFieldQuery,
    response: { 200: ApiModel.countOrgAssetsByDistanceFieldResponse200 },
    detail: {
      tags: ['Orgs Assets'],
      summary: 'countOrgAssetsByDistanceField',
      description: 'Count Org Assets',
      operationId: 'countOrgAssetsByDistanceField',
    },
  })
  .get('/api/v1/orgs/:org_id/stats/assets/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchOrgAssetsParams,
    query: ApiModel.searchOrgAssetsQuery,
    response: { 200: ApiModel.searchOrgAssetsResponse200 },
    detail: {
      tags: ['Orgs Assets'],
      summary: 'searchOrgAssets',
      description: 'Search for Org Assets',
      operationId: 'searchOrgAssets',
    },
  })
  .get('/api/v1/orgs/:org_id/stats/bgp_peers/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countOrgBgpStatsParams,
    response: { 200: ApiModel.countOrgBgpStatsResponse200 },
    detail: {
      tags: ['Orgs Devices Utilities'],
      summary: 'countOrgBgpStats',
      description: 'Count Org BGP Stats',
      operationId: 'countOrgBgpStats',
    },
  })
  .get('/api/v1/orgs/:org_id/stats/bgp_peers/search', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchOrgBgpStatsParams,
    response: { 200: ApiModel.searchOrgBgpStatsResponse200 },
    detail: {
      tags: ['Orgs Devices Utilities'],
      summary: 'searchOrgBgpStats',
      description: 'Search Org BGP Stats',
      operationId: 'searchOrgBgpStats',
    },
  })
  .get('/api/v1/orgs/:org_id/stats/devices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgDevicesStatsParams,
    query: ApiModel.getOrgDevicesStatsQuery,
    response: { 200: ApiModel.getOrgDevicesStatsResponse200 },
    detail: {
      tags: ['Orgs Stats'],
      summary: 'getOrgDevicesStats',
      description:
        'Org Devices stats\nThis API renders some high-level device stats, pagination is assumed and returned in response header (as the response is an array)\n',
      operationId: 'getOrgDevicesStats',
    },
  })
  .get('/api/v1/orgs/:org_id/stats/mxedges', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgMxEdgesStatsParams,
    query: ApiModel.getOrgMxEdgesStatsQuery,
    response: { 200: ApiModel.getOrgMxEdgesStatsResponse200 },
    detail: {
      tags: ['Orgs Stats'],
      summary: 'getOrgMxEdgesStats',
      description: 'Get Org MxEdge Stats',
      operationId: 'getOrgMxEdgesStats',
    },
  })
  .get('/api/v1/orgs/:org_id/stats/mxedges/:mxedge_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgMxEdgeStatsParams,
    response: { 200: 'StatsMxedge' },
    detail: {
      tags: ['Orgs Stats'],
      summary: 'getOrgMxEdgeStats',
      description: 'Get Org MxEdge Details Stats',
      operationId: 'getOrgMxEdgeStats',
    },
  })
  .get('/api/v1/orgs/:org_id/stats/otherdevices/:device_mac', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgOtherDeviceStatsParams,
    response: { 200: 'StatsDeviceOther' },
    detail: {
      tags: ['Orgs Devices Others'],
      summary: 'getOrgOtherDeviceStats',
      description: 'Get Otherdevice Stats',
      operationId: 'getOrgOtherDeviceStats',
    },
  })
  .get('/api/v1/orgs/:org_id/stats/ports/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchOrgSwOrGwPortsParams,
    query: ApiModel.searchOrgSwOrGwPortsQuery,
    response: { 200: ApiModel.searchOrgSwOrGwPortsResponse200 },
    detail: {
      tags: ['Sites Devices Stats'],
      summary: 'searchOrgSwOrGwPorts',
      description: 'Search Switch / Gateway Ports',
      operationId: 'searchOrgSwOrGwPorts',
    },
  })
  .get('/api/v1/orgs/:org_id/stats/switch_ports/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countOrgByDisctinctAttributesOfSwitchPortsParams,
    query: ApiModel.countOrgByDisctinctAttributesOfSwitchPortsQuery,
    response: { 200: ApiModel.countOrgByDisctinctAttributesOfSwitchPortsResponse200 },
    detail: {
      tags: ['Orgs Stats'],
      summary: 'countOrgByDisctinctAttributesOfSwitchPorts',
      description: 'Count by Distinct Attributes of Switch/Gateway Ports',
      operationId: 'countOrgByDisctinctAttributesOfSwitchPorts',
    },
  })
  .get('/api/v1/orgs/:org_id/stats/tunnels/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countOrgTunnelsStatsParams,
    query: ApiModel.countOrgTunnelsStatsQuery,
    response: { 200: ApiModel.countOrgTunnelsStatsResponse200 },
    detail: {
      tags: ['Orgs Stats Tunnels'],
      summary: 'countOrgTunnelsStats',
      description: 'Count Mist Tunnels Stats',
      operationId: 'countOrgTunnelsStats',
    },
  })
  .get('/api/v1/orgs/:org_id/stats/tunnels/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchOrgTunnelsStatsParams,
    query: ApiModel.searchOrgTunnelsStatsQuery,
    response: { 200: ApiModel.searchOrgTunnelsStatsResponse200 },
    detail: {
      tags: ['Orgs Stats Tunnels'],
      summary: 'searchOrgTunnelsStats',
      description: 'Search Org Tunnels Stats',
      operationId: 'searchOrgTunnelsStats',
    },
  })
  .get('/api/v1/orgs/:org_id/stats/vpn_peers/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countOrgPeerPathStatsParams,
    query: ApiModel.countOrgPeerPathStatsQuery,
    response: { 200: ApiModel.countOrgPeerPathStatsResponse200 },
    detail: {
      tags: ['Orgs VPNs'],
      summary: 'countOrgPeerPathStats',
      description: 'Count Org Peer Path Statgs',
      operationId: 'countOrgPeerPathStats',
    },
  })
  .get('/api/v1/orgs/:org_id/stats/vpn_peers/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchOrgPeerPathStatsParams,
    query: ApiModel.searchOrgPeerPathStatsQuery,
    response: { 200: ApiModel.searchOrgPeerPathStatsResponse200 },
    detail: {
      tags: ['Orgs VPNs'],
      summary: 'searchOrgPeerPathStats',
      description: 'Search Org Peer Path Stats',
      operationId: 'searchOrgPeerPathStats',
    },
  })
  .post('/api/v1/orgs/:org_id/subscriptions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.subscribeOrgAlarmsReportsParams,
    response: { 200: ApiModel.subscribeOrgAlarmsReportsResponse200 },
    detail: {
      tags: ['Orgs Subscriptions'],
      summary: 'subscribeOrgAlarmsReports',
      description:
        'Subscribe to Org Alarms/Reports\nSubscriptions define how Org Alarms/Reports are delivered to whom',
      operationId: 'subscribeOrgAlarmsReports',
    },
  })
  .delete('/api/v1/orgs/:org_id/subscriptions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unsubscribeOrgAlarmsReportsParams,
    response: { 200: ApiModel.unsubscribeOrgAlarmsReportsResponse200 },
    detail: {
      tags: ['Orgs Subscriptions'],
      summary: 'unsubscribeOrgAlarmsReports',
      description:
        'Unsubscribe from Org Alarms/Reports\nSubscriptions define how Org Alarms/Reports are delivered to whom',
      operationId: 'unsubscribeOrgAlarmsReports',
    },
  })
  .get('/api/v1/orgs/:org_id/templates', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgTemplatesParams,
    response: { 200: ApiModel.getOrgTemplatesResponse200 },
    detail: {
      tags: ['Orgs Templates'],
      summary: 'getOrgTemplates',
      description: 'Get Org Templates',
      operationId: 'getOrgTemplates',
    },
  })
  .post('/api/v1/orgs/:org_id/templates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgTemplateParams,
    body: 'Template',
    response: { 200: 'Template' },
    detail: {
      tags: ['Orgs Templates'],
      summary: 'createOrgTemplate',
      description: 'Create Org Template',
      operationId: 'createOrgTemplate',
    },
  })
  .get('/api/v1/orgs/:org_id/templates/:template_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgTemplateParams,
    response: { 200: 'Template' },
    detail: {
      tags: ['Orgs Templates'],
      summary: 'getOrgTemplate',
      description: 'Get Org Template Details',
      operationId: 'getOrgTemplate',
    },
  })
  .put('/api/v1/orgs/:org_id/templates/:template_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgTemplateParams,
    body: 'Template',
    response: { 200: 'Template' },
    detail: {
      tags: ['Orgs Templates'],
      summary: 'updateOrgTemplate',
      description: 'Update Org Template',
      operationId: 'updateOrgTemplate',
    },
  })
  .delete('/api/v1/orgs/:org_id/templates/:template_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgTemplateParams,
    response: { 200: ApiModel.deleteOrgTemplateResponse200 },
    detail: {
      tags: ['Orgs Templates'],
      summary: 'deleteOrgTemplate',
      description: 'Delete Org Template',
      operationId: 'deleteOrgTemplate',
    },
  })
  .post('/api/v1/orgs/:org_id/templates/:template_id/clone', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.cloneOrgTemplateParams,
    body: ApiModel.cloneOrgTemplateBody,
    response: { 200: 'Template' },
    detail: {
      tags: ['Orgs Templates'],
      summary: 'cloneOrgTemplate',
      description: 'Clone Org Template',
      operationId: 'cloneOrgTemplate',
    },
  })
  .get('/api/v1/orgs/:org_id/tickets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgTicketsParams,
    query: ApiModel.getOrgTicketsQuery,
    response: { 200: ApiModel.getOrgTicketsResponse200 },
    detail: {
      tags: ['Orgs Tickets'],
      summary: 'getOrgTickets',
      description: 'Get Tickets of an Org',
      operationId: 'getOrgTickets',
    },
  })
  .post('/api/v1/orgs/:org_id/tickets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgTicketParams,
    body: 'Ticket',
    response: { 200: 'Ticket' },
    detail: {
      tags: ['Orgs Tickets'],
      summary: 'createOrgTicket',
      description: 'Create a support ticket',
      operationId: 'createOrgTicket',
    },
  })
  .get('/api/v1/orgs/:org_id/tickets/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countOrgTicketsParams,
    query: ApiModel.countOrgTicketsQuery,
    response: { 200: ApiModel.countOrgTicketsResponse200 },
    detail: {
      tags: ['Orgs Tickets'],
      summary: 'countOrgTickets',
      description: 'Count Org Tickets',
      operationId: 'countOrgTickets',
    },
  })
  .get('/api/v1/orgs/:org_id/tickets/:ticket_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgTicketParams,
    response: { 200: 'Ticket' },
    detail: {
      tags: ['Orgs Tickets'],
      summary: 'getOrgTicket',
      description: 'Get support ticket details',
      operationId: 'getOrgTicket',
    },
  })
  .put('/api/v1/orgs/:org_id/tickets/:ticket_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgTicketParams,
    body: 'Ticket',
    response: { 200: 'Ticket' },
    detail: {
      tags: ['Orgs Tickets'],
      summary: 'updateOrgTicket',
      description: 'Update support ticket',
      operationId: 'updateOrgTicket',
    },
  })
  .post('/api/v1/orgs/:org_id/tickets/:ticket_id/comments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addOrgTicketCommentParams,
    body: ApiModel.addOrgTicketCommentBody,
    response: { 200: 'Ticket' },
    detail: {
      tags: ['Orgs Tickets'],
      summary: 'addOrgTicketComment',
      description: 'Add Comment to support ticket',
      operationId: 'addOrgTicketComment',
    },
  })
  .get('/api/v1/orgs/:org_id/troubleshoot', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.troubleshootOrgClientParams,
    query: ApiModel.troubleshootOrgClientQuery,
    response: { 200: ApiModel.troubleshootOrgClientResponse200 },
    detail: {
      tags: ['Orgs Marvis'],
      summary: 'troubleshootOrgClient',
      description:
        'Troubleshoot sites, devices, clients, and wired clients. See search APIs for device information:\n- [search Device](/#tag/Orgs-Devices/operation/searchOrgDevices)\n- [search Wireless Client](/#tag/Orgs-Devices/operation/searchOrgClientsWireless)\n- [search Wired Client](/#tag/Orgs-Devices/operation/searchOrgClientsWired)\n\n**NOTE**: requires Marvis subscription license',
      operationId: 'troubleshootOrgClient',
    },
  })
  .get('/api/v1/orgs/:org_id/vpns', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgsVpnsParams,
    response: { 200: ApiModel.getOrgsVpnsResponse200 },
    detail: {
      tags: ['Orgs VPNs'],
      summary: 'getOrgsVpns',
      description: 'Get Org VPNs',
      operationId: 'getOrgsVpns',
    },
  })
  .post('/api/v1/orgs/:org_id/vpns', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgVpnsParams,
    body: 'Vpn',
    response: { 200: 'Vpn' },
    detail: {
      tags: ['Orgs VPNs'],
      summary: 'createOrgVpns',
      description: 'Create Org VPN',
      operationId: 'createOrgVpns',
    },
  })
  .get('/api/v1/orgs/:org_id/vpns/:vpn_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgVpnParams,
    response: { 200: 'Vpn' },
    detail: {
      tags: ['Orgs VPNs'],
      summary: 'getOrgVpn',
      description: 'getOrgVpn',
      operationId: 'getOrgVpn',
    },
  })
  .put('/api/v1/orgs/:org_id/vpns/:vpn_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgVpnParams,
    body: 'Vpn',
    response: { 200: 'Vpn' },
    detail: {
      tags: ['Orgs VPNs'],
      summary: 'updateOrgVpn',
      description: 'update Org Vpn',
      operationId: 'updateOrgVpn',
    },
  })
  .delete('/api/v1/orgs/:org_id/vpns/:vpn_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgVpnParams,
    response: { 200: ApiModel.deleteOrgVpnResponse200 },
    detail: {
      tags: ['Orgs VPNs'],
      summary: 'deleteOrgVpn',
      description: 'delete Org Vpn',
      operationId: 'deleteOrgVpn',
    },
  })
  .get('/api/v1/orgs/:org_id/webhooks', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgWebhooksParams,
    response: { 200: ApiModel.getOrgWebhooksResponse200 },
    detail: {
      tags: ['Orgs Webhooks'],
      summary: 'getOrgWebhooks',
      description: 'Get Org Webhooks',
      operationId: 'getOrgWebhooks',
    },
  })
  .post('/api/v1/orgs/:org_id/webhooks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgWebhookParams,
    body: 'Webhook',
    response: { 200: 'Webhook' },
    detail: {
      tags: ['Orgs Webhooks'],
      summary: 'createOrgWebhook',
      description:
        'Create Org Webhook\n\n**N.B**. For org webhooks, only device-events/alarms/audits/client-join/client-sessions/device-updowns/mxedge-events Infrastructure topics are supported.',
      operationId: 'createOrgWebhook',
    },
  })
  .get('/api/v1/orgs/:org_id/webhooks/:webhook_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgWebhookParams,
    response: { 200: 'Webhook' },
    detail: {
      tags: ['Orgs Webhooks'],
      summary: 'getOrgWebhook',
      description: 'Get Org Webhook Details',
      operationId: 'getOrgWebhook',
    },
  })
  .put('/api/v1/orgs/:org_id/webhooks/:webhook_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgWebhookParams,
    body: 'Webhook',
    response: { 200: 'Webhook' },
    detail: {
      tags: ['Orgs Webhooks'],
      summary: 'updateOrgWebhook',
      description: 'Update Org Webhook',
      operationId: 'updateOrgWebhook',
    },
  })
  .delete('/api/v1/orgs/:org_id/webhooks/:webhook_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgWebhookParams,
    response: { 200: ApiModel.deleteOrgWebhookResponse200 },
    detail: {
      tags: ['Orgs Webhooks'],
      summary: 'deleteOrgWebhook',
      description: 'Delete Org Webhook',
      operationId: 'deleteOrgWebhook',
    },
  })
  .get('/api/v1/orgs/:org_id/wired_clients/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countOrgClientsWiredParams,
    query: ApiModel.countOrgClientsWiredQuery,
    response: { 200: ApiModel.countOrgClientsWiredResponse200 },
    detail: {
      tags: ['Orgs Clients'],
      summary: 'countOrgClientsWired',
      description:
        'Count by Distinct Attributes of Clients\n\nNote: For list of avaialable `type` values, please refer to [getClientEventsDefinitions](/#tag/Constants/operation/getClientEventsDefinitions)',
      operationId: 'countOrgClientsWired',
    },
  })
  .get('/api/v1/orgs/:org_id/wired_clients/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchOrgClientsWiredParams,
    query: ApiModel.searchOrgClientsWiredQuery,
    response: { 200: ApiModel.searchOrgClientsWiredResponse200 },
    detail: {
      tags: ['Orgs Clients'],
      summary: 'searchOrgClientsWired',
      description:
        'Search for Wired Clients in org\n\nNote: For list of avaialable `type` values, please refer to [getClientEventsDefinitions](/#tag/Constants/operation/getClientEventsDefinitions)',
      operationId: 'searchOrgClientsWired',
    },
  })
  .get('/api/v1/orgs/:org_id/wlans', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgWlansParams,
    response: { 200: ApiModel.getOrgWlansResponse200 },
    detail: {
      tags: ['Orgs Wlans'],
      summary: 'getOrgWlans',
      description: 'Get Org Wlans',
      operationId: 'getOrgWlans',
    },
  })
  .post('/api/v1/orgs/:org_id/wlans', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgWlanParams,
    body: 'Wlan',
    response: { 200: 'Wlan' },
    detail: {
      tags: ['Orgs Wlans'],
      summary: 'createOrgWlan',
      description: 'Create Org Wlan',
      operationId: 'createOrgWlan',
    },
  })
  .get('/api/v1/orgs/:org_id/wlans/derived', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgWlanDerivedParams,
    query: ApiModel.getOrgWlanDerivedQuery,
    response: { 200: 'Wlan' },
    detail: {
      tags: ['Orgs Wlans'],
      summary: 'getOrgWlanDerived',
      description: 'Get Org WLAN Derived',
      operationId: 'getOrgWlanDerived',
    },
  })
  .get('/api/v1/orgs/:org_id/wlans/:wlan_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgWLANParams,
    response: { 200: ApiModel.getOrgWLANResponse200 },
    detail: {
      tags: ['Orgs Wlans'],
      summary: 'getOrgWLAN',
      description: 'Get Org Wlan Detail',
      operationId: 'getOrgWLAN',
    },
  })
  .put('/api/v1/orgs/:org_id/wlans/:wlan_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgWlanParams,
    body: 'Wlan',
    response: { 200: 'Wlan' },
    detail: {
      tags: ['Orgs Wlans'],
      summary: 'updateOrgWlan',
      description: 'Update Org Wlan',
      operationId: 'updateOrgWlan',
    },
  })
  .delete('/api/v1/orgs/:org_id/wlans/:wlan_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgWlanParams,
    response: { 200: ApiModel.deleteOrgWlanResponse200 },
    detail: {
      tags: ['Orgs Wlans'],
      summary: 'deleteOrgWlan',
      description: 'Delete Org WLAN',
      operationId: 'deleteOrgWlan',
    },
  })
  .post('/api/v1/orgs/:org_id/wlans/:wlan_id/portal_image', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.uploadOrgWlanPortalImageParams,
    body: ApiModel.uploadOrgWlanPortalImageBody,
    response: { 200: ApiModel.uploadOrgWlanPortalImageResponse200 },
    detail: {
      tags: ['Orgs Wlans'],
      summary: 'uploadOrgWlanPortalImage',
      description: 'Upload Org WLAN Portal Image',
      operationId: 'uploadOrgWlanPortalImage',
    },
  })
  .delete('/api/v1/orgs/:org_id/wlans/:wlan_id/portal_image', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgWlanPortalImageParams,
    response: { 200: ApiModel.deleteOrgWlanPortalImageResponse200 },
    detail: {
      tags: ['Orgs Wlans'],
      summary: 'deleteOrgWlanPortalImage',
      description: 'Delete Org WLAN Portal Image',
      operationId: 'deleteOrgWlanPortalImage',
    },
  })
  .put('/api/v1/orgs/:org_id/wlans/:wlan_id/portal_template', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgWlanPortalTemplateParams,
    body: 'WlanPortalTemplate',
    response: { 200: 'PortalTemplate' },
    detail: {
      tags: ['Orgs Wlans'],
      summary: 'updateOrgWlanPortalTemplate',
      description: 'Update Org WLAN Portal Template',
      operationId: 'updateOrgWlanPortalTemplate',
    },
  })
  .get('/api/v1/orgs/:org_id/wxrules', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgWxRulesParams,
    response: { 200: ApiModel.getOrgWxRulesResponse200 },
    detail: {
      tags: ['Orgs WxRules'],
      summary: 'getOrgWxRules',
      description: 'Get Org WxRules',
      operationId: 'getOrgWxRules',
    },
  })
  .post('/api/v1/orgs/:org_id/wxrules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgWxRuleParams,
    body: 'WxlanRule',
    response: { 200: 'WxlanRule' },
    detail: {
      tags: ['Orgs WxRules'],
      summary: 'createOrgWxRule',
      description: 'Create Org WxRule',
      operationId: 'createOrgWxRule',
    },
  })
  .get('/api/v1/orgs/:org_id/wxrules/derived', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgWxRulesDerivedParams,
    response: { 200: ApiModel.getOrgWxRulesDerivedResponse200 },
    detail: {
      tags: ['Orgs WxRules'],
      summary: 'getOrgWxRulesDerived',
      description: 'Get Derived Org WxRule',
      operationId: 'getOrgWxRulesDerived',
    },
  })
  .get('/api/v1/orgs/:org_id/wxrules/:wxrules_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgWxRuleParams,
    response: { 200: 'WxlanRule' },
    detail: {
      tags: ['Orgs WxRules'],
      summary: 'getOrgWxRule',
      description: 'Get Org WxRule Details',
      operationId: 'getOrgWxRule',
    },
  })
  .put('/api/v1/orgs/:org_id/wxrules/:wxrules_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgWxRuleParams,
    body: 'WxlanRule',
    response: { 200: 'WxlanRule' },
    detail: {
      tags: ['Orgs WxRules'],
      summary: 'updateOrgWxRule',
      description: 'Update Org WxRule',
      operationId: 'updateOrgWxRule',
    },
  })
  .delete('/api/v1/orgs/:org_id/wxrules/:wxrules_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgWxRuleParams,
    response: { 200: ApiModel.deleteOrgWxRuleResponse200 },
    detail: {
      tags: ['Orgs WxRules'],
      summary: 'deleteOrgWxRule',
      description: 'Delete Org WxRule',
      operationId: 'deleteOrgWxRule',
    },
  })
  .get('/api/v1/orgs/:org_id/wxtags', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgWxTagsParams,
    response: { 200: ApiModel.getOrgWxTagsResponse200 },
    detail: {
      tags: ['Orgs WxTags'],
      summary: 'getOrgWxTags',
      description: 'Get WxLAN Tags',
      operationId: 'getOrgWxTags',
    },
  })
  .post('/api/v1/orgs/:org_id/wxtags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgWxTagParams,
    body: 'WxlanTag',
    response: { 200: 'WxlanTag' },
    detail: {
      tags: ['Orgs WxTags'],
      summary: 'createOrgWxTag',
      description: 'Create WxLAN Tag',
      operationId: 'createOrgWxTag',
    },
  })
  .get('/api/v1/orgs/:org_id/wxtags/apps', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgApplicationListParams,
    response: { 200: ApiModel.getOrgApplicationListResponse200 },
    detail: {
      tags: ['Orgs WxTags'],
      summary: 'getOrgApplicationList',
      description: 'Get Application List',
      operationId: 'getOrgApplicationList',
    },
  })
  .get('/api/v1/orgs/:org_id/wxtags/:wxtag_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgWxTagParams,
    response: { 200: 'WxlanTag' },
    detail: {
      tags: ['Orgs WxTags'],
      summary: 'getOrgWxTag',
      description: 'Get WxLAN Tag Details',
      operationId: 'getOrgWxTag',
    },
  })
  .put('/api/v1/orgs/:org_id/wxtags/:wxtag_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgWxTagParams,
    body: 'WxlanTag',
    response: { 200: 'WxlanTag' },
    detail: {
      tags: ['Orgs WxTags'],
      summary: 'updateOrgWxTag',
      description: 'Update WxLAN Tag',
      operationId: 'updateOrgWxTag',
    },
  })
  .delete('/api/v1/orgs/:org_id/wxtags/:wxtag_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgWxTagParams,
    response: { 200: ApiModel.deleteOrgWxTagResponse200 },
    detail: {
      tags: ['Orgs WxTags'],
      summary: 'deleteOrgWxTag',
      description: 'Delete WxLAN Tag',
      operationId: 'deleteOrgWxTag',
    },
  })
  .get('/api/v1/orgs/:org_id/wxtags/:wxtag_id/clients', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgCurrentMatchingClientsOfAWxTagParams,
    response: { 200: ApiModel.getOrgCurrentMatchingClientsOfAWxTagResponse200 },
    detail: {
      tags: ['Orgs WxTags'],
      summary: 'getOrgCurrentMatchingClientsOfAWxTag',
      description: 'Get Current Matching Clients of a WXLAN Tag',
      operationId: 'getOrgCurrentMatchingClientsOfAWxTag',
    },
  })
  .get('/api/v1/orgs/:org_id/wxtunnels', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgWxTunnelsParams,
    response: { 200: ApiModel.getOrgWxTunnelsResponse200 },
    detail: {
      tags: ['Orgs WxTunnels'],
      summary: 'getOrgWxTunnels',
      description: 'Get Org WxLAN Tunnels',
      operationId: 'getOrgWxTunnels',
    },
  })
  .post('/api/v1/orgs/:org_id/wxtunnels', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgWxTunnelParams,
    body: 'WxlanTunnel',
    response: { 200: 'WxlanTunnel' },
    detail: {
      tags: ['Orgs WxTunnels'],
      summary: 'createOrgWxTunnel',
      description: 'Create Org WxAN Tunnel',
      operationId: 'createOrgWxTunnel',
    },
  })
  .get('/api/v1/orgs/:org_id/wxtunnels/:wxtunnel_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgWxTunnelParams,
    response: { 200: 'WxlanTunnel' },
    detail: {
      tags: ['Orgs WxTunnels'],
      summary: 'getOrgWxTunnel',
      description: 'Get Org WxLAN Tunnel Details',
      operationId: 'getOrgWxTunnel',
    },
  })
  .put('/api/v1/orgs/:org_id/wxtunnels/:wxtunnel_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgWxTunnelParams,
    body: 'WxlanTunnel',
    response: { 200: 'WxlanTunnel' },
    detail: {
      tags: ['Orgs WxTunnels'],
      summary: 'updateOrgWxTunnel',
      description: 'Update Org WxLAN Tunnel',
      operationId: 'updateOrgWxTunnel',
    },
  })
  .delete('/api/v1/orgs/:org_id/wxtunnels/:wxtunnel_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgWxTunnelParams,
    response: { 200: ApiModel.deleteOrgWxTunnelResponse200 },
    detail: {
      tags: ['Orgs WxTunnels'],
      summary: 'deleteOrgWxTunnel',
      description: 'Delete Org WxLAN Tunnel',
      operationId: 'deleteOrgWxTunnel',
    },
  })
  .post('/api/v1/recover', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.recoverPasswordBody,
    response: { 200: ApiModel.recoverPasswordResponse200 },
    detail: {
      tags: ['Self'],
      summary: 'recoverPassword',
      description:
        'Recover Password\nAn email will also be sent to the user with a link to https://manage.mist.com/verify/recover?token=:token',
      operationId: 'recoverPassword',
    },
  })
  .post('/api/v1/recover/verify/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.verifyRecoverPassswordParams,
    response: { 200: ApiModel.verifyRecoverPassswordResponse200 },
    detail: {
      tags: ['Self'],
      summary: 'verifyRecoverPasssword',
      description:
        'Verify Recover Password\nWith correct verification, the user will be authenticated. UI can then prompt for new password',
      operationId: 'verifyRecoverPasssword',
    },
  })
  .post('/api/v1/register', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.registerNewAdminBody,
    response: { 200: ApiModel.registerNewAdminResponse200 },
    detail: {
      tags: ['Admin'],
      summary: 'registerNewAdmin',
      description:
        'Register a new admin and his/her org\nAn email will also be sent to the user with a link to https://manage.mist.com/verify/register?token=:token',
      operationId: 'registerNewAdmin',
    },
  })
  .post('/api/v1/register/verify/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.verifyRegistrationParams,
    response: {
      200: ApiModel.verifyRegistrationResponse200,
      400: ApiModel.verifyRegistrationResponse400,
      404: ApiModel.verifyRegistrationResponse404,
    },
    detail: {
      tags: ['Admin'],
      summary: 'verifyRegistration',
      description: 'Verify registration',
      operationId: 'verifyRegistration',
    },
  })
  .get('/api/v1/self', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Admin' },
    detail: {
      tags: ['Self'],
      summary: 'getSelf',
      description: 'Get Account information',
      operationId: 'getSelf',
    },
  })
  .put('/api/v1/self', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Admin',
    response: { 200: 'Admin' },
    detail: {
      tags: ['Self'],
      summary: 'updateSelf',
      description: 'update Account Information',
      operationId: 'updateSelf',
    },
  })
  .delete('/api/v1/self', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.deleteSelfResponse200, 400: ApiModel.deleteSelfResponse400 },
    detail: {
      tags: ['Self'],
      summary: 'deleteSelf',
      description:
        'To delete ones account and every associated with it. The effects:\n\nthe account would be deleted\nany orphaned Org (that only has this account as admin) will be deleted\nalong with all data with Org (sites, wlans, devices) will be gone.',
      operationId: 'deleteSelf',
    },
  })
  .get('/api/v1/self/apitokens', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiTokensResponse200 },
    detail: {
      tags: ['API Token'],
      summary: 'getApiTokens',
      description: 'List Current API Tokens',
      operationId: 'getApiTokens',
    },
  })
  .post('/api/v1/self/apitokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.createApiTokenBody,
    response: { 200: 'Apitoken' },
    detail: {
      tags: ['API Token'],
      summary: 'createApiToken',
      description: 'Create API Token\nNote that the key is only available during creation time.',
      operationId: 'createApiToken',
    },
  })
  .delete('/api/v1/self/apitokens/:apitoken_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiTokenParams,
    response: { 200: ApiModel.deleteApiTokenResponse200 },
    detail: {
      tags: ['API Token'],
      summary: 'deleteApiToken',
      description: 'Delete an API Token',
      operationId: 'deleteApiToken',
    },
  })
  .get('/api/v1/self/logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getSelfAuditLogsQuery,
    response: { 200: ApiModel.getSelfAuditLogsResponse200 },
    detail: {
      tags: ['Self'],
      summary: 'getSelfAuditLogs',
      description:
        'Audit logs records all administrative activities done by current admin across all orgs\n\nGet a list of change logs across all Orgs for current admin',
      operationId: 'getSelfAuditLogs',
    },
  })
  .get('/api/v1/self/oauth/:provider', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOAuth2UrlForLinkingParams,
    query: ApiModel.getOAuth2UrlForLinkingQuery,
    response: { 200: ApiModel.getOAuth2UrlForLinkingResponse200 },
    detail: {
      tags: ['Login With OAuth2'],
      summary: 'getOAuth2UrlForLinking',
      description: 'Obtain Authorization URL for Linking',
      operationId: 'getOAuth2UrlForLinking',
    },
  })
  .post('/api/v1/self/oauth/:provider', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.linkOAuth2MistAccountParams,
    body: ApiModel.linkOAuth2MistAccountBody,
    response: {
      200: ApiModel.linkOAuth2MistAccountResponse200,
      400: ApiModel.linkOAuth2MistAccountResponse400,
    },
    detail: {
      tags: ['Login With OAuth2'],
      summary: 'linkOAuth2MistAccount',
      description: 'Link Mist account with an OAuth2 Provider',
      operationId: 'linkOAuth2MistAccount',
    },
  })
  .get('/api/v1/self/subscriptions', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getAlarmSubscriptionsResponse200 },
    detail: {
      tags: ['Self'],
      summary: 'getAlarmSubscriptions',
      description: 'Get all the subscriptions',
      operationId: 'getAlarmSubscriptions',
    },
  })
  .get('/api/v1/self/two_factor/token', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.generateQrCodeForVerificationQuery,
    response: { 200: ApiModel.generateQrCodeForVerificationResponse200 },
    detail: {
      tags: ['Self'],
      summary: 'generateQrCodeForVerification',
      description: 'Generate QR code for verification',
      operationId: 'generateQrCodeForVerification',
    },
  })
  .post('/api/v1/self/two_factor/verify', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.verifyTwoFactorBody,
    response: { 200: ApiModel.verifyTwoFactorResponse200 },
    detail: {
      tags: ['Self'],
      summary: 'verifyTwoFactor',
      description:
        'Verify Two-factor (OTP)\n\nTo verify two-factor authentication by using a code generated by app (e.g. Google Authenticator, Authy) or by SMS. Upon successful verification, the otp_verified will be set to true if it hasn’t already been.',
      operationId: 'verifyTwoFactor',
    },
  })
  .post('/api/v1/self/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ModelObjectEmail',
    response: {
      200: ApiModel.updateSelfEmailResponse200,
      400: ApiModel.updateSelfEmailResponse400,
    },
    detail: {
      tags: ['Self'],
      summary: 'updateSelfEmail',
      description:
        'Change Email\nWe require the user to verify that they actually own the email address they intend to change it to.\n\nAfter the API call, the user will receive an email to the new email address with a link like https://manage.mist.com/verify/update?expire=:exp_time&email=:admin_email&token=:token\n\nUpon clicking the link, the user is provided with a login page to authenticate using existing credentials. After successful login, the email address of the user gets updated\n\n**Note**: The request parameter email can be used by UI to validate that the current session (if any) belongs to the admin or provide a login page (by pre-populating the email on login screen). UI can also use the request parameter expire to validate token expiry.',
      operationId: 'updateSelfEmail',
    },
  })
  .get('/api/v1/self/update/verify/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.verifySelfEmailParams,
    response: {
      200: ApiModel.verifySelfEmailResponse200,
      400: ApiModel.verifySelfEmailResponse400,
    },
    detail: {
      tags: ['Self'],
      summary: 'verifySelfEmail',
      description: 'Verify Email change',
      operationId: 'verifySelfEmail',
    },
  })
  .get('/api/v1/sites/:site_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteInfoParams,
    response: { 200: 'Site' },
    detail: {
      tags: ['Sites'],
      summary: 'getSiteInfo',
      description: 'Get Site Info',
      operationId: 'getSiteInfo',
    },
  })
  .put('/api/v1/sites/:site_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSiteInfoParams,
    body: 'Site',
    response: { 200: 'Site' },
    detail: {
      tags: ['Sites'],
      summary: 'updateSiteInfo',
      description: 'Update Site Info',
      operationId: 'updateSiteInfo',
    },
  })
  .delete('/api/v1/sites/:site_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteParams,
    response: { 200: ApiModel.deleteSiteResponse200 },
    detail: {
      tags: ['Sites'],
      summary: 'deleteSite',
      description: 'Delete Site',
      operationId: 'deleteSite',
    },
  })
  .post('/api/v1/sites/:site_id/alarms/ack', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.multiAckSiteAlarmsParams,
    body: ApiModel.multiAckSiteAlarmsBody,
    response: { 200: ApiModel.multiAckSiteAlarmsResponse200 },
    detail: {
      tags: ['Sites Alarms'],
      summary: 'multiAckSiteAlarms',
      description: 'Ack multiple Site Alarms',
      operationId: 'multiAckSiteAlarms',
    },
  })
  .post('/api/v1/sites/:site_id/alarms/ack_all', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ackSiteAllAlarmsParams,
    body: 'Note',
    response: { 200: ApiModel.ackSiteAllAlarmsResponse200 },
    detail: {
      tags: ['Sites Alarms'],
      summary: 'ackSiteAllAlarms',
      description:
        'Ack all Site Alarms\n\n**N.B.**: Batch size for multiple alarm ack and unack has to be less or or equal to 1000.',
      operationId: 'ackSiteAllAlarms',
    },
  })
  .get('/api/v1/sites/:site_id/alarms/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countSiteAlarmsParams,
    query: ApiModel.countSiteAlarmsQuery,
    response: { 200: ApiModel.countSiteAlarmsResponse200 },
    detail: {
      tags: ['Sites Alarms'],
      summary: 'countSiteAlarms',
      description: 'Count Site Alarms',
      operationId: 'countSiteAlarms',
    },
  })
  .get('/api/v1/sites/:site_id/alarms/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchSiteAlarmsParams,
    query: ApiModel.searchSiteAlarmsQuery,
    response: { 200: ApiModel.searchSiteAlarmsResponse200 },
    detail: {
      tags: ['Sites Alarms'],
      summary: 'searchSiteAlarms',
      description: 'Search Site Alarms',
      operationId: 'searchSiteAlarms',
    },
  })
  .post('/api/v1/sites/:site_id/alarms/unack', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.multiUnackSiteAlarmsParams,
    body: ApiModel.multiUnackSiteAlarmsBody,
    response: { 200: ApiModel.multiUnackSiteAlarmsResponse200 },
    detail: {
      tags: ['Sites Alarms'],
      summary: 'multiUnackSiteAlarms',
      description: 'Unack multiple Site Alarms',
      operationId: 'multiUnackSiteAlarms',
    },
  })
  .post('/api/v1/sites/:site_id/alarms/unack_all', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unackSiteAllArlarmsParams,
    body: 'Note',
    response: { 200: ApiModel.unackSiteAllArlarmsResponse200 },
    detail: {
      tags: ['Sites Alarms'],
      summary: 'unackSiteAllArlarms',
      description:
        'Unack all Site Alarms\n\n**N.B.**: Batch size for multiple alarm ack and unack has to be less or or equal to 1000.',
      operationId: 'unackSiteAllArlarms',
    },
  })
  .post('/api/v1/sites/:site_id/alarms/:alarm_id/ack', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ackSiteAlarmParams,
    body: 'Note',
    response: { 200: ApiModel.ackSiteAlarmResponse200 },
    detail: {
      tags: ['Sites Alarms'],
      summary: 'ackSiteAlarm',
      description: 'Ack Site Alarm',
      operationId: 'ackSiteAlarm',
    },
  })
  .post('/api/v1/sites/:site_id/alarms/:alarm_id/unack', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unackSiteAlarmParams,
    body: 'Note',
    response: { 200: ApiModel.unackSiteAlarmResponse200 },
    detail: {
      tags: ['Sites Alarms'],
      summary: 'unackSiteAlarm',
      description: 'Unack Site Alarm',
      operationId: 'unackSiteAlarm',
    },
  })
  .get('/api/v1/sites/:site_id/anomaly/client/:client_mac/:metric', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteAnomalyEventsForClientParams,
    response: { 200: ApiModel.getSiteAnomalyEventsForClientResponse200 },
    detail: {
      tags: ['Sites Anomaly'],
      summary: 'getSiteAnomalyEventsForClient',
      description: 'Get Client Anomaly Events',
      operationId: 'getSiteAnomalyEventsForClient',
    },
  })
  .get('/api/v1/sites/:site_id/anomaly/device/:device_mac/:metric', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteAnomalyEventsforDeviceParams,
    response: { 200: ApiModel.getSiteAnomalyEventsforDeviceResponse200 },
    detail: {
      tags: ['Sites Anomaly'],
      summary: 'getSiteAnomalyEventsforDevice',
      description: 'Get Device Anomaly Events',
      operationId: 'getSiteAnomalyEventsforDevice',
    },
  })
  .get('/api/v1/sites/:site_id/anomaly/:metric', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteAnomalyEventsParams,
    response: { 200: ApiModel.getSiteAnomalyEventsResponse200 },
    detail: {
      tags: ['Sites Anomaly'],
      summary: 'getSiteAnomalyEvents',
      description: 'Get Site Anomaly Events',
      operationId: 'getSiteAnomalyEvents',
    },
  })
  .get('/api/v1/sites/:site_id/apps', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteAppsParams,
    response: { 200: ApiModel.getSiteAppsResponse200 },
    detail: {
      tags: ['Sites Applications'],
      summary: 'getSiteApps',
      description: 'Get Application List',
      operationId: 'getSiteApps',
    },
  })
  .get('/api/v1/sites/:site_id/assetfilters', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteAssetFiltersParams,
    response: { 200: ApiModel.getSiteAssetFiltersResponse200 },
    detail: {
      tags: ['Sites Asset Filters'],
      summary: 'getSiteAssetFilters',
      description: 'Get Site Asset Filters',
      operationId: 'getSiteAssetFilters',
    },
  })
  .post('/api/v1/sites/:site_id/assetfilters', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSiteAssetFiltersParams,
    body: 'AssetFilter',
    response: { 200: 'AssetFilter' },
    detail: {
      tags: ['Sites Asset Filters'],
      summary: 'createSiteAssetFilters',
      description: 'Create Site Asset Filter',
      operationId: 'createSiteAssetFilters',
    },
  })
  .get('/api/v1/sites/:site_id/assetfilters/:assetfilter_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteAssetFilterParams,
    response: { 200: 'AssetFilter' },
    detail: {
      tags: ['Sites Asset Filters'],
      summary: 'getSiteAssetFilter',
      description: 'Get Site Asset Filter Details',
      operationId: 'getSiteAssetFilter',
    },
  })
  .put('/api/v1/sites/:site_id/assetfilters/:assetfilter_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSiteAssetFilterParams,
    body: 'AssetFilter',
    response: { 200: 'AssetFilter' },
    detail: {
      tags: ['Sites Asset Filters'],
      summary: 'updateSiteAssetFilter',
      description: 'Updates an existing BLE asset filter for the given site.',
      operationId: 'updateSiteAssetFilter',
    },
  })
  .delete('/api/v1/sites/:site_id/assetfilters/:assetfilter_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteAssetFilterParams,
    response: { 200: ApiModel.deleteSiteAssetFilterResponse200 },
    detail: {
      tags: ['Sites Asset Filters'],
      summary: 'deleteSiteAssetFilter',
      description: 'Deletes an existing BLE asset filter for the given site.',
      operationId: 'deleteSiteAssetFilter',
    },
  })
  .get('/api/v1/sites/:site_id/assets', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteAssetsParams,
    response: { 200: ApiModel.getSiteAssetsResponse200 },
    detail: {
      tags: ['Sites Assets'],
      summary: 'getSiteAssets',
      description: 'Get Site Assets',
      operationId: 'getSiteAssets',
    },
  })
  .post('/api/v1/sites/:site_id/assets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSiteAssetParams,
    body: 'Asset',
    response: { 200: 'Asset' },
    detail: {
      tags: ['Sites Assets'],
      summary: 'createSiteAsset',
      description: 'Create Site Asset',
      operationId: 'createSiteAsset',
    },
  })
  .post('/api/v1/sites/:site_id/assets/import', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.importSiteAssetsParams,
    query: ApiModel.importSiteAssetsQuery,
    body: ApiModel.importSiteAssetsBody,
    response: { 200: ApiModel.importSiteAssetsResponse200 },
    detail: {
      tags: ['Sites Assets'],
      summary: 'importSiteAssets',
      description:
        'Impert Site Assets. \n\nIt can be done via a CSV file or a JSON payload.\n\n## CSV File Format\n```csv\nname,mac\n"asset_name",5c5b53010101\n``` ',
      operationId: 'importSiteAssets',
    },
  })
  .get('/api/v1/sites/:site_id/assets/:asset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteAssetParams,
    response: { 200: 'Asset' },
    detail: {
      tags: ['Sites Assets'],
      summary: 'getSiteAsset',
      description: 'Get Site Asset Details',
      operationId: 'getSiteAsset',
    },
  })
  .put('/api/v1/sites/:site_id/assets/:asset_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSiteAssetParams,
    body: 'Asset',
    response: { 200: 'Asset' },
    detail: {
      tags: ['Sites Assets'],
      summary: 'updateSiteAsset',
      description: 'Update Site Asset',
      operationId: 'updateSiteAsset',
    },
  })
  .delete('/api/v1/sites/:site_id/assets/:asset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteAssetParams,
    response: { 200: ApiModel.deleteSiteAssetResponse200, 201: t.Void() },
    detail: {
      tags: ['Sites Assets'],
      summary: 'deleteSiteAsset',
      description: 'Delete Site Asset',
      operationId: 'deleteSiteAsset',
    },
  })
  .get('/api/v1/sites/:site_id/beacons', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteBeaconsParams,
    response: { 200: ApiModel.getSiteBeaconsResponse200 },
    detail: {
      tags: ['Sites Beacons'],
      summary: 'getSiteBeacons',
      description: 'Get Site Beacons',
      operationId: 'getSiteBeacons',
    },
  })
  .post('/api/v1/sites/:site_id/beacons', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSiteBeaconParams,
    body: 'Beacon',
    response: { 200: 'Beacon' },
    detail: {
      tags: ['Sites Beacons'],
      summary: 'createSiteBeacon',
      description: 'Create Site Beacon',
      operationId: 'createSiteBeacon',
    },
  })
  .get('/api/v1/sites/:site_id/beacons/:beacon_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteBeaconParams,
    response: { 200: 'Beacon' },
    detail: {
      tags: ['Sites Beacons'],
      summary: 'getSiteBeacon',
      description: 'Get Site Beacon Details',
      operationId: 'getSiteBeacon',
    },
  })
  .put('/api/v1/sites/:site_id/beacons/:beacon_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSiteBeaconsParams,
    body: 'Beacon',
    response: { 200: 'Beacon' },
    detail: {
      tags: ['Sites Beacons'],
      summary: 'updateSiteBeacons',
      description: 'Update Site Beacon',
      operationId: 'updateSiteBeacons',
    },
  })
  .delete('/api/v1/sites/:site_id/beacons/:beacon_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteBeaconsParams,
    response: { 200: ApiModel.deleteSiteBeaconsResponse200 },
    detail: {
      tags: ['Sites Beacons'],
      summary: 'deleteSiteBeacons',
      description: 'Delete Site Beacon',
      operationId: 'deleteSiteBeacons',
    },
  })
  .get('/api/v1/sites/:site_id/call/events/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countSiteCallEventsParams,
    query: ApiModel.countSiteCallEventsQuery,
    response: { 200: ApiModel.countSiteCallEventsResponse200 },
    detail: {
      tags: ['Sites Calls'],
      summary: 'countSiteCallEvents',
      description: 'Count Site Call Events',
      operationId: 'countSiteCallEvents',
    },
  })
  .get('/api/v1/sites/:site_id/call/events/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchSiteCallEventsParams,
    query: ApiModel.searchSiteCallEventsQuery,
    response: { 200: ApiModel.searchSiteCallEventsResponse200 },
    detail: {
      tags: ['Sites Calls'],
      summary: 'searchSiteCallEvents',
      description: 'Search Site Call Events',
      operationId: 'searchSiteCallEvents',
    },
  })
  .get('/api/v1/sites/:site_id/clients/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countSiteByDistinctAttributesOfClientsParams,
    query: ApiModel.countSiteByDistinctAttributesOfClientsQuery,
    response: { 200: ApiModel.countSiteByDistinctAttributesOfClientsResponse200 },
    detail: {
      tags: ['Sites Clients'],
      summary: 'countSiteByDistinctAttributesOfClients',
      description: 'Count by Distinct Attributes of Clients',
      operationId: 'countSiteByDistinctAttributesOfClients',
    },
  })
  .post('/api/v1/sites/:site_id/clients/disconnect', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.disconnectSiteMultipleClientsParams,
    body: ApiModel.disconnectSiteMultipleClientsBody,
    response: { 200: ApiModel.disconnectSiteMultipleClientsResponse200 },
    detail: {
      tags: ['Sites Clients'],
      summary: 'disconnectSiteMultipleClients',
      description: 'To unauthorize multiple clients',
      operationId: 'disconnectSiteMultipleClients',
    },
  })
  .get('/api/v1/sites/:site_id/clients/events/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countSiteByDistinctAttributesOfClientsEventsParams,
    query: ApiModel.countSiteByDistinctAttributesOfClientsEventsQuery,
    response: { 200: ApiModel.countSiteByDistinctAttributesOfClientsEventsResponse200 },
    detail: {
      tags: ['Sites Clients'],
      summary: 'countSiteByDistinctAttributesOfClientsEvents',
      description: 'Count by Distinct Attributes of Client-Events',
      operationId: 'countSiteByDistinctAttributesOfClientsEvents',
    },
  })
  .get('/api/v1/sites/:site_id/clients/events/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchSiteClientsEventsParams,
    query: ApiModel.searchSiteClientsEventsQuery,
    response: { 200: ApiModel.searchSiteClientsEventsResponse200 },
    detail: {
      tags: ['Sites Clients'],
      summary: 'searchSiteClientsEvents',
      description: 'Get Site Clients Events',
      operationId: 'searchSiteClientsEvents',
    },
  })
  .get('/api/v1/sites/:site_id/clients/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchSiteClientsWirelessParams,
    query: ApiModel.searchSiteClientsWirelessQuery,
    response: { 200: ApiModel.searchSiteClientsWirelessResponse200 },
    detail: {
      tags: ['Sites Clients'],
      summary: 'searchSiteClientsWireless',
      description:
        'Search Wireless Clients\n\n**NOTE**: fuzzy logic can be used with ‘*’, supported filters: mac, hostname, device, os, model. E.g. /clients/search?device=Mac*&hostname=jerry',
      operationId: 'searchSiteClientsWireless',
    },
  })
  .get('/api/v1/sites/:site_id/clients/sessions/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countSiteByDistinctAttributesOfClientSessionsParams,
    query: ApiModel.countSiteByDistinctAttributesOfClientSessionsQuery,
    response: { 200: ApiModel.countSiteByDistinctAttributesOfClientSessionsResponse200 },
    detail: {
      tags: ['Sites Clients'],
      summary: 'countSiteByDistinctAttributesOfClientSessions',
      description: 'Count by Distinct Attributes of Client Sessions',
      operationId: 'countSiteByDistinctAttributesOfClientSessions',
    },
  })
  .get('/api/v1/sites/:site_id/clients/sessions/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchSiteClientWirelessSessionsParams,
    query: ApiModel.searchSiteClientWirelessSessionsQuery,
    response: { 200: ApiModel.searchSiteClientWirelessSessionsResponse200 },
    detail: {
      tags: ['Sites Clients'],
      summary: 'searchSiteClientWirelessSessions',
      description: 'Search Client Sessions',
      operationId: 'searchSiteClientWirelessSessions',
    },
  })
  .post('/api/v1/sites/:site_id/clients/unauthorize', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unauthorizeSiteMultipleClientsParams,
    body: ApiModel.unauthorizeSiteMultipleClientsBody,
    response: { 200: ApiModel.unauthorizeSiteMultipleClientsResponse200 },
    detail: {
      tags: ['Sites Clients'],
      summary: 'unauthorizeSiteMultipleClients',
      description:
        'This unauthorize clients (if they are guest) and disconnect them. From the guest’s perspective, they will see the splash page again and go through the flow (e.g. Terms of Use) again.',
      operationId: 'unauthorizeSiteMultipleClients',
    },
  })
  .post('/api/v1/sites/:site_id/clients/:client_mac/disconnect', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.disconnectSiteClientParams,
    response: { 200: ApiModel.disconnectSiteClientResponse200 },
    detail: {
      tags: ['Sites Clients'],
      summary: 'disconnectSiteClient',
      description: 'This disconnect a client (and it’s likely to connect back)',
      operationId: 'disconnectSiteClient',
    },
  })
  .get('/api/v1/sites/:site_id/clients/:client_mac/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteEventsForClientParams,
    query: ApiModel.getSiteEventsForClientQuery,
    response: { 200: ApiModel.getSiteEventsForClientResponse200 },
    detail: {
      tags: ['Sites Clients'],
      summary: 'getSiteEventsForClient',
      description: 'Get the list of events for a specific client',
      operationId: 'getSiteEventsForClient',
    },
  })
  .post('/api/v1/sites/:site_id/clients/:client_mac/unauthorize', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unauthorizeSiteClientParams,
    response: { 200: ApiModel.unauthorizeSiteClientResponse200 },
    detail: {
      tags: ['Sites Clients'],
      summary: 'unauthorizeSiteClient',
      description:
        'This unauthorize a client (if it’s a guest) and disconnect it. From the guest’s perspective, s/he will see the splash page again and go through the flow (e.g. Terms of Use) again.',
      operationId: 'unauthorizeSiteClient',
    },
  })
  .get('/api/v1/sites/:site_id/devices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteDevicesParams,
    query: ApiModel.getSiteDevicesQuery,
    response: { 200: ApiModel.getSiteDevicesResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'getSiteDevices',
      description: 'Get list of devices on the site.',
      operationId: 'getSiteDevices',
    },
  })
  .post('/api/v1/sites/:site_id/devices', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSiteDeviceParams,
    body: ApiModel.createSiteDeviceBody,
    response: { 200: ApiModel.createSiteDeviceResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'createSiteDevice',
      description: 'Create a device',
      operationId: 'createSiteDevice',
    },
  })
  .get('/api/v1/sites/:site_id/devices/ap_channels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteDeviceRadioChannelsParams,
    query: ApiModel.getSiteDeviceRadioChannelsQuery,
    response: { 200: ApiModel.getSiteDeviceRadioChannelsResponse200 },
    detail: {
      tags: ['Sites Devices APs'],
      summary: 'getSiteDeviceRadioChannels',
      description: 'Get a list of allowed channels (per channel width)',
      operationId: 'getSiteDeviceRadioChannels',
    },
  })
  .get('/api/v1/sites/:site_id/devices/config_history/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countSiteDeviceConfigHistoryParams,
    query: ApiModel.countSiteDeviceConfigHistoryQuery,
    response: { 200: ApiModel.countSiteDeviceConfigHistoryResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'countSiteDeviceConfigHistory',
      description:
        'Counts the number of entries in device config history for distinct field with given filters',
      operationId: 'countSiteDeviceConfigHistory',
    },
  })
  .get('/api/v1/sites/:site_id/devices/config_history/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchSiteDeviceConfigHistoryParams,
    query: ApiModel.searchSiteDeviceConfigHistoryQuery,
    response: { 200: ApiModel.searchSiteDeviceConfigHistoryResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'searchSiteDeviceConfigHistory',
      description: 'Search for entries in device config history',
      operationId: 'searchSiteDeviceConfigHistory',
    },
  })
  .get('/api/v1/sites/:site_id/devices/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countSiteDevicesParams,
    query: ApiModel.countSiteDevicesQuery,
    response: { 200: ApiModel.countSiteDevicesResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'countSiteDevices',
      description:
        'Counts the number of entries in ap events history for distinct field with given filters',
      operationId: 'countSiteDevices',
    },
  })
  .get('/api/v1/sites/:site_id/devices/events/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countSiteDeviceEventsParams,
    query: ApiModel.countSiteDeviceEventsQuery,
    response: { 200: ApiModel.countSiteDeviceEventsResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'countSiteDeviceEvents',
      description:
        'Counts the number of entries in ap events history for distinct field with given filters',
      operationId: 'countSiteDeviceEvents',
    },
  })
  .get('/api/v1/sites/:site_id/devices/events/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchSiteDevicesEventsParams,
    query: ApiModel.searchSiteDevicesEventsQuery,
    response: { 200: ApiModel.searchSiteDevicesEventsResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'searchSiteDevicesEvents',
      description: 'Search Devices Events',
      operationId: 'searchSiteDevicesEvents',
    },
  })
  .get('/api/v1/sites/:site_id/devices/export', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.exportSiteDevicesParams,
    response: { 200: ApiModel.exportSiteDevicesResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'exportSiteDevices',
      description: 'To download the exported device information',
      operationId: 'exportSiteDevices',
    },
  })
  .post('/api/v1/sites/:site_id/devices/import', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.importSiteDevicesParams,
    body: ApiModel.importSiteDevicesBody,
    response: { 200: ApiModel.importSiteDevicesResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'importSiteDevices',
      description:
        'Import Information for Multiple Devices\n\nCSV format:\n```csv\nmac,name,map_id,x,y,height,orientation,labels,band_24.power,band_24.bandwidth,band_24.channel,band_24.disabled,band_5.power,band_5.bandwidth,band_5.channel,band_5.disabled,band_6.power,band_6.bandwidth,band_6.channel,band_6.disabled\n5c5b53010101,"AP 1",845a23bf-bed9-e43c-4c86-6fa474be7ae5,30,10,2.3,45,"guest, campus, vip",1,20,0,false,0,40,0,false,17,80,0,false\n```',
      operationId: 'importSiteDevices',
    },
  })
  .get('/api/v1/sites/:site_id/devices/last_config/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countSiteDeviceLastConfigParams,
    query: ApiModel.countSiteDeviceLastConfigQuery,
    response: { 200: ApiModel.countSiteDeviceLastConfigResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'countSiteDeviceLastConfig',
      description:
        'Counts the number of entries in device config history for distinct field with given filters',
      operationId: 'countSiteDeviceLastConfig',
    },
  })
  .get('/api/v1/sites/:site_id/devices/last_config/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchSiteDeviceLastConfigsParams,
    query: ApiModel.searchSiteDeviceLastConfigsQuery,
    response: { 200: ApiModel.searchSiteDeviceLastConfigsResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'searchSiteDeviceLastConfigs',
      description: 'Search Device Last Configs',
      operationId: 'searchSiteDeviceLastConfigs',
    },
  })
  .post('/api/v1/sites/:site_id/devices/reprovision', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.reprovisionSiteAllApsParams,
    response: { 200: ApiModel.reprovisionSiteAllApsResponse200 },
    detail: {
      tags: ['Sites Devices APs'],
      summary: 'reprovisionSiteAllAps',
      description: 'To force all APs to reprovision itself again. ',
      operationId: 'reprovisionSiteAllAps',
    },
  })
  .post('/api/v1/sites/:site_id/devices/reset_radio_config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.resetSiteAllApsToUseRrmParams,
    body: ApiModel.resetSiteAllApsToUseRrmBody,
    response: { 200: ApiModel.resetSiteAllApsToUseRrmResponse200 },
    detail: {
      tags: ['Sites Devices APs'],
      summary: 'resetSiteAllApsToUseRrm',
      description: 'Reset all APs in the Site to use RRM',
      operationId: 'resetSiteAllApsToUseRrm',
    },
  })
  .post('/api/v1/sites/:site_id/devices/restart', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.multiRestartSiteDevicesParams,
    body: ApiModel.multiRestartSiteDevicesBody,
    response: { 200: ApiModel.multiRestartSiteDevicesResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'multiRestartSiteDevices',
      description: 'Note that only the devices that are connected will be restarted.',
      operationId: 'multiRestartSiteDevices',
    },
  })
  .get('/api/v1/sites/:site_id/devices/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchSiteDevicesParams,
    query: ApiModel.searchSiteDevicesQuery,
    response: { 200: ApiModel.searchSiteDevicesResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'searchSiteDevices',
      description: 'Search Device',
      operationId: 'searchSiteDevices',
    },
  })
  .get('/api/v1/sites/:site_id/devices/upgrade', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteDevicesUpgradeParams,
    query: ApiModel.getSiteDevicesUpgradeQuery,
    response: { 200: ApiModel.getSiteDevicesUpgradeResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'getSiteDevicesUpgrade',
      description: 'Get all upgrades for site',
      operationId: 'getSiteDevicesUpgrade',
    },
  })
  .post('/api/v1/sites/:site_id/devices/upgrade', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.multiUpgradeSiteDevicesParams,
    body: 'DeviceUpgrade',
    response: { 200: 'DeviceUpgradeResponse' },
    detail: {
      tags: ['Sites Devices'],
      summary: 'multiUpgradeSiteDevices',
      description:
        'Upgrade Multiple Device\n\n**Note**: this call doesn’t guarantee the devices to be upgraded right away (they may be offline)',
      operationId: 'multiUpgradeSiteDevices',
    },
  })
  .get('/api/v1/sites/:site_id/devices/upgrade/:upgrade_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteUpgradeParams,
    response: { 200: 'DeviceUpgradeResponse' },
    detail: {
      tags: ['Sites Devices'],
      summary: 'getSiteUpgrade',
      description: 'Get Site Device Upgrade',
      operationId: 'getSiteUpgrade',
    },
  })
  .post('/api/v1/sites/:site_id/devices/upgrade/:upgrade_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.cancelSiteDeviceUpgradeParams,
    response: { 200: ApiModel.cancelSiteDeviceUpgradeResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'cancelSiteDeviceUpgrade',
      description:
        'Best effort to cancel an upgrade. Devices which are already upgraded wont be touched',
      operationId: 'cancelSiteDeviceUpgrade',
    },
  })
  .get('/api/v1/sites/:site_id/devices/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteAvailableDeviceVersionsParams,
    query: ApiModel.getSiteAvailableDeviceVersionsQuery,
    response: { 200: ApiModel.getSiteAvailableDeviceVersionsResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'getSiteAvailableDeviceVersions',
      description: 'Get Available Device Versions',
      operationId: 'getSiteAvailableDeviceVersions',
    },
  })
  .post('/api/v1/sites/:site_id/devices/zerioze', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.zeroizeSiteFipsAllApsParams,
    body: ApiModel.zeroizeSiteFipsAllApsBody,
    response: { 200: ApiModel.zeroizeSiteFipsAllApsResponse200 },
    detail: {
      tags: ['Sites Devices APs'],
      summary: 'zeroizeSiteFipsAllAps',
      description: 'Zeroize all FIPS APs in the Site',
      operationId: 'zeroizeSiteFipsAllAps',
    },
  })
  .get('/api/v1/sites/:site_id/devices/:device_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteDeviceParams,
    response: { 200: ApiModel.getSiteDeviceResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'getSiteDevice',
      description: 'Get Device Configuration',
      operationId: 'getSiteDevice',
    },
  })
  .put('/api/v1/sites/:site_id/devices/:device_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSiteDeviceParams,
    body: ApiModel.updateSiteDeviceBody,
    response: { 200: ApiModel.updateSiteDeviceResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'updateSiteDevice',
      description: 'Update Device Configuration',
      operationId: 'updateSiteDevice',
    },
  })
  .delete('/api/v1/sites/:site_id/devices/:device_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteDeviceParams,
    response: { 200: ApiModel.deleteSiteDeviceResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'deleteSiteDevice',
      description: 'Delete Site Device',
      operationId: 'deleteSiteDevice',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/arp', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.arpFromDeviceParams,
    response: { 200: ApiModel.arpFromDeviceResponse200 },
    detail: {
      tags: ['Sites Devices Utilities'],
      summary: 'arpFromDevice',
      description:
        'ARP can be performed on the Device. The output will be available through websocket. As there can be multiple command issued against the same AP at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```json\n{ \n "event": "data", \n "channel": "/sites/4ac1dcf4-9d8b-7211-65c4-057819f0862b/devices/00000000-0000-0000-1000-5c5b350e0060/cmd", \n "data": { \n   "session": "session_id", \n   "raw": \n   "Output": "\\tMAC\\t\\tDEV\\tVLAN\\tRx Packets\\t\\t Rx Bytes\\t\\tTx Packets\\t\\t Tx Bytes\\tFlows\\tIdle sec\\n-----------------------------------------------------------------------------------------------------------------------"\n  } \n}\n```',
      operationId: 'arpFromDevice',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/bounce_port', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.portsBounceFromSwitchParams,
    body: ApiModel.portsBounceFromSwitchBody,
    response: { 200: ApiModel.portsBounceFromSwitchResponse200 },
    detail: {
      tags: ['Sites Devices Switches'],
      summary: 'portsBounceFromSwitch',
      description:
        'Port Bounce can be performed from the Switch.The output will be available through websocket. As there can be multiple command issued against the same AP at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```json\n{\n    "event": "data",\n    "channel": "/sites/4ac1dcf4-9d8b-7211-65c4-057819f0862b/devices/00000000-0000-0000-1000-5c5b350e0060/cmd",\n    "data": {\n        "session": "session_id",\n        "raw": "Port bounce complete."\n    }\n}\n```',
      operationId: 'portsBounceFromSwitch',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/cable_test', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.cableTestFromSwitchParams,
    body: ApiModel.cableTestFromSwitchBody,
    response: { 200: ApiModel.cableTestFromSwitchResponse200 },
    detail: {
      tags: ['Sites Devices Switches'],
      summary: 'cableTestFromSwitch',
      description:
        'TDR can be performed from the Switch. The output will be available through websocket. As there can be multiple command issued against the same Switch at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```json\n{\n    "event": "data",\n    "channel": "/sites/4ac1dcf4-9d8b-7211-65c4-057819f0862b/devices/00000000-0000-0000-1000-5c5b350e0060/cmd",\n    "data": {\n        "session": "session_id",\n        "raw": "Interface TDR detail:\\nTest status : Test successfully executed  ge-0/0/0\\n"\n    }\n}\n```',
      operationId: 'cableTestFromSwitch',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/check_radius_server', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.startSiteSwitchRadiusSyntheticTestParams,
    body: ApiModel.startSiteSwitchRadiusSyntheticTestBody,
    response: { 200: ApiModel.startSiteSwitchRadiusSyntheticTestResponse200 },
    detail: {
      tags: ['Sites Synthetic Tests'],
      summary: 'triggerSiteSwitchRadiusSyntheticTest',
      description:
        'Ping test from the AP to confirm ‘reachability’ of the Radius server. Utilize Juniper EX switch(to which an AP is connected to) radius test capabilities to get details on the Radius Server ‘availability’.',
      operationId: 'startSiteSwitchRadiusSyntheticTest',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/clear_arp', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.clearSiteSsrArpCacheParams,
    body: ApiModel.clearSiteSsrArpCacheBody,
    response: { 200: ApiModel.clearSiteSsrArpCacheResponse200, 400: t.Void() },
    detail: {
      tags: ['Sites Devices WAN Edges'],
      summary: 'clearSiteSsrArpCache',
      description:
        'Clear the entire ARP cache or a subset if arguments are provided.\n\n*Note*: port_id is optional if neither vlan nor ip is specified',
      operationId: 'clearSiteSsrArpCache',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/clear_bgp', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.clearSiteSsrBgpRoutesParams,
    body: ApiModel.clearSiteSsrBgpRoutesBody,
    response: { 200: ApiModel.clearSiteSsrBgpRoutesResponse200, 400: t.Void() },
    detail: {
      tags: ['Sites Devices WAN Edges'],
      summary: 'clearSiteSsrBgpRoutes',
      description: 'Clear routes associated with one or all BGP neighbors',
      operationId: 'clearSiteSsrBgpRoutes',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/clear_bpdu_error', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.clearBpduErrosFromPortsOnSwitchParams,
    body: ApiModel.clearBpduErrosFromPortsOnSwitchBody,
    response: { 200: ApiModel.clearBpduErrosFromPortsOnSwitchResponse200, 400: t.Void() },
    detail: {
      tags: ['Sites Devices Switches'],
      summary: 'clearBpduErrosFromPortsOnSwitch',
      description:
        'Clear bridge protocol data unit (BPDU) error condition caused by the detection of a possible bridging loop from Spanning Tree Protocol (STP) operation that renders the port unoperational.',
      operationId: 'clearBpduErrosFromPortsOnSwitch',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/clear_macs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.clearAllLearnedMacsFromPortOnSwitchParams,
    body: ApiModel.clearAllLearnedMacsFromPortOnSwitchBody,
    response: { 200: ApiModel.clearAllLearnedMacsFromPortOnSwitchResponse200 },
    detail: {
      tags: ['Sites Devices Switches'],
      summary: 'clearAllLearnedMacsFromPortOnSwitch',
      description:
        'Clear all learned MAC addresses, including persistent MAC addresses, on a port.',
      operationId: 'clearAllLearnedMacsFromPortOnSwitch',
    },
  })
  .get('/api/v1/sites/:site_id/devices/:device_id/config_cmd', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteDeviceConfigCmdParams,
    query: ApiModel.getSiteDeviceConfigCmdQuery,
    response: { 200: ApiModel.getSiteDeviceConfigCmdResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'getSiteDeviceConfigCmd',
      description:
        'Get Config CLI Commands\nFor a brown-field switch deployment where we adopted the switch through Adoption Command, we do not wipe out / overwrite the existing config automatically. Instead, we generate CLI commands that we would have generated. The user can inspect, modify, and incorporate this into their existing config manually.\n\nOnce they feel comfortable about the config we generate, they can enable allow_mist_config where we will take full control of their config like a claimed switch',
      operationId: 'getSiteDeviceConfigCmd',
    },
  })
  .put('/api/v1/sites/:site_id/devices/:device_id/ha', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.swapSiteDeviceHaClusterNodeParams,
    body: ApiModel.swapSiteDeviceHaClusterNodeBody,
    response: { 200: ApiModel.swapSiteDeviceHaClusterNodeResponse200 },
    detail: {
      tags: ['Sites Devices WAN Edges HA'],
      summary: 'swapSiteDeviceHaClusterNode',
      description: 'Swap nodes on the HA Cluster',
      operationId: 'swapSiteDeviceHaClusterNode',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/ha', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSiteDeviceHaClusterParams,
    body: ApiModel.createSiteDeviceHaClusterBody,
    response: { 200: ApiModel.createSiteDeviceHaClusterResponse200 },
    detail: {
      tags: ['Sites Devices WAN Edges HA'],
      summary: 'createSiteDeviceHaCluster',
      description:
        'Create HA Cluster\nBoth nodes has to be in the same site. We expect the user to configure ha_sync / ha_data port in port_configs already\n\n### SRX cabling\n\nsee [Chassis Cluster User Guide for SRX Series Devices](https://www.juniper.net/documentation/us/en/software/junos/chassis-cluster-security-devices/topics/concept/chassis-cluster-srx-series-node-interface-understanding.html) Here’s the recommended cabling.\n\n#### SRX300\n\nFrom ZTP / default state, ge-0/0/0 and ge-0/0/7 (SFP) are default WAN ports and will get DHCP IP. However, ge-0/0/0 becomes OOB/fxp0 after cluster is enabled (i.e. using it for reach Mist is not recommended)\n\n1.  form cluster in UI\n2.  configure ge-0/0/7,ge-1/0/7 for WAN (reth0)\n3.  configure ge-0/0/2,ge-1/0/2 for ha_data\n4.  configure ge-0/0/3- for LAN or additional WAN e.g.\n    \n\n``` json\n{\n    "port_config": {\n        "ge-0/0/2,ge-1/0/2": {\n            "usage": "ha_data"\n        },\n        "ge-0/0/7,ge-1/0/7": {\n            "usage": "wan",\n            "redundant": true,\n            "reth_idx": 0,\n            "ip_config": {"type": "dhcp"}\n        },\n    }\n}\n\n```\n\n1.  connect ge-0/0/1 back to back for ha_control\n2.  connect ge-0/0/2 back to back for ha_data\n3.  connect both ge-0/0/7 to uplink switch to WAN and to reach Mist\n4.  power up both devices\n5.  it takes about 30 minutes for the cluster to form\n    \n\n#### SRX320\n\nFrom ZTP / default state, ge-0/0/0, ge-0/0/7 (SFP) and cl-1/0/0 (LTE) are default WAN ports and will get DHCP IP. However, ge-0/0/0 becomes OOB/fxp0 after cluster is enabled (i.e. using it for reach Mist is not recommended)\n\n##### ZTP via ge-0/0/7\n\nSimilar to SRX300\n\n##### ZTP via cl-1/0/0 (LTE)\n\n1.  form cluster in UI\n2.  configure cl-1/0/0, cl-3/0/0 as WAN (reth0)\n3.  configure ge-0/0/2,ge-3/0/2 for ha_data\n4.  same as above\n    \n\n#### SRX340 / SRX345 / SRX380\n\nSRX340/SRX345 has dedicated OOB/fxp0 ports\n\n1.  form cluster in UI\n2.  configure ge-0/0/0,ge-5/0/0 for WAN (reth0)\n3.  configure ge-0/0/2,ge-5/0/2 for ha_data\n4.  configure ge-0/0/3- for LAN or additional WAN\n5.  connect ge-0/0/0 to uplink switch to WAN and to reach Mist\n6.  connect ge-0/0/1 back-to-back for ha_control\n7.  connect ge-0/0/2 back-to-back for ha_data (fabric); or for SRX380, xe-0/0/16 if 10G SFP+ is used\n8.  connect ge-0/0/3- to LAN or additional WANs\n    \n\n#### SRX550\n\nge-0/0/0 becomes OOB/fxp0 after cluster is enabled, make suenable oob_ip_config as dhcp to maintain cloud connectivity\n\n1.  connect ge-0/0/0 to reach Mist (after cluster is fully up, this port becomes OOB/fxp0)\n2.  connect ge-0/0/1 back-to-back for ha_control\n3.  connect ge-0/0/2 back-to-back for ha_data (fabric)\n4.  connect ge-0/0/3 to WAN (after cluster is up, intended to be used for reth0)\n5.  connect ge-0/0/4- to LAN or additional WANs\n    \n\n#### SRX1500\n\nSRX1500 has, additionally, dedicated HA Control port\n\n1.  form cluster in UI\n2.  configure ge-0/0/0,ge-5/0/0 for WAN (reth0)\n3.  configure ge-0/0/1,ge-5/0/1 for ha_data\n4.  configure ge-0/0/2- for LAN or additional WAN\n5.  connect dedicated ha_control back-to-back\n6.  connect ge-0/0/0 to uplink switch to WAN and to reach Mist\n7.  connect ge-0/0/1 back-to-back for ha_data\n8.  connect ge-0/0/2- to LAN or additional WANs\n    \n\n#### SRX4100\n\nSRX4100 has dedicated ha_control and ha_data (fabric) ports\n\n1.  connect dedicated ha_control back-to-back\n2.  connect dedicated ha_data back-to-back\n3.  connect xe-0/0/0 to WAN to reach Mist\n4.  connect xe-0/0/1- to LAN or additional WANs\n    \n\n#### VSRX\n\nWhen standalone, VSRX has fxp0 as first Network Adapter, then ge-0/0/0-N When clustered, VSRX has fxp0, em0, then ge-0/0/0-N\n\n1.  connect net0 (fxp0) to WAN to reach Mist\n2.  connect net1 back-to-back for ha_control\n3.  connect net2 (ge-0/0/0) back-to-back for ha_data (fab0/fab1)\n4.  connect net3 (ge-0/0/1) to WAN, intended to be used for reth0\n5.  connect net4 (ge-0/0/2) to LAN\n    \n\nSRX340/SRX345 has dedicated OOB/fxp0 ports VSRX has fxp0 as first Network Adapter, then ge-0/0/0-N\n\n1.  connect ge-0/0/0 to WAN to reach Mist\n2.  connect ge-0/0/1 back-to-back for ha_control\n3.  connect ge-0/0/2 back-to-back for ha_data (fabric); or for SRX380, xe-0/0/16 if 10G SFP+ is used\n4.  connect ge-0/0/3- to LAN or additional WANs\n    \n\n#### SRX550\n\nge-0/0/0 becomes OOB/fxp0 after cluster is enabled, make suenable oob_ip_config as dhcp to maintain cloud connectivity\n\n1.  connect ge-0/0/0 to reach Mist (after cluster is fully up, this port becomes OOB/fxp0)\n2.  connect ge-0/0/1 back-to-back for ha_control\n3.  connect ge-0/0/2 back-to-back for ha_data (fabric)\n4.  connect ge-0/0/3 to WAN (after cluster is up, intended to be used for reth0)\n5.  connect ge-0/0/4- to LAN or additional WANs\n    \n\n#### SRX1500\n\nSRX1500 has, additionally, dedicated HA Control port\n\n1.  connect dedicated ha_control back-to-back\n2.  connect ge-0/0/0 to WAN to reach mist\n3.  connect ge-0/0/1 back-to-back for ha_data\n4.  connect ge-0/0/2- to LAN or additional WANs\n    \n\n#### SRX4100\n\nSRX4100 has dedicated ha_control and ha_data (fabric) ports\n\n1.  connect dedicated ha_control back-to-back\n2.  connect dedicated ha_data back-to-back\n3.  connect xe-0/0/0 to WAN to reach Mist\n4.  connect xe-0/0/1- to LAN or additional WANs',
      operationId: 'createSiteDeviceHaCluster',
    },
  })
  .delete('/api/v1/sites/:site_id/devices/:device_id/ha', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteDeviceHaClusterParams,
    response: { 200: ApiModel.deleteSiteDeviceHaClusterResponse200 },
    detail: {
      tags: ['Sites Devices WAN Edges HA'],
      summary: 'deleteSiteDeviceHaCluster',
      description: 'Delete HA Cluster',
      operationId: 'deleteSiteDeviceHaCluster',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/image:image_number', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addSiteDeviceImageParams,
    body: ApiModel.addSiteDeviceImageBody,
    response: { 200: ApiModel.addSiteDeviceImageResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'addSiteDeviceImage',
      description: 'Attach up to 3 images to a device',
      operationId: 'addSiteDeviceImage',
    },
  })
  .delete('/api/v1/sites/:site_id/devices/:device_id/image:image_number', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteDeviceImageParams,
    response: { 200: ApiModel.deleteSiteDeviceImageResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'deleteSiteDeviceImage',
      description: 'Delete image from a device',
      operationId: 'deleteSiteDeviceImage',
    },
  })
  .get('/api/v1/sites/:site_id/devices/:device_id/iot', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteDeviceIotPortParams,
    response: { 200: ApiModel.getSiteDeviceIotPortResponse200 },
    detail: {
      tags: ['Sites Devices APs'],
      summary: 'getSiteDeviceIotPort',
      description: 'Returns the current state of each enabled IoT pin configured as an output.',
      operationId: 'getSiteDeviceIotPort',
    },
  })
  .put('/api/v1/sites/:site_id/devices/:device_id/iot', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.setSiteDeviceIotPortParams,
    body: ApiModel.setSiteDeviceIotPortBody,
    response: { 200: ApiModel.setSiteDeviceIotPortResponse200 },
    detail: {
      tags: ['Sites Devices APs'],
      summary: 'setSiteDeviceIotPort',
      description:
        '**Note**: For each IoT pin referenced:\n * The pin must be enabled using the Device `iot_config` API\n * The pin must support the output direction',
      operationId: 'setSiteDeviceIotPort',
    },
  })
  .put('/api/v1/sites/:site_id/devices/:device_id/local_port_config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSiteLocalSwitchPortConfigParams,
    body: 'JunosPortConfig',
    response: { 200: ApiModel.updateSiteLocalSwitchPortConfigResponse200 },
    detail: {
      tags: ['Sites Devices Switches'],
      summary: 'updateSiteLocalSwitchPortConfig',
      description: 'Sometimes HelpDesk Admin needs to change port configs',
      operationId: 'updateSiteLocalSwitchPortConfig',
    },
  })
  .delete('/api/v1/sites/:site_id/devices/:device_id/local_port_config', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteLocalSwitchPortConfigParams,
    response: { 200: ApiModel.deleteSiteLocalSwitchPortConfigResponse200 },
    detail: {
      tags: ['Sites Devices Switches'],
      summary: 'deleteSiteLocalSwitchPortConfig',
      description: 'Sometimes HelpDesk Admin needs to change port configs',
      operationId: 'deleteSiteLocalSwitchPortConfig',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/locate', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.startSiteLocateDeviceParams,
    response: { 200: ApiModel.startSiteLocateDeviceResponse200 },
    detail: {
      tags: ['Sites Devices APs'],
      summary: 'startSiteLocateDevice',
      description:
        'Locate a Device by blinking it’s LED, it’s a persisted state that has to be stopped by calling Stop Locating API',
      operationId: 'startSiteLocateDevice',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/ping', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.pingFromDeviceParams,
    body: ApiModel.pingFromDeviceBody,
    response: { 200: ApiModel.pingFromDeviceResponse200 },
    detail: {
      tags: ['Sites Devices Utilities'],
      summary: 'pingFromDevice',
      description:
        'Ping from AP, Switch and SSR\n\nPing can be performed from the Device. The output will be available through websocket. As there can be multiple command issued against the same AP at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```json\n{\n    "event": "data",\n    "channel": "/sites/4ac1dcf4-9d8b-7211-65c4-057819f0862b/devices/00000000-0000-0000-1000-5c5b350e0060/cmd",\n    "data": {\n        "session": "session_id",\n        "raw": "64 bytes from 23.211.0.110: seq=8 ttl=58 time=12.323 ms\\n"\n    }\n}\n```',
      operationId: 'pingFromDevice',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/poll_stats', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.pollSiteSwitchStatsParams,
    response: { 200: ApiModel.pollSiteSwitchStatsResponse200 },
    detail: {
      tags: ['Sites Devices Switches'],
      summary: 'pollSiteSwitchStats',
      description:
        'This API can be used to poll statistics from the Switch proactively once. After it is called, the statistics will be pushed back to the cloud within the statistics interval.',
      operationId: 'pollSiteSwitchStats',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/release_dhcp', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.releaseSiteSsrDhcpLeaseParams,
    body: ApiModel.releaseSiteSsrDhcpLeaseBody,
    response: { 200: ApiModel.releaseSiteSsrDhcpLeaseResponse200, 400: t.Void() },
    detail: {
      tags: ['Sites Devices WAN Edges'],
      summary: 'releaseSiteSsrDhcpLease',
      description: 'Releases an active DHCP lease.',
      operationId: 'releaseSiteSsrDhcpLease',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/request_ztp_password', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteDeviceZtpPasswordParams,
    response: { 200: ApiModel.getSiteDeviceZtpPasswordResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'getSiteDeviceZtpPassword',
      description:
        'In the case where soemthing happens during/after ZTP, the root-password is modified (required for ZTP to set up outbound-ssh) but the user-defined password config has not be configured. This API can be used to retrieve the temporary password.',
      operationId: 'getSiteDeviceZtpPassword',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/resolve_dns', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.testSiteSsrDnsResolutionParams,
    response: { 200: ApiModel.testSiteSsrDnsResolutionResponse200 },
    detail: {
      tags: ['Sites Devices WAN Edges'],
      summary: 'testSiteSsrDnsResolution',
      description:
        'DNS resolutions are performed on the Device. The output will be available through websocket. As there can be multiple command issued against the same SSR at the same time and the output all goes through the same websocket stream, `session` is used for demux.\n \n #### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```\n Router      | Hostname               | Resolved | Last Resolved        | Expiration\n-------------|------------------------|----------|----------------------|---------------------\n test-device | xxx.yyy.net            | Y        | 2022-03-28T03:56:49Z | 2022-03-28T03:57:49Z\n```',
      operationId: 'testSiteSsrDnsResolution',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/restart', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.restartSiteDeviceParams,
    body: ApiModel.restartSiteDeviceBody,
    response: { 200: ApiModel.restartSiteDeviceResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'restartSiteDevice',
      description: 'Restart / Reboot a device',
      operationId: 'restartSiteDevice',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/service_ping', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.servicePingFromSsrParams,
    body: ApiModel.servicePingFromSsrBody,
    response: { 200: ApiModel.servicePingFromSsrResponse200 },
    detail: {
      tags: ['Sites Devices WAN Edges'],
      summary: 'servicePingFromSsr',
      description:
        'Ping from SSR\n\nService Ping can be performed from the Device. The output will be available through websocket. As there can be multiple command issued against the same device at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```json\n{\n    "event": "data",\n    "channel": "/sites/4ac1dcf4-9d8b-7211-65c4-057819f0862b/devices/00000000-0000-0000-1000-5c5b350e0060/cmd",\n    "data": {\n        "session": "session_id",\n        "raw": "64 bytes from 23.211.0.110: seq=8 ttl=58 time=12.323 ms\\n"\n    }\n}\n```',
      operationId: 'servicePingFromSsr',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/show_route', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteSsrAndSrxRoutesParams,
    body: ApiModel.getSiteSsrAndSrxRoutesBody,
    response: { 200: ApiModel.getSiteSsrAndSrxRoutesResponse200 },
    detail: {
      tags: ['Sites Devices WAN Edges'],
      summary: 'getSiteSsrAndSrxRoutes',
      description:
        'Get routes from the Device. The output will be available through websocket. As there can be multiple command issued against the same device at the same time and the output all goes through the same websocket stream, `session` is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```\nshow service-path\n\nService    Service-route     Type              Destination  Next-Hop  Interface  Vector  Cost  Rate  Capacity        State\n\nWeb        web-route1        service-agent     4.4.4.4      1.1.1.2     lan        red     10    1    200/3000       Up*\nWeb        web-route1        service-agent     4.4.4.4      1.1.1.3     lan        red     10    1    200/3000       Up\nWeb        web-route2        service-agent     5.5.5.5      2.2.2.2     lan       blue     20    2    50/unlimited   Down\nLogin      <None>            BgpOverSVR        10.1.1.1     1.2.3.4     wan        red     10    3        -          Up\nLogin      <None>            BgpOverSVR        11.1.1.1     1.2.3.4     wan        red     10    1        -          Up\nApp1       <None>            Routed                -           -         -          -      -     -        -          -\nApp1       learned-routed    Routed                -           -         -          -      -     -        -          -\n```',
      operationId: 'getSiteSsrAndSrxRoutes',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/show_session', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteSsrAndSrxSessionsParams,
    body: ApiModel.getSiteSsrAndSrxSessionsBody,
    response: { 200: ApiModel.getSiteSsrAndSrxSessionsResponse200 },
    detail: {
      tags: ['Sites Devices WAN Edges'],
      summary: 'getSiteSsrAndSrxSessions',
      description:
        'Get active sessions passing through the Device. The output will be available through websocket. As there can be multiple command issued against the same device at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```\nadmin@ssr.node# show sessions\nFri 2020-04-17 16:55:34 UTC\n\nNode: node1\n\n====================================== ===== ============= =========== ========== ====== ======= ================= ========== ================= =========== ================= ========== =================== ========= =================\n Session Id                             Dir   Service       Tenant      Dev Name   VLAN   Proto   Src IP            Src Port   Dest IP           Dest Port   NAT IP            NAT Port   Payload Encrypted   Timeout   Uptime\n====================================== ===== ============= =========== ========== ====== ======= ================= ========== ================= =========== ================= ========== =================== ========= =================\n 01187fb8-765a-45e5-ae90-37d77f15e292   fwd   Internet      lanSubnet   lan           0   udp     192.168.0.28         44674   35.166.173.18          9930   96.230.191.130       19569   false                   154   0 days  0:00:28\n 01187fb8-765a-45e5-ae90-37d77f15e292   rev   Internet      lanSubnet   wan           0   udp     35.166.173.18         9930   96.230.191.130        19569   0.0.0.0                  0   false                   154   0 days  0:00:28\n 0859a4ae-bcff-4aa6-b812-79a5236a6c13   fwd   Internet      lanSubnet   lan           0   tcp     192.168.0.41         60843   17.249.171.246          443   96.230.191.130       51941   false                     2   0 days  0:00:10\n\n```',
      operationId: 'getSiteSsrAndSrxSessions',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/snapshot', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSiteDeviceSnapshotParams,
    response: {
      200: ApiModel.createSiteDeviceSnapshotResponse200,
      400: ApiModel.createSiteDeviceSnapshotResponse400,
    },
    detail: {
      tags: ['Sites Devices Utilities'],
      summary: 'createSiteDeviceSnapshot',
      description:
        'Create recovery device snapshot (Available on Junos OS EX2300-, EX3400-, EX4400- devices)',
      operationId: 'createSiteDeviceSnapshot',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/support', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.uploadSiteDeviceSupportFileParams,
    body: ApiModel.uploadSiteDeviceSupportFileBody,
    response: { 200: ApiModel.uploadSiteDeviceSupportFileResponse200, 400: t.Void() },
    detail: {
      tags: ['Sites Devices'],
      summary: 'uploadSiteDeviceSupportFile',
      description:
        'Support / Upload device support files\n\n#### Info Param\n**Parameter**|**Type**|**Description** \n :-------------: |:-------------: |:-------------: \nprocess|string|Upload 1 file with output of show system processes extensive\noutbound-ssh|string|Upload 1 file that concatenates all /var/log/outbound-ssh.log* files\nmessages|string|Upload 1 to 10 /var/log/messages* files\ncore-dumps|string|Upload all core dump files, if any\nfull|string|Upload 1 file with output of request support information, 1 file that concatenates all /var/log/outbound-ssh.log files, all core dump files, and the 3 most recent /var/log/messages files',
      operationId: 'uploadSiteDeviceSupportFile',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/synthetic_test', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.StartSiteDeviceSyntheticTestParams,
    body: ApiModel.StartSiteDeviceSyntheticTestBody,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Sites Synthetic Tests'],
      summary: 'triggerSiteDeviceSyntheticTest',
      description: 'Device Synthetic Test\n',
      operationId: 'StartSiteDeviceSyntheticTest',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/traceroute', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tracerouteFromDeviceParams,
    body: ApiModel.tracerouteFromDeviceBody,
    response: { 200: ApiModel.tracerouteFromDeviceResponse200 },
    detail: {
      tags: ['Sites Devices Utilities'],
      summary: 'tracerouteFromDevice',
      description:
        'Traceroute can be performed from the Device. The output will be available through websocket. As there can be multiple command issued against the same AP at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```',
      operationId: 'tracerouteFromDevice',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/unlocate', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.stopSiteLocateDeviceParams,
    response: { 200: ApiModel.stopSiteLocateDeviceResponse200 },
    detail: {
      tags: ['Sites Devices APs'],
      summary: 'stopSiteLocateDevice',
      description: 'Stop Locate a Device',
      operationId: 'stopSiteLocateDevice',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/upgrade', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.upgradeSiteDeviceParams,
    body: ApiModel.upgradeSiteDeviceBody,
    response: { 200: ApiModel.upgradeSiteDeviceResponse200 },
    detail: {
      tags: ['Sites Devices'],
      summary: 'upgradeSiteDevice',
      description: 'Device Upgrade',
      operationId: 'upgradeSiteDevice',
    },
  })
  .get('/api/v1/sites/:site_id/devices/:device_id/vc', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteVirtualChassisParams,
    response: { 200: ApiModel.getSiteVirtualChassisResponse200 },
    detail: {
      tags: ['Sites Devices Switches Virtual Chassis'],
      summary: 'getSiteVirtualChassis',
      description:
        'Get VC Status\n\nThe API returns a combined view of the VC status which includes topology and stats_',
      operationId: 'getSiteVirtualChassis',
    },
  })
  .put('/api/v1/sites/:site_id/devices/:device_id/vc', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSiteVirtualChassisMemberParams,
    body: 'DeviceSwitchVc',
    response: { 200: ApiModel.updateSiteVirtualChassisMemberResponse200 },
    detail: {
      tags: ['Sites Devices Switches Virtual Chassis'],
      summary: 'updateSiteVirtualChassisMember',
      description:
        'The VC creation and adding member switch API will update the device’s virtual chassis config which is applied after VC is formed to create JUNOS pre-provisioned virtual chassis configuration.\n\n## Change to use preprovisioned VC\nTo switch the VC to use preprovisioned VC, enable preprovisioned in virtual_chassis config. Both vc_role master and backup will be matched to routing-engine role in Junos preprovisioned VC config. Member-id will be determined by the sequence of listed members.\n\nNotice: to configure preprovisioned VC, every member of the VC must be presented in members or the confg push will be failed.\n\n## Add new members\nFor models (e.g. EX4300 and up) having dedicated VC ports, it is easier to add new member switches into a VC by just connecting cables with the dedicated VC ports. Cloud will detect the new members and update the inventory.\n\nFor EX2300 VC, adding new members requires to follow the procedures below:\n1. Powering on the new member switches and ensuring cables are not connected to any VC ports.\n2. Claim or adopt all new member switches under the VC’s organization Inventory\n3. Assign all new member switches to the same Site as the VC\n4. Invoke vc command to add switches to the VC.\n5. Connect the cables to the VC ports for these switches\n6. After a while, the Org’s Inventory shows this new switches has been added into the VC.\n\n## Removing member switch\nTo remove a member switch from the VC, following the procedures below:\n\n1. Ensuring the VC is connected to the cloud first\n2. Unplug the cable from the VC port of the switch\n3. Waiting for the VC state (vc_state) of this switch is changed to not-present\n4. Invoke update_vc with remove to remove this switch from the VC\n5. The Org’s Inventory shows the switch is removed.\n\nPlease notice that member ID 0 (fpc0) cannot be removed. When a VC has two switches left, unpluging the cable may result in the situation that fpc0 becomes a line card (LC). When this situation is happened, please re-plug in the cable, wait for both switches becoming present (show virtual-chassis) and then removing the cable again.\n\n## Renumber a member switch\nWhen a member switch doesn’t work properly and needed to be replaced, the renumber API could be used. The following two types of renumber are supported:\n\n1. Replace a non-fpc0 member switch\n2. Replace fpc0. When fpc0 is relaced, PAPI device config and JUNOS config will be both updated.\n\nFor renumber to work, the following procedures are needed: \n1. Ensuring the VC is connected to the cloud and the state of the member switch to be replaced must be non present. \n2. Adding the new member switch to the VC \n3. Waiting for the VC state (vc_state) of this VC to be updated to API server \n4. Invoke vc with renumber to replace the new member switch from fpc X to',
      operationId: 'updateSiteVirtualChassisMember',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/vc', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSiteVirtualChassisParams,
    body: 'DeviceSwitchVc',
    response: { 200: ApiModel.createSiteVirtualChassisResponse200 },
    detail: {
      tags: ['Sites Devices Switches Virtual Chassis'],
      summary: 'createSiteVirtualChassis',
      description:
        'For models (e.g. EX3400 and up) having dedicated VC ports, it is easier to form a VC by just connecting cables with the dedicated VC ports. Cloud will detect the new VC and update the inventory.\n\nIn case that the user would like to choose the dedicated switch as a VC master. Or for EX2300-C-12P and EX2300-C-12T which doesn’t have dedicated VC ports, below are procedures to automate the VC creation:\n\n1. Power on the switch that is choosen as the VC master first. And the powering on the other member switches.\n2. Claim or adopt all these switches under the same organization’s Inventory\n3. Assign these switches into the same Site\n4. Invoke vc command on the switch choosen to be the VC master. For EX2300-C-12P, VC ports will be created automatically.\n5. Connect the cables to the VC ports for these switches\n6. Wait for the VC to be formed. The Org’s inventory will be updated for the new VC.',
      operationId: 'createSiteVirtualChassis',
    },
  })
  .delete('/api/v1/sites/:site_id/devices/:device_id/vc', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteVirtualChassisParams,
    response: { 200: ApiModel.deleteSiteVirtualChassisResponse200 },
    detail: {
      tags: ['Sites Devices Switches Virtual Chassis'],
      summary: 'deleteSiteVirtualChassis',
      description:
        'When all the member switches of VC are removed and only member ID 0 is left, the cloud would detect this situation and automatically changes the single switch to non-VC role.\n\nFor some unexpected cases that the VC is gone and disconncted, the API below could be used to change the state of VC’s switches to be standalone. After it is executed, all the switches will be shown as standalone switches under Inventory.',
      operationId: 'deleteSiteVirtualChassis',
    },
  })
  .post('/api/v1/sites/:site_id/devices/:device_id/vc/vc_port', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.setSiteVcPortParams,
    body: ApiModel.setSiteVcPortBody,
    response: { 200: ApiModel.setSiteVcPortResponse200 },
    detail: {
      tags: ['Sites Devices Switches Virtual Chassis'],
      summary: 'setSiteVcPort',
      description: 'Set VC port',
      operationId: 'setSiteVcPort',
    },
  })
  .get('/api/v1/sites/:site_id/events/fast_roam', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteRoamingEventsParams,
    query: ApiModel.getSiteRoamingEventsQuery,
    response: { 200: ApiModel.getSiteRoamingEventsResponse200 },
    detail: {
      tags: ['Sites Events'],
      summary: 'getSiteRoamingEvents',
      description: 'Roaming Events data',
      operationId: 'getSiteRoamingEvents',
    },
  })
  .get('/api/v1/sites/:site_id/events/interference', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteInterferenceEventsParams,
    query: ApiModel.getSiteInterferenceEventsQuery,
    response: { 200: ApiModel.getSiteInterferenceEventsResponse200 },
    detail: {
      tags: ['Sites Events'],
      summary: 'getSiteInterferenceEvents',
      description: 'Get Interference Events',
      operationId: 'getSiteInterferenceEvents',
    },
  })
  .get('/api/v1/sites/:site_id/events/system/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countSiteSystemEventsParams,
    query: ApiModel.countSiteSystemEventsQuery,
    response: { 200: ApiModel.countSiteSystemEventsResponse200 },
    detail: {
      tags: ['Sites Events'],
      summary: 'countSiteSystemEvents',
      description: 'Count System Events',
      operationId: 'countSiteSystemEvents',
    },
  })
  .get('/api/v1/sites/:site_id/events/system/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchSiteSystemEventsParams,
    query: ApiModel.searchSiteSystemEventsQuery,
    response: { 200: ApiModel.searchSiteSystemEventsResponse200 },
    detail: {
      tags: ['Sites Events'],
      summary: 'searchSiteSystemEvents',
      description: 'Search System Events',
      operationId: 'searchSiteSystemEvents',
    },
  })
  .get('/api/v1/sites/:site_id/evpn_topologies', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteEvpnTopologiesParams,
    response: { 200: 'JunosEvpnTopology' },
    detail: {
      tags: ['Sites Devices Switches EVPN'],
      summary: 'getSiteEvpnTopologies',
      description: 'Get the existing EVPN topology',
      operationId: 'getSiteEvpnTopologies',
    },
  })
  .post('/api/v1/sites/:site_id/evpn_topologies', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSiteEvpnTopologyParams,
    body: 'JunosEvpnTopology',
    response: { 200: 'JunosEvpnTopology' },
    detail: {
      tags: ['Sites Devices Switches EVPN'],
      summary: 'createSiteEvpnTopology',
      description:
        'While all the `evpn_id` / `downlink_ips` can be specifidd by hand, the easiest way is to call the `build_vpn_topology` API, allowing you to examine the diff, and update it yourself. You can also simply call it with `overwrite=true` which will apply the updates for you.\n\n**Notes:**\n1. You can use `core` / `distribution` / `access` to create a CLOS topology\n2. You can also use `core` / `distribution` to form a 2-tier EVPN topology where ESI-Lag is configured distribution to connect to access switches\n3. In a small/medium campus, `collapsed-core` can be used where core switches are the inter-connected to do EVPN\n4. The API uses a few pre-defined parameters and best-practices to generate the configs. It can be customized by using `evpn_options` in Site Setting / Network Template. (e.g. a different subnet for the underlay)\n\n#### Collapsed Core\nIn a small-medium campus, EVPN can also be enabled only at the core switches (up to 4) by assigning all participating switches with `collapsed-core role`. When there are more than 2 switches, a ring-like topology will be formed.\n\n#### ESI-Lag\nIf the access switchess does not have EVPN support, you can take advantage of EVPN by setting up ESI-Lag on distribution switches\n\n#### Leaf / Access / Collapsed-Core\nFor leaf nodes in a EVPN topology, you’d have to configure the IPs for networks that would participate in EVPN. Optionally, VRFs to isolate traffic from one tenant verus another',
      operationId: 'createSiteEvpnTopology',
    },
  })
  .get('/api/v1/sites/:site_id/evpn_topologies/:evpn_topology_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteEvpnTolopogyParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Sites Devices Switches EVPN'],
      summary: 'getSiteEvpnTolopogy',
      description: 'Get One EVPN Topology Detail',
      operationId: 'getSiteEvpnTolopogy',
    },
  })
  .put('/api/v1/sites/:site_id/evpn_topologies/:evpn_topology_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSiteEvpnTopologyParams,
    body: 'JunosEvpnTopology',
    response: { 200: 'JunosEvpnTopology' },
    detail: {
      tags: ['Sites Devices Switches EVPN'],
      summary: 'updateSiteEvpnTopology',
      description: 'Update the EVPN Topolgy',
      operationId: 'updateSiteEvpnTopology',
    },
  })
  .delete('/api/v1/sites/:site_id/evpn_topologies/:evpn_topology_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteEvpnTopologyParams,
    response: { 200: ApiModel.deleteSiteEvpnTopologyResponse200 },
    detail: {
      tags: ['Sites Devices Switches EVPN'],
      summary: 'deleteSiteEvpnTopology',
      description: 'Delete the site EVPN Topology',
      operationId: 'deleteSiteEvpnTopology',
    },
  })
  .get('/api/v1/sites/:site_id/guests', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteAllGuestAuthorizationsParams,
    query: ApiModel.getSiteAllGuestAuthorizationsQuery,
    response: { 200: ApiModel.getSiteAllGuestAuthorizationsResponse200 },
    detail: {
      tags: ['Sites Guests'],
      summary: 'getSiteAllGuestAuthorizations',
      description: 'Get Guest Authorizations',
      operationId: 'getSiteAllGuestAuthorizations',
    },
  })
  .get('/api/v1/sites/:site_id/guests/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countSiteGuestAuthorizationsParams,
    query: ApiModel.countSiteGuestAuthorizationsQuery,
    response: { 200: ApiModel.countSiteGuestAuthorizationsResponse200 },
    detail: {
      tags: ['Sites Guests'],
      summary: 'countSiteGuestAuthorizations',
      description: 'Count Authorized Guest',
      operationId: 'countSiteGuestAuthorizations',
    },
  })
  .get('/api/v1/sites/:site_id/guests/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchSiteGuestAuthorizationParams,
    query: ApiModel.searchSiteGuestAuthorizationQuery,
    response: { 200: ApiModel.searchSiteGuestAuthorizationResponse200 },
    detail: {
      tags: ['Sites Guests'],
      summary: 'searchSiteGuestAuthorization',
      description: 'Search Authorized Guest',
      operationId: 'searchSiteGuestAuthorization',
    },
  })
  .get('/api/v1/sites/:site_id/guests/:guest_mac', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteGuestAuthorizationParams,
    response: { 200: 'Guest' },
    detail: {
      tags: ['Sites Guests'],
      summary: 'getSiteGuestAuthorization',
      description: 'Get Guest Authorization',
      operationId: 'getSiteGuestAuthorization',
    },
  })
  .put('/api/v1/sites/:site_id/guests/:guest_mac', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSiteGuestAuthorizationParams,
    body: 'Guest',
    response: { 200: 'Guest' },
    detail: {
      tags: ['Sites Guests'],
      summary: 'updateSiteGuestAuthorization',
      description: 'Update Guest Authorization  ',
      operationId: 'updateSiteGuestAuthorization',
    },
  })
  .delete('/api/v1/sites/:site_id/guests/:guest_mac', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteGuestAuthorizationParams,
    response: { 200: ApiModel.deleteSiteGuestAuthorizationResponse200 },
    detail: {
      tags: ['Sites Guests'],
      summary: 'deleteSiteGuestAuthorization',
      description: 'Delete Guest Authorization',
      operationId: 'deleteSiteGuestAuthorization',
    },
  })
  .get('/api/v1/sites/:site_id/insights/client/:client_mac/:metric', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteInsightMetricsForClientParams,
    query: ApiModel.getSiteInsightMetricsForClientQuery,
    response: { 200: ApiModel.getSiteInsightMetricsForClientResponse200 },
    detail: {
      tags: ['Sites Insights'],
      summary: 'getSiteInsightMetricsForClient',
      description:
        'Get Client Insight Metrics\nSee metrics possibilities at /api/v1/const/insight_metrics',
      operationId: 'getSiteInsightMetricsForClient',
    },
  })
  .get('/api/v1/sites/:site_id/insights/device/:device_mac/:metric', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteInsightMetricsForDeviceParams,
    query: ApiModel.getSiteInsightMetricsForDeviceQuery,
    response: { 200: ApiModel.getSiteInsightMetricsForDeviceResponse200 },
    detail: {
      tags: ['Sites Insights'],
      summary: 'getSiteInsightMetricsForDevice',
      description:
        'Get AP Insight Metrics\nSee metrics possibilities at /api/v1/const/insight_metrics',
      operationId: 'getSiteInsightMetricsForDevice',
    },
  })
  .get('/api/v1/sites/:site_id/insights/rogues', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteRogueAPsParams,
    query: ApiModel.getSiteRogueAPsQuery,
    response: { 200: ApiModel.getSiteRogueAPsResponse200 },
    detail: {
      tags: ['Sites Insights'],
      summary: 'getSiteRogueAPs',
      description: 'Get Site Rogue/Neighbor APs',
      operationId: 'getSiteRogueAPs',
    },
  })
  .get('/api/v1/sites/:site_id/insights/rogues/clients', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteRogueClientsParams,
    query: ApiModel.getSiteRogueClientsQuery,
    response: { 200: ApiModel.getSiteRogueClientsResponse200 },
    detail: {
      tags: ['Sites Insights'],
      summary: 'getSiteRogueClients',
      description: 'Get Rogue Clients',
      operationId: 'getSiteRogueClients',
    },
  })
  .get('/api/v1/sites/:site_id/insights/:metric', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteInsightMetricsParams,
    query: ApiModel.getSiteInsightMetricsQuery,
    response: { 200: ApiModel.getSiteInsightMetricsResponse200 },
    detail: {
      tags: ['Sites Insights'],
      summary: 'getSiteInsightMetrics',
      description:
        'Get Site Insight Metrics\nSee metrics possibilities at /api/v1/const/insight_metrics',
      operationId: 'getSiteInsightMetrics',
    },
  })
  .get('/api/v1/sites/:site_id/licenses/usages', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteLicenseUsageParams,
    response: { 200: ApiModel.getSiteLicenseUsageResponse200 },
    detail: {
      tags: ['Sites Licenses'],
      summary: 'getSiteLicenseUsage',
      description:
        'This shows license usage (i.e. needed) based on the features enabled for the site.',
      operationId: 'getSiteLicenseUsage',
    },
  })
  .get('/api/v1/sites/:site_id/location/coverage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteBeamCoverageOverviewParams,
    query: ApiModel.getSiteBeamCoverageOverviewQuery,
    response: { 200: ApiModel.getSiteBeamCoverageOverviewResponse200 },
    detail: {
      tags: ['Sites Location'],
      summary: 'getSiteBeamCoverageOverview',
      description: 'Get Beam Coverage Overview',
      operationId: 'getSiteBeamCoverageOverview',
    },
  })
  .get('/api/v1/sites/:site_id/location/ml/current', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteMachineLearningCurrentStatParams,
    query: ApiModel.getSiteMachineLearningCurrentStatQuery,
    response: { 200: ApiModel.getSiteMachineLearningCurrentStatResponse200 },
    detail: {
      tags: ['Sites Location'],
      summary: 'getSiteMachineLearningCurrentStat',
      description:
        'Get Machine Learning Current Stat\nFor each VBLE AP, it has ML model parameters (e.g. Path-loss-estimate, Intercept) as well as completion indicators (Level and PercentageComplete). For the completeness, ML takes N sample to finish its first level and use N*0.25 samples to complete each successive level. When a device is moved, the completeness will be reset as it has to re-learn.',
      operationId: 'getSiteMachineLearningCurrentStat',
    },
  })
  .get('/api/v1/sites/:site_id/location/ml/defaults', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteDefaultPlfForModelsParams,
    response: { 200: ApiModel.getSiteDefaultPlfForModelsResponse200 },
    detail: {
      tags: ['Sites Location'],
      summary: 'getSiteDefaultPlfForModels',
      description: 'Get Default PLF for Models',
      operationId: 'getSiteDefaultPlfForModels',
    },
  })
  .put('/api/v1/sites/:site_id/location/ml/device/:device_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.overwriteSiteMlForDeviceParams,
    body: 'ModelMl',
    response: { 200: ApiModel.overwriteSiteMlForDeviceResponse200 },
    detail: {
      tags: ['Sites Location'],
      summary: 'overwriteSiteMlForDevice',
      description: 'Overwrite ML For Device',
      operationId: 'overwriteSiteMlForDevice',
    },
  })
  .delete('/api/v1/sites/:site_id/location/ml/device/:device_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.clearSiteMlOverwriteForDeviceParams,
    response: { 200: ApiModel.clearSiteMlOverwriteForDeviceResponse200 },
    detail: {
      tags: ['Sites Location'],
      summary: 'clearSiteMlOverwriteForDevice',
      description: 'Clear ML Overwrite for Device',
      operationId: 'clearSiteMlOverwriteForDevice',
    },
  })
  .put('/api/v1/sites/:site_id/location/ml/map/:map_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.overwriteSiteMlForMapParams,
    body: 'ModelMl',
    response: { 200: ApiModel.overwriteSiteMlForMapResponse200 },
    detail: {
      tags: ['Sites Location'],
      summary: 'overwriteSiteMlForMap',
      description: 'Overwrite ML For Map',
      operationId: 'overwriteSiteMlForMap',
    },
  })
  .delete('/api/v1/sites/:site_id/location/ml/map/:map_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.clearSiteMlOverwriteForMapParams,
    response: { 200: ApiModel.clearSiteMlOverwriteForMapResponse200 },
    detail: {
      tags: ['Sites Location'],
      summary: 'clearSiteMlOverwriteForMap',
      description: 'Clear ML Overwrite for Map',
      operationId: 'clearSiteMlOverwriteForMap',
    },
  })
  .post('/api/v1/sites/:site_id/location/ml/reset/map/:map_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.resetSiteMlStatsByMapParams,
    response: { 200: ApiModel.resetSiteMlStatsByMapResponse200 },
    detail: {
      tags: ['Sites Location'],
      summary: 'resetSiteMlStatsByMap',
      description: 'Reset ML Stats by Map',
      operationId: 'resetSiteMlStatsByMap',
    },
  })
  .get('/api/v1/sites/:site_id/location/ml/updates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteMachineLearningEventsParams,
    query: ApiModel.getSiteMachineLearningEventsQuery,
    response: { 200: ApiModel.getSiteMachineLearningEventsResponse200 },
    detail: {
      tags: ['Sites Location'],
      summary: 'getSiteMachineLearningEvents',
      description: 'Get Machine Learning Events',
      operationId: 'getSiteMachineLearningEvents',
    },
  })
  .get('/api/v1/sites/:site_id/maps', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteMapsParams,
    response: { 200: ApiModel.getSiteMapsResponse200 },
    detail: {
      tags: ['Sites Maps'],
      summary: 'getSiteMaps',
      description: 'Get Site Maps',
      operationId: 'getSiteMaps',
    },
  })
  .post('/api/v1/sites/:site_id/maps', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSiteMapParams,
    body: 'Map',
    response: { 200: 'Map' },
    detail: {
      tags: ['Sites Maps'],
      summary: 'createSiteMap',
      description: 'Create Site Map',
      operationId: 'createSiteMap',
    },
  })
  .post('/api/v1/sites/:site_id/maps/import', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.importSiteMapsParams,
    body: ApiModel.importSiteMapsBody,
    response: { 200: ApiModel.importSiteMapsResponse200 },
    detail: {
      tags: ['Sites Maps'],
      summary: 'importSiteMaps',
      description:
        'Import data from files is a multipart POST which has an file, an optional json, and an optional csv, to create floorplan, assign matching inventory to specific site, place ap if name or mac matches\n\n# CSV File Format\n```csv\nVendor AP name,Mist AP Mac\nUS Office AP-2 - 5c:5b:35:00:00:02,5c5b35000002\n``` ',
      operationId: 'importSiteMaps',
    },
  })
  .get('/api/v1/sites/:site_id/maps/:map_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteMapParams,
    response: { 200: 'Map' },
    detail: {
      tags: ['Sites Maps'],
      summary: 'getSiteMap',
      description: 'Get Site Map Details',
      operationId: 'getSiteMap',
    },
  })
  .put('/api/v1/sites/:site_id/maps/:map_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSiteMapParams,
    body: 'Map',
    response: { 200: 'Map' },
    detail: {
      tags: ['Sites Maps'],
      summary: 'updateSiteMap',
      description: 'Update Site Map',
      operationId: 'updateSiteMap',
    },
  })
  .delete('/api/v1/sites/:site_id/maps/:map_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteMapParams,
    response: { 200: ApiModel.deleteSiteMapResponse200 },
    detail: {
      tags: ['Sites Maps'],
      summary: 'deleteSiteMap',
      description: 'Delete Site Map',
      operationId: 'deleteSiteMap',
    },
  })
  .post('/api/v1/sites/:site_id/maps/:map_id/auto_orient', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.startSiteApAutoOrientationParams,
    response: { 200: ApiModel.startSiteApAutoOrientationResponse200 },
    detail: {
      tags: ['Sites Maps'],
      summary: 'startSiteApAutoOrientation',
      description: 'This API is used to trigger a map for Auto orientation',
      operationId: 'startSiteApAutoOrientation',
    },
  })
  .delete('/api/v1/sites/:site_id/maps/:map_id/auto_orient', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteApAutoOrientationParams,
    response: { 200: ApiModel.deleteSiteApAutoOrientationResponse200, 400: t.Void() },
    detail: {
      tags: ['Sites Maps'],
      summary: 'deleteSiteApAutoOrientation',
      description: 'This API is called to force stop auto placement for a given map',
      operationId: 'deleteSiteApAutoOrientation',
    },
  })
  .get('/api/v1/sites/:site_id/maps/:map_id/auto_placement', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteApAutoPlacementParams,
    response: { 200: ApiModel.getSiteApAutoPlacementResponse200 },
    detail: {
      tags: ['Sites Maps'],
      summary: 'getSiteApAutoplacement',
      description:
        'This API is called to view the current status of auto placement for a given map.',
      operationId: 'getSiteApAutoPlacement',
    },
  })
  .post('/api/v1/sites/:site_id/maps/:map_id/auto_placement', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.runSiteApAutoplacementParams,
    body: ApiModel.runSiteApAutoplacementBody,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Sites Maps'],
      summary: 'runSiteApAutoplacement',
      description:
        'This API is called to trigger a map for auto placement. For auto placement feature to work, RTT-FTM data need to be collected from the APs on the map. This scan is disruptive and therefore the user must be notified of service disrution during the functioning of auto placement Repeated POST to this endpoint while a map is still running will be rejected.\n\nList of devices to provide suggestions for is an optional parameter that can be given to this API. This will provide autoplacement suggestions only for the devices specified. If no list of devices is provided, all APs asociated with that map are considered by default',
      operationId: 'runSiteApAutoplacement',
    },
  })
  .delete('/api/v1/sites/:site_id/maps/:map_id/auto_placement', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteApAutoplacementParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Sites Maps'],
      summary: 'deleteSiteApAutoplacement',
      description: 'This API is called to force stop auto placement for a given map',
      operationId: 'deleteSiteApAutoplacement',
    },
  })
  .post('/api/v1/sites/:site_id/maps/:map_id/clear_auto_orient', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.clearSiteApAutoOrientParams,
    body: ApiModel.clearSiteApAutoOrientBody,
    response: { 200: ApiModel.clearSiteApAutoOrientResponse200 },
    detail: {
      tags: ['Sites Maps'],
      summary: 'clearSiteApAutoOrient',
      description:
        'This API is used to destroy the autoorientations of a map or subset of APs on a map.',
      operationId: 'clearSiteApAutoOrient',
    },
  })
  .post('/api/v1/sites/:site_id/maps/:map_id/clear_autoplacement', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.clearSiteApAutoplacementParams,
    body: ApiModel.clearSiteApAutoplacementBody,
    response: { 200: ApiModel.clearSiteApAutoplacementResponse200 },
    detail: {
      tags: ['Sites Maps'],
      summary: 'clearSiteApAutoplacement',
      description:
        'This API is used to destroy the cached autoplacement locations of a map or subset of APs on a map.',
      operationId: 'clearSiteApAutoplacement',
    },
  })
  .post('/api/v1/sites/:site_id/maps/:map_id/image', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addSiteMapImageParams,
    body: ApiModel.addSiteMapImageBody,
    response: { 200: ApiModel.addSiteMapImageResponse200 },
    detail: {
      tags: ['Sites Maps'],
      summary: 'addSiteMapImage',
      description:
        'Add image map is a multipart POST which has an file (Image) and an optional json parameter',
      operationId: 'addSiteMapImage',
    },
  })
  .delete('/api/v1/sites/:site_id/maps/:map_id/image', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteMapImageParams,
    response: { 200: ApiModel.deleteSiteMapImageResponse200 },
    detail: {
      tags: ['Sites Maps'],
      summary: 'deleteSiteMapImage',
      description: 'Delete Site Map Image',
      operationId: 'deleteSiteMapImage',
    },
  })
  .post('/api/v1/sites/:site_id/maps/:map_id/replace', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceSiteMapImageParams,
    body: ApiModel.replaceSiteMapImageBody,
    response: { 200: ApiModel.replaceSiteMapImageResponse200 },
    detail: {
      tags: ['Sites Maps'],
      summary: 'replaceSiteMapImage',
      description:
        'Replace Map Image\n\n\nThis works like an PUT where the image will be replaced. If transform is provided, all the locations of the objects on the map (AP, Zone, Vbeacon, Beacon) will be transformed as well (relative to the new Map)',
      operationId: 'replaceSiteMapImage',
    },
  })
  .post('/api/v1/sites/:site_id/maps/:map_id/revert_auto_orient', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.revertSiteApAutoOrientParams,
    body: ApiModel.revertSiteApAutoOrientBody,
    response: { 200: ApiModel.revertSiteApAutoOrientResponse200 },
    detail: {
      tags: ['Sites Maps'],
      summary: 'revertSiteApAutoOrient',
      description:
        'This API is used to revert the orientations of a map or subset of APs on a map to the state before auto orientation.',
      operationId: 'revertSiteApAutoOrient',
    },
  })
  .post('/api/v1/sites/:site_id/maps/:map_id/revert_autoplacement', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.revertSiteApAutoplacementParams,
    body: ApiModel.revertSiteApAutoplacementBody,
    response: { 200: ApiModel.revertSiteApAutoplacementResponse200 },
    detail: {
      tags: ['Sites Maps'],
      summary: 'revertSiteApAutoplacement',
      description:
        'This API is used to revert the locations of a map or subset of APs on a map to the state before auto placement.',
      operationId: 'revertSiteApAutoplacement',
    },
  })
  .post('/api/v1/sites/:site_id/maps/:map_id/set_map', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.bulkAssignSiteApsToMapParams,
    body: ApiModel.bulkAssignSiteApsToMapBody,
    response: { 200: ApiModel.bulkAssignSiteApsToMapResponse200 },
    detail: {
      tags: ['Sites Maps'],
      summary: 'bulkAssignSiteApsToMap',
      description:
        'This API can be used to assign a list of AP Macs associated with site_id to the specified map_id. Note that map_id must be associated with corresponding site_id. This API obeys the following rules \n1. if AP is unassigned to any Map, it gets associated with map_id \n2. Any moved APs are returned in the response \n3. If the AP is considered a locked AP, no action will be taken',
      operationId: 'bulkAssignSiteApsToMap',
    },
  })
  .post('/api/v1/sites/:site_id/maps/:map_id/wayfinding/import', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.importSiteWayfindingsParams,
    body: ApiModel.importSiteWayfindingsBody,
    response: { 200: ApiModel.importSiteWayfindingsResponse200 },
    detail: {
      tags: ['Sites Maps'],
      summary: 'importSiteWayfindings',
      description:
        'This imports the vendor map meta data into the Map JSON. This is required by the SDK and App in order to access/render the vendor Map properly.',
      operationId: 'importSiteWayfindings',
    },
  })
  .get('/api/v1/sites/:site_id/mxedges', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteMxEdgesParams,
    response: { 200: ApiModel.getSiteMxEdgesResponse200 },
    detail: {
      tags: ['Sites MxEdges'],
      summary: 'getSiteMxEdges',
      description: 'Get Site Mist Edges',
      operationId: 'getSiteMxEdges',
    },
  })
  .post('/api/v1/sites/:site_id/mxedges', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSiteMxEdgeParams,
    body: 'Mxedge',
    response: { 200: 'Mxedge' },
    detail: {
      tags: ['Sites MxEdges'],
      summary: 'createSiteMxEdge',
      description: 'Create Site Mist Edge',
      operationId: 'createSiteMxEdge',
    },
  })
  .get('/api/v1/sites/:site_id/mxedges/:mxedge_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteMxEdgeParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Sites MxEdges'],
      summary: 'getSiteMxEdge',
      description: 'get Site Mist Edge',
      operationId: 'getSiteMxEdge',
    },
  })
  .put('/api/v1/sites/:site_id/mxedges/:mxedge_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSiteMxEdgeParams,
    body: 'Mxedge',
    response: { 200: 'Mxedge' },
    detail: {
      tags: ['Sites MxEdges'],
      summary: 'updateSiteMxEdge',
      description: 'Update Site Mist Edge settings',
      operationId: 'updateSiteMxEdge',
    },
  })
  .delete('/api/v1/sites/:site_id/mxedges/:mxedge_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteMxEdgeParams,
    response: { 200: ApiModel.deleteSiteMxEdgeResponse200 },
    detail: {
      tags: ['Sites MxEdges'],
      summary: 'deleteSiteMxEdge',
      description: 'Delete Site Mist Edge',
      operationId: 'deleteSiteMxEdge',
    },
  })
  .post('/api/v1/sites/:site_id/mxedges/:mxedge_id/support', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.uploadSiteMxEdgeSupportFilesParams,
    response: { 200: ApiModel.uploadSiteMxEdgeSupportFilesResponse200 },
    detail: {
      tags: ['Sites MxEdges'],
      summary: 'uploadSiteMxEdgeSupportFiles',
      description: 'Support / Upload Mist Edge support files',
      operationId: 'uploadSiteMxEdgeSupportFiles',
    },
  })
  .post('/api/v1/sites/:site_id/mxtunnels/:mxtunnel_id/preempt_aps', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.preemptSitesMxTunnelParams,
    response: { 200: ApiModel.preemptSitesMxTunnelResponse200 },
    detail: {
      tags: ['Sites MxTunnels'],
      summary: 'preemptSitesMxTunnel',
      description:
        'To preempt AP’s which are not connected to preferred peer to the preferred peer',
      operationId: 'preemptSitesMxTunnel',
    },
  })
  .get('/api/v1/sites/:site_id/otherdevices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteOtherDevicesParams,
    query: ApiModel.getSiteOtherDevicesQuery,
    response: { 200: ApiModel.getSiteOtherDevicesResponse200 },
    detail: {
      tags: ['Sites Devices Others'],
      summary: 'getSiteOtherDevices',
      description: 'Get Site other devices (3rd party devices)',
      operationId: 'getSiteOtherDevices',
    },
  })
  .get('/api/v1/sites/:site_id/pcaps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSitePacketCapturesParams,
    query: ApiModel.getSitePacketCapturesQuery,
    response: { 200: ApiModel.getSitePacketCapturesResponse200 },
    detail: {
      tags: ['Sites Pcaps'],
      summary: 'getSitePacketCaptures',
      description: 'Get a list of captures',
      operationId: 'getSitePacketCaptures',
    },
  })
  .get('/api/v1/sites/:site_id/pcaps/capture', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteCapturingStatusParams,
    response: { 200: ApiModel.getSiteCapturingStatusResponse200 },
    detail: {
      tags: ['Sites Pcaps'],
      summary: 'getSiteCapturingStatus',
      description: 'Get Capturing status',
      operationId: 'getSiteCapturingStatus',
    },
  })
  .post('/api/v1/sites/:site_id/pcaps/capture', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.startSitePacketCaptureParams,
    body: 'Capture',
    response: { 200: ApiModel.startSitePacketCaptureResponse200 },
    detail: {
      tags: ['Sites Pcaps'],
      summary: 'startSitePacketCapture',
      description:
        'Initiate a Packet Capture\n\nThe output will be available through websocket. As there can be multiple command issued against the same AP at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    subscribe: "/sites/{site_id}/pcaps"\n}\n```\n#### Response (Wireless/RadioTap)\n```json\n{\n    "event": "data"\n    "channel": "/sites/:site_id/pcaps"\n    "data": {\n         "capture_id": "6b1be4fb-b239-44d9-9d3b-cb1ff3af1721",\n     "lost_messages": 0\n         "pcap_dict": {\n             "channel_frequency": 2412,\n             "channel": "1",\n             "datarate": "1.0 Mbps",\n             "rssi": -75, \n             "dst": "78:bd:bc:ca:0b:0a",\n             "src": "18:b8:1f:4c:91:c0",\n             "bssid": "18:b8:1f:4c:91:c0",\n             "frame_type": "Management", \n             "frame_subtype": "Probe Response", \n         "proto": "802.11", \n             "ap_mac": "d4:20:b0:81:99:2e", \n             "direction": "tx", \n             "timestamp": 1652246543, \n             "length": 416.0,\n             "interface": "radiotap",\n             "info": "1652246544.467733 1683216786us tsft 1.0 Mb/s 2412 MHz 11g -75dBm signal -82dBm noise antenna 0 Probe Response (ATTKmsWiVS) [1.0* 2.0* 5.5* 11.0* 18.0 24.0 36.0 54.0 Mbit] CH: 2, PRIVACY\\\\n",\n         }, \n        "pcap_raw": "1MOyoQIABAAAAAAAAAAAAP//AAABAAAAEEh7Yh5VBwCgAQAAoAEAAAAAKwBvCADAAQAAAIw7reCS2VNkAAAAABACbAmABLWuAAEAEBgAAwACAABQADoBeL28ygsKGLgfTJHAGLgfTJHAcIZ2WDlBJQAAAGQAERUACkFUVEttc1dpVlMBCIKEi5YkMEhsAwECBwZVUyABCx4gAQAjAhkAKgEEMgQMEhhgMBQBAAAPrAQBAAAPrAQBAAAPrAIMAAsFAQAbAABGBTIIAQAALRqtCR////8AAAAAAAAAAAAAAAAAAAAAAAAAAD0WAggVAAAAAAAAAAAAAAAAAAAAAAAAAH8IBAAIAAAAAEDdkwBQ8gQQSgABEBBEAAECEDsAAQMQRwAQn2481frn3KT+uGod2ERx+RAhAAtBcnJpcywgSW5jLhAjAApCR1cyMTAtNzAwECQACkJHVzIxMC03MDAQQgAKQkdXMjEwLTcwMBBUAAgABgBQ8gQAARARAA5BcnJpcyBXaXJlbGVzcxAIAAIgCBA8AAEBEEkABgA3KgABIN0JABAYAgEQHAAA3RgAUPICAQGEAAOkAAAnpAAAQkNeAGIyLwAzjakr"\n}\n```\n\n#### vResponse (Wired)\n```json\n{\n    "event": "data"\n    "channel": "/sites/67970e46-4e12-11e6-9188-0242ac110007/pcaps"\n    "data": {\n        "capture_id": "f039b1b4-a23e-48b2-906a-0da40524de73", \n        "pcap_dict": {\n             "dst_mac": "68:ec:c5:09:2e:87",\n             "src_mac": "8c:3b:ad:e0:47:40", \n             "vlan": 1, \n             "src_ip": "34.224.147.117", \n             "dst_ip": "192.168.1.55",\n             "dst_port": 51635, \n             "src_port": 443,\n             "proto": "TCP", \n             "ap_mac": "d4:20:b0:81:99:2e",\n             "direction": "tx", \n             "timestamp": 1652247615, \n             "length": 159.0, \n             "interface": "wired",\n             "info": "1652247616.007409 IP ec2-34-224-147-117.compute-1.amazonaws.com.https > ip-192-168-1-55.ec2.internal.51635: Flags [P.], seq 2192123968:2192124057, ack 4035166782, win 12, options [nop,nop,TS val 597467050 ecr 740580660], length 89\\\\n",\n             }, \n        "pcap_raw": "1MOyoQIABAAAAAAAAAAAAP//AAABAAAAQEx7YhMzAACfAAAAnwAAAGjsxQkuh4w7reBHQIEAAAEIAEUAAI1bLEAAKAZ/CiLgk3XAqAE3AbvJs4KpKEDwg8I+gBgADFf9AAABAQgKI5yfqiwkXTQXAwMAVKY5JopoKQrVEn0/3ld4YntctGEH/rTZuwtCvzSncFw71QJveJi9uxHs57KC8w9Apph3YvXJrmWg7M37+o+YV0KH/xmr626s5Bkhb3QhKOu+NoNEmA=="\n\n    }\n}\n```\n\n#### Stop Response (Wired/Wireless)\n```json\n{\n    "event": "data"\n    "channel": "/sites/67970e46-4e12-11e6-9188-0242ac110007/pcaps"\n    "data": {\n      "capture_id": "a2f7374d-6a70-41fd-8a3f-71e42573baaf", \n      "lost_messages": 0,\n      "pcap_dict": null\n    }\n}\n```',
      operationId: 'startSitePacketCapture',
    },
  })
  .delete('/api/v1/sites/:site_id/pcaps/capture', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.stopSitePacketCaptureParams,
    response: { 200: ApiModel.stopSitePacketCaptureResponse200 },
    detail: {
      tags: ['Sites Pcaps'],
      summary: 'stopSitePacketCapture',
      description: 'Stop current capture',
      operationId: 'stopSitePacketCapture',
    },
  })
  .get('/api/v1/sites/:site_id/psks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSitePsksParams,
    query: ApiModel.getSitePsksQuery,
    response: { 200: ApiModel.getSitePsksResponse200 },
    detail: {
      tags: ['Sites Psks'],
      summary: 'getSitePsks',
      description: 'Get Site PSKs',
      operationId: 'getSitePsks',
    },
  })
  .put('/api/v1/sites/:site_id/psks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSitePsksParams,
    body: ApiModel.updateSitePsksBody,
    response: { 200: ApiModel.updateSitePsksResponse200 },
    detail: {
      tags: ['Sites Psks'],
      summary: 'updateSitePsks',
      description: 'Update multi PSKs',
      operationId: 'updateSitePsks',
    },
  })
  .post('/api/v1/sites/:site_id/psks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSitePskParams,
    body: 'Psk',
    response: { 200: 'Psk' },
    detail: {
      tags: ['Sites Psks'],
      summary: 'createSitePsk',
      description: 'Create Site PSK',
      operationId: 'createSitePsk',
    },
  })
  .post('/api/v1/sites/:site_id/psks/import', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.importSitePsksParams,
    body: ApiModel.importSitePsksBody,
    response: { 200: ApiModel.importSitePsksResponse200 },
    detail: {
      tags: ['Sites Psks'],
      summary: 'importSitePsks',
      description:
        'Import PSK from CSV file or JSON\n\n## CSV File Format\n```csv\nPSK Import CSV File Format:\nname,ssid,passphrase,usage,vlan_id,mac\nCommon,warehouse,foryoureyesonly,single,35,a31425f31278\nJustin,reception,visible,multi,1002\n```',
      operationId: 'importSitePsks',
    },
  })
  .get('/api/v1/sites/:site_id/psks/:psk_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSitePskParams,
    response: { 200: 'Psk' },
    detail: {
      tags: ['Sites Psks'],
      summary: 'getSitePsk',
      description: 'Get Site PSK Details',
      operationId: 'getSitePsk',
    },
  })
  .put('/api/v1/sites/:site_id/psks/:psk_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSitePskParams,
    body: 'Psk',
    response: { 200: 'Psk' },
    detail: {
      tags: ['Sites Psks'],
      summary: 'updateSitePsk',
      description: 'Update Site PSK',
      operationId: 'updateSitePsk',
    },
  })
  .delete('/api/v1/sites/:site_id/psks/:psk_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSitePskParams,
    response: { 200: ApiModel.deleteSitePskResponse200 },
    detail: {
      tags: ['Sites Psks'],
      summary: 'deleteSitePsk',
      description: 'Delete Site PSK',
      operationId: 'deleteSitePsk',
    },
  })
  .get('/api/v1/sites/:site_id/rfdiags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteSiteRfdiagRecordingParams,
    query: ApiModel.getSiteSiteRfdiagRecordingQuery,
    response: { 200: ApiModel.getSiteSiteRfdiagRecordingResponse200 },
    detail: {
      tags: ['Sites Rfdiags'],
      summary: 'getSiteSiteRfdiagRecording',
      description: 'List RF Glass Recording',
      operationId: 'getSiteSiteRfdiagRecording',
    },
  })
  .post('/api/v1/sites/:site_id/rfdiags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.startSiteRecordingParams,
    body: 'Rfdiag',
    response: { 200: 'RfdiagResponse' },
    detail: {
      tags: ['Sites Rfdiags'],
      summary: 'startSiteRecording',
      description: 'Start RF Glass Recording',
      operationId: 'startSiteRecording',
    },
  })
  .get('/api/v1/sites/:site_id/rfdiags/:rfdiag_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteRfdiagRecordingParams,
    response: { 200: 'RfdiagResponse' },
    detail: {
      tags: ['Sites Rfdiags'],
      summary: 'getSiteRfdiagRecording',
      description: 'Get RF Diage Recording Details',
      operationId: 'getSiteRfdiagRecording',
    },
  })
  .put('/api/v1/sites/:site_id/rfdiags/:rfdiag_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSiteRfdiagRecordingParams,
    body: 'Rfdiag',
    response: { 200: 'RfdiagResponse' },
    detail: {
      tags: ['Sites Rfdiags'],
      summary: 'updateSiteRfdiagRecording',
      description: 'Update Recording',
      operationId: 'updateSiteRfdiagRecording',
    },
  })
  .delete('/api/v1/sites/:site_id/rfdiags/:rfdiag_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteRfdiagRecordingParams,
    response: { 200: ApiModel.deleteSiteRfdiagRecordingResponse200 },
    detail: {
      tags: ['Sites Rfdiags'],
      summary: 'deleteSiteRfdiagRecording',
      description: 'Delete Recording',
      operationId: 'deleteSiteRfdiagRecording',
    },
  })
  .get('/api/v1/sites/:site_id/rfdiags/:rfdiag_id/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.downloadSiteRfdiagRecordingParams,
    response: { 200: ApiModel.downloadSiteRfdiagRecordingResponse200 },
    detail: {
      tags: ['Sites Rfdiags'],
      summary: 'downloadSiteRfdiagRecording',
      description: 'Download Recording\nDownload raw_events blob',
      operationId: 'downloadSiteRfdiagRecording',
    },
  })
  .post('/api/v1/sites/:site_id/rfdiags/:rfdiag_id/stop', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.stopSiteRfdiagRecordingParams,
    response: { 200: ApiModel.stopSiteRfdiagRecordingResponse200 },
    detail: {
      tags: ['Sites Rfdiags'],
      summary: 'stopSiteRfdiagRecording',
      description:
        'If the recording session is active for the given rfdiag_id, it will finish the recording. duration and end_time will be updated to reflect the correct values.',
      operationId: 'stopSiteRfdiagRecording',
    },
  })
  .get('/api/v1/sites/:site_id/rogues/events/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countSiteRogueEventsParams,
    query: ApiModel.countSiteRogueEventsQuery,
    response: { 200: ApiModel.countSiteRogueEventsResponse200 },
    detail: {
      tags: ['Sites Rogues'],
      summary: 'countSiteRogueEvents',
      description: 'Count Rogue Events',
      operationId: 'countSiteRogueEvents',
    },
  })
  .get('/api/v1/sites/:site_id/rogues/events/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchSiteRogueEventsParams,
    query: ApiModel.searchSiteRogueEventsQuery,
    response: { 200: ApiModel.searchSiteRogueEventsResponse200 },
    detail: {
      tags: ['Sites Rogues'],
      summary: 'searchSiteRogueEvents',
      description: 'Search Rogue Events',
      operationId: 'searchSiteRogueEvents',
    },
  })
  .get('/api/v1/sites/:site_id/rogues/:rogue_bssid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteRogueAPParams,
    response: { 200: ApiModel.getSiteRogueAPResponse200 },
    detail: {
      tags: ['Sites Rogues'],
      summary: 'getSiteRogueAP',
      description: 'Get Rogue AP Details',
      operationId: 'getSiteRogueAP',
    },
  })
  .post('/api/v1/sites/:site_id/rogues/:rogue_bssid/deauth_clients', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deauthSiteClientsConnectedToARogueParams,
    response: { 200: ApiModel.deauthSiteClientsConnectedToARogueResponse200 },
    detail: {
      tags: ['Sites Rogues'],
      summary: 'deauthSiteClientsConnectedToARogue',
      description: 'Send Deauth frame to clients connected to a Rogue AP',
      operationId: 'deauthSiteClientsConnectedToARogue',
    },
  })
  .get('/api/v1/sites/:site_id/rrm/current', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteCurrentChannelPlanningParams,
    response: { 200: 'Rrm' },
    detail: {
      tags: ['Sites RRM'],
      summary: 'getSiteCurrentChannelPlanning',
      description: 'Get Current Channel Planning',
      operationId: 'getSiteCurrentChannelPlanning',
    },
  })
  .get('/api/v1/sites/:site_id/rrm/current/devices/:device_id/band/:band', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteCurrentRrmConsiderationsForAnApOnASpecificBandParams,
    response: { 200: ApiModel.getSiteCurrentRrmConsiderationsForAnApOnASpecificBandResponse200 },
    detail: {
      tags: ['Sites RRM'],
      summary: 'getSiteCurrentRrmConsiderationsForAnApOnASpecificBand',
      description: 'Get Current RRM Considerations for an AP on a Specific Band',
      operationId: 'getSiteCurrentRrmConsiderationsForAnApOnASpecificBand',
    },
  })
  .get('/api/v1/sites/:site_id/rrm/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteRrmEventsParams,
    query: ApiModel.getSiteRrmEventsQuery,
    response: { 200: ApiModel.getSiteRrmEventsResponse200 },
    detail: {
      tags: ['Sites RRM'],
      summary: 'getSiteRrmEvents',
      description: 'Get Site RRM Events',
      operationId: 'getSiteRrmEvents',
    },
  })
  .post('/api/v1/sites/:site_id/rrm/optimize', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.optimizeSiteRrmParams,
    body: ApiModel.optimizeSiteRrmBody,
    response: { 200: ApiModel.optimizeSiteRrmResponse200 },
    detail: {
      tags: ['Sites RRM'],
      summary: 'optimizeSiteRrm',
      description: 'Optimize Site RRM',
      operationId: 'optimizeSiteRrm',
    },
  })
  .get('/api/v1/sites/:site_id/rssizones', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteRssiZonesParams,
    response: { 200: ApiModel.getSiteRssiZonesResponse200 },
    detail: {
      tags: ['Sites Rssizones'],
      summary: 'getSiteRssiZones',
      description: 'Get RSSI Zone is RSSI-based',
      operationId: 'getSiteRssiZones',
    },
  })
  .post('/api/v1/sites/:site_id/rssizones', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSiteRssiZoneParams,
    body: 'Rssizone',
    response: { 200: 'Rssizone' },
    detail: {
      tags: ['Sites Rssizones'],
      summary: 'createSiteRssiZone',
      description: 'Create RSSI Zone',
      operationId: 'createSiteRssiZone',
    },
  })
  .get('/api/v1/sites/:site_id/rssizones/:rssizone_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteRssiZoneParams,
    response: { 200: ApiModel.getSiteRssiZoneResponse200 },
    detail: {
      tags: ['Sites Rssizones'],
      summary: 'getSiteRssiZone',
      description: 'Get Site RSSI Zone details',
      operationId: 'getSiteRssiZone',
    },
  })
  .put('/api/v1/sites/:site_id/rssizones/:rssizone_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSiteRssiZoneParams,
    body: 'Rssizone',
    response: { 200: 'Rssizone' },
    detail: {
      tags: ['Sites Rssizones'],
      summary: 'updateSiteRssiZone',
      description: 'Update Site RSSI Zone',
      operationId: 'updateSiteRssiZone',
    },
  })
  .delete('/api/v1/sites/:site_id/rssizones/:rssizone_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteRssiZoneParams,
    response: { 200: ApiModel.deleteSiteRssiZoneResponse200 },
    detail: {
      tags: ['Sites Rssizones'],
      summary: 'deleteSiteRssiZone',
      description: 'Delete Site RSSI Zone',
      operationId: 'deleteSiteRssiZone',
    },
  })
  .get('/api/v1/sites/:site_id/setting', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteSettingParams,
    response: { 200: 'SiteSetting' },
    detail: {
      tags: ['Sites Setting'],
      summary: 'getSiteSetting',
      description: 'Get Site Settings',
      operationId: 'getSiteSetting',
    },
  })
  .put('/api/v1/sites/:site_id/setting', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSiteSettingsParams,
    body: 'SiteSetting',
    response: { 200: 'SiteSetting' },
    detail: {
      tags: ['Sites Setting'],
      summary: 'updateSiteSettings',
      description: 'Update Site Settings',
      operationId: 'updateSiteSettings',
    },
  })
  .post('/api/v1/sites/:site_id/setting/blacklist', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSiteClientsBlocklistParams,
    body: 'ModelObjectMacsArrayString',
    response: { 200: ApiModel.createSiteClientsBlocklistResponse200 },
    detail: {
      tags: ['Sites Setting'],
      summary: 'createSiteClientsBlocklist',
      description:
        'This endpoint is to provide list of client macs for annotation blacklist.\n\nRetrieve the current clients list `blacklist_url` under Site:Setting',
      operationId: 'createSiteClientsBlocklist',
    },
  })
  .delete('/api/v1/sites/:site_id/setting/blacklist', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteClientsBlocklistParams,
    response: { 200: ApiModel.deleteSiteClientsBlocklistResponse200 },
    detail: {
      tags: ['Sites Setting'],
      summary: 'deleteSiteClientsBlocklist',
      description: 'Delete Site Blacklist Station Clients',
      operationId: 'deleteSiteClientsBlocklist',
    },
  })
  .post('/api/v1/sites/:site_id/setting/watched_station', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSiteWatchedStationsParams,
    body: 'ModelObjectMacsArrayString',
    response: { 200: ApiModel.createSiteWatchedStationsResponse200 },
    detail: {
      tags: ['Sites Setting'],
      summary: 'createSiteWatchedStations',
      description:
        'This endpoint is to provide list of client macs for annotation as  watched station.\n\nRetrieve the current clients list from  `watched_station_url` under Site:Setting',
      operationId: 'createSiteWatchedStations',
    },
  })
  .delete('/api/v1/sites/:site_id/setting/watched_station', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteWatchedStationsParams,
    response: { 200: ApiModel.deleteSiteWatchedStationsResponse200 },
    detail: {
      tags: ['Sites Setting'],
      summary: 'deleteSiteWatchedStations',
      description: 'Delete Site Watched Station Clients',
      operationId: 'deleteSiteWatchedStations',
    },
  })
  .post('/api/v1/sites/:site_id/setting/whitelist', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSiteClientsAllowlistParams,
    body: 'ModelObjectMacsArrayString',
    response: { 200: ApiModel.createSiteClientsAllowlistResponse200 },
    detail: {
      tags: ['Sites Setting'],
      summary: 'createSiteClientsAllowlist',
      description:
        'This endpoint is to provide list of client macs for annotation as whitelist.\n\nRetrieve the current clients list from `whitelist_url` under Site:Setting',
      operationId: 'createSiteClientsAllowlist',
    },
  })
  .delete('/api/v1/sites/:site_id/setting/whitelist', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteClientsAllowlistParams,
    response: { 200: ApiModel.deleteSiteClientsAllowlistResponse200 },
    detail: {
      tags: ['Sites Setting'],
      summary: 'deleteSiteClientsAllowlist',
      description: 'Delete Site Whitelist Station Clients',
      operationId: 'deleteSiteClientsAllowlist',
    },
  })
  .get('/api/v1/sites/:site_id/skyatp/events/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countSiteByDistringAttributesOfSkyatpEventsParams,
    query: ApiModel.countSiteByDistringAttributesOfSkyatpEventsQuery,
    response: { 200: ApiModel.countSiteByDistringAttributesOfSkyatpEventsResponse200 },
    detail: {
      tags: ['Sites Skyatp'],
      summary: 'countSiteByDistringAttributesOfSkyatpEvents',
      description: 'Count by Distinct Attributes of Skyatp Events (WIP)',
      operationId: 'countSiteByDistringAttributesOfSkyatpEvents',
    },
  })
  .get('/api/v1/sites/:site_id/skyatp/events/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchSiteSkyatpEventsParams,
    query: ApiModel.searchSiteSkyatpEventsQuery,
    response: { 200: ApiModel.searchSiteSkyatpEventsResponse200 },
    detail: {
      tags: ['Sites Skyatp'],
      summary: 'searchSiteSkyatpEvents',
      description: 'Search Skyatp Events (WIP)',
      operationId: 'searchSiteSkyatpEvents',
    },
  })
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/classifier/:classifier/summary',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getSiteSleClassifierDetailsParams,
      query: ApiModel.getSiteSleClassifierDetailsQuery,
      response: { 200: 'SleClassifierSummary' },
      detail: {
        tags: ['Sites SLEs'],
        summary: 'getSiteSleClassifierDetails',
        description: 'Get SLE classifier details',
        operationId: 'getSiteSleClassifierDetails',
      },
    },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/classifiers',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getSiteSleMetricClassifiersParams,
      response: { 200: ApiModel.getSiteSleMetricClassifiersResponse200 },
      detail: {
        tags: ['Sites SLEs'],
        summary: 'getSiteSleMetricClassifiers',
        description: 'Get the list of classifiers for a specific metric',
        operationId: 'getSiteSleMetricClassifiers',
      },
    },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/histogram',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getSiteSleHistogramParams,
      query: ApiModel.getSiteSleHistogramQuery,
      response: { 200: 'SleHistogram' },
      detail: {
        tags: ['Sites SLEs'],
        summary: 'getSiteSleHistogram',
        description: 'Get the histogram for the SLE metric',
        operationId: 'getSiteSleHistogram',
      },
    },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impact-summary',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getSiteSleImpactSummaryParams,
      query: ApiModel.getSiteSleImpactSummaryQuery,
      response: { 200: 'SleImpactSummary' },
      detail: {
        tags: ['Sites SLEs'],
        summary: 'getSiteSleImpactSummary',
        description:
          'Get impact summary counts optionally filtered by classifier and failure type\n \n* Wireless SLE Fields: `wlan`, `device_type`, `device_os` ,`band`, `ap`, `server`, `mxedge`\n* Wired SLE Fields: `switch`, `client`, `vlan`, `interface`, `chassis`\n* WAN SLE Fields: `gateway`, `client`, `interface`, `chassis`, `peer_path`, `gateway_zones`',
        operationId: 'getSiteSleImpactSummary',
      },
    },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-applications',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getSiteSleImpactedApplicationsParams,
      query: ApiModel.getSiteSleImpactedApplicationsQuery,
      response: { 200: 'SleImpactedApplications' },
      detail: {
        tags: ['Sites SLEs'],
        summary: 'getSiteSleImpactedApplications',
        description:
          'For WAN SLEs. Get list of impacted interfaces optionally filtered by classifier and failure type',
        operationId: 'getSiteSleImpactedApplications',
      },
    },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-aps',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getSiteSleImpactedApsParams,
      query: ApiModel.getSiteSleImpactedApsQuery,
      response: { 200: 'SleImpactedAps' },
      detail: {
        tags: ['Sites SLEs'],
        summary: 'getSiteSleImpactedAps',
        description:
          'For Wireless SLEs. Get list of impacted APs optionally filtered by classifier and failure type',
        operationId: 'getSiteSleImpactedAps',
      },
    },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-chassis',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getSiteSleImpactedChassisParams,
      query: ApiModel.getSiteSleImpactedChassisQuery,
      response: { 200: 'SleImpactedChassis' },
      detail: {
        tags: ['Sites SLEs'],
        summary: 'getSiteSleImpactedChassis',
        description:
          'For Wired and WAN SLEs. Get list of impacted interfaces optionally filtered by classifier and failure type',
        operationId: 'getSiteSleImpactedChassis',
      },
    },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-clients',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getSiteSleImpactedWiredClientsParams,
      query: ApiModel.getSiteSleImpactedWiredClientsQuery,
      response: { 200: 'SleImpactedClients' },
      detail: {
        tags: ['Sites SLEs'],
        summary: 'getSiteSleImpactedWiredClients',
        description:
          'For Wired SLEs. Get list of impacted interfaces optionally filtered by classifier and failure type',
        operationId: 'getSiteSleImpactedWiredClients',
      },
    },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-gateways',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getSiteSleImpactedGatewaysParams,
      query: ApiModel.getSiteSleImpactedGatewaysQuery,
      response: { 200: 'SleImpactedGateways' },
      detail: {
        tags: ['Sites SLEs'],
        summary: 'getSiteSleImpactedGateways',
        description:
          'For WAN SLEs. Get list of impacted interfaces optionally filtered by classifier and failure type',
        operationId: 'getSiteSleImpactedGateways',
      },
    },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-interfaces',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getSiteSleImpactedInterfacesParams,
      query: ApiModel.getSiteSleImpactedInterfacesQuery,
      response: { 200: 'SleImpactedInterfaces' },
      detail: {
        tags: ['Sites SLEs'],
        summary: 'getSiteSleImpactedInterfaces',
        description:
          'For Wired and WAN SLEs. Get list of impacted interfaces optionally filtered by classifier and failure type',
        operationId: 'getSiteSleImpactedInterfaces',
      },
    },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-switches',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getSiteSleImpactedSwitchesParams,
      query: ApiModel.getSiteSleImpactedSwitchesQuery,
      response: { 200: 'SleImpactedSwitches' },
      detail: {
        tags: ['Sites SLEs'],
        summary: 'getSiteSleImpactedSwitches',
        description:
          'For Wired SLEs. Get list of impacted switches optionally filtered by classifier and failure type',
        operationId: 'getSiteSleImpactedSwitches',
      },
    },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-users',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getSiteSleImpactedWirelessClientsParams,
      query: ApiModel.getSiteSleImpactedWirelessClientsQuery,
      response: { 200: 'SleImpactedUsers' },
      detail: {
        tags: ['Sites SLEs'],
        summary: 'getSiteSleImpactedWirelessClients',
        description:
          'For Wireless SLEs. Get list of impacted wireless users optionally filtered by classifier and failure type',
        operationId: 'getSiteSleImpactedWirelessClients',
      },
    },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/summary',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getSiteSleSummaryParams,
      query: ApiModel.getSiteSleSummaryQuery,
      response: { 200: 'SleSummary' },
      detail: {
        tags: ['Sites SLEs'],
        summary: 'getSiteSleSummary',
        description: ' Get the summary for the SLE metric',
        operationId: 'getSiteSleSummary',
      },
    },
  )
  .get('/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/threshold', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteSleThresholdParams,
    response: { 200: 'SleThreshold' },
    detail: {
      tags: ['Sites SLEs'],
      summary: 'getSiteSleThreshold',
      description: 'Get the SLE threshold',
      operationId: 'getSiteSleThreshold',
    },
  })
  .put(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/threshold',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateSiteSleThresholdParams,
      body: 'SleThreshold',
      response: { 200: 'SleThreshold' },
      detail: {
        tags: ['Sites SLEs'],
        summary: 'updateSiteSleThreshold',
        description: 'Update the SLE threshold',
        operationId: 'updateSiteSleThreshold',
      },
    },
  )
  .post(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/threshold',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.replaceSiteSleThresholdParams,
      body: 'SleThreshold',
      response: { 200: 'SleThreshold' },
      detail: {
        tags: ['Sites SLEs'],
        summary: 'replaceSiteSleThreshold',
        description: 'Replace the SLE threshold',
        operationId: 'replaceSiteSleThreshold',
      },
    },
  )
  .get('/api/v1/sites/:site_id/sle/:scope/:scope_id/metrics', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteSlesMetricsParams,
    response: { 200: ApiModel.getSiteSlesMetricsResponse200 },
    detail: {
      tags: ['Sites SLEs'],
      summary: 'getSiteSlesMetrics',
      description: 'Get the list of metrics for the given scope',
      operationId: 'getSiteSlesMetrics',
    },
  })
  .get('/api/v1/sites/:site_id/ssr/upgrade/:upgrade_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteSsrUpgradeParams,
    response: { 200: ApiModel.getSiteSsrUpgradeResponse200 },
    detail: {
      tags: ['Sites Devices WAN Edges'],
      summary: 'getSiteSsrUpgrade',
      description: 'Get Specific Site SSR Upgrade',
      operationId: 'getSiteSsrUpgrade',
    },
  })
  .post('/api/v1/sites/:site_id/ssr/:device_id/upgrade', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.upgradeSiteSsrParams,
    body: ApiModel.upgradeSiteSsrBody,
    response: { 200: 'SsrUpgradeResponse' },
    detail: {
      tags: ['Sites Devices WAN Edges'],
      summary: 'upgradeSiteSsr',
      description: 'Upgrade Site SSR device',
      operationId: 'upgradeSiteSsr',
    },
  })
  .get('/api/v1/sites/:site_id/stats', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteStatsParams,
    response: { 200: 'StatsSite' },
    detail: {
      tags: ['Sites Stats'],
      summary: 'getSiteStats',
      description: 'Get Site Stats',
      operationId: 'getSiteStats',
    },
  })
  .get('/api/v1/sites/:site_id/stats/apps/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countSiteAppsParams,
    query: ApiModel.countSiteAppsQuery,
    response: { 200: ApiModel.countSiteAppsResponse200 },
    detail: {
      tags: ['Sites Applications'],
      summary: 'countSiteApps',
      description: 'Count by Distinct Attributes of Applications',
      operationId: 'countSiteApps',
    },
  })
  .get('/api/v1/sites/:site_id/stats/assets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteAssetsStatsParams,
    query: ApiModel.getSiteAssetsStatsQuery,
    response: { 200: ApiModel.getSiteAssetsStatsResponse200 },
    detail: {
      tags: ['Sites Stats'],
      summary: 'getSiteAssetsStats',
      description: 'Get Site Assets Stats',
      operationId: 'getSiteAssetsStats',
    },
  })
  .get('/api/v1/sites/:site_id/stats/assets/asset_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteAssetStatsParams,
    query: ApiModel.getSiteAssetStatsQuery,
    response: { 200: 'StatsAsset' },
    detail: {
      tags: ['Sites Stats'],
      summary: 'getSiteAssetStats',
      description: 'Get Site Asset Details',
      operationId: 'getSiteAssetStats',
    },
  })
  .get('/api/v1/sites/:site_id/stats/assets/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countSiteAssetsParams,
    query: ApiModel.countSiteAssetsQuery,
    response: { 200: ApiModel.countSiteAssetsResponse200 },
    detail: {
      tags: ['Sites Assets'],
      summary: 'countSiteAssets',
      description: 'Count Asset by distinct field',
      operationId: 'countSiteAssets',
    },
  })
  .get('/api/v1/sites/:site_id/stats/assets/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchSiteAssetsParams,
    query: ApiModel.searchSiteAssetsQuery,
    response: { 200: ApiModel.searchSiteAssetsResponse200 },
    detail: {
      tags: ['Sites Assets'],
      summary: 'searchSiteAssets',
      description: 'Assets Search',
      operationId: 'searchSiteAssets',
    },
  })
  .get('/api/v1/sites/:site_id/stats/beacons', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteBeaconsStatsParams,
    query: ApiModel.getSiteBeaconsStatsQuery,
    response: { 200: ApiModel.getSiteBeaconsStatsResponse200 },
    detail: {
      tags: ['Sites Stats'],
      summary: 'getSiteBeaconsStats',
      description: 'Get Site Beacons Stats',
      operationId: 'getSiteBeaconsStats',
    },
  })
  .get('/api/v1/sites/:site_id/stats/bgp_peers/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countSiteBgpStatsParams,
    query: ApiModel.countSiteBgpStatsQuery,
    response: { 200: ApiModel.countSiteBgpStatsResponse200 },
    detail: {
      tags: ['Sites Devices Utilities'],
      summary: 'countSiteBgpStats',
      description: 'Count BGP Stats',
      operationId: 'countSiteBgpStats',
    },
  })
  .get('/api/v1/sites/:site_id/stats/bgp_peers/search', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchSiteBgpStatsParams,
    response: { 200: ApiModel.searchSiteBgpStatsResponse200 },
    detail: {
      tags: ['Sites Devices Utilities'],
      summary: 'searchSiteBgpStats',
      description: 'Search BGP Stats',
      operationId: 'searchSiteBgpStats',
    },
  })
  .get('/api/v1/sites/:site_id/stats/calls/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countSiteCallsParams,
    query: ApiModel.countSiteCallsQuery,
    response: { 200: ApiModel.countSiteCallsResponse200 },
    detail: {
      tags: ['Sites Calls'],
      summary: 'countSiteCalls',
      description: 'Count by Distinct Attributes of Calls',
      operationId: 'countSiteCalls',
    },
  })
  .get('/api/v1/sites/:site_id/stats/calls/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchSiteCallsParams,
    query: ApiModel.searchSiteCallsQuery,
    response: { 200: ApiModel.searchSiteCallsResponse200 },
    detail: {
      tags: ['Sites Calls'],
      summary: 'searchSiteCalls',
      description: 'Search Calls',
      operationId: 'searchSiteCalls',
    },
  })
  .get('/api/v1/sites/:site_id/stats/clients', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteClientsStatsParams,
    query: ApiModel.getSiteClientsStatsQuery,
    response: { 200: ApiModel.getSiteClientsStatsResponse200 },
    detail: {
      tags: ['Sites Stats'],
      summary: 'getSiteClientsStats',
      description: 'Get Site All Clients Stats Details',
      operationId: 'getSiteClientsStats',
    },
  })
  .get('/api/v1/sites/:site_id/stats/clients/:client_mac', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteClientStatsParams,
    query: ApiModel.getSiteClientStatsQuery,
    response: { 200: ApiModel.getSiteClientStatsResponse200 },
    detail: {
      tags: ['Sites Stats'],
      summary: 'getSiteClientStats',
      description: 'Get Site Client Stats Details',
      operationId: 'getSiteClientStats',
    },
  })
  .get('/api/v1/sites/:site_id/stats/devices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteDevicesStatsParams,
    query: ApiModel.getSiteDevicesStatsQuery,
    response: { 200: ApiModel.getSiteDevicesStatsResponse200 },
    detail: {
      tags: ['Sites Devices Stats'],
      summary: 'getSiteDevicesStats',
      description: 'Get Site Devices Stats',
      operationId: 'getSiteDevicesStats',
    },
  })
  .get('/api/v1/sites/:site_id/stats/devices/:device_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteDeviceStatsParams,
    response: { 200: ApiModel.getSiteDeviceStatsResponse200 },
    detail: {
      tags: ['Sites Devices Stats'],
      summary: 'getSiteDeviceStats',
      description: 'Get Site Device Stats Details',
      operationId: 'getSiteDeviceStats',
    },
  })
  .get('/api/v1/sites/:site_id/stats/devices/:device_id/clients', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteAllClientsStatsByDeviceParams,
    response: { 200: ApiModel.getSiteAllClientsStatsByDeviceResponse200 },
    detail: {
      tags: ['Sites Devices Stats'],
      summary: 'getSiteAllClientsStatsByDevice',
      description: 'Get wireless client stat by Device',
      operationId: 'getSiteAllClientsStatsByDevice',
    },
  })
  .get('/api/v1/sites/:site_id/stats/discovered_assets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteDiscoveredAssetsParams,
    query: ApiModel.getSiteDiscoveredAssetsQuery,
    response: { 200: ApiModel.getSiteDiscoveredAssetsResponse200 },
    detail: {
      tags: ['Sites Stats'],
      summary: 'getSiteDiscoveredAssets',
      description:
        'Get Discovered BLE Assets\n\nGet a list of Discovered Assets that doesn’t match any of the Asset / Assetfilters',
      operationId: 'getSiteDiscoveredAssets',
    },
  })
  .get('/api/v1/sites/:site_id/stats/discovered_switch_metrics/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchSiteDiscoveredSwitchesMetricsParams,
    query: ApiModel.searchSiteDiscoveredSwitchesMetricsQuery,
    response: { 200: ApiModel.searchSiteDiscoveredSwitchesMetricsResponse200 },
    detail: {
      tags: ['Sites Stats'],
      summary: 'searchSiteDiscoveredSwitchesMetrics',
      description: 'Search Discovered Switch Metrics',
      operationId: 'searchSiteDiscoveredSwitchesMetrics',
    },
  })
  .get('/api/v1/sites/:site_id/stats/discovered_switches/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countSiteDiscoveredSwitchesParams,
    query: ApiModel.countSiteDiscoveredSwitchesQuery,
    response: { 200: ApiModel.countSiteDiscoveredSwitchesResponse200 },
    detail: {
      tags: ['Sites Stats'],
      summary: 'countSiteDiscoveredSwitches',
      description: 'Count Discovered Switches',
      operationId: 'countSiteDiscoveredSwitches',
    },
  })
  .get('/api/v1/sites/:site_id/stats/discovered_switches/metrics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteDiscoveredSwitchesMetricsParams,
    query: ApiModel.getSiteDiscoveredSwitchesMetricsQuery,
    response: { 200: ApiModel.getSiteDiscoveredSwitchesMetricsResponse200 },
    detail: {
      tags: ['Sites Stats'],
      summary: 'getSiteDiscoveredSwitchesMetrics',
      description:
        'Discovered switches related metrics, lists related switch system names & details if not compliant',
      operationId: 'getSiteDiscoveredSwitchesMetrics',
    },
  })
  .get('/api/v1/sites/:site_id/stats/discovered_switches/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchSiteDiscoveredSwitchesParams,
    query: ApiModel.searchSiteDiscoveredSwitchesQuery,
    response: { 200: ApiModel.searchSiteDiscoveredSwitchesResponse200 },
    detail: {
      tags: ['Sites Stats'],
      summary: 'searchSiteDiscoveredSwitches',
      description: 'Search Discovered Switches',
      operationId: 'searchSiteDiscoveredSwitches',
    },
  })
  .get('/api/v1/sites/:site_id/stats/filtered_assets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteAssetsOfInterestParams,
    query: ApiModel.getSiteAssetsOfInterestQuery,
    response: { 200: ApiModel.getSiteAssetsOfInterestResponse200 },
    detail: {
      tags: ['Sites Assets'],
      summary: 'getSiteAssetsOfInterest',
      description: 'Get a list of BLE beacons that matches Asset or AssetFilter',
      operationId: 'getSiteAssetsOfInterest',
    },
  })
  .get('/api/v1/sites/:site_id/stats/gateways/metrics', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteGatewayMetricsParams,
    response: { 200: ApiModel.getSiteGatewayMetricsResponse200 },
    detail: {
      tags: ['Sites Stats'],
      summary: 'getSiteGatewayMetrics',
      description: 'Get Site Gateway Metrics',
      operationId: 'getSiteGatewayMetrics',
    },
  })
  .get('/api/v1/sites/:site_id/stats/maps/:map_id/clients', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteClientsStatsByMapParams,
    query: ApiModel.getSiteClientsStatsByMapQuery,
    response: { 200: ApiModel.getSiteClientsStatsByMapResponse200 },
    detail: {
      tags: ['Sites Stats'],
      summary: 'getSiteClientsStatsByMap',
      description: 'Get Site Clients Stats By Map',
      operationId: 'getSiteClientsStatsByMap',
    },
  })
  .get('/api/v1/sites/:site_id/stats/maps/:map_id/discovered_assets', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteDiscoveredAssetByMapParams,
    response: { 200: ApiModel.getSiteDiscoveredAssetByMapResponse200 },
    detail: {
      tags: ['Sites Stats'],
      summary: 'getSiteDiscoveredAssetByMap',
      description:
        'Get a list of BLE beacons that we discovered (whether they’re defined as assets or not)',
      operationId: 'getSiteDiscoveredAssetByMap',
    },
  })
  .get('/api/v1/sites/:site_id/stats/maps/:map_id/sdkclients', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteSdkStatsByMapParams,
    response: { 200: ApiModel.getSiteSdkStatsByMapResponse200 },
    detail: {
      tags: ['Sites Stats'],
      summary: 'getSiteSdkStatsByMap',
      description: 'Get SdkClient Stats By Map',
      operationId: 'getSiteSdkStatsByMap',
    },
  })
  .get('/api/v1/sites/:site_id/stats/maps/:map_id/unconnected_clients', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteUnconnectedClientStatsParams,
    response: { 200: ApiModel.getSiteUnconnectedClientStatsResponse200 },
    detail: {
      tags: ['Sites Stats'],
      summary: 'getSiteUnconnectedClientStats',
      description: 'Unconnected Client Location',
      operationId: 'getSiteUnconnectedClientStats',
    },
  })
  .get('/api/v1/sites/:site_id/stats/mxedges', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteMxEdgesStatsParams,
    response: { 200: ApiModel.getSiteMxEdgesStatsResponse200 },
    detail: {
      tags: ['Sites Devices Stats'],
      summary: 'getSiteMxEdgesStats',
      description: 'Get Site MxEdges Stats',
      operationId: 'getSiteMxEdgesStats',
    },
  })
  .get('/api/v1/sites/:site_id/stats/mxedges/:mxedge_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteMxEdgeStatsParams,
    response: { 200: 'StatsMxedge' },
    detail: {
      tags: ['Sites Devices Stats'],
      summary: 'getSiteMxEdgeStats',
      description: 'Get One Site MxEdge Stats',
      operationId: 'getSiteMxEdgeStats',
    },
  })
  .get('/api/v1/sites/:site_id/stats/ports/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countSiteByDisctinctAttributesOPortsParams,
    query: ApiModel.countSiteByDisctinctAttributesOPortsQuery,
    response: { 200: ApiModel.countSiteByDisctinctAttributesOPortsResponse200 },
    detail: {
      tags: ['Sites Devices Stats'],
      summary: 'countSiteByDisctinctAttributesOfSwitchPorts',
      description: 'Count by Distinct Attributes of Switch/Gateway Ports',
      operationId: 'countSiteByDisctinctAttributesOPorts',
    },
  })
  .get('/api/v1/sites/:site_id/stats/ports/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchSiteSwOrGwPortsParams,
    query: ApiModel.searchSiteSwOrGwPortsQuery,
    response: { 200: ApiModel.searchSiteSwOrGwPortsResponse200 },
    detail: {
      tags: ['Sites Devices Stats'],
      summary: 'searchSiteSwOrGwPorts',
      description: 'Search Switch / Gateway Ports',
      operationId: 'searchSiteSwOrGwPorts',
    },
  })
  .get('/api/v1/sites/:site_id/stats/sdkclients/:sdkclient_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteSdkStatsParams,
    response: { 200: 'StatsSdkclientDetails' },
    detail: {
      tags: ['Sites Stats'],
      summary: 'getSiteSdkStats',
      description: 'Get Detail Stats of a SdkClient',
      operationId: 'getSiteSdkStats',
    },
  })
  .get('/api/v1/sites/:site_id/stats/switch_ports/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countSiteByDisctinctAttributesOfSwitchPortsParams,
    query: ApiModel.countSiteByDisctinctAttributesOfSwitchPortsQuery,
    response: { 200: ApiModel.countSiteByDisctinctAttributesOfSwitchPortsResponse200 },
    detail: {
      tags: ['Sites Devices Stats'],
      summary: 'countSiteByDisctinctAttributesOfSwitchPorts',
      description: 'Count by Distinct Attributes of Switch/Gateway Ports',
      operationId: 'countSiteByDisctinctAttributesOfSwitchPorts',
    },
  })
  .get('/api/v1/sites/:site_id/stats/switch_ports/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchSiteSwitchPortsParams,
    query: ApiModel.searchSiteSwitchPortsQuery,
    response: { 200: ApiModel.searchSiteSwitchPortsResponse200 },
    detail: {
      tags: ['Sites Devices Stats'],
      summary: 'searchSiteSwitchPorts',
      description: 'Search Switch / Gateway Ports',
      operationId: 'searchSiteSwitchPorts',
    },
  })
  .get('/api/v1/sites/:site_id/stats/switches/metrics', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteAdoptedSwitchesComplianceMetricsParams,
    response: { 200: ApiModel.getSiteAdoptedSwitchesComplianceMetricsResponse200 },
    detail: {
      tags: ['Sites Devices Switches'],
      summary: 'getSiteAdoptedSwitchesComplianceMetrics',
      description: 'Get version compliance metrics for managed or monitored switches\n',
      operationId: 'getSiteAdoptedSwitchesComplianceMetrics',
    },
  })
  .get('/api/v1/sites/:site_id/stats/wxrules', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteWxRulesUsageParams,
    response: { 200: ApiModel.getSiteWxRulesUsageResponse200 },
    detail: {
      tags: ['Sites Stats'],
      summary: 'getSiteWxRulesUsage',
      description: 'Get Wxlan Rule usage',
      operationId: 'getSiteWxRulesUsage',
    },
  })
  .get('/api/v1/sites/:site_id/stats/zones', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteZonesStatsParams,
    query: ApiModel.getSiteZonesStatsQuery,
    response: { 200: ApiModel.getSiteZonesStatsResponse200 },
    detail: {
      tags: ['Sites Stats'],
      summary: 'getSiteZonesStats',
      description: 'Get Zones Stats',
      operationId: 'getSiteZonesStats',
    },
  })
  .get('/api/v1/sites/:site_id/stats/:zone_type/:zone_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteZoneStatsParams,
    response: { 200: 'StatsZoneDetails' },
    detail: {
      tags: ['Sites Stats'],
      summary: 'getSiteZoneStats',
      description: 'Get Detail Zone Stats',
      operationId: 'getSiteZoneStats',
    },
  })
  .post('/api/v1/sites/:site_id/subscriptions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SubscribeSiteParams,
    response: { 200: ApiModel.SubscribeSiteResponse200 },
    detail: {
      tags: ['Sites Subscriptions'],
      summary: 'SubscribeSite',
      description: 'Subscribe to Site Alarms',
      operationId: 'SubscribeSite',
    },
  })
  .delete('/api/v1/sites/:site_id/subscriptions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UnsubscribeSiteParams,
    response: { 200: ApiModel.UnsubscribeSiteResponse200 },
    detail: {
      tags: ['Sites Subscriptions'],
      summary: 'UnsubscribeSite',
      description: 'Unsubscribe to Site Alarms',
      operationId: 'UnsubscribeSite',
    },
  })
  .get('/api/v1/sites/:site_id/synthetic_test', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteSyntheticTestStatusParams,
    response: { 200: ApiModel.getSiteSyntheticTestStatusResponse200 },
    detail: {
      tags: ['Sites Synthetic Tests'],
      summary: 'getSiteSyntheticTestStatus',
      description: 'Get Synthetic Testing Status',
      operationId: 'getSiteSyntheticTestStatus',
    },
  })
  .post('/api/v1/sites/:site_id/synthetic_test', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.triggerSiteSyntheticTestParams,
    body: ApiModel.triggerSiteSyntheticTestBody,
    response: { 200: ApiModel.triggerSiteSyntheticTestResponse200 },
    detail: {
      tags: ['Sites Synthetic Tests'],
      summary: 'triggerSiteSyntheticTest',
      description: 'Trigger Synthetic Testing',
      operationId: 'triggerSiteSyntheticTest',
    },
  })
  .get('/api/v1/sites/:site_id/uisettings', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteCurdSettingsParams,
    response: { 200: ApiModel.getSiteCurdSettingsResponse200 },
    detail: {
      tags: ['Sites UI Settings'],
      summary: 'getSiteCurdSettings',
      description: 'CURD site UI settings',
      operationId: 'getSiteCurdSettings',
    },
  })
  .post('/api/v1/sites/:site_id/uisettings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSiteCurdSettingsParams,
    body: 'CurdUiSettings',
    response: { 200: 'CurdUiSettings' },
    detail: {
      tags: ['Sites UI Settings'],
      summary: 'createSiteCurdSettings',
      description: 'CURD site UI settings',
      operationId: 'createSiteCurdSettings',
    },
  })
  .get('/api/v1/sites/:site_id/uisettings/derived', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteDerivedCurdSettingParams,
    response: { 200: 'CurdUiSettings' },
    detail: {
      tags: ['Sites UI Settings'],
      summary: 'getSiteDerivedCurdSetting',
      description: 'Get both site UI settings(for_site=true) and org UI settings (for_site=false)',
      operationId: 'getSiteDerivedCurdSetting',
    },
  })
  .get('/api/v1/sites/:site_id/uisettings/:uisetting_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteCurdSettingParams,
    response: { 200: 'CurdUiSettings' },
    detail: {
      tags: ['Sites UI Settings'],
      summary: 'getSiteCurdSetting',
      description: 'CURD site UI settings',
      operationId: 'getSiteCurdSetting',
    },
  })
  .post('/api/v1/sites/:site_id/uisettings/:uisetting_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSiteCurdSettingParams,
    body: 'CurdUiSettings',
    response: { 200: 'CurdUiSettings' },
    detail: {
      tags: ['Sites UI Settings'],
      summary: 'updateSiteCurdSetting',
      description: 'CURD site UI settings',
      operationId: 'updateSiteCurdSetting',
    },
  })
  .delete('/api/v1/sites/:site_id/uisettings/:uisetting_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteCurdSettingParams,
    response: { 200: ApiModel.deleteSiteCurdSettingResponse200 },
    detail: {
      tags: ['Sites UI Settings'],
      summary: 'deleteSiteCurdSetting',
      description: 'CURD site UI settings',
      operationId: 'deleteSiteCurdSetting',
    },
  })
  .get('/api/v1/sites/:site_id/vbeacons', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteVBeaconsParams,
    response: { 200: ApiModel.getSiteVBeaconsResponse200 },
    detail: {
      tags: ['Sites vBeacons'],
      summary: 'getSiteVBeacons',
      description: 'Get Site Virtual Beacons',
      operationId: 'getSiteVBeacons',
    },
  })
  .post('/api/v1/sites/:site_id/vbeacons', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSiteVBeaconParams,
    body: 'Vbeacon',
    response: { 200: 'Vbeacon' },
    detail: {
      tags: ['Sites vBeacons'],
      summary: 'createSiteVBeacon',
      description: 'Create Virtual Beacon',
      operationId: 'createSiteVBeacon',
    },
  })
  .get('/api/v1/sites/:site_id/vbeacons/:vbeacon_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteVBeaconParams,
    response: { 200: 'Vbeacon' },
    detail: {
      tags: ['Sites vBeacons'],
      summary: 'getSiteVBeacon',
      description: 'Get Site Virtual Beacon Details',
      operationId: 'getSiteVBeacon',
    },
  })
  .put('/api/v1/sites/:site_id/vbeacons/:vbeacon_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSiteVBeaconParams,
    body: 'Vbeacon',
    response: { 200: 'Vbeacon' },
    detail: {
      tags: ['Sites vBeacons'],
      summary: 'updateSiteVBeacon',
      description: 'Update Site Virtual Beacon',
      operationId: 'updateSiteVBeacon',
    },
  })
  .delete('/api/v1/sites/:site_id/vbeacons/:vbeacon_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteVBeaconParams,
    response: { 200: ApiModel.deleteSiteVBeaconResponse200 },
    detail: {
      tags: ['Sites vBeacons'],
      summary: 'deleteSiteVBeacon',
      description: 'Delete Site Virtual Beacon',
      operationId: 'deleteSiteVBeacon',
    },
  })
  .get('/api/v1/sites/:site_id/webhooks', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteWebhooksParams,
    response: { 200: ApiModel.getSiteWebhooksResponse200 },
    detail: {
      tags: ['Sites Webhooks'],
      summary: 'getSiteWebhooks',
      description: 'Get Site Webhooks',
      operationId: 'getSiteWebhooks',
    },
  })
  .post('/api/v1/sites/:site_id/webhooks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSiteWebhookParams,
    body: 'Webhook',
    response: { 200: 'Webhook', 400: ApiModel.createSiteWebhookResponse400 },
    detail: {
      tags: ['Sites Webhooks'],
      summary: 'createSiteWebhook',
      description:
        'Webhook defines a webhook, modeled after [github’s model](https://developer.github.com/webhooks/).\n\nThere is two types of webhooks:\n* webhooks ([examples](https://www.postman.com/juniper-mist/workspace/mist-systems-s-public-workspace/folder/224925-be01e694-7253-4195-8563-78e2a745e114))\n* raw data webhooks ([examples](https://www.postman.com/juniper-mist/workspace/mist-systems-s-public-workspace/folder/224925-e2d5d5f8-4bdb-4efc-93e4-90f4b33d0b2b))\n\n##### Webhooks\nWebhooks can be configured at the org level (subset of topics only) and at the site level. It is possible to have multiple topics in the same webhook configuration and/or to have multiple webhooks configured at the same time.\n\n##### Client Raw Data Webhooks\nRaw data webhooks are a special subset of webhooks that provide insight into raw data packets emitted by a client, identified by their advertising MAC address (assets, discovered ble, connected wifi, unconnected wifi). The data that client raw data webhooks encompasses are reporting AP information, RSSI Data, and any special packets/telemetry packets that the client may emit. Note that client raw webhooks are the raw data coming from the client and do not contain the X,Y location data of the client. In order to get the location data for a client please see our location webhooks. Clients can be identified uniquely across these client raw data topics and location webhook topic using MAC address as the Unique identifier (client identifier).\n\n###### Client Raw Data Webhooks Topics\nTopics that correspond to client raw data for different client types. \n* `asset-raw-rssi` - Raw data from packets emitted by named and filtered assets \n* `discovered-raw-rssi` - Raw data from packets emitted by passive BLE devices \n* `wifi-conn-raw` - Raw data from packets emitted by connected devices \n* `wifi-unconn-raw` - Raw data from packets emitted by unconnected devices (passive)\n\n###### Rules for configuring client raw data webhooks\n1. Only one instance of a webhook object containing a client raw data webhook topic is allowed. (a site level entry will override an org level entry for the client raw data webhook topic in question)\n2. Only one client raw data webhook topic is allowed per `http-post` message to webhooks api\n',
      operationId: 'createSiteWebhook',
    },
  })
  .get('/api/v1/sites/:site_id/webhooks/:webhook_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteWebhookParams,
    response: { 200: 'Webhook' },
    detail: {
      tags: ['Sites Webhooks'],
      summary: 'getSiteWebhook',
      description: 'Get Site Webhook Details',
      operationId: 'getSiteWebhook',
    },
  })
  .put('/api/v1/sites/:site_id/webhooks/:webhook_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSiteWebhookParams,
    body: 'Webhook',
    response: { 200: 'Webhook' },
    detail: {
      tags: ['Sites Webhooks'],
      summary: 'updateSiteWebhook',
      description: 'Update Site Webhook',
      operationId: 'updateSiteWebhook',
    },
  })
  .delete('/api/v1/sites/:site_id/webhooks/:webhook_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteWebhookParams,
    response: { 200: ApiModel.deleteSiteWebhookResponse200 },
    detail: {
      tags: ['Sites Webhooks'],
      summary: 'deleteSiteWebhook',
      description: 'Delete Site Webhook',
      operationId: 'deleteSiteWebhook',
    },
  })
  .post('/api/v1/sites/:site_id/webhooks/:webhook_id/ping', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.pingSiteWebhookParams,
    response: { 200: ApiModel.pingSiteWebhookResponse200 },
    detail: {
      tags: ['Sites Webhooks'],
      summary: 'pingSiteWebhook',
      description: 'send a Ping event to the webhook',
      operationId: 'pingSiteWebhook',
    },
  })
  .get('/api/v1/sites/:site_id/wired_clients/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countSiteClientsWiredParams,
    query: ApiModel.countSiteClientsWiredQuery,
    response: { 200: ApiModel.countSiteClientsWiredResponse200 },
    detail: {
      tags: ['Sites Wired Clients'],
      summary: 'countSiteClientsWired',
      description: 'Count by Distinct Attributes of Clients',
      operationId: 'countSiteClientsWired',
    },
  })
  .get('/api/v1/sites/:site_id/wired_clients/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchSiteClientsWiredParams,
    query: ApiModel.searchSiteClientsWiredQuery,
    response: { 200: ApiModel.searchSiteClientsWiredResponse200 },
    detail: {
      tags: ['Sites Wired Clients'],
      summary: 'searchSiteClientsWired',
      description: 'Search Wired Clients',
      operationId: 'searchSiteClientsWired',
    },
  })
  .get('/api/v1/sites/:site_id/wlans', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteWlansParams,
    response: { 200: ApiModel.getSiteWlansResponse200 },
    detail: {
      tags: ['Sites Wlans'],
      summary: 'getSiteWlans',
      description: 'Get Site WLANs',
      operationId: 'getSiteWlans',
    },
  })
  .post('/api/v1/sites/:site_id/wlans', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSiteWlanParams,
    body: 'Wlan',
    response: { 200: 'Wlan' },
    detail: {
      tags: ['Sites Wlans'],
      summary: 'createSiteWlan',
      description: 'Create Site WLAN',
      operationId: 'createSiteWlan',
    },
  })
  .get('/api/v1/sites/:site_id/wlans/derived', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteWlanDerivedParams,
    query: ApiModel.getSiteWlanDerivedQuery,
    response: { 200: ApiModel.getSiteWlanDerivedResponse200 },
    detail: {
      tags: ['Sites Wlans'],
      summary: 'getSiteWlanDerived',
      description: 'Get Wlans Derived',
      operationId: 'getSiteWlanDerived',
    },
  })
  .get('/api/v1/sites/:site_id/wlans/:wlan_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteWlanParams,
    response: { 200: 'Wlan' },
    detail: {
      tags: ['Sites Wlans'],
      summary: 'getSiteWlan',
      description: 'Get Site WLAN',
      operationId: 'getSiteWlan',
    },
  })
  .put('/api/v1/sites/:site_id/wlans/:wlan_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSiteWlanParams,
    body: 'Wlan',
    response: { 200: 'Wlan' },
    detail: {
      tags: ['Sites Wlans'],
      summary: 'updateSiteWlan',
      description: 'Update Site WLAN',
      operationId: 'updateSiteWlan',
    },
  })
  .delete('/api/v1/sites/:site_id/wlans/:wlan_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteWlanParams,
    response: { 200: ApiModel.deleteSiteWlanResponse200 },
    detail: {
      tags: ['Sites Wlans'],
      summary: 'deleteSiteWlan',
      description: 'Delete Site WLAN',
      operationId: 'deleteSiteWlan',
    },
  })
  .post('/api/v1/sites/:site_id/wlans/:wlan_id/portal_image', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.uploadSiteWlanPortalImageParams,
    body: ApiModel.uploadSiteWlanPortalImageBody,
    response: { 200: ApiModel.uploadSiteWlanPortalImageResponse200 },
    detail: {
      tags: ['Sites Wlans'],
      summary: 'uploadSiteWlanPortalImage',
      description: 'Wlan Portal Image Upload',
      operationId: 'uploadSiteWlanPortalImage',
    },
  })
  .put('/api/v1/sites/:site_id/wlans/:wlan_id/portal_template', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSiteWlanPortalTemplateParams,
    body: 'WlanPortalTemplate',
    response: { 200: 'PortalTemplate' },
    detail: {
      tags: ['Sites Wlans'],
      summary: 'updateSiteWlanPortalTemplate',
      description: 'Update a Portal Template',
      operationId: 'updateSiteWlanPortalTemplate',
    },
  })
  .get('/api/v1/sites/:site_id/wxrules', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteWxRulesParams,
    response: { 200: ApiModel.getSiteWxRulesResponse200 },
    detail: {
      tags: ['Sites WxRules'],
      summary: 'getSiteWxRules',
      description: 'Get Site WxLan Rules',
      operationId: 'getSiteWxRules',
    },
  })
  .post('/api/v1/sites/:site_id/wxrules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSiteWxRuleParams,
    body: 'WxlanRule',
    response: { 200: 'WxlanRule' },
    detail: {
      tags: ['Sites WxRules'],
      summary: 'createSiteWxRule',
      description: 'Create Site WxLan Rule',
      operationId: 'createSiteWxRule',
    },
  })
  .get('/api/v1/sites/:site_id/wxrules/derived', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteWxRulesDerivedParams,
    response: { 200: ApiModel.getSiteWxRulesDerivedResponse200 },
    detail: {
      tags: ['Sites WxRules'],
      summary: 'getSiteWxRulesDerived',
      description: 'Get Site WxLan Rule Derived',
      operationId: 'getSiteWxRulesDerived',
    },
  })
  .get('/api/v1/sites/:site_id/wxrules/:wxrules_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteWxRuleParams,
    response: { 200: 'WxlanRule' },
    detail: {
      tags: ['Sites WxRules'],
      summary: 'getSiteWxRule',
      description: 'Get Site WxLan Rule Details',
      operationId: 'getSiteWxRule',
    },
  })
  .put('/api/v1/sites/:site_id/wxrules/:wxrules_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSiteWxRuleParams,
    body: 'WxlanRule',
    response: { 200: 'WxlanRule' },
    detail: {
      tags: ['Sites WxRules'],
      summary: 'updateSiteWxRule',
      description: 'Update Site WxLan Rule',
      operationId: 'updateSiteWxRule',
    },
  })
  .delete('/api/v1/sites/:site_id/wxrules/:wxrules_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteWxRuleParams,
    response: { 200: ApiModel.deleteSiteWxRuleResponse200 },
    detail: {
      tags: ['Sites WxRules'],
      summary: 'deleteSiteWxRule',
      description: 'Delete Site WxLan Rule',
      operationId: 'deleteSiteWxRule',
    },
  })
  .get('/api/v1/sites/:site_id/wxtags', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteWxTagsParams,
    response: { 200: ApiModel.getSiteWxTagsResponse200 },
    detail: {
      tags: ['Sites WxTags'],
      summary: 'getSiteWxTags',
      description: 'Get Site WxTags',
      operationId: 'getSiteWxTags',
    },
  })
  .post('/api/v1/sites/:site_id/wxtags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSiteWxTagParams,
    body: 'WxlanTag',
    response: { 200: 'WxlanTag' },
    detail: {
      tags: ['Sites WxTags'],
      summary: 'createSiteWxTag',
      description: 'Create Site WxTag',
      operationId: 'createSiteWxTag',
    },
  })
  .get('/api/v1/sites/:site_id/wxtags/apps', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteApplicationListParams,
    response: { 200: ApiModel.getSiteApplicationListResponse200 },
    detail: {
      tags: ['Sites WxTags'],
      summary: 'getSiteApplicationList',
      description: 'Get Application List',
      operationId: 'getSiteApplicationList',
    },
  })
  .get('/api/v1/sites/:site_id/wxtags/:wxtag_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteWxTagParams,
    response: { 200: 'WxlanTag' },
    detail: {
      tags: ['Sites WxTags'],
      summary: 'getSiteWxTag',
      description: 'Get Site WxTag Details',
      operationId: 'getSiteWxTag',
    },
  })
  .put('/api/v1/sites/:site_id/wxtags/:wxtag_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSiteWxTagParams,
    body: 'WxlanTag',
    response: { 200: 'WxlanTag' },
    detail: {
      tags: ['Sites WxTags'],
      summary: 'updateSiteWxTag',
      description: 'Update Site WxTag',
      operationId: 'updateSiteWxTag',
    },
  })
  .delete('/api/v1/sites/:site_id/wxtags/:wxtag_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteWxTagParams,
    response: { 200: ApiModel.deleteSiteWxTagResponse200 },
    detail: {
      tags: ['Sites WxTags'],
      summary: 'deleteSiteWxTag',
      description: 'Delete Site WxTag',
      operationId: 'deleteSiteWxTag',
    },
  })
  .get('/api/v1/sites/:site_id/wxtags/:wxtag_id/clients', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteCurrentMatchingClientsOfAWxTagParams,
    response: { 200: ApiModel.getSiteCurrentMatchingClientsOfAWxTagResponse200 },
    detail: {
      tags: ['Sites WxTags'],
      summary: 'getSiteCurrentMatchingClientsOfAWxTag',
      description: 'Get Current Matching Clients of a WXLAN Tag',
      operationId: 'getSiteCurrentMatchingClientsOfAWxTag',
    },
  })
  .get('/api/v1/sites/:site_id/wxtunnels', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteWxTunnelsParams,
    response: { 200: ApiModel.getSiteWxTunnelsResponse200 },
    detail: {
      tags: ['Sites WxTunnels'],
      summary: 'getSiteWxTunnels',
      description: 'Get Site WxLan Tunnels',
      operationId: 'getSiteWxTunnels',
    },
  })
  .post('/api/v1/sites/:site_id/wxtunnels', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSiteWxTunnelParams,
    body: 'WxlanTunnel',
    response: { 200: 'WxlanTunnel' },
    detail: {
      tags: ['Sites WxTunnels'],
      summary: 'createSiteWxTunnel',
      description: 'Create Site WxLan Tunnel',
      operationId: 'createSiteWxTunnel',
    },
  })
  .get('/api/v1/sites/:site_id/wxtunnels/:wxtunnel_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteWxTunnelParams,
    response: { 200: 'WxlanTunnel' },
    detail: {
      tags: ['Sites WxTunnels'],
      summary: 'getSiteWxTunnel',
      description: 'Get Site WxLan tunnel Details',
      operationId: 'getSiteWxTunnel',
    },
  })
  .put('/api/v1/sites/:site_id/wxtunnels/:wxtunnel_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSiteWxTunnelParams,
    body: 'WxlanTunnel',
    response: { 200: 'WxlanTunnel' },
    detail: {
      tags: ['Sites WxTunnels'],
      summary: 'updateSiteWxTunnel',
      description: 'Update Site WxLan Tunnel',
      operationId: 'updateSiteWxTunnel',
    },
  })
  .delete('/api/v1/sites/:site_id/wxtunnels/:wxtunnel_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteWxTunnelParams,
    response: { 200: ApiModel.deleteSiteWxTunnelResponse200 },
    detail: {
      tags: ['Sites WxTunnels'],
      summary: 'deleteSiteWxTunnel',
      description: 'Delete Site WxLan Tunnel',
      operationId: 'deleteSiteWxTunnel',
    },
  })
  .get('/api/v1/sites/:site_id/zones', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteZonesParams,
    response: { 200: ApiModel.getSiteZonesResponse200 },
    detail: {
      tags: ['Sites Zones'],
      summary: 'getSiteZones',
      description: 'Get Site Zones',
      operationId: 'getSiteZones',
    },
  })
  .post('/api/v1/sites/:site_id/zones', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSiteZoneParams,
    body: 'Zone',
    response: { 200: 'Zone' },
    detail: {
      tags: ['Sites Zones'],
      summary: 'createSiteZone',
      description: 'Create Site Zone ',
      operationId: 'createSiteZone',
    },
  })
  .get('/api/v1/sites/:site_id/zones/:zone_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSiteZoneParams,
    response: { 200: 'Zone' },
    detail: {
      tags: ['Sites Zones'],
      summary: 'getSiteZone',
      description: 'Get Site Zone Details',
      operationId: 'getSiteZone',
    },
  })
  .put('/api/v1/sites/:site_id/zones/:zone_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSiteZoneParams,
    body: 'Zone',
    response: { 200: 'Zone' },
    detail: {
      tags: ['Sites Zones'],
      summary: 'updateSiteZone',
      description: 'Update Site Zone',
      operationId: 'updateSiteZone',
    },
  })
  .delete('/api/v1/sites/:site_id/zones/:zone_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSiteZoneParams,
    response: { 200: ApiModel.deleteSiteZoneResponse200 },
    detail: {
      tags: ['Sites Zones'],
      summary: 'deleteSiteZone',
      description: 'Delete Site Zone',
      operationId: 'deleteSiteZone',
    },
  })
  .get('/api/v1/sites/:site_id/:zone_type/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.countSiteZoneSessionsParams,
    query: ApiModel.countSiteZoneSessionsQuery,
    response: { 200: ApiModel.countSiteZoneSessionsResponse200 },
    detail: {
      tags: ['Sites Zones'],
      summary: 'countSiteZoneSessions',
      description: 'Count Site Zone Sessions',
      operationId: 'countSiteZoneSessions',
    },
  })
  .get('/api/v1/sites/:site_id/:zone_type/visits/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.searchSiteZoneSessionsParams,
    query: ApiModel.searchSiteZoneSessionsQuery,
    response: { 200: ApiModel.searchSiteZoneSessionsResponse200 },
    detail: {
      tags: ['Sites Zones'],
      summary: 'searchSiteZoneSessions',
      description: 'Search Zone Sessions',
      operationId: 'searchSiteZoneSessions',
    },
  })
  .get('/api/v1/utils/test_telstra', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.testSiteWlanTelstraSetupBody,
    response: { 200: ApiModel.testSiteWlanTelstraSetupResponse200 },
    detail: {
      tags: ['Sites Wlans'],
      summary: 'testSiteWlanTelstraSetup',
      description:
        'Allows validation of Telstra sms gateway credentials.\n\nIn case of success, a text message confirming successful setup should be received. In case of error, telstra error message are returned.',
      operationId: 'testSiteWlanTelstraSetup',
    },
  })
  .post('/api/v1/utils/test_twilio', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.testSiteWlanTwilioSetupBody,
    response: { 200: ApiModel.testSiteWlanTwilioSetupResponse200 },
    detail: {
      tags: ['Sites Wlans'],
      summary: 'testSiteWlanTwilioSetup',
      description:
        'Allows validation of twilio setup\nIn case of success, a text message confirming successful setup should be received. In case of error, twilio error code and message are returned.',
      operationId: 'testSiteWlanTwilioSetup',
    },
  })
