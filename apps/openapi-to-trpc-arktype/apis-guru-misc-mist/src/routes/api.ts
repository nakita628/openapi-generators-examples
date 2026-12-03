import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AcctServerSchema,
  AdminSchema,
  AlarmSchema,
  AlarmtemplateSchema,
  AnomalySchema,
  ApAeroscoutSchema,
  ApBleSchema,
  ApIotSchema,
  ApIpSchema,
  ApLedSchema,
  ApMeshSchema,
  ApPortConfigSchema,
  ApRadioBandSchema,
  ApRadioSchema,
  ApSwitchSchema,
  ApUsbSchema,
  ApitokenSchema,
  AptemplateSchema,
  AssetFilterSchema,
  AssetOfInterestSchema,
  AssetSchema,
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
  JunosBgpConfigSchema,
  JunosDhcpSnoopingSchema,
  JunosEvpnOptionsSchema,
  JunosEvpnTopologySchema,
  JunosIdpConfigSchema,
  JunosNetworksSchema,
  JunosOobIpConfigSchema,
  JunosOspfAreasSchema,
  JunosPortConfigGatewaySchema,
  JunosPortUsagesDynamicSchema,
  JunosPortUsagesSchema,
  JunosRadiusConfigSchema,
  JunosRoutingPolicySchema,
  JunosSnmpConfigSchema,
  JunosVrfInstanceSchema,
  JunosVrrpGroupSchema,
  LicenseSchema,
  MapNodeSchema,
  MapSchema,
  ModelArrayStringSchema,
  ModelMlSchema,
  ModelObjectEmailSchema,
  MspSchema,
  MxclusterNacSchema,
  MxclusterRadsecSchema,
  MxclusterSchema,
  MxedgeDasSchema,
  MxedgeMgmtSchema,
  MxedgeSchema,
  MxedgeUpgradeResponseSchema,
  MxtunnelSchema,
  NacRuleMatchingSchema,
  NacRuleSchema,
  NacTagSchema,
  NetworkSchema,
  NetworktemplateSchema,
  OauthAppStatusSchema,
  OrgAutoRulesSchema,
  OrgDeviceUpgradeResponseSchema,
  OrgInfoSchema,
  OrgSchema,
  OrgSettingSchema,
  OrgSiteSleWanResponseSchema,
  OrgSiteSleWifiResponseSchema,
  OrgSiteSleWiredResponseSchema,
  OrggroupSchema,
  PortalTemplateSchema,
  PrivilegesSchema,
  PskPortalSchema,
  PskSchema,
  RadsecSchema,
  RemoteSyslogSchema,
  ResponseInventorySchema,
  RfdiagResponseSchema,
  RftemplateSchema,
  RrmSchema,
  RssizoneSchema,
  SdkinviteSchema,
  SdktemplateSchema,
  SecpolicySchema,
  ServicePolicySchema,
  ServiceSchema,
  SimpleAlertSchema,
  SiteAutoUpgradeSchema,
  SiteEngagementSchema,
  SiteGatewaySchema,
  SiteMxtunnelSchema,
  SiteOccupancyAnalyticsSchema,
  SiteRogueSchema,
  SiteSchema,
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
  StatsClientDetailSchema,
  StatsClientSchema,
  StatsClientWiredSchema,
  StatsDeviceApSchema,
  StatsDeviceGatewaySchema,
  StatsDeviceOtherSchema,
  StatsDeviceSwitchSchema,
  StatsMxedgeSchema,
  StatsMxtunnelSchema,
  StatsOrgSchema,
  StatsSdkclientDetailsSchema,
  StatsSdkclientSchema,
  StatsSiteSchema,
  StatsSwitchPortSchema,
  StatsUnconnectedClientsSchema,
  StatsWantunnelSchema,
  StatsWxruleSchema,
  StatsZoneDetailsSchema,
  StatsZoneSchema,
  TacacsSchema,
  TemplateGatewayMatchingSchema,
  TemplateSchema,
  TemplateSwitchMatchingSchema,
  TicketSchema,
  VbeaconSchema,
  VpnSchema,
  WebhookSchema,
  WiredClientResponseSchema,
  WlanAirwatchSchema,
  WlanAppQosSchema,
  WlanAuthSchema,
  WlanBonjourSchema,
  WlanCiscoCwaSchema,
  WlanDataratesSchema,
  WlanHotspot20Schema,
  WlanPortalSchema,
  WlanSchema,
  WxlanRuleSchema,
  WxlanTagSchema,
  WxlanTunnelSchema,
  ZoneSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1ConstAlarmDefs: t.procedure
    .output(
      type(
        type(
          type({
            display: type('string').describe('Description of the alarm type'),
            fields: type('string[]').describe(
              'List of fields available in an alarm details payload (in REST APIs & Webhooks); e.g. `aps`, `switches`, `gateways`, `hostnames`, `ssids`, `bssids`',
            ),
            group: type('string').describe('Group to which the alarm belongs'),
            key: type('string').describe('Key name of an alarm type'),
            'marvis_suggestion_category?': type('string').describe(
              'Marvis defined category to which the alarm belongs',
            ),
            severity: type('string').describe('Severity of the alarm'),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstApChannels: t.procedure
    .input(type({ 'country_code?': type('string').and(/^[a-zA-Z]{2}$/) }))
    .output(
      type({
        band24_channels: type({ '[string]': 'number.integer[]' }).describe(
          'The property key is the channel width',
        ),
        band24_enabled: 'boolean',
        band5_channels: type({ '[string]': 'number.integer[]' }).describe(
          'The property key is the channel width',
        ),
        band5_enabled: 'boolean',
        code: 'number.integer',
        dfs_ok: 'boolean',
        key: 'string',
        name: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstApLedStatus: t.procedure
    .output(
      type(
        type(
          type({ code: 'string', description: 'string', key: 'string', name: 'string' }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstApplications: t.procedure
    .output(
      type(
        type({
          'app_id?': 'boolean',
          'app_image_url?': 'string',
          'app_probe?': 'boolean',
          'group?': 'string',
          'key?': 'string',
          'name?': 'string',
          'signature_based?': 'boolean',
          'ssr_app_id?': 'boolean',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstCallEvents: t.procedure
    .output(
      type(
        type({
          'description?': 'string',
          'display?': 'string',
          'example?': type({
            'app?': 'string',
            'meeting_id?': 'string',
            'org_id?': 'string',
            'site_id?': 'string',
            'timestamp?': 'number.integer',
            'type?': 'string',
            'wcid?': 'string',
          }),
          'key?': 'string',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstClientEvents: t.procedure
    .output(
      type(type(type({ display: 'string', key: 'string' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstCountries: t.procedure
    .output(
      type(
        type(
          type({ alpha2: 'string', certified: 'boolean', name: 'string', numeric: 'number' }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstDefaultGatewayConfig: t.procedure
    .input(type({ 'model?': 'string', 'ha?': 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstDeviceEvents: t.procedure
    .output(
      type(
        type(
          type({
            'description?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'display?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'example?': type({}),
            key: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstDeviceModels: t.procedure
    .output(
      type(
        type(
          type(type(ConstDeviceApSchema).or(ConstDeviceSwitchSchema)).or(ConstDeviceGatewaySchema),
        ).or(ConstDeviceUnknownSchema),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstInsightMetrics: t.procedure
    .output(
      type({
        '[string]': type({
          'description?': 'string',
          'example?': type(
            type(
              type(type(type(type({})).or('null')).or('number.integer | null')).or('number | null'),
            ).or('string | null'),
          ).array(),
          'intervals?': type({ '[string]': type({ 'interval?': 'number', 'max_age?': 'number' }) }),
          'report_intervals?': type({ '[string]': type({ 'interval?': 'number' }) }),
          'report_scopes?': 'string[]',
          'scopes?': 'string[]',
          'type?': 'string',
          'unit?': 'string',
        }),
      }).describe('The property key is the metric name'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstLanguages: t.procedure
    .output(
      type(type(type({ display: 'string', display_native: 'string', key: 'string' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstMxedgeEvents: t.procedure
    .output(
      type(
        type({
          'description?': 'string',
          'display?': 'string',
          'example?': type({}),
          'key?': 'string',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstMxedgeModels: t.procedure
    .output(
      type(
        type({
          'custom_ports?': 'boolean',
          'display?': 'string',
          'model?': 'string',
          'ports?': type({
            '0?': type({ 'display?': 'string', 'speed?': 'number.integer' }),
            '1?': type({ 'display?': 'string', 'speed?': 'number.integer' }),
            '2?': type({ 'display?': 'string', 'speed?': 'number.integer' }),
            '3?': type({ 'display?': 'string', 'speed?': 'number.integer' }),
          }),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstSystemEvents: t.procedure
    .output(
      type(type(type({ display: 'string', group: 'string', key: 'string' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstTrafficTypes: t.procedure
    .output(
      type(
        type(
          type({
            dscp: 'number',
            failover_policy: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            name: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            traffic_class: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Get Traffic Types Constants'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InstallerOrgsOrgIdAlarmtemplates: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(
      type(type(type({ id: 'string.uuid', name: 'string' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InstallerOrgsOrgIdDeviceprofiles: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(
      type(type(type({ id: 'string.uuid', name: 'string' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InstallerOrgsOrgIdDevices: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(
      type(
        type(
          type({
            connected: 'boolean',
            'height?': 'number',
            'map_id?': 'string.uuid',
            'orientation?': 'number',
            'x?': 'number',
            'y?': 'number',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InstallerOrgsOrgIdDevices: t.procedure
    .input(type({ org_id: 'string.uuid', body: ModelArrayStringSchema }))
    .output(
      type({
        added: 'string[]',
        duplicated: 'string[]',
        error: 'string[]',
        inventory_added: type(
          type(
            type({
              mac: 'string',
              magic: 'string',
              model: 'string',
              serial: 'string',
              type: 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        inventory_duplicated: type(
          type(
            type({
              mac: 'string',
              magic: 'string',
              model: 'string',
              serial: 'string',
              type: 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1InstallerOrgsOrgIdDevicesDeviceMac: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        device_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
        'deviceprofile_name?': 'string',
        'for_site?': 'boolean',
        'height?': 'number',
        'map_id?': 'string.uuid',
        name: 'string',
        'orientation?': 'number',
        'replacing_mac?': type('string').describe('Onlif this is to replace an existing device'),
        'role?': type('string').describe('optional role for switch / gateway'),
        'site_id?': 'string.uuid',
        'site_name?': 'string',
        'x?': 'number',
        'y?': 'number',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1InstallerOrgsOrgIdDevicesDeviceMac: t.procedure
    .input(type({ org_id: 'string.uuid', device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InstallerOrgsOrgIdDevicesDeviceMacLocate: t.procedure
    .input(type({ org_id: 'string.uuid', device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InstallerOrgsOrgIdDevicesDeviceMacUnlocate: t.procedure
    .input(type({ org_id: 'string.uuid', device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InstallerOrgsOrgIdDevicesDeviceMacImageName: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        image_name: 'string',
        device_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1InstallerOrgsOrgIdDevicesDeviceMacImageName: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        image_name: 'string',
        device_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InstallerOrgsOrgIdRftemplates: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(
      type(type(type({ id: 'string.uuid', name: 'string' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InstallerOrgsOrgIdSecpolicies: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(
      type(type(type({ id: 'string.uuid', name: 'string' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InstallerOrgsOrgIdSitegroups: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(
      type(type(type({ id: 'string.uuid', name: 'string' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InstallerOrgsOrgIdSites: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(
      type(
        type(
          type({
            address: 'string',
            country_code: 'string',
            id: 'string.uuid',
            latlng: type({ lat: 'number', lng: 'number' }),
            name: 'string',
            timezone: 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1InstallerOrgsOrgIdSitesSiteName: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        site_name: 'string',
        '?': type('string.uuid').describe('Site Template ID'),
        'address?': type('string').describe('full address of the site'),
        'alarmtemplate_id?': type('string.uuid | null').describe(
          'Alarm Template ID, this takes precedence over the Org-level alarmtemplate_id',
        ),
        'aptemplate_id?': type('string').describe('AP Template ID, used by APs'),
        'country_code?': type('string').describe(
          'country code for the site (for AP config generation), in two-character',
        ),
        'created_time?': 'number',
        'gatewaytemplate_id?': type('string.uuid | null').describe(
          'Gateway Template ID, used by gateways',
        ),
        'id?': 'string.uuid',
        'latlng?': type({
          'lat?': type('number').describe('latitude'),
          'lng?': type('number').describe('longitude'),
        }).describe('site location'),
        'modified_time?': 'number',
        name: 'string',
        'networktemplate_id?': type('string.uuid | null').describe(
          'Network Template ID, this takes precedence over Site Settings',
        ),
        'notes?': type('string').describe('optional, any notes about the site'),
        'rftemplate_id?': type('string.uuid | null').describe(
          'RF Template ID, this takes precedence over Site Settings',
        ),
        'secpolicy_id?': type('string.uuid | null').describe('SecPolicy ID'),
        'sitegroup_ids?': type('string.uuid[]').describe('sitegroups this site belongs to'),
        'timezone?': type('string').describe('Timezone the site is at'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InstallerOrgsOrgIdSitesSiteNameMaps: t.procedure
    .input(type({ org_id: 'string.uuid', site_name: 'string' }))
    .output(type(MapSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InstallerOrgsOrgIdSitesSiteNameMapsImport: t.procedure
    .input(type({ org_id: 'string.uuid', site_name: 'string' }))
    .output(
      type({
        aps: type(
          type(
            type({
              action:
                "'placed' | 'assigned-placed' | 'named-placed' | 'assigned-named-placed' | 'ignored'",
              floorplan_id: 'string.uuid',
              'height?': 'number',
              mac: 'string',
              map_id: 'string.uuid',
              orientation: 'number',
              'reason?': 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        floorplans: type(
          type(
            type({
              action: 'string',
              id: 'string.uuid',
              map_id: 'string.uuid',
              name: 'string',
              'reason?': 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'for_site?': 'boolean',
        site_id: 'string.uuid',
        summary: type({
          num_ap_assigned: 'number.integer',
          num_inv_assigned: 'number.integer',
          num_map_assigned: 'number.integer',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1InstallerOrgsOrgIdSitesSiteNameMapsMapId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        site_name: 'string',
        map_id: 'string.uuid',
        'created_time?': 'number',
        'flags?': type({}).describe('name/val pair objects for location engine to use'),
        'for_site?': 'boolean',
        'height?': type('number').describe('when type=image, height of the image map'),
        'height_m?': 'number',
        'id?': 'string.uuid',
        'latlng_br?': type({ 'lat?': 'string', 'lng?': 'string' }).describe(
          'when type=google, latitude / longitude of the bottom-right corner',
        ),
        'latlng_tl?': type({ 'lat?': 'string', 'lng?': 'string' }).describe(
          'when type=google, latitude / longitude of the top-left corner',
        ),
        'locked?': type('boolean').describe('whether this map is considered locked down'),
        'modified_time?': 'number',
        'name?': type('string').describe('The name of the map'),
        'occupancy_limit?': 'number.integer',
        'orientation?': type('number').describe(
          'orientation of the map, 0 means up is north, 90 means up is west',
        ),
        'origin_x?': type('number').describe('the user-annotated x origin, pixels'),
        'origin_y?': type('number').describe('the user-annotated y origin, pixels'),
        'ppm?': type('number').describe('when type=image, pixels per meter'),
        'site_id?': 'string.uuid',
        'sitesurvey_path?': type(
          type(
            type({
              'coordinate?': 'string',
              'id?': 'string.uuid',
              'name?': 'string',
              'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .describe('sitesurvey_path'),
        'thumbnail_url?': type('string').describe(
          'when type=image, the url for the thumbnail image / preview',
        ),
        'type?': "'image' | 'google'",
        'url?': type('string').describe('when type=image, the url'),
        'use_auto_orientation?': type('boolean').describe(
          'whether this map uses autooreintation values or ignores them',
        ),
        'use_auto_placement?': type('boolean').describe(
          'whether this map uses autoplacement values or ignores them',
        ),
        'view?': type("'roadmap' | 'satellite' | 'hybrid' | 'terrain' | null").describe(
          'when type=google',
        ),
        'wall_path?': type({
          'coordinate?': 'string',
          'name?': 'string',
          'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
        }).describe('a JSON blob for wall definition (same format as wayfinding_path)'),
        'wayfinding?': type({
          'micello?': type({
            'account_key?': 'string',
            'default_level_id?': 'number.integer',
            'map_id?': 'string.uuid',
          }),
          'snap_to_path?': 'boolean',
        }).describe('properties related to wayfinding'),
        'wayfinding_path?': type({
          'coordinate?': 'string',
          'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
        }).describe('a JSON blob for wayfinding (using Dijkstra’s algorithm)'),
        'width?': type('number').describe('when type=image, width of the image map'),
        'width_m?': 'number',
      }),
    )
    .output(MapSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InstallerOrgsOrgIdSitesSiteNameMapsMapId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        site_name: 'string',
        map_id: 'string.uuid',
        'created_time?': 'number',
        'flags?': type({}).describe('name/val pair objects for location engine to use'),
        'for_site?': 'boolean',
        'height?': type('number').describe('when type=image, height of the image map'),
        'height_m?': 'number',
        'id?': 'string.uuid',
        'latlng_br?': type({ 'lat?': 'string', 'lng?': 'string' }).describe(
          'when type=google, latitude / longitude of the bottom-right corner',
        ),
        'latlng_tl?': type({ 'lat?': 'string', 'lng?': 'string' }).describe(
          'when type=google, latitude / longitude of the top-left corner',
        ),
        'locked?': type('boolean').describe('whether this map is considered locked down'),
        'modified_time?': 'number',
        'name?': type('string').describe('The name of the map'),
        'occupancy_limit?': 'number.integer',
        'orientation?': type('number').describe(
          'orientation of the map, 0 means up is north, 90 means up is west',
        ),
        'origin_x?': type('number').describe('the user-annotated x origin, pixels'),
        'origin_y?': type('number').describe('the user-annotated y origin, pixels'),
        'ppm?': type('number').describe('when type=image, pixels per meter'),
        'site_id?': 'string.uuid',
        'sitesurvey_path?': type(
          type(
            type({
              'coordinate?': 'string',
              'id?': 'string.uuid',
              'name?': 'string',
              'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .describe('sitesurvey_path'),
        'thumbnail_url?': type('string').describe(
          'when type=image, the url for the thumbnail image / preview',
        ),
        'type?': "'image' | 'google'",
        'url?': type('string').describe('when type=image, the url'),
        'use_auto_orientation?': type('boolean').describe(
          'whether this map uses autooreintation values or ignores them',
        ),
        'use_auto_placement?': type('boolean').describe(
          'whether this map uses autoplacement values or ignores them',
        ),
        'view?': type("'roadmap' | 'satellite' | 'hybrid' | 'terrain' | null").describe(
          'when type=google',
        ),
        'wall_path?': type({
          'coordinate?': 'string',
          'name?': 'string',
          'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
        }).describe('a JSON blob for wall definition (same format as wayfinding_path)'),
        'wayfinding?': type({
          'micello?': type({
            'account_key?': 'string',
            'default_level_id?': 'number.integer',
            'map_id?': 'string.uuid',
          }),
          'snap_to_path?': 'boolean',
        }).describe('properties related to wayfinding'),
        'wayfinding_path?': type({
          'coordinate?': 'string',
          'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
        }).describe('a JSON blob for wayfinding (using Dijkstra’s algorithm)'),
        'width?': type('number').describe('when type=image, width of the image map'),
        'width_m?': 'number',
      }),
    )
    .output(MapSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1InstallerOrgsOrgIdSitesSiteNameMapsMapId: t.procedure
    .input(type({ org_id: 'string.uuid', site_name: 'string', map_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InstallerSitesSiteNameOptimize: t.procedure
    .input(type({ site_name: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InviteVerifyToken: t.procedure
    .input(type({ token: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Login: t.procedure
    .input(type({ email: 'string', password: 'string', 'two_factor?': 'string' }))
    .output(
      type({
        'email?': 'string',
        'two_factor_passed?': 'boolean',
        'two_factor_required?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LoginLookup: t.procedure
    .input(ModelObjectEmailSchema)
    .output(type({ 'sso_url?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LoginOauthProvider: t.procedure
    .input(type({ provider: 'string', 'forward?': 'string' }))
    .output(type({ authorization_url: 'string', client_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LoginOauthProvider: t.procedure
    .input(type({ provider: 'string', code: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LoginOauthProvider: t.procedure
    .input(type({ provider: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LoginTwoFactor: t.procedure
    .input(type({ two_factor: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Logout: t.procedure
    .output(
      type({
        'forward_url?': type('string').describe('if configured in SSO as custom_logout_url'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MobileVerifySecret: t.procedure
    .input(type({ secret: 'string', device_id: 'string.uuid' }))
    .output(type({ name: 'string', org_id: 'string.uuid', secret: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Msps: t.procedure
    .input(MspSchema)
    .output(MspSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspId: t.procedure
    .input(type({ msp_id: 'string.uuid' }))
    .output(MspSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MspsMspId: t.procedure
    .input(
      type({
        msp_id: 'string.uuid',
        'allow_mist?': 'boolean',
        'created_time?': 'number.integer',
        'id?': 'string.uuid',
        'logo_url?': type('string').describe('For advanced tier (uMSPs) only'),
        'name?': 'string',
        'tier?': "'base' | 'advanced'",
        'url?': type('string').describe('For advanced tier (uMSPs) only'),
      }),
    )
    .output(MspSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MspsMspId: t.procedure
    .input(type({ msp_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdAdmins: t.procedure
    .input(type({ msp_id: 'string.uuid' }))
    .output(
      type(type(AdminSchema).array())
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdAdminsAdminId: t.procedure
    .input(type({ msp_id: 'string.uuid', admin_id: 'string.uuid' }))
    .output(AdminSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MspsMspIdAdminsAdminId: t.procedure
    .input(
      type({
        msp_id: 'string.uuid',
        admin_id: 'string.uuid',
        email: 'string.email',
        'enable_two_factor?': 'boolean',
        first_name: type('string').describe('for an invite, this is the original first name used'),
        'hours?': type('number.integer >= 1 & number.integer <= 168').describe(
          'how long the invite should be valid',
        ),
        last_name: type('string').describe('for an invite, this is the original last name used'),
        'oauth_google?': 'boolean',
        'phone?': type('string').describe('phone number (numbers only, including country code)'),
        'phone2?': type('string').describe(
          'secondary phone number (numbers only, including country code)',
        ),
        'privileges?': type(type(PrivilegesSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('list of privileges the admin has on the MSP / Orgs / OrgGroups'),
        'session_expiry?': 'number.integer',
        'tags?': 'string[]',
        'two_factor_verified?': type('boolean').describe('two factor status'),
        'via_sso?': type('string').describe(
          'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
        ),
      }),
    )
    .output(AdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MspsMspIdAdminsAdminId: t.procedure
    .input(type({ msp_id: 'string.uuid', admin_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MspsMspIdClaim: t.procedure
    .input(
      type({
        msp_id: 'string.uuid',
        code: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('activation code'),
      }),
    )
    .output(
      type({
        inventory_added: type(
          type(
            type({
              mac: 'string',
              magic: 'string',
              model: 'string',
              serial: 'string',
              type: 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        inventory_duplicated: type(
          type(
            type({
              mac: 'string',
              magic: 'string',
              model: 'string',
              serial: 'string',
              type: 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        license_added: type(
          type(
            type({
              end: 'number.integer',
              quantity: 'number.integer',
              start: 'number.integer',
              type: 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        license_duplicated: type(
          type(
            type({
              end: 'number.integer',
              quantity: 'number.integer',
              start: 'number.integer',
              type: 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        license_error: type(type(type({ order: 'string', reason: 'string' })).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdInsightsMetric: t.procedure
    .input(
      type({
        msp_id: 'string.uuid',
        metric: 'string',
        'sle?': 'string',
        'duration?': 'string',
        'interval?': 'string',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
      }),
    )
    .output(
      type({
        end: 'number',
        interval: 'number',
        limit: 'number',
        results: type(type({ '[string]': 'unknown' }))
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number',
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdInventoryDeviceMac: t.procedure
    .input(type({ msp_id: 'string.uuid', device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
    .output(
      type({
        'for_site?': 'boolean',
        mac: 'string',
        model: 'string',
        org_id: 'string.uuid',
        serial: 'string',
        site_id: 'string.uuid',
        type: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MspsMspIdInvites: t.procedure
    .input(
      type({
        msp_id: 'string.uuid',
        'admin_id?': 'string.uuid',
        email: 'string.email',
        'enable_two_factor?': 'boolean',
        first_name: type('string').describe('for an invite, this is the original first name used'),
        'hours?': type('number.integer >= 1 & number.integer <= 168').describe(
          'how long the invite should be valid',
        ),
        last_name: type('string').describe('for an invite, this is the original last name used'),
        'oauth_google?': 'boolean',
        'phone?': type('string').describe('phone number (numbers only, including country code)'),
        'phone2?': type('string').describe(
          'secondary phone number (numbers only, including country code)',
        ),
        'privileges?': type(type(PrivilegesSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('list of privileges the admin has on the MSP / Orgs / OrgGroups'),
        'session_expiry?': 'number.integer',
        'tags?': 'string[]',
        'two_factor_verified?': type('boolean').describe('two factor status'),
        'via_sso?': type('string').describe(
          'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
        ),
      }),
    )
    .output(AdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MspsMspIdInvitesInviteId: t.procedure
    .input(
      type({
        msp_id: 'string.uuid',
        invite_id: 'string.uuid',
        'admin_id?': 'string.uuid',
        email: 'string.email',
        'enable_two_factor?': 'boolean',
        first_name: type('string').describe('for an invite, this is the original first name used'),
        'hours?': type('number.integer >= 1 & number.integer <= 168').describe(
          'how long the invite should be valid',
        ),
        last_name: type('string').describe('for an invite, this is the original last name used'),
        'oauth_google?': 'boolean',
        'phone?': type('string').describe('phone number (numbers only, including country code)'),
        'phone2?': type('string').describe(
          'secondary phone number (numbers only, including country code)',
        ),
        'privileges?': type(type(PrivilegesSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('list of privileges the admin has on the MSP / Orgs / OrgGroups'),
        'session_expiry?': 'number.integer',
        'tags?': 'string[]',
        'two_factor_verified?': type('boolean').describe('two factor status'),
        'via_sso?': type('string').describe(
          'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
        ),
      }),
    )
    .output(AdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MspsMspIdInvitesInviteId: t.procedure
    .input(type({ msp_id: 'string.uuid', invite_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdLicenses: t.procedure
    .input(type({ msp_id: 'string.uuid' }))
    .output(LicenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MspsMspIdLicenses: t.procedure
    .input(
      type({
        msp_id: 'string.uuid',
        'dst_org_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('required if `op`==`amend`, destination org id'),
        'notes?': type('string').describe('required if `op`== `annotate`'),
        op: "'amend' | 'unamend' | 'delete' | 'annotate'",
        'quantity?': type('number').describe('required if `op`==`amend`'),
        'subscription_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('required if `op`==`unamend` or `op`== `annotate`'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MspsMspIdLogo: t.procedure
    .input(type({ msp_id: 'string.uuid', 'logo_url?': 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MspsMspIdLogo: t.procedure
    .input(type({ msp_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdLogs: t.procedure
    .input(
      type({
        msp_id: 'string.uuid',
        'org_id?': 'string',
        'admin_name?': 'string',
        'message?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(
          type(
            type({
              admin_id: type('string.uuid | null').describe('admin id'),
              admin_name: type('string | null').describe(
                'name of the admin that performs the action',
              ),
              'after?': type({}).describe('field values after the change'),
              'before?': type({}).describe('field values prior to the change'),
              'for_site?': 'boolean',
              'id?': 'string.uuid',
              message: type('string').describe('log message'),
              org_id: type('string.uuid').describe('org id'),
              site_id: type('string.uuid').describe('site id'),
              timestamp: type('number').describe('start time, in epoch'),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdLogsCount: t.procedure
    .input(
      type({
        msp_id: 'string.uuid',
        'distinct?': "'admin_id' | 'admin_name' | 'message' | 'org_id'",
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdOrggroups: t.procedure
    .input(type({ msp_id: 'string.uuid' }))
    .output(type(OrggroupSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MspsMspIdOrggroups: t.procedure
    .input(
      type({
        msp_id: 'string.uuid',
        'created_time?': 'number',
        'id?': 'string.uuid',
        'modified_time?': 'number',
        name: 'string',
        'org_ids?': 'string.uuid[]',
      }),
    )
    .output(OrggroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdOrggroupsOrggroupId: t.procedure
    .input(type({ msp_id: 'string.uuid', orggroup_id: 'string.uuid' }))
    .output(OrggroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MspsMspIdOrggroupsOrggroupId: t.procedure
    .input(
      type({
        msp_id: 'string.uuid',
        orggroup_id: 'string.uuid',
        'created_time?': 'number',
        'id?': 'string.uuid',
        'modified_time?': 'number',
        name: 'string',
        'org_ids?': 'string.uuid[]',
      }),
    )
    .output(OrggroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MspsMspIdOrggroupsOrggroupId: t.procedure
    .input(type({ msp_id: 'string.uuid', orggroup_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdOrgs: t.procedure
    .input(type({ msp_id: 'string.uuid' }))
    .output(type(OrgSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MspsMspIdOrgs: t.procedure
    .input(
      type({
        msp_id: 'string.uuid',
        op: "'assign' | 'unassign'",
        org_ids: type('string[]').describe('list of org_id'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MspsMspIdOrgs: t.procedure
    .input(
      type({
        msp_id: 'string.uuid',
        'alarmtemplate_id?': 'string.uuid | null',
        'allow_mist?': 'boolean',
        'created_time?': 'number',
        'id?': 'string.uuid',
        'modified_time?': 'number',
        name: 'string',
        'orggroup_ids?': 'string.uuid[]',
        'session_expiry?': 'number',
      }),
    )
    .output(OrgSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdOrgsSearch: t.procedure
    .input(
      type({
        msp_id: 'string.uuid',
        'name?': 'string',
        'org_id?': 'string.uuid',
        'sub_insufficient?': 'boolean',
        'trial_enabled?': 'boolean',
        'usage_types?': 'string[]',
        'limit?': 'number.integer >= 0',
      }),
    )
    .output(
      type({
        end: 'number',
        limit: 'number.integer',
        'next?': 'string',
        results: type(
          type(
            type({
              'msp_id?': 'string.uuid',
              'name?': type('string').describe('org name'),
              'num_aps?': 'number.integer',
              'num_gateways?': 'number.integer',
              'num_sites?': 'number.integer',
              'num_switches?': 'number.integer',
              'num_unassigned_aps?': 'number.integer',
              'org_id?': type('string.uuid').describe('org id'),
              'sub_ana_entitled?': 'number.integer',
              'sub_ana_required?': 'number.integer',
              'sub_ast_entitled?': 'number.integer',
              'sub_ast_required?': 'number.integer',
              'sub_eng_entitled?': 'number.integer',
              'sub_eng_required?': 'number.integer',
              'sub_ex12_required?': 'number.integer',
              'sub_insufficient?': type('boolean').describe(
                'if this org has sufficient subscription',
              ),
              'sub_man_entitled?': 'number.integer',
              'sub_man_required?': 'number.integer',
              'sub_me_entitled?': 'number.integer',
              'sub_vna_entitled?': 'number.integer',
              'sub_vna_required?': 'number.integer',
              'timestamp?': 'number',
              'trial_enabled?': type('boolean').describe('if this org is under trial period'),
              'usage_types?': type('string[]').describe('a list of types that enabled by usage'),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdOrgsOrgId: t.procedure
    .input(type({ msp_id: 'string.uuid', org_id: 'string.uuid' }))
    .output(OrgSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdSearch: t.procedure
    .input(
      type({
        msp_id: 'string.uuid',
        type: "'orgs'",
        'q?': 'string',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        limit: 'number.integer',
        'next?': 'string',
        page: 'number.integer',
        results: type(type(type({ id: 'string.uuid', text: 'string', type: 'string' })).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdSsoroles: t.procedure
    .input(type({ msp_id: 'string.uuid' }))
    .output(type(SsoroleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MspsMspIdSsoroles: t.procedure
    .input(
      type({
        msp_id: 'string.uuid',
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'modified_time?': 'number',
        name: 'string',
        'org_id?': 'string.uuid',
        privileges: type(type(PrivilegesSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'site_id?': 'string.uuid',
      }),
    )
    .output(SsoroleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MspsMspIdSsorolesSsoroleId: t.procedure
    .input(
      type({
        msp_id: 'string.uuid',
        ssorole_id: 'string.uuid',
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'modified_time?': 'number',
        name: 'string',
        'org_id?': 'string.uuid',
        privileges: type(type(PrivilegesSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'site_id?': 'string.uuid',
      }),
    )
    .output(SsoroleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MspsMspIdSsorolesSsoroleId: t.procedure
    .input(type({ msp_id: 'string.uuid', ssorole_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdSsos: t.procedure
    .input(type({ msp_id: 'string.uuid' }))
    .output(type(SsoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MspsMspIdSsos: t.procedure
    .input(
      type({
        msp_id: 'string.uuid',
        'created_time?': 'number',
        'custom_logout_url?': type('string').describe(
          'optional, a URL we will redirect the user after user logout from Mist (for some IdP which supports a custom logout URL that is different from SP-initiated SLO process)',
        ),
        'default_role?': type('string').describe(
          'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
        ),
        'domain?': 'string',
        'id?': 'string.uuid',
        'idp_cert?': type('string').describe(
          'if `idp_type`==`saml`. IDP Cert (used to verify the signed response)',
        ),
        'idp_sign_algo?': type('string').describe(
          'if `idp_type`==`saml`. Signing algorithm for SAML Assertion',
        ),
        'idp_sso_url?': type('string').describe('IDP Single-Sign-On URL'),
        'idp_type?': "'saml' | 'ldap' | 'oauth'",
        'ignore_unmatched_roles?': type('boolean').describe(
          'ignore any unmatched roles provided in assertion. By default, an assertion is treated as invalid for any unmatched role',
        ),
        'issuer?': type('string').describe('if `idp_type`==`saml`. IDP issuer URL'),
        'ldap_base_dn?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_bind_dn?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_bind_password?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_certs?': type('string[]').describe('if `idp_type`==`ldap`'),
        'ldap_client_cert?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_client_key?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_group_attr?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_group_dn?': type('string').describe('if `ldap_type`==`custom`'),
        'ldap_group_filter?': type('string').describe('if `ldap_type`==`custom`'),
        'ldap_server_hosts?': type('string[]').describe('if `idp_type`==`ldap`'),
        'ldap_type?': type("'ad' | 'okta' | 'custom'").describe('if `idp_type`==`ldap`'),
        'ldap_user_filter?': type('string').describe(
          '* if `ldap_type`==`ad`: "(CN=%s)"\n* if `ldap_type`==`okta`: "(uid=%s)"\n* if `ldap_type`==`custom`',
        ),
        'modified_time?': 'number',
        name: type('string').describe('name'),
        'nameid_format?': type("'email' | 'unspecified'").describe('if `idp_type`==`saml`'),
        'oauth_cc_client_id?': type('string').describe(
          'if `oauth_type`==`okta`, Client Credentials',
        ),
        'oauth_cc_client_secret?': type('string').describe(
          'if `oauth_type`==`okta`, oauth_cc_client_secret is RSA private key, of the form "-----BEGIN RSA PRIVATE KEY--...."',
        ),
        'oauth_discovery_url?': type('string').describe('if `idp_type`==`oauth`'),
        'oauth_ropc_client_id?': type('string').describe(
          'ropc = Resource Owner Password Credentials',
        ),
        'oauth_ropc_secret?': type('string').describe(
          'oauth_ropc_client_secret can be empty if oauth_type is azure',
        ),
        'oauth_tenant_id?': type('string').describe('if `oauth_type`==`okta`, oauth_tenant_id'),
        'oauth_type?': "'azure' | 'okta'",
        'org_id?': 'string.uuid',
        'role_attr_extraction?': type('string').describe(
          'optional, custom role attribute parsing scheme\n\nSupported Role Parsing Schemes\n<table><tr><th>Name</th><th>Scheme</th></tr><tr><td>cn</td><td><ul><li>The expected role attribute format in SAML Assertion is “CN=cn,OU=ou1,OU=ou2,…”</li><li>CN (the key) is case insensitive and exactly 1 CN is expected (or the entire entry will be ignored)</li><li>E.g. if role attribute is “CN=cn,OU=ou1,OU=ou2” then parsed role value is “cn”</li></ul></td></tr></table>',
        ),
        'role_attr_from?': type('string').describe(
          ' name of the attribute in SAML Assertion to extract role from',
        ),
        'site_id?': 'string.uuid',
        'type?': 'string',
      }),
    )
    .output(SsoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MspsMspIdSsosSsoId: t.procedure
    .input(
      type({
        msp_id: 'string.uuid',
        sso_id: 'string.uuid',
        'created_time?': 'number',
        'custom_logout_url?': type('string').describe(
          'optional, a URL we will redirect the user after user logout from Mist (for some IdP which supports a custom logout URL that is different from SP-initiated SLO process)',
        ),
        'default_role?': type('string').describe(
          'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
        ),
        'domain?': 'string',
        'id?': 'string.uuid',
        'idp_cert?': type('string').describe(
          'if `idp_type`==`saml`. IDP Cert (used to verify the signed response)',
        ),
        'idp_sign_algo?': type('string').describe(
          'if `idp_type`==`saml`. Signing algorithm for SAML Assertion',
        ),
        'idp_sso_url?': type('string').describe('IDP Single-Sign-On URL'),
        'idp_type?': "'saml' | 'ldap' | 'oauth'",
        'ignore_unmatched_roles?': type('boolean').describe(
          'ignore any unmatched roles provided in assertion. By default, an assertion is treated as invalid for any unmatched role',
        ),
        'issuer?': type('string').describe('if `idp_type`==`saml`. IDP issuer URL'),
        'ldap_base_dn?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_bind_dn?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_bind_password?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_certs?': type('string[]').describe('if `idp_type`==`ldap`'),
        'ldap_client_cert?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_client_key?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_group_attr?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_group_dn?': type('string').describe('if `ldap_type`==`custom`'),
        'ldap_group_filter?': type('string').describe('if `ldap_type`==`custom`'),
        'ldap_server_hosts?': type('string[]').describe('if `idp_type`==`ldap`'),
        'ldap_type?': type("'ad' | 'okta' | 'custom'").describe('if `idp_type`==`ldap`'),
        'ldap_user_filter?': type('string').describe(
          '* if `ldap_type`==`ad`: "(CN=%s)"\n* if `ldap_type`==`okta`: "(uid=%s)"\n* if `ldap_type`==`custom`',
        ),
        'modified_time?': 'number',
        name: type('string').describe('name'),
        'nameid_format?': type("'email' | 'unspecified'").describe('if `idp_type`==`saml`'),
        'oauth_cc_client_id?': type('string').describe(
          'if `oauth_type`==`okta`, Client Credentials',
        ),
        'oauth_cc_client_secret?': type('string').describe(
          'if `oauth_type`==`okta`, oauth_cc_client_secret is RSA private key, of the form "-----BEGIN RSA PRIVATE KEY--...."',
        ),
        'oauth_discovery_url?': type('string').describe('if `idp_type`==`oauth`'),
        'oauth_ropc_client_id?': type('string').describe(
          'ropc = Resource Owner Password Credentials',
        ),
        'oauth_ropc_secret?': type('string').describe(
          'oauth_ropc_client_secret can be empty if oauth_type is azure',
        ),
        'oauth_tenant_id?': type('string').describe('if `oauth_type`==`okta`, oauth_tenant_id'),
        'oauth_type?': "'azure' | 'okta'",
        'org_id?': 'string.uuid',
        'role_attr_extraction?': type('string').describe(
          'optional, custom role attribute parsing scheme\n\nSupported Role Parsing Schemes\n<table><tr><th>Name</th><th>Scheme</th></tr><tr><td>cn</td><td><ul><li>The expected role attribute format in SAML Assertion is “CN=cn,OU=ou1,OU=ou2,…”</li><li>CN (the key) is case insensitive and exactly 1 CN is expected (or the entire entry will be ignored)</li><li>E.g. if role attribute is “CN=cn,OU=ou1,OU=ou2” then parsed role value is “cn”</li></ul></td></tr></table>',
        ),
        'role_attr_from?': type('string').describe(
          ' name of the attribute in SAML Assertion to extract role from',
        ),
        'site_id?': 'string.uuid',
        'type?': 'string',
      }),
    )
    .output(SsoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MspsMspIdSsosSsoId: t.procedure
    .input(type({ msp_id: 'string.uuid', sso_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdSsosSsoIdFailures: t.procedure
    .input(type({ msp_id: 'string.uuid', sso_id: 'string.uuid' }))
    .output(
      type({
        results: type(
          type(
            type({ detail: 'string', saml_assertion_xml: 'string', timestamp: 'number' }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdSsosSsoIdMetadata: t.procedure
    .input(type({ msp_id: 'string.uuid', sso_id: 'string.uuid' }))
    .output(
      type({
        acs_url: 'string',
        entity_id: 'string',
        logout_url: 'string',
        metadata_xml: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdSsosSsoIdMetadataXml: t.procedure
    .input(type({ msp_id: 'string.uuid', sso_id: 'string.uuid' }))
    .output(type('File').describe('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdStatsLicenses: t.procedure
    .input(type({ msp_id: 'string.uuid' }))
    .output(LicenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdStatsOrgs: t.procedure
    .input(
      type({
        msp_id: 'string.uuid',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
      }),
    )
    .output(type(StatsOrgSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdTickets: t.procedure
    .input(
      type({
        msp_id: 'string.uuid',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(type(TicketSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdTicketsCount: t.procedure
    .input(type({ msp_id: 'string.uuid', 'distinct?': "'status' | 'type' | 'org_id'" }))
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Orgs: t.procedure
    .input(OrgSchema)
    .output(OrgSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgId: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(OrgInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'alarmtemplate_id?': 'string.uuid | null',
        'allow_mist?': 'boolean',
        'created_time?': 'number',
        'id?': 'string.uuid',
        'modified_time?': 'number',
        'msp_id?': 'string.uuid | null',
        name: 'string',
        'orggroup_ids?': 'string.uuid[]',
        'session_expiry?': 'number',
      }),
    )
    .output(OrgSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgId: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgId128routersRegisterCmd: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(
      type({
        'conductor_cmd?': 'string',
        'registration_code?': 'string',
        'router_shell_cmd?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdAdmins: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(
      type(type(AdminSchema).array())
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdAdminsAdminId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        admin_id: 'string.uuid',
        email: 'string.email',
        'enable_two_factor?': 'boolean',
        first_name: type('string').describe('for an invite, this is the original first name used'),
        'hours?': type('number.integer >= 1 & number.integer <= 168').describe(
          'how long the invite should be valid',
        ),
        last_name: type('string').describe('for an invite, this is the original last name used'),
        'oauth_google?': 'boolean',
        'phone?': type('string').describe('phone number (numbers only, including country code)'),
        'phone2?': type('string').describe(
          'secondary phone number (numbers only, including country code)',
        ),
        'privileges?': type(type(PrivilegesSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('list of privileges the admin has on the MSP / Orgs / OrgGroups'),
        'session_expiry?': 'number.integer',
        'tags?': 'string[]',
        'two_factor_verified?': type('boolean').describe('two factor status'),
        'via_sso?': type('string').describe(
          'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
        ),
      }),
    )
    .output(AdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdAdminsAdminId: t.procedure
    .input(type({ org_id: 'string.uuid', admin_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdAlarmsAck: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        alarm_ids: 'string.uuid[]',
        'note?': type('string').describe('Some text note describing the intent'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdAlarmsAckAll: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'note?': type('string').describe('Some text note describing the intent'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdAlarmsCount: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'distinct?': 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdAlarmsSearch: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'site_id?': 'string',
        'type?': 'string',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
        'limit?': 'number.integer >= 0',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(type(AlarmSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdAlarmsUnack: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        alarm_ids: 'string.uuid[]',
        'note?': type('string').describe('Some text note describing the intent'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdAlarmsUnackAll: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'note?': type('string').describe('Some text note describing the intent'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdAlarmsAlarmIdAck: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        alarm_id: 'string.uuid',
        'note?': type('string').describe('Some text note describing the intent'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdAlarmtemplates: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(AlarmtemplateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdAlarmtemplates: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'created_time?': 'number',
        delivery: DeliverySchema,
        'id?': 'string.uuid',
        'modified_time?': 'number',
        'name?': type('string').describe('Some string to name the alarm template'),
        rules: type({
          '[string]': type({ 'delivery?': DeliverySchema, 'enabled?': 'boolean' }),
        }).describe(
          'Alarm Rules object to configure the individual alarm keys/types. Property key is the alarm name.',
        ),
      }),
    )
    .output(AlarmtemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdAlarmtemplatesSuppress: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        applies: type({
          org_id: type('string.uuid')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .describe(
              'UUID of the current org (if provided, the alarms will be suppressed at org level)',
            ),
          site_ids: type('string.uuid[]').describe(
            'List of UUID of the sites within the org (if provided, the alarms will be suppressed for all the mentioned sites under the org)',
          ),
          sitegroup_ids: type('string.uuid[]').describe(
            'List of UUID of the site groups within the org (if provided, the alarms will be suppressed for all the sites under those site groups)',
          ),
        }).describe(
          'Object defines the scope (within the org e.g. whole org, and/or some site-groups, and/or some sites) for which the alarm service has to be suppressed for some `duration`',
        ),
        'duration?': type('number >= 0 & number <= 86400').describe('duration, in seconds'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdAlarmtemplatesAlarmtemplateId: t.procedure
    .input(type({ org_id: 'string.uuid', alarmtemplate_id: 'string.uuid' }))
    .output(AlarmtemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdAlarmtemplatesAlarmtemplateId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        alarmtemplate_id: 'string.uuid',
        'created_time?': 'number',
        delivery: DeliverySchema,
        'id?': 'string.uuid',
        'modified_time?': 'number',
        'name?': type('string').describe('Some string to name the alarm template'),
        rules: type({
          '[string]': type({ 'delivery?': DeliverySchema, 'enabled?': 'boolean' }),
        }).describe(
          'Alarm Rules object to configure the individual alarm keys/types. Property key is the alarm name.',
        ),
      }),
    )
    .output(AlarmtemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdAlarmtemplatesAlarmtemplateId: t.procedure
    .input(type({ org_id: 'string.uuid', alarmtemplate_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdApitokens: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(ApitokenSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdApitokens: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        privileges: type(
          type(
            type({
              role: "'admin' | 'write' | 'read'",
              scope: "'site' | 'org' | 'sitegroup'",
              site_id: type('string.uuid').describe('if `scope`==`site`'),
              'sitegroup_id?': type('string.uuid').describe('if `scope`==`sitegroup`'),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('list of privileges the token has on the orgs/sites'),
      }),
    )
    .output(ApitokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdApitokensApitokenId: t.procedure
    .input(type({ org_id: 'string.uuid', apitoken_id: 'string.uuid' }))
    .output(ApitokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdApitokensApitokenId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        apitoken_id: 'string.uuid',
        'created_by?': type('string | null').describe(
          'for Org token only. email of the token creator / null if creator is deleted',
        ),
        'created_time?': 'number.integer',
        'id?': 'string.uuid',
        'key?': 'string',
        'last_used?': 'number.integer | null',
        'name?': type('string').describe('name of the token'),
        'privileges?': type(type(PrivilegesSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('list of privileges the token has on the orgs/sites'),
      }),
    )
    .output(ApitokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdApitokensApitokenId: t.procedure
    .input(type({ org_id: 'string.uuid', apitoken_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdAptemplates: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(AptemplateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdAptemplates: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        ap_matching: type({
          'enabled?': 'boolean',
          'rules?': type(
            type(
              type({
                'match_model?': type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                'name?': type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                'port_config?': type({ '[string]': ApPortConfigSchema }).describe(
                  'The property key is the interface(s) name (e.g. "eth1,eth2")',
                ),
              }),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'modified_time?': 'number',
        'site_id?': 'string.uuid',
        'wifi?': type({
          'cisco_enabled?': 'boolean',
          'disable_11k?': 'boolean',
          'disable_radios_when_power_constrained?': 'boolean',
          'enable_arp_spoof?': 'boolean',
          'enable_shared_radio_scanning?': 'boolean',
          'enabled?': 'boolean',
          'locate_connected?': 'boolean',
          'locate_unconnected?': 'boolean',
          'mesh_allow_dfs?': 'boolean',
          'mesh_enable_crm?': 'boolean',
          'mesh_enabled?': 'boolean',
          'proxy_arp?': 'boolean',
        }),
      }),
    )
    .output(AptemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdAptemplatesAptemplateId: t.procedure
    .input(type({ org_id: 'string.uuid', aptemplate_id: 'string.uuid' }))
    .output(AptemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdAptemplatesAptemplateId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        aptemplate_id: 'string.uuid',
        ap_matching: type({
          'enabled?': 'boolean',
          'rules?': type(
            type(
              type({
                'match_model?': type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                'name?': type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                'port_config?': type({ '[string]': ApPortConfigSchema }).describe(
                  'The property key is the interface(s) name (e.g. "eth1,eth2")',
                ),
              }),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'modified_time?': 'number',
        'site_id?': 'string.uuid',
        'wifi?': type({
          'cisco_enabled?': 'boolean',
          'disable_11k?': 'boolean',
          'disable_radios_when_power_constrained?': 'boolean',
          'enable_arp_spoof?': 'boolean',
          'enable_shared_radio_scanning?': 'boolean',
          'enabled?': 'boolean',
          'locate_connected?': 'boolean',
          'locate_unconnected?': 'boolean',
          'mesh_allow_dfs?': 'boolean',
          'mesh_enable_crm?': 'boolean',
          'mesh_enabled?': 'boolean',
          'proxy_arp?': 'boolean',
        }),
      }),
    )
    .output(AptemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdAptemplatesAptemplateId: t.procedure
    .input(type({ org_id: 'string.uuid', aptemplate_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdAssetfilters: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(AssetFilterSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdAssetfilters: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'ap_mac?': 'string',
        'beam?': 'number.integer',
        'created_time?': 'number',
        'disasbled?': type('boolean').describe('whether the asset filter is disabled'),
        'eddystone_uid_namespace?': type('string').describe(
          'eddystone uid namespace used to filter assets',
        ),
        'eddystone_url?': type('string').describe('eddystone url used to filter assets'),
        'for_site?': 'boolean',
        'ibeacon_major?': type('number.integer').describe(
          'ibeacon major value used to filter assets',
        ),
        'ibeacon_uuid?': type('string.uuid').describe('ibeacon uuid used to filter assets'),
        'id?': 'string.uuid',
        'mfg_company_id?': type('number.integer').describe(
          'ble manufacturing-specific company-id used to filter assets',
        ),
        'modified_time?': 'number',
        name: 'string',
        'rssi?': 'number.integer',
        'service_uuid?': type('string.uuid').describe(
          'ble service data uuid used to filter assets',
        ),
        'site_id?': 'string.uuid',
      }),
    )
    .output(AssetFilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdAssetfiltersAssetfilterId: t.procedure
    .input(type({ org_id: 'string.uuid', assetfilter_id: 'string.uuid' }))
    .output(AssetFilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdAssetfiltersAssetfilterId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        assetfilter_id: 'string.uuid',
        'ap_mac?': 'string',
        'beam?': 'number.integer',
        'created_time?': 'number',
        'disasbled?': type('boolean').describe('whether the asset filter is disabled'),
        'eddystone_uid_namespace?': type('string').describe(
          'eddystone uid namespace used to filter assets',
        ),
        'eddystone_url?': type('string').describe('eddystone url used to filter assets'),
        'for_site?': 'boolean',
        'ibeacon_major?': type('number.integer').describe(
          'ibeacon major value used to filter assets',
        ),
        'ibeacon_uuid?': type('string.uuid').describe('ibeacon uuid used to filter assets'),
        'id?': 'string.uuid',
        'mfg_company_id?': type('number.integer').describe(
          'ble manufacturing-specific company-id used to filter assets',
        ),
        'modified_time?': 'number',
        name: 'string',
        'rssi?': 'number.integer',
        'service_uuid?': type('string.uuid').describe(
          'ble service data uuid used to filter assets',
        ),
        'site_id?': 'string.uuid',
      }),
    )
    .output(AssetFilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdAssetfiltersAssetfilterId: t.procedure
    .input(type({ org_id: 'string.uuid', assetfilter_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdAssets: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(AssetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdAssets: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        mac: type('string').describe('bluetooth MAC'),
        'map_id?': 'string.uuid',
        'modified_time?': 'number',
        name: type('string').describe('name / label of the device'),
        'site_id?': 'string.uuid',
        'tag_id?': 'string.uuid',
      }),
    )
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdAssetsImport: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        body: type(
          type(
            type({
              mac: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(''),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdAssetsAssetId: t.procedure
    .input(type({ org_id: 'string.uuid', asset_id: 'string.uuid' }))
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdAssetsAssetId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        asset_id: 'string.uuid',
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        mac: type('string').describe('bluetooth MAC'),
        'map_id?': 'string.uuid',
        'modified_time?': 'number',
        name: type('string').describe('name / label of the device'),
        'site_id?': 'string.uuid',
        'tag_id?': 'string.uuid',
      }),
    )
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdAssetsAssetId: t.procedure
    .input(type({ org_id: 'string.uuid', asset_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdCallEventsCount: t.procedure
    .input(type({ org_id: 'string.uuid', 'distinct?': "'type' | 'app'" }))
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdCallEventsSearch: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'type?': 'string',
        'ap?': 'string',
        'mac?': 'string',
        'app?': 'string',
      }),
    )
    .output(
      type({
        'end?': 'number.integer',
        'limit?': 'number.integer',
        'results?': type(EventCallSchema).array(),
        'start?': 'number.integer',
        'total?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdCert: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type({ cert: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdCertRegenerate: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type({ cert: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdClaim: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        code: type('string').describe('activation code'),
        type: type("'all' | 'license' | 'inventory'").describe('what to claim'),
      }),
    )
    .output(
      type({
        inventory_added: type(
          type(
            type({
              mac: 'string',
              magic: 'string',
              model: 'string',
              serial: 'string',
              type: 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        inventory_duplicated: type(
          type(
            type({
              mac: 'string',
              magic: 'string',
              model: 'string',
              serial: 'string',
              type: 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        license_added: type(
          type(
            type({
              end: 'number.integer',
              quantity: 'number.integer',
              start: 'number.integer',
              type: 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        license_duplicated: type(
          type(
            type({
              end: 'number.integer',
              quantity: 'number.integer',
              start: 'number.integer',
              type: 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        license_error: type(type(type({ order: 'string', reason: 'string' })).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdClientsCount: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'distinct?':
          "'mac' | 'hostname' | 'device' | 'os' | 'model' | 'ap' | 'vlan' | 'ssid' | 'ip'",
        'mac?': 'string',
        'hostname?': 'string',
        'device?': 'string',
        'os?': 'string',
        'model?': 'string',
        'ap?': 'string',
        'vlan?': 'string',
        'ssid?': 'string',
        'ip address?': 'string.ip.v4',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdClientsEventsSearch: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'type?': 'string',
        'reason_code?': 'number.integer',
        'ssid?': 'string',
        'ap?': 'string',
        'proto?': "'b' | 'g' | 'n' | 'ac' | 'ax' | 'a'",
        'band?': "'24' | '5'",
        'wlan_id?': 'string',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(type(EventsClientSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdClientsSearch: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'site_id?': 'string',
        'mac?': 'string',
        'ip address?': 'string.ip.v4',
        'hostname?': 'string',
        'device?': 'string',
        'os?': 'string',
        'model?': 'string',
        'ap?': 'string',
        'psk_id?': 'string.uuid',
        'psk_name?': 'string',
        'vlan?': 'string',
        'ssid?': 'string',
        'text?': 'string',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(type(EventsClientSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdClientsSessionsCount: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        distinct: "'ssid' | 'ap' | 'ip' | 'vlan' | 'hostname' | 'os' | 'model' | 'device'",
        'ap?': 'string',
        'band?': "'24' | '5'",
        'client_family?': 'string',
        'client_manufacture?': 'string',
        'client_model?': 'string',
        'client_os?': 'string',
        'ssid?': 'string',
        'wlan_id?': 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdClientsSessionsSearch: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'ap?': 'string',
        'band?': "'24' | '5'",
        'client_family?': 'string',
        'client_manufacture?': 'string',
        'client_model?': 'string',
        'client_username?': 'string',
        'client_os?': 'string',
        'ssid?': 'string',
        'wlan_id?': 'string',
        'psk_id?': 'string.uuid',
        'psk_name?': 'string',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number',
        limit: 'number.integer',
        'next?': 'string',
        results: type(
          type(
            type({
              ap: 'string',
              band: 'string',
              client_manufacture: 'string | null',
              connect: 'number.integer',
              disconnect: 'number.integer',
              duration: 'number',
              'for_site?': 'boolean',
              mac: 'string',
              org_id: 'string.uuid',
              site_id: 'string.uuid',
              ssid: 'string',
              'tags?': 'string[]',
              timestamp: 'number',
              wlan_id: 'string.uuid',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdClone: t.procedure
    .input(type({ org_id: 'string.uuid', 'name?': 'string' }))
    .output(OrgSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdCrl: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type('File').describe('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdCrlTruncate: t.procedure
    .input(type({ org_id: 'string', 'days?': 'number.integer' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDeviceprofiles: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'type?': "'ap' | 'switch' | 'gateway'",
        'limit?': 'number.integer >= 0',
        'page?': 'number.integer >= 1',
      }),
    )
    .output(type(DeviceprofileSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdDeviceprofiles: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'aeroscout?': ApAeroscoutSchema,
        'ble_config?': ApBleSchema,
        'created_time?': 'number',
        'disable_eth1?': type('boolean').describe('whether to disable eth1 port'),
        'disable_eth2?': type('boolean').describe('whether to disable eth2 port'),
        'disable_eth3?': type('boolean').describe('whether to disable eth3 port'),
        'disable_module?': type('boolean').describe('whether to disable module port'),
        'for_site?': 'boolean',
        'height?': type('number | null').describe('Device Only. Height, in meters, optional'),
        'id?': 'string.uuid',
        'iot_config?': ApIotSchema,
        'ip_config?': ApIpSchema,
        'led?': ApLedSchema,
        'map_id?': type('string.uuid | null').describe(
          'Device Only.. Map where the device belongs to',
        ),
        'mesh?': ApMeshSchema,
        'modified_time?': 'number',
        'name?': 'string | null',
        'notes?': type('string | null').describe('Device Only. Any notes about this AP'),
        'ntp_servers?': 'string[]',
        'orientation?': type('number >= 0 & number <= 359').describe(
          'Device Only. Orientation, 0-359, in degrees, up is 0, right is 90.',
        ),
        'orientation_overwrite?': type('boolean').describe(
          'whether the user overwrite the orientation',
        ),
        'poe_passthrough?': type('boolean').describe(
          'whether to enable power out through module port (for APH) or eth1 (for APL/BT11)',
        ),
        'port_config?': type({ '[string]': ApPortConfigSchema }).describe(
          'The property key is the interface(s) name (e.g. "eth1,eth2")',
        ),
        'pwr_config?': type({
          'base?': type('number').describe(
            'additional power to request during negotiating with PSE over PoE, in mW',
          ),
        }).describe('power related configs'),
        'radio_config?': ApRadioSchema,
        'site_id?': 'string.uuid',
        'switch_config?': ApSwitchSchema,
        'type?': "'ap' | 'switch' | 'gateway'",
        'usb_config?': ApUsbSchema,
        'vars?': type({}).describe(
          'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
        ),
        'x?': type('number | null').describe('Device Only. x in pixel'),
        'y?': type('number | null').describe('Device Only. y in pixel'),
      }),
    )
    .output(DeviceprofileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDeviceprofilesDeviceprofileId: t.procedure
    .input(type({ org_id: 'string.uuid', deviceprofile_id: 'string.uuid' }))
    .output(DeviceprofileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdDeviceprofilesDeviceprofileId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        deviceprofile_id: 'string.uuid',
        'aeroscout?': ApAeroscoutSchema,
        'ble_config?': ApBleSchema,
        'created_time?': 'number',
        'disable_eth1?': type('boolean').describe('whether to disable eth1 port'),
        'disable_eth2?': type('boolean').describe('whether to disable eth2 port'),
        'disable_eth3?': type('boolean').describe('whether to disable eth3 port'),
        'disable_module?': type('boolean').describe('whether to disable module port'),
        'for_site?': 'boolean',
        'height?': type('number | null').describe('Device Only. Height, in meters, optional'),
        'id?': 'string.uuid',
        'iot_config?': ApIotSchema,
        'ip_config?': ApIpSchema,
        'led?': ApLedSchema,
        'map_id?': type('string.uuid | null').describe(
          'Device Only.. Map where the device belongs to',
        ),
        'mesh?': ApMeshSchema,
        'modified_time?': 'number',
        'name?': 'string | null',
        'notes?': type('string | null').describe('Device Only. Any notes about this AP'),
        'ntp_servers?': 'string[]',
        'orientation?': type('number >= 0 & number <= 359').describe(
          'Device Only. Orientation, 0-359, in degrees, up is 0, right is 90.',
        ),
        'orientation_overwrite?': type('boolean').describe(
          'whether the user overwrite the orientation',
        ),
        'poe_passthrough?': type('boolean').describe(
          'whether to enable power out through module port (for APH) or eth1 (for APL/BT11)',
        ),
        'port_config?': type({ '[string]': ApPortConfigSchema }).describe(
          'The property key is the interface(s) name (e.g. "eth1,eth2")',
        ),
        'pwr_config?': type({
          'base?': type('number').describe(
            'additional power to request during negotiating with PSE over PoE, in mW',
          ),
        }).describe('power related configs'),
        'radio_config?': ApRadioSchema,
        'site_id?': 'string.uuid',
        'switch_config?': ApSwitchSchema,
        'type?': "'ap' | 'switch' | 'gateway'",
        'usb_config?': ApUsbSchema,
        'vars?': type({}).describe(
          'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
        ),
        'x?': type('number | null').describe('Device Only. x in pixel'),
        'y?': type('number | null').describe('Device Only. y in pixel'),
      }),
    )
    .output(DeviceprofileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdDeviceprofilesDeviceprofileId: t.procedure
    .input(type({ org_id: 'string.uuid', deviceprofile_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdDeviceprofilesDeviceprofileIdAssign: t.procedure
    .input(type({ org_id: 'string.uuid', deviceprofile_id: 'string.uuid', macs: 'string[]' }))
    .output(type({ success: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdDeviceprofilesDeviceprofileIdUnassign: t.procedure
    .input(type({ org_id: 'string.uuid', deviceprofile_id: 'string.uuid', macs: 'string[]' }))
    .output(type({ success: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDevices: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(
      type({
        results: type(type(type({ mac: 'string', name: 'string' })).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDevicesCount: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        distinct:
          "'hostname' | 'site_id' | 'model' | 'mac' | 'version' | 'ip' | 'mxtunnel_status' | 'mxedge_id' | 'lldp_system_name' | 'lldp_system_desc' | 'lldp_port_id' | 'lldp_mgmt_addr'",
        'hostname?': 'string',
        'site_id?': 'string',
        'model?': 'string',
        'mac?': 'string',
        'version?': 'string',
        'ip address?': 'string.ip.v4',
        'mxtunnel_status?': "'up' | 'down'",
        'mxedge_id?': 'string',
        'lldp_system_name?': 'string',
        'lldp_system_desc?': 'string',
        'lldp_port_id?': 'string',
        'lldp_mgmt_addr?': 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDevicesEventsCount: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        distinct: "'org_id' | 'site_id' | 'ap' | 'apfw' | 'model' | 'text' | 'timestamp' | 'type'",
        'site_id?': 'string',
        'ap?': 'string',
        'apfw?': 'string',
        'model?': 'string',
        'text?': 'string',
        'timestamp?': 'string',
        'type?': 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDevicesEventsSearch: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'mac?': 'string',
        'model?': 'string',
        'text?': 'string',
        'timestamp?': 'string',
        'type?': 'string',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(type(EventsDeviceApSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDevicesLastConfigCount: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'device_type?': "'ap' | 'switch' | 'gateway'",
        'distinct?': "'mac' | 'version' | 'name' | 'site_id'",
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'limit?': 'number.integer >= 0',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDevicesLastConfigSearch: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'device_type?': "'ap' | 'switch' | 'gateway'",
        'mac?': 'string',
        'name?': 'string',
        'version?': 'string',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'limit?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(
          type(
            type({
              channel_24: 'number.integer',
              channel_5: 'number.integer',
              'radio_macs?': 'string[]',
              'radios?': type(type(type({ band: 'string', channel: 'number.integer' })).array())
                .and(type('unknown[] >= 1'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              secpolicy_violated: 'boolean',
              'ssids?': 'string[]',
              'ssids_24?': 'string[]',
              'ssids_5?': 'string[]',
              timestamp: 'number',
              version: 'string',
              'wlans?': type(
                type(
                  type({
                    auth: 'string',
                    'bands?': 'string[]',
                    id: 'string.uuid',
                    ssid: 'string',
                    'vlan_ids?': 'string[]',
                  }),
                ).array(),
              )
                .and(type('unknown[] >= 1'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDevicesRadioMacs: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(
      type(
        type(
          type({
            mac: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            radio_macs: type(type({})).array(),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDevicesSearch: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'hostname?': 'string',
        'site_id?': 'string',
        'model?': 'string',
        'mac?': 'string',
        'version?': 'string',
        'power_constrained?': 'boolean',
        'ip address?': 'string.ip.v4',
        'mxtunnel_status?': "'up' | 'down'",
        'mxedge_id?': 'string',
        'lldp_system_name?': 'string',
        'lldp_system_desc?': 'string',
        'lldp_port_id?': 'string',
        'lldp_mgmt_addr?': 'string',
        'band_24_bandwith?': 'number.integer',
        'band_5_bandwith?': 'number.integer',
        'band_6_bandwith?': 'number.integer',
        'band_24_channel?': 'number.integer',
        'band_5_channel?': 'number.integer',
        'band_6_channel?': 'number.integer',
        'eth0_port_speed?': 'number.integer',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(type(type(DeviceSearchApSchema).or(DeviceSearchSwitchGatewaySchema)).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDevicesUpgrade: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(
      type(
        type(
          type({
            id: type('string.uuid')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .describe('unique id for the org upgrade'),
            upgrades: type(
              type(
                type({
                  site_id: type('string.uuid')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .describe('id of the site upgrade'),
                  upgrade_id: type('string.uuid')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .describe('site the upgrade belongs to'),
                }),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
              .describe('site upgrades part of this upgrade'),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdDevicesUpgrade: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'canary_phases?': type('number.integer[]').describe(
          'phases for canary deployment. Each phase represents percentage of AP’s that need to be upgraded. default is [1, 10, 50, 100]',
        ),
        'device_ids?': 'string[]',
        'enable_p2p?': type('boolean').describe('whether to allow local AP-to-AP FW upgrade'),
        'force?': type('boolean').describe(
          'true will force upgrade when requested version is same as running version',
        ),
        'max_failure_percentage?': type('number >= 0 & number <= 100').describe(
          'percentage of failures allowed across the entire upgrade(not applicable for `big_bang`)',
        ),
        'max_failures?': type('number.integer[]').describe(
          'number of failures allowed within each phase(applicable for `canary` or `rrm`). Will be used if provided, else max_failure_percentage will be used',
        ),
        'models?': 'string[]',
        'p2p_cluster_size?': 'number.integer >= 0',
        'p2p_parallelism?': type('number.integer').describe(
          'number of parallel p2p download batches to creat',
        ),
        'reboot?': type('boolean').describe(
          'Reboot device immediately after upgrade is completed (Available on Junos OS devices)',
        ),
        'reboot_at?': type('number').describe(
          'reboot start time in epoch seconds, default is `start_time`',
        ),
        'rrm_first_batch_percentage?': type('number.integer').describe(
          'percentage of AP’s that need to be present in the first rrm batch',
        ),
        'rrm_max_batch_percentage?': type('number.integer').describe(
          'max percentage of AP’s that need to be present in each rrm batch',
        ),
        'rrm_mesh_upgrade?': type('string').describe(
          'sequential or parallel (default parallel). Whether to upgrade mesh AP’s parallelly or sequentially at the end of the upgrade',
        ),
        'rrm_node_order?': type("'fringe_to_center' | 'center_to_fringe'").describe(
          'Used in rrm to determine whether to start upgrade from fringe or center AP’s',
        ),
        'rrm_slow_ramp?': type('boolean').describe('true will make rrm batch sizes slowly ramp up'),
        'snapshot?': type('boolean').describe(
          'Perform recovery snapshot after device is rebooted (Available on Junos OS devices)',
        ),
        'start_time?': type('number').describe(
          'upgrade start time in epoch seconds, default is now',
        ),
        'strategy?': type("'big_bang' | 'canary' | 'serial' | 'rrm'").describe(
          '`big_bang` (upgrade all at once), `serial` (one at a time), `canary` or `rrm`',
        ),
        'version?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(type({ 'id?': 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDevicesUpgradeUpgradeId: t.procedure
    .input(type({ org_id: 'string.uuid', upgrade_id: 'string.uuid' }))
    .output(OrgDeviceUpgradeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdEvpnTopologies: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(JunosEvpnTopologySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdEvpnTopologies: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'id?': 'string',
        'name?': 'string',
        'pod_names?': type({ '[string]': 'string' }).describe('Property key is the pod number'),
        switches: type(
          type({
            'deviceprofile_id?': 'string',
            'downlink_ips?': 'string[]',
            'downlinks?': 'string[]',
            'esilaglinks?': 'string[]',
            'evpn_id?': 'number.integer',
            'mac?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'pod?': type('number.integer >= 1 & number.integer <= 255').describe(
              'optionally, for distribution / access / esilag-access, they can be placed into different pods.\ne.g. \n* for CLOS, to group dist / access switches into pods\n* for ERB/CRB, to group dist / esilag-access into pods',
            ),
            'role?': type(
              "'core' | 'distribution' | 'access' | 'collapsed-core' | 'none' | 'esilag-access'",
            ).describe('use `role`==`none` to remove a switch from the topology'),
            'site_id?': 'string',
            'uplinks?': 'string[]',
          }),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(JunosEvpnTopologySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdEvpnTopologiesEvpnTopologyId: t.procedure
    .input(type({ org_id: 'string.uuid', evpn_topology_id: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdEvpnTopologiesEvpnTopologyId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        evpn_topology_id: 'string.uuid',
        'id?': 'string',
        'name?': 'string',
        'pod_names?': type({ '[string]': 'string' }).describe('Property key is the pod number'),
        switches: type(
          type({
            'deviceprofile_id?': 'string',
            'downlink_ips?': 'string[]',
            'downlinks?': 'string[]',
            'esilaglinks?': 'string[]',
            'evpn_id?': 'number.integer',
            'mac?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'pod?': type('number.integer >= 1 & number.integer <= 255').describe(
              'optionally, for distribution / access / esilag-access, they can be placed into different pods.\ne.g. \n* for CLOS, to group dist / access switches into pods\n* for ERB/CRB, to group dist / esilag-access into pods',
            ),
            'role?': type(
              "'core' | 'distribution' | 'access' | 'collapsed-core' | 'none' | 'esilag-access'",
            ).describe('use `role`==`none` to remove a switch from the topology'),
            'site_id?': 'string',
            'uplinks?': 'string[]',
          }),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(JunosEvpnTopologySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdEvpnTopologiesEvpnTopologyId: t.procedure
    .input(type({ org_id: 'string.uuid', evpn_topology_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdGatewaytemplates: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(GatewaytemplateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdGatewaytemplates: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'additional_config_cmds?': 'string[]',
        'bgp_config?': type({ '[string]': JunosBgpConfigSchema }),
        'created_time?': 'number',
        'dhcpd_config?': type({
          '[string]': type({
            'dns_servers?': 'string.ip.v4[]',
            'dns_suffix?': 'string[]',
            'fixed_bindings?': type({
              '[string]': type({ ip: 'string.ip.v4', 'name?': 'string' }),
            }).describe('The property key is the device MAC address'),
            'gateway?': 'string.ip.v4',
            'ip_end?': 'string.ip.v4',
            'ip_start?': 'string.ip.v4',
            'servers?': 'string.ip.v4[]',
            'type?': "'local' | 'relay'",
          }),
        }).describe('The property key is the network name'),
        'extra_routes?': type({
          '[string]': type({ 'via?': 'string.ip.v4' }).describe(
            'The property key is a CIDR or name from `networks`',
          ),
        }),
        'gateway_matching?': TemplateGatewayMatchingSchema,
        'id?': 'string.uuid',
        'ip_configs?': type({
          '[string]': type({ 'ip?': 'string.ip.v4', 'netmask?': 'string' }),
        }).describe('The property key is the network name'),
        'modified_time?': 'number',
        name: 'string',
        'networks?': type({ '[string]': NetworkSchema }).describe(
          'The property key is the network name',
        ),
        'oob_ip_config?': JunosOobIpConfigSchema,
        'path_preferences?': type({
          '[string]': type({
            'paths?': type({
              'cost?': 'number.integer',
              'gateway_ip?': type('string').describe(
                'if `type`==`local`, if a different gateway is desired',
              ),
              'internet_access?': type('boolean').describe(
                'when `type`==`vpn`, if this vpn path can be used for internet',
              ),
              'name?': 'string',
              'networks?': type('string[]').describe('if `type`==`local`'),
              'target_ips?': type('string[]').describe(
                'if `type`==`local`, if destination IP is to be replaced',
              ),
              'type?': "'local' | 'wan' | 'vpn' | 'tunnel'",
            }),
            'strategy?': "'ordered' | 'weighted' | 'ecmp'",
          }).describe('The property key is the path name'),
        }).describe('experimental'),
        'port_config?': type({ '[string]': JunosPortConfigGatewaySchema }).describe(
          'The property key is the port(s) name or range (e.g. "ge-0/0/0-10")',
        ),
        'routing_policies?': type({ '[string]': JunosRoutingPolicySchema }).describe(
          'The property key is the routing policy name',
        ),
        'service_policies?': type(
          type({
            'action?': "'allow' | 'deny'",
            'ewf?': type(
              type({
                'alert_only?': 'boolean',
                'block_message?': 'string',
                'enabled?': 'boolean',
                'profille?': "'strict' | 'standard'",
              }),
            ).array(),
            'idp?': JunosIdpConfigSchema,
            'local_routing?': type('boolean').describe('access within the same VRF'),
            'name?': 'string',
            'path_preferences?': type('string').describe(
              'by default, we derive all paths available and use them\noptionally, you can customize by using `path_preference`',
            ),
            'servicepolicy_id?': type('string.uuid').describe(
              'used to link servicepolicy defined at org level and overwrite some attributes',
            ),
            'services?': 'string[]',
            'tenants?': 'string[]',
          }),
        ).array(),
        'tunnel_configs?': type({ '[string]': GatewaytemplateTunnelConfigsSchema }).describe(
          'Property key is the tunnel name',
        ),
        'type?': "'standalone' | 'spoke' | 'hub'",
      }),
    )
    .output(GatewaytemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdGatewaytemplatesGatewaytemplateId: t.procedure
    .input(type({ org_id: 'string.uuid', gatewaytemplate_id: 'string.uuid' }))
    .output(GatewaytemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdGatewaytemplatesGatewaytemplateId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        gatewaytemplate_id: 'string.uuid',
        'additional_config_cmds?': 'string[]',
        'bgp_config?': type({ '[string]': JunosBgpConfigSchema }),
        'created_time?': 'number',
        'dhcpd_config?': type({
          '[string]': type({
            'dns_servers?': 'string.ip.v4[]',
            'dns_suffix?': 'string[]',
            'fixed_bindings?': type({
              '[string]': type({ ip: 'string.ip.v4', 'name?': 'string' }),
            }).describe('The property key is the device MAC address'),
            'gateway?': 'string.ip.v4',
            'ip_end?': 'string.ip.v4',
            'ip_start?': 'string.ip.v4',
            'servers?': 'string.ip.v4[]',
            'type?': "'local' | 'relay'",
          }),
        }).describe('The property key is the network name'),
        'extra_routes?': type({
          '[string]': type({ 'via?': 'string.ip.v4' }).describe(
            'The property key is a CIDR or name from `networks`',
          ),
        }),
        'gateway_matching?': TemplateGatewayMatchingSchema,
        'id?': 'string.uuid',
        'ip_configs?': type({
          '[string]': type({ 'ip?': 'string.ip.v4', 'netmask?': 'string' }),
        }).describe('The property key is the network name'),
        'modified_time?': 'number',
        name: 'string',
        'networks?': type({ '[string]': NetworkSchema }).describe(
          'The property key is the network name',
        ),
        'oob_ip_config?': JunosOobIpConfigSchema,
        'path_preferences?': type({
          '[string]': type({
            'paths?': type({
              'cost?': 'number.integer',
              'gateway_ip?': type('string').describe(
                'if `type`==`local`, if a different gateway is desired',
              ),
              'internet_access?': type('boolean').describe(
                'when `type`==`vpn`, if this vpn path can be used for internet',
              ),
              'name?': 'string',
              'networks?': type('string[]').describe('if `type`==`local`'),
              'target_ips?': type('string[]').describe(
                'if `type`==`local`, if destination IP is to be replaced',
              ),
              'type?': "'local' | 'wan' | 'vpn' | 'tunnel'",
            }),
            'strategy?': "'ordered' | 'weighted' | 'ecmp'",
          }).describe('The property key is the path name'),
        }).describe('experimental'),
        'port_config?': type({ '[string]': JunosPortConfigGatewaySchema }).describe(
          'The property key is the port(s) name or range (e.g. "ge-0/0/0-10")',
        ),
        'routing_policies?': type({ '[string]': JunosRoutingPolicySchema }).describe(
          'The property key is the routing policy name',
        ),
        'service_policies?': type(
          type({
            'action?': "'allow' | 'deny'",
            'ewf?': type(
              type({
                'alert_only?': 'boolean',
                'block_message?': 'string',
                'enabled?': 'boolean',
                'profille?': "'strict' | 'standard'",
              }),
            ).array(),
            'idp?': JunosIdpConfigSchema,
            'local_routing?': type('boolean').describe('access within the same VRF'),
            'name?': 'string',
            'path_preferences?': type('string').describe(
              'by default, we derive all paths available and use them\noptionally, you can customize by using `path_preference`',
            ),
            'servicepolicy_id?': type('string.uuid').describe(
              'used to link servicepolicy defined at org level and overwrite some attributes',
            ),
            'services?': 'string[]',
            'tenants?': 'string[]',
          }),
        ).array(),
        'tunnel_configs?': type({ '[string]': GatewaytemplateTunnelConfigsSchema }).describe(
          'Property key is the tunnel name',
        ),
        'type?': "'standalone' | 'spoke' | 'hub'",
      }),
    )
    .output(GatewaytemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdGatewaytemplatesGatewaytemplateId: t.procedure
    .input(type({ org_id: 'string.uuid', gatewaytemplate_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdGuests: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(GuestSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdGuestsCount: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'distinct?': "'auth_method' | 'ssid' | 'company'",
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdGuestsSearch: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'wlan_id?': 'string',
        'auth_method?': 'string',
        'ssid?': 'string',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        next: 'string',
        results: type(
          type(
            type({
              ap: 'string',
              auth_method: 'string',
              authorized_expiring_time: 'number',
              authorized_time: 'number',
              company: 'string',
              email: 'string',
              name: 'string',
              ssid: 'string',
              timestamp: 'number',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdGuestsGuestMac: t.procedure
    .input(type({ org_id: 'string.uuid', guest_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
    .output(GuestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdGuestsGuestMac: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        guest_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
        'authorized?': type('boolean').describe('whether the guest is current authorized'),
        'authorized_expiring_time?': type('number.integer').describe(
          'when the authorization would expire',
        ),
        'authorized_time?': type('number.integer').describe('when the guest was authorized'),
        'company?': type('string').describe('optional, the info provided by user'),
        'email?': type('string.email').describe('optional, the info provided by user'),
        'field1?': type('string').describe('optional, the info provided by user'),
        'field2?': 'string',
        'field3?': 'string',
        'field4?': 'string',
        'mac?': type('string').describe('mac'),
        'minutes?': type('number.integer').describe('minutes, the maximum is 259200 (180 days)'),
        'name?': type('string').describe('optional, the info provided by user'),
        'ssid?': 'string',
        'wlan_id?': 'string.uuid',
      }),
    )
    .output(GuestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdGuestsGuestMac: t.procedure
    .input(type({ org_id: 'string.uuid', guest_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdInsightsSitesSle: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'sle?': "'wan' | 'wired' | 'wifi'",
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'limit?': 'number.integer >= 0',
        'page?': 'number.integer >= 1',
        'duration?': 'string',
        'interval?': 'string',
      }),
    )
    .output(
      type(type(OrgSiteSleWifiResponseSchema).or(OrgSiteSleWiredResponseSchema)).or(
        OrgSiteSleWanResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdInsightsMetric: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        metric: 'string',
        'sle?': 'string',
        'duration?': 'string',
        'interval?': 'string',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
      }),
    )
    .output(
      type({
        end: 'number',
        interval: 'number',
        limit: 'number',
        results: type(type({ '[string]': 'unknown' }))
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number',
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdInventory: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'serial?': 'string',
        'model?': 'string',
        'type?': "'ap' | 'switch' | 'gateway' | 'mxedge'",
        'mac?': 'string',
        'site_id?': 'string',
        'vc_mac?': 'string',
        'vc?': 'string',
        'unassigned?': 'boolean',
        'limit?': 'number.integer >= 0',
        'page?': 'number.integer >= 1',
      }),
    )
    .output(type(InventorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdInventory: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'disable_auto_config?': type('boolean').describe(
          'if `op`==`assign`, a cloud-ready switch/gateway will be managed/configured by Mist by default, this disabled the behavior',
        ),
        'macs?': type('string[]').describe(
          'if `op`==`assign`, `op`==`unassign`,  `op`==`manage`or `op`==`unmanage` , list of MAC, e.g. ["5c5b350e0001"]',
        ),
        'managed?': type('boolean').describe(
          'if `op`==`assign`, an adopted switch/gateway will not be managed/configured by Mist by default, this enables the behavior',
        ),
        'no_reassign?': type('boolean').describe(
          'if `op`==`assign`, if true, treat site assignment against an already assigned AP as error',
        ),
        op: type("'assign' | 'unassign' | 'delete' | 'manage' | 'unmanage'").describe(
          '* if `op`== `manage`: Upgrade to mist-managed\n* if `op`== `unmanage`: Downgrade to basic monitoring\n* if `op`== `assign`: Assign inventory to a site\n* if `op`== `unassign`: Unassign inventory to a site\n* if `op`== `delete`: Delete multiple inventory from org\n',
        ),
        'serials?': type('string[]').describe(
          'if `op`==`delete`, list of serial numbers, e.g. ["FXLH2015150025"]',
        ),
        'site_id?': type('string.uuid').describe('if `op`==`assign`, target site id'),
      }),
    )
    .output(type({ error: 'string[]', op: "'delete' | 'assign'", success: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdInventory: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        body: type('string[]')
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('List of device Claim Codes'),
      }),
    )
    .output(ResponseInventorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdInventoryReevaluateAutoAssignment: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdInventoryReplace: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'discard?': type('string[]').describe('attributes that you don’t want to copy'),
        inventory_mac: type('string').describe(
          'mac of the inventory that will be replacing the old one. It has to be claimed and unassigned.',
        ),
        mac: type('string').describe('device mac'),
        site_id: type('string.uuid').describe('the site_id of the device to be replaced'),
      }),
    )
    .output(type({ error: 'string[]', op: "'delete' | 'assign'", success: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdInvites: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'admin_id?': 'string.uuid',
        email: 'string.email',
        'enable_two_factor?': 'boolean',
        first_name: type('string').describe('for an invite, this is the original first name used'),
        'hours?': type('number.integer >= 1 & number.integer <= 168').describe(
          'how long the invite should be valid',
        ),
        last_name: type('string').describe('for an invite, this is the original last name used'),
        'oauth_google?': 'boolean',
        'phone?': type('string').describe('phone number (numbers only, including country code)'),
        'phone2?': type('string').describe(
          'secondary phone number (numbers only, including country code)',
        ),
        'privileges?': type(type(PrivilegesSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('list of privileges the admin has on the MSP / Orgs / OrgGroups'),
        'session_expiry?': 'number.integer',
        'tags?': 'string[]',
        'two_factor_verified?': type('boolean').describe('two factor status'),
        'via_sso?': type('string').describe(
          'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdInvitesInviteId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        invite_id: 'string.uuid',
        'admin_id?': 'string.uuid',
        email: 'string.email',
        'enable_two_factor?': 'boolean',
        first_name: type('string').describe('for an invite, this is the original first name used'),
        'hours?': type('number.integer >= 1 & number.integer <= 168').describe(
          'how long the invite should be valid',
        ),
        last_name: type('string').describe('for an invite, this is the original last name used'),
        'oauth_google?': 'boolean',
        'phone?': type('string').describe('phone number (numbers only, including country code)'),
        'phone2?': type('string').describe(
          'secondary phone number (numbers only, including country code)',
        ),
        'privileges?': type(type(PrivilegesSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('list of privileges the admin has on the MSP / Orgs / OrgGroups'),
        'session_expiry?': 'number.integer',
        'tags?': 'string[]',
        'two_factor_verified?': type('boolean').describe('two factor status'),
        'via_sso?': type('string').describe(
          'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdInvitesInviteId: t.procedure
    .input(type({ org_id: 'string.uuid', invite_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdJsiDevices: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'limit?': 'number.integer >= 0',
        'page?': 'number.integer >= 1',
        'model?': 'string',
        'serial?': 'string',
        'mac?': 'string',
      }),
    )
    .output(
      type(
        type({
          'ext_ip?': type('string').describe('when available'),
          'last_seen?': 'number.integer',
          'mac?': 'string',
          'model?': 'string',
          'serial?': 'string',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdJsiDevicesOutboundSshCmd: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type({ 'cmd?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdJsiDevicesDeviceMacShell: t.procedure
    .input(type({ org_id: 'string.uuid', device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
    .output(type({ 'session?': 'string', 'url?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdJsiDevicesDeviceMacUpgrade: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        device_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
        'version?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdJsiInventory: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'limit?': 'number.integer >= 0',
        'page?': 'number.integer >= 1',
        'model?': 'string',
        'serial?': 'string',
      }),
    )
    .output(
      type(
        type({
          'contract_end_time?': 'number.integer',
          'contract_id?': 'string',
          'contract_sku?': 'string',
          'contract_start_time?': 'number.integer',
          'customer_po?': type('string').describe('po number associated with this SKU'),
          'distributor?': type('string').describe('distributor name'),
          'eol_time?': type('number.integer').describe('end of life time'),
          'eos_time?': type('number.integer').describe('end of support time'),
          'installed_address?': type('string').describe(
            'address where the device is installed. It is a combination of address , region , country , zip',
          ),
          'model?': type('string').describe('model of the install base inventory'),
          'order_id?': type('string').describe('order ID associated with this SKU'),
          'reseller?': type('string').describe('reseller name'),
          'serial?': type('string').describe('serial Number of the inventory'),
          'sku?': type('string').describe('serviceable device stock'),
          'type?': "'ap' | 'switch' | 'gateway'",
          'warranty_end_time?': 'number.integer',
          'warranty_start_time?': 'number.integer',
          'warranty_type?': 'string',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdJunosRegisterCmd: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(
      type({
        registration_code: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Mist org-level registration code (JWT)'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdLicenses: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(LicenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdLicenses: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'amendment_id?': type('string.uuid').describe(
          'if `op`==`unamend`, the ID of the operation to cancel',
        ),
        'dst_org_id?': type('string.uuid').describe(
          'if `op`==`amend`, the id of the org where the licence is moved',
        ),
        'notes?': type('string').describe('if `op`==`annotate`'),
        op: type("'amend' | 'unamend' | 'delete' | 'annotate'").describe(
          'to move a license, use the `amend` operation',
        ),
        'quantity?': type('number.integer').describe(
          'if `op`==`amend`, the number of licences to mo',
        ),
        'subscription_id?': type('string').describe(
          'if `op`==`amend`, the ID of the subscription to use',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdLicensesUsages: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(
      type(
        type(
          type({
            'for_site?': 'boolean',
            'fully_loaded?': type({ '[string]': 'number.integer' }).describe(
              'The property key is the service name (e.g. "SUB-MAN")',
            ),
            num_devices: 'number.integer',
            site_id: 'string.uuid',
            usages: type({ '[string]': 'number.integer' }).describe(
              'subscriptions and their quantities. The property key is the service name (e.g. "SUB-MAN")',
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdLogs: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'site_id?': 'string',
        'admin_name?': 'string',
        'message?': 'string',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'limit?': 'number.integer >= 0',
        'page?': 'number.integer >= 1',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(
          type(
            type({
              admin_id: type('string.uuid | null').describe('admin id'),
              admin_name: type('string | null').describe(
                'name of the admin that performs the action',
              ),
              'after?': type({}).describe('field values after the change'),
              'before?': type({}).describe('field values prior to the change'),
              'for_site?': 'boolean',
              'id?': 'string.uuid',
              message: type('string').describe('log message'),
              org_id: type('string.uuid').describe('org id'),
              site_id: type('string.uuid').describe('site id'),
              timestamp: type('number').describe('start time, in epoch'),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdLogsCount: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        distinct: "'admin_id' | 'admin_name' | 'message' | 'site_id'",
        'admin_id?': 'string',
        'admin_name?': 'string',
        'site_id?': 'string',
        'message?': 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMapsImport: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(
      type({
        aps: type(
          type(
            type({
              'action?':
                "'placed' | 'assigned-placed' | 'named-placed' | 'assigned-named-placed' | 'ignored'",
              'floorplan_id?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'height?': 'number',
              mac: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'map_id?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'orientation?': 'number',
              'reason?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'floorplans?': type(
          type(
            type({
              'action?': "'imported' | 'ignored'",
              'id?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'map_id?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'name?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'reason?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        site_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'summary?': type({
          num_ap_assigned: 'number',
          'num_inv_assigned?': 'number',
          'num_map_assigned?': 'number',
        }),
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdMxclusters: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(MxclusterSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxclusters: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'mist_das?': MxedgeDasSchema,
        'mist_nac?': MxclusterNacSchema,
        'modified_time?': 'number',
        'name?': 'string',
        'proxy?': type({ 'url?': 'string' }).describe('Proxy Configuration to talk to Mist'),
        'radsec?': MxclusterRadsecSchema,
        'radsec_tls?': type({ 'keypair?': 'string' }),
        'site_id?': 'string.uuid',
        'tunterm_ap_subnets?': type('string[]').describe(
          'list of subnets where we allow AP to establish Mist Tunnels from',
        ),
        'tunterm_dhcpd_config?': type({
          'enabled?': 'boolean',
          'servers?': 'string[]',
          'type?': "'relay'",
        })
          .narrow((data) =>
            Object.entries(data).every(
              ([key, value]) =>
                ['enabled', 'servers', 'type'].includes(key) ||
                type({ 'enabled?': 'boolean', 'servers?': 'string[]', 'type?': "'relay'" }).allows(
                  value,
                ),
            ),
          )
          .describe(
            'DHCP server/relay configuration of Mist Tunneled VLANs. The property key is the VLAN ID',
          ),
        'tunterm_extra_routes?': type({ '[string]': type({ 'via?': 'string' }) }).describe(
          'extra routes for Mist Tunneled VLANs. The property key is a CIDR',
        ),
        'tunterm_hosts?': type('string[]').describe(
          'hostnames or IPs where a Mist Tunnel will use as the Peer (i.e. they are reachable from AP)',
        ),
        'tunterm_hosts_order?': type('number.integer[]').describe('list of index of tunterm_hosts'),
        'tunterm_hosts_selection?': type("'shuffle' | 'shuffle-by-site' | 'ordered'").describe(
          'Ordering of tunterm_hosts for mxedge within the same mxcluster. \n* When `shuffle`, the ordering of tunterm_hosts is randomized by the device’s MAC. \n* When `shuffle-by-site`, we shuffle by site_id+tunnel_id (so when client connects to a specific Tunnel, it will go to the same (order of) mxedge, and we load-balancing between tunnels). \n* When `ordered`, the order is decided by tunterm_hosts_order',
        ),
        'tunterm_monitoring?': type(SiteTuntermMonitoringSchema).array(),
        'tunterm_monitoring_disabled?': 'boolean',
      }),
    )
    .output(MxclusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdMxclustersMxclusterId: t.procedure
    .input(type({ org_id: 'string.uuid', mxcluster_id: 'string.uuid' }))
    .output(MxclusterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdMxclustersMxclusterId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        mxcluster_id: 'string.uuid',
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'mist_das?': MxedgeDasSchema,
        'mist_nac?': MxclusterNacSchema,
        'modified_time?': 'number',
        'name?': 'string',
        'proxy?': type({ 'url?': 'string' }).describe('Proxy Configuration to talk to Mist'),
        'radsec?': MxclusterRadsecSchema,
        'radsec_tls?': type({ 'keypair?': 'string' }),
        'site_id?': 'string.uuid',
        'tunterm_ap_subnets?': type('string[]').describe(
          'list of subnets where we allow AP to establish Mist Tunnels from',
        ),
        'tunterm_dhcpd_config?': type({
          'enabled?': 'boolean',
          'servers?': 'string[]',
          'type?': "'relay'",
        })
          .narrow((data) =>
            Object.entries(data).every(
              ([key, value]) =>
                ['enabled', 'servers', 'type'].includes(key) ||
                type({ 'enabled?': 'boolean', 'servers?': 'string[]', 'type?': "'relay'" }).allows(
                  value,
                ),
            ),
          )
          .describe(
            'DHCP server/relay configuration of Mist Tunneled VLANs. The property key is the VLAN ID',
          ),
        'tunterm_extra_routes?': type({ '[string]': type({ 'via?': 'string' }) }).describe(
          'extra routes for Mist Tunneled VLANs. The property key is a CIDR',
        ),
        'tunterm_hosts?': type('string[]').describe(
          'hostnames or IPs where a Mist Tunnel will use as the Peer (i.e. they are reachable from AP)',
        ),
        'tunterm_hosts_order?': type('number.integer[]').describe('list of index of tunterm_hosts'),
        'tunterm_hosts_selection?': type("'shuffle' | 'shuffle-by-site' | 'ordered'").describe(
          'Ordering of tunterm_hosts for mxedge within the same mxcluster. \n* When `shuffle`, the ordering of tunterm_hosts is randomized by the device’s MAC. \n* When `shuffle-by-site`, we shuffle by site_id+tunnel_id (so when client connects to a specific Tunnel, it will go to the same (order of) mxedge, and we load-balancing between tunnels). \n* When `ordered`, the order is decided by tunterm_hosts_order',
        ),
        'tunterm_monitoring?': type(SiteTuntermMonitoringSchema).array(),
        'tunterm_monitoring_disabled?': 'boolean',
      }),
    )
    .output(MxclusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdMxclustersMxclusterId: t.procedure
    .input(type({ org_id: 'string.uuid', mxcluster_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdMxedges: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'for_sites?': "'any' | 'true' | 'false'",
        'limit?': 'number.integer >= 0',
        'page?': 'number.integer >= 1',
      }),
    )
    .output(type(MxedgeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxedges: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'magic?': 'string',
        model: 'string',
        'modified_time?': 'number',
        'mxagent_registered?': 'boolean',
        'mxcluster_id?': type('string.uuid').describe('MxCluster this MxEdge belongs to'),
        'mxedge_mgmt?': type({ 'mist_password?': 'string', 'root_password?': 'string' }),
        name: 'string',
        'ntp_servers?': 'string[]',
        'oob_ip_config?': type({
          'dns?': type('string[]').describe('if `type`=`static`'),
          'gateway?': type('string').describe('if `type`=`static`'),
          'ip?': type('string').describe('if `type`=`static`'),
          'netmask?': type('string').describe('if `type`=`static`'),
          'type?': "'static' | 'dhcp'",
        }).describe('ip configuration of the Mist Edge out-of-band management interface'),
        'proxy?': type({ 'url?': type('string').describe('Proxy Configuration to talk to Mist') }),
        'services?': type('string[]').describe('list of services to run, tunterm only for now'),
        'site_id?': 'string.uuid',
        'tunterm_dhcpd_config?': type({
          'enabled?': 'boolean',
          'servers?': type('string[]').describe(
            'list of DHCP servers; required if `type`==`relay`',
          ),
          'type?': "'relay'",
        })
          .narrow((data) =>
            Object.entries(data).every(
              ([key, value]) =>
                ['enabled', 'servers', 'type'].includes(key) ||
                type({
                  'enabled?': 'boolean',
                  'servers?': type('string[]').describe(
                    'list of DHCP servers; required if `type`==`relay`',
                  ),
                  'type?': "'relay'",
                }).allows(value),
            ),
          )
          .describe('global and per-VLAN. The property key is the VLAN ID'),
        'tunterm_extra_routes?': type({ '[string]': type({ 'via?': 'string' }) }).describe(
          'The property key is a CIDR',
        ),
        'tunterm_igmp_snooping_config?': type({
          'enabled?': 'boolean',
          'querier?': type({
            'max_response_time?': type('number.integer').describe(
              'querier’s query response interval, in tenths-of-seconds',
            ),
            'mtu?': type('number.integer').describe(
              'the MTU we use (needed when forming large IGMPv3 Reports)',
            ),
            'query_interval?': type('number.integer').describe(
              'querier’s query interval, in seconds',
            ),
            'robustness?': type('number.integer >= 1 & number.integer <= 7').describe(
              'querier’s robustness ',
            ),
            'version?': type('number.integer').describe('querier’s maximum protocol version'),
          }),
          'vlan_ids?': type('number.integer[]').describe(
            'the list of vlans on which tunterm performs IGMP snooping',
          ),
        }),
        'tunterm_ip_config?': type({
          gateway: 'string',
          ip: type('string').describe('untagged VLAN'),
          netmask: 'string',
        }).describe('ip configuration of the Mist Tunnel interface'),
        'tunterm_monitoring?': type(SiteTuntermMonitoringSchema).array(),
        'tunterm_other_ip_configs?': type({
          '[string]': type({ ip: 'string', netmask: 'string' }),
        }).describe('ip configs by VLAN ID. The property key is the VLAN ID'),
        'tunterm_port_config?': type({
          'downstream_ports?': type('string[]').describe(
            'list of ports to be used for downstream (to AP) purpose',
          ),
          'separate_upstream_downstream?': type('boolean').describe(
            'weather to separate upstream / downstream ports. default is false where all ports will be used.',
          ),
          'upstream_port_vlan_id?': type('number.integer').describe(
            'native VLAN id for upstream ports',
          ),
          'upstream_ports?': type('string[]').describe(
            'list of ports to be used for upstrea purpose (to LAN)',
          ),
        }).describe('ethernet port configurations'),
        'tunterm_registered?': 'boolean',
        'tunterm_switch_config?': type({ 'enabled?': 'boolean' })
          .narrow((data) =>
            Object.entries(data).every(
              ([key, value]) =>
                ['enabled'].includes(key) ||
                type({
                  'port_vlan_id?': 'number.integer',
                  'vlan_ids?': type('number.integer | string').array(),
                }).allows(value),
            ),
          )
          .describe('if custom vlan settings are desired'),
        'versions?': type({ 'mxagent?': 'string', 'tuntnerm?': 'string' }),
      }),
    )
    .output(MxedgeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxedgesAssign: t.procedure
    .input(type({ org_id: 'string.uuid', mxedge_ids: 'string[]', site_id: 'string' }))
    .output(type({ success: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxedgesClaim: t.procedure
    .input(type({ org_id: 'string.uuid', code: 'string' }))
    .output(type({ id: 'string.uuid', magic: 'string' }).describe(''))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxedgesUnassign: t.procedure
    .input(type({ org_id: 'string.uuid', mxedge_ids: 'string[]' }))
    .output(type({ success: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdMxedgesUpgrade: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(MxedgeUpgradeResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxedgesUpgrade: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'allow_downgrades?': type({
          'mxagent?': 'boolean',
          'mxdas?': 'boolean',
          'mxocproxy?': 'boolean',
          'radsecproxy?': 'boolean',
          'tunterm?': 'boolean',
        }).describe(
          'whether downgrade is allowed when running version is higher than expected version for each service',
        ),
        'channel?': type("'stable' | 'beta' | 'alpha'").describe(
          'upgrade channel to follow, stable (default) / beta / alpha',
        ),
        'distro?': type('string').describe(
          'distro upgrade, optional, to specific codename (e.g. bullseye) with highest qualified versions',
        ),
        mxedge_ids: type('string.uuid[]').describe(
          'list of mxedge IDs to upgrade. If not specified, it means all the org mxedges.',
        ),
        'strategy?': type("'big_bang' | 'serial'").describe(
          '* `big_bang`: upgrade all at once\n* `serial`: one at a time\n',
        ),
        'versions?': type({
          mxagent: 'string',
          'mxdas?': 'string',
          'mxocproxy?': 'string',
          'radsecproxy?': 'string',
          tunterm: 'string',
        }).describe('version to upgrade for each service, optional (ignored if distro upgrade)'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdMxedgesUpgradeUpgradeId: t.procedure
    .input(type({ org_id: 'string.uuid', upgrade_id: 'string.uuid' }))
    .output(MxedgeUpgradeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdMxedgesVersion: t.procedure
    .input(type({ org_id: 'string.uuid', 'channel?': "'stable' | 'beta' | 'alpha'" }))
    .output(
      type(type(type({ 'default?': 'boolean', package: 'string', version: 'string' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdMxedgesMxedgeId: t.procedure
    .input(type({ org_id: 'string.uuid', mxedge_id: 'string.uuid' }))
    .output(MxedgeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdMxedgesMxedgeId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        mxedge_id: 'string.uuid',
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'magic?': 'string',
        model: 'string',
        'modified_time?': 'number',
        'mxagent_registered?': 'boolean',
        'mxcluster_id?': type('string.uuid').describe('MxCluster this MxEdge belongs to'),
        'mxedge_mgmt?': type({ 'mist_password?': 'string', 'root_password?': 'string' }),
        name: 'string',
        'ntp_servers?': 'string[]',
        'oob_ip_config?': type({
          'dns?': type('string[]').describe('if `type`=`static`'),
          'gateway?': type('string').describe('if `type`=`static`'),
          'ip?': type('string').describe('if `type`=`static`'),
          'netmask?': type('string').describe('if `type`=`static`'),
          'type?': "'static' | 'dhcp'",
        }).describe('ip configuration of the Mist Edge out-of-band management interface'),
        'proxy?': type({ 'url?': type('string').describe('Proxy Configuration to talk to Mist') }),
        'services?': type('string[]').describe('list of services to run, tunterm only for now'),
        'site_id?': 'string.uuid',
        'tunterm_dhcpd_config?': type({
          'enabled?': 'boolean',
          'servers?': type('string[]').describe(
            'list of DHCP servers; required if `type`==`relay`',
          ),
          'type?': "'relay'",
        })
          .narrow((data) =>
            Object.entries(data).every(
              ([key, value]) =>
                ['enabled', 'servers', 'type'].includes(key) ||
                type({
                  'enabled?': 'boolean',
                  'servers?': type('string[]').describe(
                    'list of DHCP servers; required if `type`==`relay`',
                  ),
                  'type?': "'relay'",
                }).allows(value),
            ),
          )
          .describe('global and per-VLAN. The property key is the VLAN ID'),
        'tunterm_extra_routes?': type({ '[string]': type({ 'via?': 'string' }) }).describe(
          'The property key is a CIDR',
        ),
        'tunterm_igmp_snooping_config?': type({
          'enabled?': 'boolean',
          'querier?': type({
            'max_response_time?': type('number.integer').describe(
              'querier’s query response interval, in tenths-of-seconds',
            ),
            'mtu?': type('number.integer').describe(
              'the MTU we use (needed when forming large IGMPv3 Reports)',
            ),
            'query_interval?': type('number.integer').describe(
              'querier’s query interval, in seconds',
            ),
            'robustness?': type('number.integer >= 1 & number.integer <= 7').describe(
              'querier’s robustness ',
            ),
            'version?': type('number.integer').describe('querier’s maximum protocol version'),
          }),
          'vlan_ids?': type('number.integer[]').describe(
            'the list of vlans on which tunterm performs IGMP snooping',
          ),
        }),
        'tunterm_ip_config?': type({
          gateway: 'string',
          ip: type('string').describe('untagged VLAN'),
          netmask: 'string',
        }).describe('ip configuration of the Mist Tunnel interface'),
        'tunterm_monitoring?': type(SiteTuntermMonitoringSchema).array(),
        'tunterm_other_ip_configs?': type({
          '[string]': type({ ip: 'string', netmask: 'string' }),
        }).describe('ip configs by VLAN ID. The property key is the VLAN ID'),
        'tunterm_port_config?': type({
          'downstream_ports?': type('string[]').describe(
            'list of ports to be used for downstream (to AP) purpose',
          ),
          'separate_upstream_downstream?': type('boolean').describe(
            'weather to separate upstream / downstream ports. default is false where all ports will be used.',
          ),
          'upstream_port_vlan_id?': type('number.integer').describe(
            'native VLAN id for upstream ports',
          ),
          'upstream_ports?': type('string[]').describe(
            'list of ports to be used for upstrea purpose (to LAN)',
          ),
        }).describe('ethernet port configurations'),
        'tunterm_registered?': 'boolean',
        'tunterm_switch_config?': type({ 'enabled?': 'boolean' })
          .narrow((data) =>
            Object.entries(data).every(
              ([key, value]) =>
                ['enabled'].includes(key) ||
                type({
                  'port_vlan_id?': 'number.integer',
                  'vlan_ids?': type('number.integer | string').array(),
                }).allows(value),
            ),
          )
          .describe('if custom vlan settings are desired'),
        'versions?': type({ 'mxagent?': 'string', 'tuntnerm?': 'string' }),
      }),
    )
    .output(MxedgeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdMxedgesMxedgeId: t.procedure
    .input(type({ org_id: 'string.uuid', mxedge_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxedgesMxedgeIdRestart: t.procedure
    .input(type({ org_id: 'string.uuid', mxedge_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxedgesMxedgeIdServicesTuntermBouncePort: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        mxedge_id: 'string.uuid',
        'hold_time?': type('number.integer').describe(
          'in milli seconds, hold time between multiple port bounces',
        ),
        ports: type('string[]').describe('list of ports to bounce'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxedgesMxedgeIdServicesNameAction: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        mxedge_id: 'string.uuid',
        name: "'tunterm' | 'radsecproxy' | 'mxagent' | 'mxocproxy' | 'mxdas'",
        action: "'restart' | 'start' | 'stop'",
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxedgesMxedgeIdSupport: t.procedure
    .input(type({ org_id: 'string.uuid', mxedge_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxedgesMxedgeIdUnregister: t.procedure
    .input(type({ org_id: 'string.uuid', mxedge_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxedgesMxedgeIdUpgrade: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        mxedge_id: 'string.uuid',
        'channel?': type("'stable' | 'beta' | 'alpha'").describe(
          'upgrade channel to follow, stable (default) / beta / alpha',
        ),
        'mxedge_ids?': type('string[]').describe('list of mxedge IDs to upgrade'),
        'versions?': type({ 'mxagent?': 'string', 'tunterm?': 'string' }).describe(
          'version to upgrade for each service, optional, current (assumed) / latest / default / specific version (e.g. 2.5.100)',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdMxtunnels: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(MxtunnelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxtunnels: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'anchor_mxtunnel_ids?': type('string.uuid[]').describe(
          'list of anchor mxtunnels used for forming edge to edge tunnels',
        ),
        'auto_preemption?': type({
          'day_of_week?': "'any' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'",
          'enabled?': type('boolean').describe('whether auto preemption should happen'),
          'time_of_day?': type('string').describe(
            'any / HH:MM (24-hour format). Preemption will happen within 15 mins of this time',
          ),
        }),
        'created_time?': 'number',
        'for_site?': 'boolean',
        'hello_interval?': type('number.integer >= 1 & number.integer <= 300 | null').describe(
          'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by `hello_retries`.',
        ),
        'hello_retries?': 'number.integer >= 2 & number.integer <= 30 | null',
        'id?': 'string.uuid',
        'ipsec?': type({
          'dns_servers?': 'string[] | null',
          'dns_suffix?': 'string[]',
          'enabled?': 'boolean',
          'extra_routes?': type(type({ 'dest?': 'string', 'next_hop?': 'string.ip.v4' })).array(),
          'split_tunnel?': 'boolean',
          'use_mxedge?': 'boolean',
        }),
        'modified_time?': 'number',
        'mtu?': type('number.integer >= 0 & number.integer <= 1500').describe(
          '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU',
        ),
        'mxcluster_ids?': type('string.uuid[]').describe(
          'list of mxclusters to deploy this tunnel to',
        ),
        'name?': 'string | null',
        'protocol?': "'udp' | 'ip'",
        'site_id?': 'string.uuid',
        'vlan_ids?': type('number.integer[]').describe('list of vlan_ids that will be used'),
      }),
    )
    .output(MxtunnelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdMxtunnelsMxtunnelId: t.procedure
    .input(type({ org_id: 'string.uuid', mxtunnel_id: 'string.uuid' }))
    .output(MxtunnelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdMxtunnelsMxtunnelId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        mxtunnel_id: 'string.uuid',
        'anchor_mxtunnel_ids?': type('string.uuid[]').describe(
          'list of anchor mxtunnels used for forming edge to edge tunnels',
        ),
        'auto_preemption?': type({
          'day_of_week?': "'any' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'",
          'enabled?': type('boolean').describe('whether auto preemption should happen'),
          'time_of_day?': type('string').describe(
            'any / HH:MM (24-hour format). Preemption will happen within 15 mins of this time',
          ),
        }),
        'created_time?': 'number',
        'for_site?': 'boolean',
        'hello_interval?': type('number.integer >= 1 & number.integer <= 300 | null').describe(
          'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by `hello_retries`.',
        ),
        'hello_retries?': 'number.integer >= 2 & number.integer <= 30 | null',
        'id?': 'string.uuid',
        'ipsec?': type({
          'dns_servers?': 'string[] | null',
          'dns_suffix?': 'string[]',
          'enabled?': 'boolean',
          'extra_routes?': type(type({ 'dest?': 'string', 'next_hop?': 'string.ip.v4' })).array(),
          'split_tunnel?': 'boolean',
          'use_mxedge?': 'boolean',
        }),
        'modified_time?': 'number',
        'mtu?': type('number.integer >= 0 & number.integer <= 1500').describe(
          '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU',
        ),
        'mxcluster_ids?': type('string.uuid[]').describe(
          'list of mxclusters to deploy this tunnel to',
        ),
        'name?': 'string | null',
        'protocol?': "'udp' | 'ip'",
        'site_id?': 'string.uuid',
        'vlan_ids?': type('number.integer[]').describe('list of vlan_ids that will be used'),
      }),
    )
    .output(MxtunnelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdMxtunnelsMxtunnelId: t.procedure
    .input(type({ org_id: 'string.uuid', mxtunnel_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdNacrules: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(NacRuleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdNacrules: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        action: "'allow' | 'block'",
        'apply_tags?': type('string[]').describe('all optional, this goes into Access-Accept'),
        'created_time?': 'number.integer',
        'enabled?': type('boolean').describe('enabled or not'),
        'id?': type('string.uuid').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'matching?': NacRuleMatchingSchema,
        'modified_time?': 'number.integer',
        name: 'string',
        'not_matching?': NacRuleMatchingSchema,
        'order?': type('number').describe(
          'the order of the rule, lower value implies higher priority',
        ),
      }),
    )
    .output(NacRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdNacrulesNacruleId: t.procedure
    .input(type({ org_id: 'string.uuid', nacrule_id: 'string.uuid' }))
    .output(NacRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdNacrulesNacruleId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        nacrule_id: 'string.uuid',
        action: "'allow' | 'block'",
        'apply_tags?': type('string[]').describe('all optional, this goes into Access-Accept'),
        'created_time?': 'number.integer',
        'enabled?': type('boolean').describe('enabled or not'),
        'id?': type('string.uuid').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'matching?': NacRuleMatchingSchema,
        'modified_time?': 'number.integer',
        name: 'string',
        'not_matching?': NacRuleMatchingSchema,
        'order?': type('number').describe(
          'the order of the rule, lower value implies higher priority',
        ),
      }),
    )
    .output(NacRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdNacrulesNacruleId: t.procedure
    .input(type({ org_id: 'string.uuid', nacrule_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdNactags: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(NacTagSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdNactags: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'created_time?': 'number',
        'gbp_tag?': type('number.integer').describe('if `type`==`gbp_tag`'),
        'id?': 'string.uuid',
        'match?': type(
          "'vendor' | 'idp_role' | 'cert_cn' | 'cert_sub' | 'cert_serial' | 'cert_issuer' | 'cert_san' | 'realm' | 'user_name' | 'ssid' | 'client_mac'",
        ).describe('if `type`==`match`'),
        'modified_time?': 'number',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'radius_group?': type('string').describe('if `type`==`radius_group`'),
        type: "'match' | 'radius_group' | 'vlan' | 'gbp_tag'",
        'values?': type('string[]').describe('if `type`==`match`'),
        'vlan?': type('string').describe('if `type`==`vlan`'),
      }),
    )
    .output(NacTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdNactagsNactagId: t.procedure
    .input(type({ org_id: 'string.uuid', nactag_id: 'string.uuid' }))
    .output(NacTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdNactagsNactagId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        nactag_id: 'string.uuid',
        'created_time?': 'number',
        'gbp_tag?': type('number.integer').describe('if `type`==`gbp_tag`'),
        'id?': 'string.uuid',
        'match?': type(
          "'vendor' | 'idp_role' | 'cert_cn' | 'cert_sub' | 'cert_serial' | 'cert_issuer' | 'cert_san' | 'realm' | 'user_name' | 'ssid' | 'client_mac'",
        ).describe('if `type`==`match`'),
        'modified_time?': 'number',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'radius_group?': type('string').describe('if `type`==`radius_group`'),
        type: "'match' | 'radius_group' | 'vlan' | 'gbp_tag'",
        'values?': type('string[]').describe('if `type`==`match`'),
        'vlan?': type('string').describe('if `type`==`vlan`'),
      }),
    )
    .output(NacTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdNactagsNactagId: t.procedure
    .input(type({ org_id: 'string.uuid', nactag_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdNetworks: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(NetworkSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdNetworks: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'created_time?': 'number',
        'disallow_mist_services?': type('boolean').describe(
          'whether to disallow Mist Devices in the network',
        ),
        'gateway?': 'string.ip.v4',
        'hosts?': type({ '[string]': type({ 'external_ips?': 'string', 'ips?': 'string' }) }),
        'id?': 'string.uuid',
        'internal_access?': type({ 'enabled?': 'boolean' }),
        'internet_access?': type({
          'create_simple_service_policy?': 'boolean',
          'destination_nat?': type({
            '[string]': type({ 'internal_ip?': 'string', 'name?': 'string', 'port?': 'string' }),
          }).describe(
            'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
          ),
          'enabled?': 'boolean',
          'restricted?': type('boolean').describe(
            'by default, all access is allowed, to only allow certain traffic, make `restricted`=`true` and define service_policies',
          ),
          'static_nat?': type({
            '[string]': type({ 'internal_ip?': 'string', 'name?': 'string' }),
          }).describe(
            'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
          ),
        }).describe('whether this network has direct internet access'),
        'isolation?': type('boolean').describe(
          'whether to allow clients in the network to talk to each other',
        ),
        'modified_time?': 'number',
        'name?': 'string',
        'subnet?': 'string',
        'tenants?': type({ '[string]': type({ 'addresses?': 'string' }) }),
        'vlan_id?': 'number.integer',
        'vpn_access?': type({
          '[string]': type({
            'allow_ping?': type('boolean').describe(
              'whether to allow ping from vpn into this routed network',
            ),
            'destination_nat?': type({
              '[string]': type({ 'name?': 'string', 'port?': 'string', 'to?': 'string' }),
            }).describe(
              'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
            ),
            'nat_pool?': type('string').describe(
              'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
            ),
            'routed?': type('boolean').describe('whether this network is routable'),
            'source_nat?': type({
              'exteral_ip?': type('string').describe(
                "when `nat_pool` is used with {{VARS}} in bigger deployments with lots of spokes for source_nat and static_nat to work, we need the summarized subnet to set up Hub's policy correctly",
              ),
            }).describe(
              'if `routed`==`false` (usually at Spoke), but some hosts needs to be reachable from Hub',
            ),
            'static_nat?': type({
              '[string]': type({ 'name?': 'string', 'to?': 'string' }),
            }).describe(
              'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
            ),
            'summarized_nat_pool?': 'string',
          }),
        }).describe('whether this network can be accessed from vpn'),
      }),
    )
    .output(NetworkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdNetworksNetworkId: t.procedure
    .input(type({ org_id: 'string.uuid', network_id: 'string.uuid' }))
    .output(NetworkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdNetworksNetworkId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        network_id: 'string.uuid',
        'created_time?': 'number',
        'disallow_mist_services?': type('boolean').describe(
          'whether to disallow Mist Devices in the network',
        ),
        'gateway?': 'string.ip.v4',
        'hosts?': type({ '[string]': type({ 'external_ips?': 'string', 'ips?': 'string' }) }),
        'id?': 'string.uuid',
        'internal_access?': type({ 'enabled?': 'boolean' }),
        'internet_access?': type({
          'create_simple_service_policy?': 'boolean',
          'destination_nat?': type({
            '[string]': type({ 'internal_ip?': 'string', 'name?': 'string', 'port?': 'string' }),
          }).describe(
            'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
          ),
          'enabled?': 'boolean',
          'restricted?': type('boolean').describe(
            'by default, all access is allowed, to only allow certain traffic, make `restricted`=`true` and define service_policies',
          ),
          'static_nat?': type({
            '[string]': type({ 'internal_ip?': 'string', 'name?': 'string' }),
          }).describe(
            'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
          ),
        }).describe('whether this network has direct internet access'),
        'isolation?': type('boolean').describe(
          'whether to allow clients in the network to talk to each other',
        ),
        'modified_time?': 'number',
        'name?': 'string',
        'subnet?': 'string',
        'tenants?': type({ '[string]': type({ 'addresses?': 'string' }) }),
        'vlan_id?': 'number.integer',
        'vpn_access?': type({
          '[string]': type({
            'allow_ping?': type('boolean').describe(
              'whether to allow ping from vpn into this routed network',
            ),
            'destination_nat?': type({
              '[string]': type({ 'name?': 'string', 'port?': 'string', 'to?': 'string' }),
            }).describe(
              'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
            ),
            'nat_pool?': type('string').describe(
              'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
            ),
            'routed?': type('boolean').describe('whether this network is routable'),
            'source_nat?': type({
              'exteral_ip?': type('string').describe(
                "when `nat_pool` is used with {{VARS}} in bigger deployments with lots of spokes for source_nat and static_nat to work, we need the summarized subnet to set up Hub's policy correctly",
              ),
            }).describe(
              'if `routed`==`false` (usually at Spoke), but some hosts needs to be reachable from Hub',
            ),
            'static_nat?': type({
              '[string]': type({ 'name?': 'string', 'to?': 'string' }),
            }).describe(
              'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
            ),
            'summarized_nat_pool?': 'string',
          }),
        }).describe('whether this network can be accessed from vpn'),
      }),
    )
    .output(NetworkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdNetworksNetworkId: t.procedure
    .input(type({ org_id: 'string.uuid', network_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdNetworktemplates: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(NetworktemplateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdNetworktemplates: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'additional_config_cmds?': 'string[]',
        'created_time?': 'number',
        'dhcp_snooping?': JunosDhcpSnoopingSchema,
        'dns_servers?': 'string[]',
        'dns_suffix?': 'string[]',
        'extra_routes?': type({
          '[string]': type({ 'via?': type('string').describe('Next-hop address') }).describe(
            'Property key is the destination CIDR or network name',
          ),
        }),
        'group_tags?': type({}),
        'id?': 'string.uuid',
        'mist_nac?': type({ 'enabled?': 'boolean', 'network?': 'string' }).describe(
          'enable mist_nac to use radsec',
        ),
        'modified_time?': 'number',
        'name?': 'string',
        'networks?': type({
          '[string]': type({ 'subnet?': 'string', 'vlan_id?': 'number.integer' }),
        }).describe('The property key is network name'),
        'ntp_servers?': 'string[]',
        'port_usages?': type({ 'dynamic?': JunosPortUsagesDynamicSchema })
          .narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['dynamic'].includes(key) || JunosPortUsagesSchema.allows(value),
            ),
          )
          .describe('The property key is the port profile name'),
        'radius_config?': JunosRadiusConfigSchema,
        'remote_syslog?': RemoteSyslogSchema,
        'snmp_config?': JunosSnmpConfigSchema,
        'switch_matching?': TemplateSwitchMatchingSchema,
        'switch_mgmt?': type({
          'config_revert?': 'number.integer',
          'protect_re?': type({ 'enabled?': 'boolean' }),
          'root_password?': 'string',
          'tacacs?': type({
            'acct_servers?': type(
              type({
                'host?': 'string',
                'port?': 'string',
                'secret?': 'string',
                'timeout?': 'number.integer',
              }),
            ).array(),
            'enabled?': 'boolean',
            'network?': 'string',
            'tacplus_servers?': type(
              type({
                'host?': 'string',
                'port?': 'string',
                'secret?': 'string',
                'timeout?': 'number.integer',
              }),
            ).array(),
          }),
        }),
        'vrf_config?': type({ 'enabled?': 'boolean' }),
        'vrf_instances?': type({
          '[string]': type({
            'extra_routes?': type({
              '[string]': type({ 'via?': type('string').describe('Next-hop address') }),
            }).describe('Property key is the destination CIDR (e.g. "10.0.0.0/8")'),
            'networks?': 'string[]',
          }),
        }).describe('Property key is the VRF name'),
      }),
    )
    .output(NetworktemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdNetworktemplatesNetworktemplateId: t.procedure
    .input(type({ org_id: 'string.uuid', networktemplate_id: 'string.uuid' }))
    .output(NetworktemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdNetworktemplatesNetworktemplateId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        networktemplate_id: 'string.uuid',
        'additional_config_cmds?': 'string[]',
        'created_time?': 'number',
        'dhcp_snooping?': JunosDhcpSnoopingSchema,
        'dns_servers?': 'string[]',
        'dns_suffix?': 'string[]',
        'extra_routes?': type({
          '[string]': type({ 'via?': type('string').describe('Next-hop address') }).describe(
            'Property key is the destination CIDR or network name',
          ),
        }),
        'group_tags?': type({}),
        'id?': 'string.uuid',
        'mist_nac?': type({ 'enabled?': 'boolean', 'network?': 'string' }).describe(
          'enable mist_nac to use radsec',
        ),
        'modified_time?': 'number',
        'name?': 'string',
        'networks?': type({
          '[string]': type({ 'subnet?': 'string', 'vlan_id?': 'number.integer' }),
        }).describe('The property key is network name'),
        'ntp_servers?': 'string[]',
        'port_usages?': type({ 'dynamic?': JunosPortUsagesDynamicSchema })
          .narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['dynamic'].includes(key) || JunosPortUsagesSchema.allows(value),
            ),
          )
          .describe('The property key is the port profile name'),
        'radius_config?': JunosRadiusConfigSchema,
        'remote_syslog?': RemoteSyslogSchema,
        'snmp_config?': JunosSnmpConfigSchema,
        'switch_matching?': TemplateSwitchMatchingSchema,
        'switch_mgmt?': type({
          'config_revert?': 'number.integer',
          'protect_re?': type({ 'enabled?': 'boolean' }),
          'root_password?': 'string',
          'tacacs?': type({
            'acct_servers?': type(
              type({
                'host?': 'string',
                'port?': 'string',
                'secret?': 'string',
                'timeout?': 'number.integer',
              }),
            ).array(),
            'enabled?': 'boolean',
            'network?': 'string',
            'tacplus_servers?': type(
              type({
                'host?': 'string',
                'port?': 'string',
                'secret?': 'string',
                'timeout?': 'number.integer',
              }),
            ).array(),
          }),
        }),
        'vrf_config?': type({ 'enabled?': 'boolean' }),
        'vrf_instances?': type({
          '[string]': type({
            'extra_routes?': type({
              '[string]': type({ 'via?': type('string').describe('Next-hop address') }),
            }).describe('Property key is the destination CIDR (e.g. "10.0.0.0/8")'),
            'networks?': 'string[]',
          }),
        }).describe('Property key is the VRF name'),
      }),
    )
    .output(NetworktemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdNetworktemplatesNetworktemplateId: t.procedure
    .input(type({ org_id: 'string.uuid', networktemplate_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdOcdevicesOutboundSshCmd: t.procedure
    .input(type({ org_id: 'string.uuid', 'site_id?': 'string' }))
    .output(type({ cmd: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdOtherdevices: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'vendor?': 'string',
        'mac?': 'string',
        'serial?': 'string',
        'model?': 'string',
        'name?': 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
      }),
    )
    .output(type(DeviceOtherSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdOtherdevices: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'device_mac?': 'string',
        'macs?': 'string[]',
        'site_id?': type('string').describe('Either a site_id OR a device_mac must be provided'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdOtherdevicesDeviceMac: t.procedure
    .input(type({ org_id: 'string.uuid', device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
    .output(DeviceOtherSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdOtherdevicesDeviceMac: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        device_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
        'site_id?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdOtherdevicesDeviceMac: t.procedure
    .input(type({ org_id: 'string.uuid', device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdPmaDashboards: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(type({ 'name?': 'string', 'url?': 'string' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdPskportals: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(PskPortalSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdPskportals: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'auth?': type("'sso' | 'sponsor'").describe('Note: `sponsor` not yet available'),
        'bg_image_url?': 'string',
        'cleanup_psk?': type('boolean').describe(
          'used to cleanup exited psk when portal delete or ssid changed',
        ),
        'created_time?': 'number.integer',
        'expire_time?': type('number.integer').describe('unit min'),
        'expiry_notification_time?': type('number.integer').describe(
          'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
        ),
        'hide_psks_created_by_other_admins?': type('boolean').describe('only if `type`==`admin`'),
        'id?': 'string',
        'max_usage?': type('number.integer').describe('`max_usage`==`0` means unlimited'),
        'modified_time?': 'number.integer',
        name: 'string',
        'notify_expiry?': type('boolean').describe(
          'If set to true, reminder notification will be sent when psk is about to expire',
        ),
        'notify_on_create_or_edit?': 'boolean',
        'passphrase_rules?': type({
          'alphaberts_enabled?': 'boolean',
          'length?': 'number.integer >= 8 & number.integer <= 63',
          'max_length?': type('number.integer >= 8 & number.integer <= 63').describe(
            'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
          ),
          'min_length?': type('number.integer >= 8 & number.integer <= 63').describe(
            'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
          ),
          'numerics_enabled?': 'boolean',
          'symbols?': 'string',
          'symbols_enabled?': 'boolean',
        }),
        'required_fields?': type('string[]').describe(
          'what information to ask for (email is required by default)',
        ),
        'role?': 'string',
        ssid: type('string').describe('intended SSID'),
        'sso?': type({
          'allowed_roles?': type('string[]').describe(
            '// allowed roles for accessing psk portal, if none, any role is permitted',
          ),
          'idp_cert?': 'string',
          'idp_sign_algo?': 'string',
          'idp_sso_url?': 'string',
          'issuer?': 'string',
          'nameid_format?': 'string',
          'role_mapping?': type({ '[string]': 'string' }).describe(
            'Property key is the role name, property value is the SSO Attribute',
          ),
          'use_sso_role_for_psk_role?': type('boolean').describe(
            'if enabled, the `role` above will be ignored',
          ),
        }).describe('if `auth`==`sso`'),
        'template_url?': type('string').describe('UI customization'),
        'thumbnail_url?': 'string',
        'type?': type("'byod' | 'admin'").describe('for personal psk portal'),
        'vlan_id?': 'number.integer',
      }),
    )
    .output(PskPortalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdPskportalsPskportalId: t.procedure
    .input(type({ org_id: 'string.uuid', pskportal_id: 'string.uuid' }))
    .output(PskPortalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdPskportalsPskportalId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        pskportal_id: 'string.uuid',
        'auth?': type("'sso' | 'sponsor'").describe('Note: `sponsor` not yet available'),
        'bg_image_url?': 'string',
        'cleanup_psk?': type('boolean').describe(
          'used to cleanup exited psk when portal delete or ssid changed',
        ),
        'created_time?': 'number.integer',
        'expire_time?': type('number.integer').describe('unit min'),
        'expiry_notification_time?': type('number.integer').describe(
          'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
        ),
        'hide_psks_created_by_other_admins?': type('boolean').describe('only if `type`==`admin`'),
        'id?': 'string',
        'max_usage?': type('number.integer').describe('`max_usage`==`0` means unlimited'),
        'modified_time?': 'number.integer',
        name: 'string',
        'notify_expiry?': type('boolean').describe(
          'If set to true, reminder notification will be sent when psk is about to expire',
        ),
        'notify_on_create_or_edit?': 'boolean',
        'passphrase_rules?': type({
          'alphaberts_enabled?': 'boolean',
          'length?': 'number.integer >= 8 & number.integer <= 63',
          'max_length?': type('number.integer >= 8 & number.integer <= 63').describe(
            'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
          ),
          'min_length?': type('number.integer >= 8 & number.integer <= 63').describe(
            'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
          ),
          'numerics_enabled?': 'boolean',
          'symbols?': 'string',
          'symbols_enabled?': 'boolean',
        }),
        'required_fields?': type('string[]').describe(
          'what information to ask for (email is required by default)',
        ),
        'role?': 'string',
        ssid: type('string').describe('intended SSID'),
        'sso?': type({
          'allowed_roles?': type('string[]').describe(
            '// allowed roles for accessing psk portal, if none, any role is permitted',
          ),
          'idp_cert?': 'string',
          'idp_sign_algo?': 'string',
          'idp_sso_url?': 'string',
          'issuer?': 'string',
          'nameid_format?': 'string',
          'role_mapping?': type({ '[string]': 'string' }).describe(
            'Property key is the role name, property value is the SSO Attribute',
          ),
          'use_sso_role_for_psk_role?': type('boolean').describe(
            'if enabled, the `role` above will be ignored',
          ),
        }).describe('if `auth`==`sso`'),
        'template_url?': type('string').describe('UI customization'),
        'thumbnail_url?': 'string',
        'type?': type("'byod' | 'admin'").describe('for personal psk portal'),
        'vlan_id?': 'number.integer',
      }),
    )
    .output(PskPortalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdPskportalsPskportalId: t.procedure
    .input(type({ org_id: 'string.uuid', pskportal_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdPsks: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'name?': 'string',
        'ssid?': 'string',
        'role?': 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
      }),
    )
    .output(type(PskSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdPsks: t.procedure
    .input(type({ org_id: 'string.uuid', body: type(PskSchema).array() }))
    .output(type(PskSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdPsks: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'upsert?': 'boolean',
        'admin_sso_id?': type('string').describe('sso id for psk created from psk portal'),
        'created_time?': 'number',
        'email?': type('string').describe('email to send psk expiring notifications to'),
        'expire_time?': type('number.integer | null').describe(
          'Expire time for this PSK key (epoch time in seconds). Default `null` (as no expiration)',
        ),
        'expiry_notification_time?': type('number.integer').describe(
          'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
        ),
        'id?': 'string.uuid',
        'mac?': type('string').describe(
          'if `usage`==`single`, the mac that this PSK ties to, empty if `auto-binding`',
        ),
        'max_usage?': type('number.integer').describe(
          'For Org PSK Only. Max concurrent users for this PSK key. Default is 0 (unlimited)',
        ),
        'modified_time?': 'number',
        name: 'string',
        'note?': 'string',
        'notify_expiry?': type('boolean').describe(
          'If set to true, reminder notification will be sent when psk is about to expire',
        ),
        'notify_on_create_or_edit?': type('boolean').describe(
          'If set to true, notification will be sent when psk is created or edited',
        ),
        'old_passphrase?': type('string').describe(
          'previous passphrase of the PSK if it has been rotated',
        ),
        passphrase: type('string')
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('passphrase of the PSK (8-63 character or 64 in hex)'),
        'role?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        'site_id?': 'string.uuid',
        ssid: type('string').describe('SSID this PSK should be applicable to'),
        'usage?': "'multi' | 'single'",
        'vlan_id?': type('number.integer').describe('VLAN for this PSK key'),
      }),
    )
    .output(PskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdPsksImport: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        body: type(type(PskSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(''),
      }),
    )
    .output(type(PskSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdPsksPskId: t.procedure
    .input(type({ org_id: 'string.uuid', psk_id: 'string.uuid' }))
    .output(PskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdPsksPskId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        psk_id: 'string.uuid',
        'admin_sso_id?': type('string').describe('sso id for psk created from psk portal'),
        'created_time?': 'number',
        'email?': type('string').describe('email to send psk expiring notifications to'),
        'expire_time?': type('number.integer | null').describe(
          'Expire time for this PSK key (epoch time in seconds). Default `null` (as no expiration)',
        ),
        'expiry_notification_time?': type('number.integer').describe(
          'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
        ),
        'id?': 'string.uuid',
        'mac?': type('string').describe(
          'if `usage`==`single`, the mac that this PSK ties to, empty if `auto-binding`',
        ),
        'max_usage?': type('number.integer').describe(
          'For Org PSK Only. Max concurrent users for this PSK key. Default is 0 (unlimited)',
        ),
        'modified_time?': 'number',
        name: 'string',
        'note?': 'string',
        'notify_expiry?': type('boolean').describe(
          'If set to true, reminder notification will be sent when psk is about to expire',
        ),
        'notify_on_create_or_edit?': type('boolean').describe(
          'If set to true, notification will be sent when psk is created or edited',
        ),
        'old_passphrase?': type('string').describe(
          'previous passphrase of the PSK if it has been rotated',
        ),
        passphrase: type('string')
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('passphrase of the PSK (8-63 character or 64 in hex)'),
        'role?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        'site_id?': 'string.uuid',
        ssid: type('string').describe('SSID this PSK should be applicable to'),
        'usage?': "'multi' | 'single'",
        'vlan_id?': type('number.integer').describe('VLAN for this PSK key'),
      }),
    )
    .output(PskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdPsksPskId: t.procedure
    .input(type({ org_id: 'string.uuid', psk_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdPsksPskIdDeleteOldPassphrase: t.procedure
    .input(type({ org_id: 'string.uuid', psk_id: 'string.uuid' }))
    .output(PskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdRftemplates: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(RftemplateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdRftemplates: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'ant_gain_24?': 'number.integer',
        'ant_gain_5?': 'number.integer',
        'band_24?': ApRadioBandSchema,
        'band_24_usage?': type("'24' | '5' | 'auto'").describe(
          'If `band_24_usage`==`5`, by default, `band_5` properties is used, if specific channel/bandwidth/power/... If desired, use `band_5_on_24_radio`',
        ),
        'band_5?': ApRadioBandSchema,
        'band_5_on_24_radio?': ApRadioBandSchema,
        'country_code?': type('string').describe(
          'optional, country code to use. If specified, this gets applied to all sites using the RF Template',
        ),
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'model_specific?': type({
          '[string]': type({ 'band_24?': ApRadioBandSchema, 'band_5?': ApRadioBandSchema }),
        }).describe(
          'overwrites for a specific model. If a band is specified, it will shadow the default. The property key is the model name (e.g. "AP63")',
        ),
        'modified_time?': 'number',
        name: type('string').describe('The name of the RF template'),
        'scanning_enabled?': type('boolean').describe('whether scanning radio is enabled'),
        'site_id?': 'string.uuid',
      }),
    )
    .output(RftemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdRftemplatesRftemplateId: t.procedure
    .input(type({ org_id: 'string.uuid', rftemplate_id: 'string.uuid' }))
    .output(RftemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdRftemplatesRftemplateId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        rftemplate_id: 'string.uuid',
        'ant_gain_24?': 'number.integer',
        'ant_gain_5?': 'number.integer',
        'band_24?': ApRadioBandSchema,
        'band_24_usage?': type("'24' | '5' | 'auto'").describe(
          'If `band_24_usage`==`5`, by default, `band_5` properties is used, if specific channel/bandwidth/power/... If desired, use `band_5_on_24_radio`',
        ),
        'band_5?': ApRadioBandSchema,
        'band_5_on_24_radio?': ApRadioBandSchema,
        'country_code?': type('string').describe(
          'optional, country code to use. If specified, this gets applied to all sites using the RF Template',
        ),
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'model_specific?': type({
          '[string]': type({ 'band_24?': ApRadioBandSchema, 'band_5?': ApRadioBandSchema }),
        }).describe(
          'overwrites for a specific model. If a band is specified, it will shadow the default. The property key is the model name (e.g. "AP63")',
        ),
        'modified_time?': 'number',
        name: type('string').describe('The name of the RF template'),
        'scanning_enabled?': type('boolean').describe('whether scanning radio is enabled'),
        'site_id?': 'string.uuid',
      }),
    )
    .output(RftemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdRftemplatesRftemplateId: t.procedure
    .input(type({ org_id: 'string.uuid', rftemplate_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdSdkclientsSdkclientId: t.procedure
    .input(type({ org_id: 'string.uuid', sdkclient_id: 'string.uuid', 'name?': 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSdkinvites: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(SdkinviteSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSdkinvites: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'created_time?': 'number',
        'enabled?': 'boolean',
        'expire_time?': 'number.integer',
        'id?': 'string.uuid',
        'modified_time?': 'number',
        name: type('string').describe('name, will show up in mobile'),
        'quota?': type('number.integer').describe('number of time this invite can be used'),
        'quota_limited?': type('boolean').describe('whether quota limiting is enabled'),
        'site_id?': 'string.uuid',
      }),
    )
    .output(SdkinviteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSdkinvitesSdkinviteId: t.procedure
    .input(type({ org_id: 'string.uuid', sdkinvite_id: 'string.uuid' }))
    .output(SdkinviteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdSdkinvitesSdkinviteId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        sdkinvite_id: 'string.uuid',
        'created_time?': 'number',
        'enabled?': 'boolean',
        'expire_time?': 'number.integer',
        'id?': 'string.uuid',
        'modified_time?': 'number',
        name: type('string').describe('name, will show up in mobile'),
        'quota?': type('number.integer').describe('number of time this invite can be used'),
        'quota_limited?': type('boolean').describe('whether quota limiting is enabled'),
        'site_id?': 'string.uuid',
      }),
    )
    .output(SdkinviteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSdkinvitesSdkinviteId: t.procedure
    .input(type({ org_id: 'string.uuid', sdkinvite_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSdkinvitesSdkinviteIdEmail: t.procedure
    .input(type({ org_id: 'string.uuid', sdkinvite_id: 'string.uuid', email: 'string.email' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSdkinvitesSdkinviteIdQrcode: t.procedure
    .input(type({ org_id: 'string.uuid', sdkinvite_id: 'string.uuid' }))
    .output(type('File').describe('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSdkinvitesSdkinviteIdSms: t.procedure
    .input(type({ org_id: 'string.uuid', sdkinvite_id: 'string.uuid', number: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSdktemplates: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(SdktemplateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSdktemplates: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'bg_image?': 'string',
        'btn_flr_bgcolor?': 'string',
        'created_time?': 'number',
        'default?': type('boolean').describe(
          'whether this is the default template when there are multiple templates',
        ),
        'for_site?': 'boolean',
        'header_txt?': 'string',
        'id?': 'string.uuid',
        'modified_time?': 'number',
        name: type('string').describe('name for identification purpose'),
        'search_txtcolor?': 'string',
        'site_id?': 'string.uuid',
        'welcome_msg?': 'string',
      }),
    )
    .output(SdktemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSdktemplatesSdktemplateId: t.procedure
    .input(type({ org_id: 'string.uuid', sdktemplate_id: 'string.uuid' }))
    .output(SdktemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdSdktemplatesSdktemplateId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        sdktemplate_id: 'string.uuid',
        'bg_image?': 'string',
        'btn_flr_bgcolor?': 'string',
        'created_time?': 'number',
        'default?': type('boolean').describe(
          'whether this is the default template when there are multiple templates',
        ),
        'for_site?': 'boolean',
        'header_txt?': 'string',
        'id?': 'string.uuid',
        'modified_time?': 'number',
        name: type('string').describe('name for identification purpose'),
        'search_txtcolor?': 'string',
        'site_id?': 'string.uuid',
        'welcome_msg?': 'string',
      }),
    )
    .output(SdktemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSdktemplatesSdktemplateId: t.procedure
    .input(type({ org_id: 'string.uuid', sdktemplate_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSecpolicies: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(SecpolicySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSecpolicies: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'created_time?': 'number',
        'id?': 'string.uuid',
        'modified_time?': 'number',
        'name?': 'string',
        'site_id?': 'string.uuid',
        'wlans?': type(type(WlanSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(SecpolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSecpoliciesSecpolicyId: t.procedure
    .input(type({ org_id: 'string.uuid', secpolicy_id: 'string.uuid' }))
    .output(SecpolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdSecpoliciesSecpolicyId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        secpolicy_id: 'string.uuid',
        'created_time?': 'number',
        'id?': 'string.uuid',
        'modified_time?': 'number',
        'name?': 'string',
        'site_id?': 'string.uuid',
        'wlans?': type(type(WlanSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(SecpolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSecpoliciesSecpolicyId: t.procedure
    .input(type({ org_id: 'string.uuid', secpolicy_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdServicepolicies: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(ServicePolicySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdServicepolicies: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        action: "'allow' | 'deny'",
        'created_time?': 'number',
        'id?': 'string',
        'modified_time?': 'number',
        name: 'string',
        services: 'string[]',
        tenants: 'string[]',
      }),
    )
    .output(ServicePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdServicepoliciesServicepolicyId: t.procedure
    .input(type({ org_id: 'string.uuid', servicepolicy_id: 'string.uuid' }))
    .output(ServicePolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdServicepoliciesServicepolicyId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        servicepolicy_id: 'string.uuid',
        action: "'allow' | 'deny'",
        'created_time?': 'number',
        'id?': 'string',
        'modified_time?': 'number',
        name: 'string',
        services: 'string[]',
        tenants: 'string[]',
      }),
    )
    .output(ServicePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdServicepoliciesServicepolicyId: t.procedure
    .input(type({ org_id: 'string.uuid', servicepolicy_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdServices: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(ServiceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdServices: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'addresses?': type('string[]').describe(
          'if `type`==`custom`, the subnets where the service resides (if more specific is required)',
        ),
        'app_caetgories?': type('string[]').describe(
          'list of application categories are available through /api/v1/const/app_categories',
        ),
        'apps?': type('string[]').describe(
          'when `type`==`app`, comes from `/api/v1/const/apps`\nwhen `type`==`app_categories`, comes from `/api/v1/const/app_categories`',
        ),
        'created_time?': 'number.integer',
        'description?': 'string',
        'dscp?': type('number.integer').describe('when `traffic_type`==`custom`'),
        'failover_policy?': "'revertable' | 'non-revertable'",
        'hostnames?': type('string[]').describe('if `type`==`custom`'),
        'id?': 'string.uuid',
        'max_jitter?': type('number.integer').describe(
          'when `traffic_type`==`custom`, for uplink selection',
        ),
        'max_latency?': type('string').describe(
          'when `traffic_type`==`custom`, for uplink selection',
        ),
        'max_loss?': type('number.integer').describe(
          'when `traffic_type`==`custom`, for uplink selection',
        ),
        'modified_time?': 'number.integer',
        'name?': 'string',
        'sle_enabled?': type('boolean').describe('whether to enable measure SLE'),
        'specs?': type(
          type({
            'port_range?': 'number.integer',
            'protocol?': type('string').describe(
              '`https`/ `tcp` / `udp` / `icmp` / `gre` / `any` / `:protocol_number`.\n`protocol_number` is between 1-254',
            ),
          }),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('when `type`==`addresses` or `type`==`hostnames`'),
        'traffic_class?': type("'best_effort' | 'high' | 'medium' | 'low'").describe(
          'when `traffic_type`==`custom`',
        ),
        'traffic_type?': type('string').describe(
          "values from `/api/v1/consts/traffic_types`\n* when `type`==`apps`, we'll choose traffic_type automatically\n* when `type`==`addresses` or `type`==`hostnames`, you can provide your own settings (optional)",
        ),
        'type?': "'app' | 'app_categories' | 'custom'",
        'vpn_name?': "'addresses' | 'apps' | 'local' | 'hostname'",
      }),
    )
    .output(ServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdServicesServiceId: t.procedure
    .input(type({ org_id: 'string.uuid', service_id: 'string.uuid' }))
    .output(ServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdServicesServiceId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        service_id: 'string.uuid',
        'addresses?': type('string[]').describe(
          'if `type`==`custom`, the subnets where the service resides (if more specific is required)',
        ),
        'app_caetgories?': type('string[]').describe(
          'list of application categories are available through /api/v1/const/app_categories',
        ),
        'apps?': type('string[]').describe(
          'when `type`==`app`, comes from `/api/v1/const/apps`\nwhen `type`==`app_categories`, comes from `/api/v1/const/app_categories`',
        ),
        'created_time?': 'number.integer',
        'description?': 'string',
        'dscp?': type('number.integer').describe('when `traffic_type`==`custom`'),
        'failover_policy?': "'revertable' | 'non-revertable'",
        'hostnames?': type('string[]').describe('if `type`==`custom`'),
        'id?': 'string.uuid',
        'max_jitter?': type('number.integer').describe(
          'when `traffic_type`==`custom`, for uplink selection',
        ),
        'max_latency?': type('string').describe(
          'when `traffic_type`==`custom`, for uplink selection',
        ),
        'max_loss?': type('number.integer').describe(
          'when `traffic_type`==`custom`, for uplink selection',
        ),
        'modified_time?': 'number.integer',
        'name?': 'string',
        'sle_enabled?': type('boolean').describe('whether to enable measure SLE'),
        'specs?': type(
          type({
            'port_range?': 'number.integer',
            'protocol?': type('string').describe(
              '`https`/ `tcp` / `udp` / `icmp` / `gre` / `any` / `:protocol_number`.\n`protocol_number` is between 1-254',
            ),
          }),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('when `type`==`addresses` or `type`==`hostnames`'),
        'traffic_class?': type("'best_effort' | 'high' | 'medium' | 'low'").describe(
          'when `traffic_type`==`custom`',
        ),
        'traffic_type?': type('string').describe(
          "values from `/api/v1/consts/traffic_types`\n* when `type`==`apps`, we'll choose traffic_type automatically\n* when `type`==`addresses` or `type`==`hostnames`, you can provide your own settings (optional)",
        ),
        'type?': "'app' | 'app_categories' | 'custom'",
        'vpn_name?': "'addresses' | 'apps' | 'local' | 'hostname'",
      }),
    )
    .output(ServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdServicesServiceId: t.procedure
    .input(type({ org_id: 'string.uuid', service_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSetting: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(OrgSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdSetting: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'auto_device_naming?': type({
          'enable?': 'boolean',
          'rules?': type(type(OrgAutoRulesSchema).array()).or('null'),
        }),
        'auto_deviceprofile_assignment?': type({
          'enable?': 'boolean',
          'rules?': type(type(OrgAutoRulesSchema).array()).or('null'),
        }),
        'auto_site_assignment?': type({
          'enable?': 'boolean',
          'rules?': type(type(OrgAutoRulesSchema).array()).or('null'),
        }),
        'blacklist_url?': 'string',
        'cacerts?': type('string[]').describe('list of PEM-encoded ca certs'),
        'celona?': type({ 'api_key?': 'string', 'api_prefix?': 'string' }),
        'cloudshark?': type({
          'apitoken?': 'string',
          'url?': type('string').describe('if using CS Enteprise'),
        }),
        'cradlepoint?': type({
          'cp_api_id?': 'string',
          'cp_api_key?': 'string',
          'ecm_api_id?': 'string',
          'ecm_api_key?': 'string',
        }),
        'created_time?': 'number',
        'device_cert?': type({ 'cert?': 'string', 'key?': 'string' }).describe(
          'common device cert, optional',
        ),
        'device_updown_threshold?': type('number.integer >= 0 & number.integer <= 30').describe(
          'enable threshold-based device down delivery via \n1) device-updowns webhooks topic, \n2) Mist Alert Framework; e.g. send AP/SW/GW down event only if AP/SW/GW Up is not seen within the threshold in minutes; 0 - 240, default is 0 (trigger immediate)',
        ),
        'disable_pcap?': type('boolean').describe(
          'whether to disallow Mist to analyze pcap files (this is required for marvis pcap)',
        ),
        'for_site?': 'boolean',
        'gateway_mgmt?': type({
          'app_probing?': type({
            'apps?': type('string[]').describe('app-keys from /api/v1/const/applications'),
          }),
          'app_usage?': 'boolean',
          'tacacs?': TacacsSchema,
        }),
        'id?': 'string.uuid',
        'installer?': type({
          'allow_all_devices?': 'boolean',
          'allow_all_sites?': 'boolean',
          'extra_site_ids?': 'string.uuid[]',
          'grace_period?': 'number',
        }),
        'juniper?': type({
          'accounts?': type(type({ 'linked_by?': 'string', 'name?': 'string' })).array(),
          'customer_name?': 'string',
          'linked?': 'boolean',
        }),
        'mgmt?': type({
          'mxtunnel_ids?': type('string.uuid[]').describe('list of Mist Tunnels'),
          'use_mxtunnel?': type('boolean').describe(
            'whether to use Mist Tunnel for mgmt connectivity,  this takes precedence over use_wxtunnel',
          ),
          'use_wxtunnel?': type('boolean').describe(
            'whether to use wxtunnel for mgmt connectivity',
          ),
        }).describe('management-related properties'),
        'mist_nac?': type({
          'cacerts?': type('string').describe('the CA certs we use to verify client certs'),
          'default_idp_id?': type('string').describe(
            'use this IDP when no explicit realm present in the incoming username/CN OR when no IDP is explicitly mapped to the incoming realm.',
          ),
          'idps?': type(
            type({
              'id?': 'string',
              'realm?': type('string[]').describe(
                'which realm should trigger this IDP.\nwe extract user realm from\n1. Username-AVP (`mist.com` from john@mist.com)\n2. Cert CN ',
              ),
            }),
          ).array(),
          'server_cert?': type({ 'cert?': 'string', 'key?': 'string' }).describe(
            'radius server cert to be presented in EAP TLS',
          ),
        }),
        'modified_time?': 'number',
        'msp_id?': 'string.uuid',
        'mxedge_mgmt?': MxedgeMgmtSchema,
        'password_policy?': type({
          'enabled?': type('boolean').describe('whether the policy is enabled'),
          'freshness?': type('number.integer').describe(
            'days, required if password policy is enabled',
          ),
          'min_length?': type('number.integer').describe('required password length'),
          'requires_special_char?': type('boolean').describe(
            'whether to require special character',
          ),
          'requires_two_factor_auth?': type('boolean').describe(
            'whether to require two-factor auth',
          ),
        }).describe('password policy'),
        'pcap?': type({
          'bucket?': 'string',
          'max_pkt_len?': type('number.integer <= 128').describe(
            'max_len of non-management packets to capture',
          ),
        }),
        'pcap_bucket_verified?': 'boolean',
        'remote_syslog?': RemoteSyslogSchema,
        'security?': type({
          'disable_local_ssh?': type('boolean').describe(
            'whether to disable local SSH (by default, local SSH is enabled with allow_mist in Org is enabled',
          ),
          'fips_zeroize_password?': type('string').describe(
            'password required to zeroize devices (FIPS) on site level',
          ),
          'limit_ssh_access?': type('boolean').describe(
            'whether to allow certain SSH keys to SSH into the AP (see Site:Setting)',
          ),
        }),
        'simple_alert?': SimpleAlertSchema,
        'site_id?': 'string.uuid',
        'switch_mgmt?': type({
          'ap_affinity_threshold?': type('number.integer').describe(
            'If the field is set in both site/setting and org/setting, the value from site/setting will be used.',
          ),
        }),
        'tags?': type('string[]').describe('list of tags'),
        'ui_idle_timeout?': type('number.integer >= 0 & number.integer <= 480').describe(
          'automatically logout the user when UI session is inactive. `0` means disabled',
        ),
        'vpn_options?': type({ 'as_base?': 'number.integer >= 1 & number.integer <= 4294967295' }),
      }),
    )
    .output(OrgSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSettingBlacklist: t.procedure
    .input(type({ org_id: 'string.uuid', macs: 'string[]' }))
    .output(type({ 'macs?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSettingBlacklist: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSettingCradlepointSetup: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'cp_api_id?': 'string',
        'cp_api_key?': 'string',
        'ecm_api_id?': 'string',
        'ecm_api_key?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSettingCradlepointSync: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSettingJuniperLinkAccounts: t.procedure
    .input(type({ org_id: 'string.uuid', 'password?': 'string', 'username?': 'string' }))
    .output(type({ 'account?': type({ 'linked_by?': 'string', 'name?': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSettingJuniperLinkedAccount: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        account_name: 'string',
        'linked_by?': type('string').describe('required only if there are duplicate account_names'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSettingPcapBucketSetup: t.procedure
    .input(type({ org_id: 'string.uuid', bucket: 'string' }))
    .output(type({ 'bucket?': 'string', 'detail?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSettingPcapBucketVerify: t.procedure
    .input(type({ org_id: 'string.uuid', bucket: 'string', verify_token: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSettingZscalerSetup: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'cloud_name?': 'string',
        'partner_key?': 'string',
        'password?': 'string',
        'username?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSettingAppNameLink: t.procedure
    .input(type({ org_id: 'string.uuid', app_name: 'string', 'forward?': 'string' }))
    .output(OauthAppStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSettingAppNameLink: t.procedure
    .input(type({ org_id: 'string.uuid', app_name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSettingAppNameLinkAccounts: t.procedure
    .input(type({ org_id: 'string.uuid', app_name: 'string', 'forward?': 'string' }))
    .output(OauthAppStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSettingAppNameLinkAccounts: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        app_name: 'string',
        account_id: type('string').describe('Linked app(zoom/teams) account id'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSitegroups: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(
      type(type(SitegroupSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSitegroups: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'created_time?': 'number',
        'id?': 'string.uuid',
        'modified_time?': 'number',
        name: 'string',
        'site_ids?': 'string.uuid[]',
      }),
    )
    .output(SitegroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSitegroupsSitegroupId: t.procedure
    .input(type({ org_id: 'string.uuid', sitegroup_id: 'string.uuid' }))
    .output(SitegroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdSitegroupsSitegroupId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        sitegroup_id: 'string.uuid',
        id: 'string.uuid',
        name: 'string',
      }),
    )
    .output(SitegroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSitegroupsSitegroupId: t.procedure
    .input(type({ org_id: 'string.uuid', sitegroup_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSites: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'limit?': 'number.integer >= 0',
        'page?': 'number.integer >= 1',
      }),
    )
    .output(type(SiteSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSites: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        '?': type('string.uuid').describe('Site Template ID'),
        'address?': type('string').describe('full address of the site'),
        'alarmtemplate_id?': type('string.uuid | null').describe(
          'Alarm Template ID, this takes precedence over the Org-level alarmtemplate_id',
        ),
        'aptemplate_id?': type('string').describe('AP Template ID, used by APs'),
        'country_code?': type('string').describe(
          'country code for the site (for AP config generation), in two-character',
        ),
        'created_time?': 'number',
        'gatewaytemplate_id?': type('string.uuid | null').describe(
          'Gateway Template ID, used by gateways',
        ),
        'id?': 'string.uuid',
        'latlng?': type({
          'lat?': type('number').describe('latitude'),
          'lng?': type('number').describe('longitude'),
        }).describe('site location'),
        'modified_time?': 'number',
        name: 'string',
        'networktemplate_id?': type('string.uuid | null').describe(
          'Network Template ID, this takes precedence over Site Settings',
        ),
        'notes?': type('string').describe('optional, any notes about the site'),
        'rftemplate_id?': type('string.uuid | null').describe(
          'RF Template ID, this takes precedence over Site Settings',
        ),
        'secpolicy_id?': type('string.uuid | null').describe('SecPolicy ID'),
        'sitegroup_ids?': type('string.uuid[]').describe('sitegroups this site belongs to'),
        'timezone?': type('string').describe('Timezone the site is at'),
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSitesCount: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'distinct?':
          "'analytic_enabled' | 'app_waking' | 'asset_enabled' | 'auto_upgrade_enabled' | 'auto_upgrade_version' | 'country_code' | 'honeypot_enabled' | 'id' | 'locate_unconnected' | 'mesh_enabled' | 'name' | 'rogue_enabled' | 'remote_syslog_enabled' | 'rtsa_enabled' | 'vna_enabled' | 'wifi_enabled'",
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSitesSearch: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'analytic_enabled?': 'boolean',
        'app_waking?': 'boolean',
        'asset_enabled?': 'boolean',
        'auto_upgrade_enabled?': 'boolean',
        'auto_upgrade_version?': 'string',
        'country_code?': 'string',
        'honeypot_enabled?': 'boolean',
        'id?': 'string',
        'locate_unconnected?': 'boolean',
        'mesh_enabled?': 'boolean',
        'name?': 'string',
        'rogue_enabled?': 'boolean',
        'remote_syslog_enabled?': 'boolean',
        'rtsa_enabled?': 'boolean',
        'vna_enabled?': 'boolean',
        'wifi_enabled?': 'boolean',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(
          type(
            type({
              auto_upgrade_enabled: 'boolean',
              auto_upgrade_version: 'string',
              country_code: 'string | null',
              honeypot_enabled: 'boolean',
              id: 'string.uuid',
              name: 'string',
              org_id: 'string.uuid',
              site_id: 'string.uuid',
              timestamp: 'number',
              timezone: 'string',
              vna_enabled: 'boolean',
              wifi_enabled: 'boolean',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSitesSiteNameMapsImport: t.procedure
    .input(type({ org_id: 'string.uuid', site_name: 'string' }))
    .output(
      type({
        aps: type(
          type(
            type({
              action:
                "'placed' | 'assigned-placed' | 'named-placed' | 'assigned-named-placed' | 'ignored'",
              floorplan_id: 'string.uuid',
              'height?': 'number',
              mac: 'string',
              map_id: 'string.uuid',
              orientation: 'number',
              'reason?': 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        floorplans: type(
          type(
            type({
              action: 'string',
              id: 'string.uuid',
              map_id: 'string.uuid',
              name: 'string',
              'reason?': 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'for_site?': 'boolean',
        site_id: 'string.uuid',
        summary: type({
          num_ap_assigned: 'number.integer',
          num_inv_assigned: 'number.integer',
          num_map_assigned: 'number.integer',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSitetemplates: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(SitetemplateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSitetemplates: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'auto_upgrade?': type({
          'day_of_week?': 'string',
          'enabled?': 'boolean',
          'time_of_day?': 'string',
          'version?': 'string',
        }),
        'name?': 'string',
        'vars?': type({ 'SSID_STR?': 'string', 'VLAN_ID?': 'string' }),
      }),
    )
    .output(SitetemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSitetemplatesSitetemplateId: t.procedure
    .input(type({ org_id: 'string.uuid', sitetemplate_id: 'string.uuid' }))
    .output(SitetemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdSitetemplatesSitetemplateId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        sitetemplate_id: 'string.uuid',
        'auto_upgrade?': type({
          'day_of_week?': 'string',
          'enabled?': 'boolean',
          'time_of_day?': 'string',
          'version?': 'string',
        }),
        'name?': 'string',
        'vars?': type({ 'SSID_STR?': 'string', 'VLAN_ID?': 'string' }),
      }),
    )
    .output(SitetemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSitetemplatesSitetemplateId: t.procedure
    .input(type({ org_id: 'string.uuid', sitetemplate_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSsoroles: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(SsoroleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSsoroles: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'modified_time?': 'number',
        'msp_id?': 'string.uuid',
        name: 'string',
        privileges: type(type(PrivilegesSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'site_id?': 'string.uuid',
      }),
    )
    .output(SsoroleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSsorolesSsoroleId: t.procedure
    .input(type({ org_id: 'string.uuid', ssorole_id: 'string.uuid' }))
    .output(SsoroleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdSsorolesSsoroleId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        ssorole_id: 'string.uuid',
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'modified_time?': 'number',
        'msp_id?': 'string.uuid',
        name: 'string',
        privileges: type(type(PrivilegesSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'site_id?': 'string.uuid',
      }),
    )
    .output(SsoroleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSsorolesSsoroleId: t.procedure
    .input(type({ org_id: 'string.uuid', ssorole_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSsos: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(SsoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSsos: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'created_time?': 'number',
        'custom_logout_url?': type('string').describe(
          'optional, a URL we will redirect the user after user logout from Mist (for some IdP which supports a custom logout URL that is different from SP-initiated SLO process)',
        ),
        'default_role?': type('string').describe(
          'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
        ),
        'domain?': 'string',
        'id?': 'string.uuid',
        'idp_cert?': type('string').describe(
          'if `idp_type`==`saml`. IDP Cert (used to verify the signed response)',
        ),
        'idp_sign_algo?': type('string').describe(
          'if `idp_type`==`saml`. Signing algorithm for SAML Assertion',
        ),
        'idp_sso_url?': type('string').describe('IDP Single-Sign-On URL'),
        'idp_type?': "'saml' | 'ldap' | 'oauth'",
        'ignore_unmatched_roles?': type('boolean').describe(
          'ignore any unmatched roles provided in assertion. By default, an assertion is treated as invalid for any unmatched role',
        ),
        'issuer?': type('string').describe('if `idp_type`==`saml`. IDP issuer URL'),
        'ldap_base_dn?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_bind_dn?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_bind_password?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_certs?': type('string[]').describe('if `idp_type`==`ldap`'),
        'ldap_client_cert?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_client_key?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_group_attr?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_group_dn?': type('string').describe('if `ldap_type`==`custom`'),
        'ldap_group_filter?': type('string').describe('if `ldap_type`==`custom`'),
        'ldap_server_hosts?': type('string[]').describe('if `idp_type`==`ldap`'),
        'ldap_type?': type("'ad' | 'okta' | 'custom'").describe('if `idp_type`==`ldap`'),
        'ldap_user_filter?': type('string').describe(
          '* if `ldap_type`==`ad`: "(CN=%s)"\n* if `ldap_type`==`okta`: "(uid=%s)"\n* if `ldap_type`==`custom`',
        ),
        'modified_time?': 'number',
        'msp_id?': 'string.uuid',
        name: type('string').describe('name'),
        'nameid_format?': type("'email' | 'unspecified'").describe('if `idp_type`==`saml`'),
        'oauth_cc_client_id?': type('string').describe(
          'if `oauth_type`==`okta`, Client Credentials',
        ),
        'oauth_cc_client_secret?': type('string').describe(
          'if `oauth_type`==`okta`, oauth_cc_client_secret is RSA private key, of the form "-----BEGIN RSA PRIVATE KEY--...."',
        ),
        'oauth_discovery_url?': type('string').describe('if `idp_type`==`oauth`'),
        'oauth_ropc_client_id?': type('string').describe(
          'ropc = Resource Owner Password Credentials',
        ),
        'oauth_ropc_secret?': type('string').describe(
          'oauth_ropc_client_secret can be empty if oauth_type is azure',
        ),
        'oauth_tenant_id?': type('string').describe('if `oauth_type`==`okta`, oauth_tenant_id'),
        'oauth_type?': "'azure' | 'okta'",
        'role_attr_extraction?': type('string').describe(
          'optional, custom role attribute parsing scheme\n\nSupported Role Parsing Schemes\n<table><tr><th>Name</th><th>Scheme</th></tr><tr><td>cn</td><td><ul><li>The expected role attribute format in SAML Assertion is “CN=cn,OU=ou1,OU=ou2,…”</li><li>CN (the key) is case insensitive and exactly 1 CN is expected (or the entire entry will be ignored)</li><li>E.g. if role attribute is “CN=cn,OU=ou1,OU=ou2” then parsed role value is “cn”</li></ul></td></tr></table>',
        ),
        'role_attr_from?': type('string').describe(
          ' name of the attribute in SAML Assertion to extract role from',
        ),
        'site_id?': 'string.uuid',
        'type?': 'string',
      }),
    )
    .output(SsoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSsosSsoId: t.procedure
    .input(type({ org_id: 'string.uuid', sso_id: 'string.uuid' }))
    .output(SsoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdSsosSsoId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        sso_id: 'string.uuid',
        'created_time?': 'number',
        'custom_logout_url?': type('string').describe(
          'optional, a URL we will redirect the user after user logout from Mist (for some IdP which supports a custom logout URL that is different from SP-initiated SLO process)',
        ),
        'default_role?': type('string').describe(
          'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
        ),
        'domain?': 'string',
        'id?': 'string.uuid',
        'idp_cert?': type('string').describe(
          'if `idp_type`==`saml`. IDP Cert (used to verify the signed response)',
        ),
        'idp_sign_algo?': type('string').describe(
          'if `idp_type`==`saml`. Signing algorithm for SAML Assertion',
        ),
        'idp_sso_url?': type('string').describe('IDP Single-Sign-On URL'),
        'idp_type?': "'saml' | 'ldap' | 'oauth'",
        'ignore_unmatched_roles?': type('boolean').describe(
          'ignore any unmatched roles provided in assertion. By default, an assertion is treated as invalid for any unmatched role',
        ),
        'issuer?': type('string').describe('if `idp_type`==`saml`. IDP issuer URL'),
        'ldap_base_dn?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_bind_dn?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_bind_password?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_certs?': type('string[]').describe('if `idp_type`==`ldap`'),
        'ldap_client_cert?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_client_key?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_group_attr?': type('string').describe('if `idp_type`==`ldap`'),
        'ldap_group_dn?': type('string').describe('if `ldap_type`==`custom`'),
        'ldap_group_filter?': type('string').describe('if `ldap_type`==`custom`'),
        'ldap_server_hosts?': type('string[]').describe('if `idp_type`==`ldap`'),
        'ldap_type?': type("'ad' | 'okta' | 'custom'").describe('if `idp_type`==`ldap`'),
        'ldap_user_filter?': type('string').describe(
          '* if `ldap_type`==`ad`: "(CN=%s)"\n* if `ldap_type`==`okta`: "(uid=%s)"\n* if `ldap_type`==`custom`',
        ),
        'modified_time?': 'number',
        'msp_id?': 'string.uuid',
        name: type('string').describe('name'),
        'nameid_format?': type("'email' | 'unspecified'").describe('if `idp_type`==`saml`'),
        'oauth_cc_client_id?': type('string').describe(
          'if `oauth_type`==`okta`, Client Credentials',
        ),
        'oauth_cc_client_secret?': type('string').describe(
          'if `oauth_type`==`okta`, oauth_cc_client_secret is RSA private key, of the form "-----BEGIN RSA PRIVATE KEY--...."',
        ),
        'oauth_discovery_url?': type('string').describe('if `idp_type`==`oauth`'),
        'oauth_ropc_client_id?': type('string').describe(
          'ropc = Resource Owner Password Credentials',
        ),
        'oauth_ropc_secret?': type('string').describe(
          'oauth_ropc_client_secret can be empty if oauth_type is azure',
        ),
        'oauth_tenant_id?': type('string').describe('if `oauth_type`==`okta`, oauth_tenant_id'),
        'oauth_type?': "'azure' | 'okta'",
        'role_attr_extraction?': type('string').describe(
          'optional, custom role attribute parsing scheme\n\nSupported Role Parsing Schemes\n<table><tr><th>Name</th><th>Scheme</th></tr><tr><td>cn</td><td><ul><li>The expected role attribute format in SAML Assertion is “CN=cn,OU=ou1,OU=ou2,…”</li><li>CN (the key) is case insensitive and exactly 1 CN is expected (or the entire entry will be ignored)</li><li>E.g. if role attribute is “CN=cn,OU=ou1,OU=ou2” then parsed role value is “cn”</li></ul></td></tr></table>',
        ),
        'role_attr_from?': type('string').describe(
          ' name of the attribute in SAML Assertion to extract role from',
        ),
        'site_id?': 'string.uuid',
        'type?': 'string',
      }),
    )
    .output(SsoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSsosSsoId: t.procedure
    .input(type({ org_id: 'string.uuid', sso_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSsosSsoIdFailures: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        sso_id: 'string.uuid',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        results: type(
          type(
            type({ detail: 'string', saml_assertion_xml: 'string', timestamp: 'number' }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSsosSsoIdMetadata: t.procedure
    .input(type({ org_id: 'string.uuid', sso_id: 'string.uuid' }))
    .output(
      type({
        acs_url: 'string',
        entity_id: 'string',
        logout_url: 'string',
        metadata_xml: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSsosSsoIdMetadataXml: t.procedure
    .input(type({ org_id: 'string.uuid', sso_id: 'string.uuid' }))
    .output(type('File').describe('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSsrUpgrade: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(SsrUpgradeResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSsrUpgrade: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'channel?': type("'stable' | 'beta' | 'alpha'").describe('upgrade channel to follow'),
        device_ids: type('string.uuid[]').describe('list of 128T device IDs to upgrade'),
        'reboot_at?': type('number.integer').describe(
          'reboot start time in epoch seconds, default is start_time, -1 disables reboot',
        ),
        'start_time?': type('number.integer').describe(
          '128T firmware download start time in epoch seconds, default is now, -1 disables download',
        ),
        'strategy?': type("'big_bang' | 'serial'").describe(
          '* `big_bang`: upgrade all at once\n* `serial`: one at a time',
        ),
        'version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('128T firmware version to upgrade (e.g. 5.3.0-93)'),
      }),
    )
    .output(SsrUpgradeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSsrUpgradeUpgradeIdCancel: t.procedure
    .input(type({ org_id: 'string.uuid', upgrade_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSsrVersions: t.procedure
    .input(type({ org_id: 'string.uuid', 'channel?': 'string' }))
    .output(
      type(
        type(
          type({
            _version: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'default?': 'boolean',
            package: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            version: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStats: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(StatsOrgSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsAssets: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(type(StatsAssetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsAssetsCount: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'distinct?':
          "'site_id' | 'mac' | 'map_id' | 'ibeacon_uuid' | 'ibeacon_major' | 'ibeacon_minor'",
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsAssetsSearch: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'site_id?': 'string.uuid',
        'mac?': 'string',
        'device_name?': 'string',
        'name?': 'string',
        'map_id?': 'string.uuid',
        'ibeacon_uuid?': 'string.uuid',
        'ibeacon_major?': 'string',
        'ibeacon_minor?': 'string',
        'eddystone_uid_namespace?': 'string',
        'eddystone_uid_instance?': 'string',
        'eddystone_url?': 'string',
        'ap_mac?': 'string',
        'beam?': 'number.integer',
        'rssi?': 'number.integer',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(type(StatsAssetSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsBgpPeersCount: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(
      type({
        'distinct?': 'string',
        'end?': 'number',
        'limit?': 'number.integer',
        'results?': type(type({ 'count?': 'number.integer', 'mac?': 'string' })).array(),
        'start?': 'number',
        'total?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsBgpPeersSearch: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(
      type({
        'end?': 'number',
        'limit?': 'number.integer',
        'results?': type(StatsBgpSchema).array(),
        'start?': 'number',
        'total?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsDevices: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
        'type?': "'ap' | 'switch' | 'gateways' | 'all'",
        'status?': "'all' | 'connected' | 'disconnected'",
        'site_id?': 'string.uuid',
        'mac?': 'string',
        'evpntopo_id?': 'string.uuid',
        'evpn_unused?': 'string',
      }),
    )
    .output(
      type(
        type(type(StatsDeviceApSchema).or(StatsDeviceSwitchSchema)).or(StatsDeviceGatewaySchema),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsMxedges: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
        'for_site?': "'true' | 'false' | 'any'",
      }),
    )
    .output(type(StatsMxedgeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsMxedgesMxedgeId: t.procedure
    .input(type({ org_id: 'string.uuid', mxedge_id: 'string.uuid' }))
    .output(StatsMxedgeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsOtherdevicesDeviceMac: t.procedure
    .input(type({ org_id: 'string.uuid', device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
    .output(StatsDeviceOtherSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsPortsSearch: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'full_duplex?': 'boolean',
        'mac?': 'string',
        'neighbor_mac?': 'string',
        'neighbor_port_desc?': 'string',
        'neighbor_system_name?': 'string',
        'poe_disabled?': 'boolean',
        'poe_mode?': 'string',
        'poe_on?': 'boolean',
        'port_id?': 'string',
        'port_mac?': 'string',
        'power_draw?': 'number',
        'tx_pkts?': 'number.integer',
        'rx_pkts?': 'number.integer',
        'rx_bytes?': 'number.integer',
        'tx_bps?': 'number.integer',
        'rx_bps?': 'number.integer',
        'tx_errors?': 'number.integer',
        'rx_errors?': 'number.integer',
        'tx_mcast_pkts?': 'number.integer',
        'tx_bcast_pkts?': 'number.integer',
        'rx_mcast_pkts?': 'number.integer',
        'rx_bcast_pkts?': 'number.integer',
        'speed?': 'number.integer',
        'mac_limit?': 'number.integer',
        'mac_count?': 'number.integer',
        'up?': 'boolean',
        'stp_state?': "'forwarding' | 'blocking' | 'learning' | 'listening' | 'disabled'",
        'stp_role?': "'designated' | 'backup' | 'alternate' | 'root' | 'root-prevented'",
        'auth_state?': "'init' | 'authenticated' | 'authenticating' | 'held'",
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(StatsSwitchPortSchema).array(),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsSwitchPortsCount: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'distinct?':
          "'port_id' | 'port_mac' | 'full_duplex' | 'mac' | 'neighbor_mac' | 'neighbor_port_desc' | 'neighbor_system_name' | 'poe_disabled' | 'poe_mode' | 'poe_on' | 'speed' | 'up'",
        'full_duplex?': 'boolean',
        'mac?': 'string',
        'neighbor_mac?': 'string',
        'neighbor_port_desc?': 'string',
        'neighbor_system_name?': 'string',
        'poe_disabled?': 'boolean',
        'poe_mode?': 'string',
        'poe_on?': 'boolean',
        'port_id?': 'string',
        'port_mac?': 'string',
        'power_draw?': 'number',
        'tx_pkts?': 'number.integer',
        'rx_pkts?': 'number.integer',
        'rx_bytes?': 'number.integer',
        'tx_bps?': 'number.integer',
        'rx_bps?': 'number.integer',
        'tx_mcast_pkts?': 'number.integer',
        'tx_bcast_pkts?': 'number.integer',
        'rx_mcast_pkts?': 'number.integer',
        'rx_bcast_pkts?': 'number.integer',
        'speed?': 'number.integer',
        'stp_state?': "'forwarding' | 'blocking' | 'learning' | 'listening' | 'disabled'",
        'stp_role?': "'designated' | 'backup' | 'alternate' | 'root' | 'root-prevented'",
        'auth_state?': "'init' | 'authenticated' | 'authenticating' | 'held'",
        'up?': 'boolean',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(type(type({ count: 'number.integer', mac: 'string' })).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsTunnelsCount: t.procedure
    .input(
      type({ org_id: 'string.uuid', 'distinct?': "'auth_algo'", 'type?': "'wxtunnel' | 'wan'" }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsTunnelsSearch: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'mxcluster_id?': 'string',
        'site_id?': 'string',
        'wxtunnel_id?': 'string',
        'ap?': 'string',
        'mac?': 'string',
        'node?': 'string',
        'peer_ip?': 'string',
        'peer_host?': 'string',
        'ip?': 'string',
        'tunnel_name?': 'string',
        'protocol?': 'string',
        'auth_algo?': 'string',
        'encrypt_algo?': 'string',
        'ike_version?': 'string',
        'up?': 'string',
        'type?': "'wxtunnel' | 'wan'",
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(type(StatsMxtunnelSchema).or(StatsWantunnelSchema)).array(),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsVpnPeersCount: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'distinct?': 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsVpnPeersSearch: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
        'limit?': 'number.integer >= 0',
      }),
    )
    .output(
      type({
        end: 'number',
        limit: 'number.integer',
        'next?': 'string',
        results: type(
          type(
            type({
              'is_active?': type('boolean').describe(
                'Redundancy status of the associated interface',
              ),
              'last_seen?': 'number',
              'latency?': 'number',
              'mac?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .describe('router mac address'),
              'mos?': 'number',
              'mtu?': 'number.integer',
              'org_id?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'peer_mac?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .describe('peer router mac address'),
              'peer_port_id?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .describe('peer router device interface'),
              'peer_router_name?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'peer_site_id?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'port_id?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .describe('router device interface'),
              'router_name?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'site_id?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'type?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .describe('`ipsec`for SRX, `svr` for 128T'),
              'up?': 'boolean',
              'uptime?': 'number.integer',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSubscriptions: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSubscriptions: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdTemplates: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(TemplateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdTemplates: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'applies?': type({
          'org_id?': type('string.uuid').describe(
            'org id, should be the same as the org, this shadows sitegroup_ids and site_ids',
          ),
          'site_ids?': type('string.uuid[]').describe('list of site ids'),
          'sitegroup_ids?': type('string.uuid[]').describe('list of sitegroup ids'),
        }).describe(
          'where this template should be applied to, can be org_id, site_ids, sitegroup_ids',
        ),
        'created_time?': 'number',
        'deviceprofile_ids?': type('string.uuid[]').describe('list of Device Profile ids'),
        'exceptions?': type({
          'site_ids?': type('string.uuid[]').describe('list of site ids'),
          'sitegroup_ids?': type('string.uuid[]').describe('list of sitegroup ids'),
        }).describe('where this template should not be applied to (takes precedence)'),
        'filter_by_deviceprofile?': type('boolean').describe(
          'whether to further filter by Device Profile',
        ),
        'id?': 'string.uuid',
        'modified_time?': 'number',
        name: 'string',
      }),
    )
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdTemplatesTemplateId: t.procedure
    .input(type({ org_id: 'string.uuid', template_id: 'string.uuid' }))
    .output(TemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdTemplatesTemplateId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        template_id: 'string.uuid',
        'applies?': type({
          'org_id?': type('string.uuid').describe(
            'org id, should be the same as the org, this shadows sitegroup_ids and site_ids',
          ),
          'site_ids?': type('string.uuid[]').describe('list of site ids'),
          'sitegroup_ids?': type('string.uuid[]').describe('list of sitegroup ids'),
        }).describe(
          'where this template should be applied to, can be org_id, site_ids, sitegroup_ids',
        ),
        'created_time?': 'number',
        'deviceprofile_ids?': type('string.uuid[]').describe('list of Device Profile ids'),
        'exceptions?': type({
          'site_ids?': type('string.uuid[]').describe('list of site ids'),
          'sitegroup_ids?': type('string.uuid[]').describe('list of sitegroup ids'),
        }).describe('where this template should not be applied to (takes precedence)'),
        'filter_by_deviceprofile?': type('boolean').describe(
          'whether to further filter by Device Profile',
        ),
        'id?': 'string.uuid',
        'modified_time?': 'number',
        name: 'string',
      }),
    )
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdTemplatesTemplateId: t.procedure
    .input(type({ org_id: 'string.uuid', template_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdTemplatesTemplateIdClone: t.procedure
    .input(type({ org_id: 'string.uuid', template_id: 'string.uuid', 'name?': 'string' }))
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdTickets: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(type(TicketSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdTickets: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'case_number?': 'string',
        'comments?': type(
          type({
            'attachments?': type(
              type({
                'content_type?': 'string',
                'content_url?': 'string',
                'size?': 'number.integer',
              }),
            ).array(),
            author: 'string',
            comment: 'string',
            created_at: 'number.integer',
          }),
        ).array(),
        'created_at?': 'number.integer',
        'id?': 'string.uuid',
        'requester?': 'string',
        'requester_email?': type('string.email').describe('email of the requester'),
        'status?': type("'open' | 'pending' | 'solved' | 'closed'").describe(
          'Status open: ticket is open, Mist is working on it \n* pending: ticket is open and Requester attention is needed (e.g. Mist is asking for some more information) \n* solved: ticket is marked as solved / considered by Mist (requester can update it, causing it to re-open; or rate it) \n* closed: ticket is archived and cannot be changed',
        ),
        subject: 'string',
        type: type('string').describe('question (default) / bug / critical'),
        'updated_at?': 'number.integer',
      }),
    )
    .output(TicketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdTicketsCount: t.procedure
    .input(type({ org_id: 'string.uuid', 'distinct?': "'status' | 'type'" }))
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdTicketsTicketId: t.procedure
    .input(type({ org_id: 'string.uuid', ticket_id: 'string.uuid' }))
    .output(TicketSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdTicketsTicketId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        ticket_id: 'string.uuid',
        'case_number?': 'string',
        'comments?': type(
          type({
            'attachments?': type(
              type({
                'content_type?': 'string',
                'content_url?': 'string',
                'size?': 'number.integer',
              }),
            ).array(),
            author: 'string',
            comment: 'string',
            created_at: 'number.integer',
          }),
        ).array(),
        'created_at?': 'number.integer',
        'id?': 'string.uuid',
        'requester?': 'string',
        'requester_email?': type('string.email').describe('email of the requester'),
        'status?': type("'open' | 'pending' | 'solved' | 'closed'").describe(
          'Status open: ticket is open, Mist is working on it \n* pending: ticket is open and Requester attention is needed (e.g. Mist is asking for some more information) \n* solved: ticket is marked as solved / considered by Mist (requester can update it, causing it to re-open; or rate it) \n* closed: ticket is archived and cannot be changed',
        ),
        subject: 'string',
        type: type('string').describe('question (default) / bug / critical'),
        'updated_at?': 'number.integer',
      }),
    )
    .output(TicketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdTicketsTicketIdComments: t.procedure
    .input(type({ org_id: 'string.uuid', ticket_id: 'string.uuid', 'comment?': 'string' }))
    .output(TicketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdTroubleshoot: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'mac?': 'string',
        'site_id?': 'string.uuid',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'type?': "'wireless' | 'wired' | 'wan'",
      }),
    )
    .output(
      type({
        'end?': 'number.integer',
        'results?': type(
          type({
            'category?': 'string',
            'reason?': 'string',
            'recommendation?': 'string',
            'text?': 'string',
          }),
        ).array(),
        'start?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdVpns: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(VpnSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdVpns: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'created_time?': 'number.integer',
        'id?': 'string.uuid',
        'modified_time?': 'number.integer',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        paths: type({
          '[string]': type({
            'bfd_profile?': "'broadband' | 'lte'",
            'ip?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .describe('if different from the wan port'),
          }),
        }),
      }),
    )
    .output(VpnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdVpnsVpnId: t.procedure
    .input(type({ org_id: 'string.uuid', vpn_id: 'string.uuid' }))
    .output(VpnSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdVpnsVpnId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        vpn_id: 'string.uuid',
        'created_time?': 'number.integer',
        'id?': 'string.uuid',
        'modified_time?': 'number.integer',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        paths: type({
          '[string]': type({
            'bfd_profile?': "'broadband' | 'lte'",
            'ip?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .describe('if different from the wan port'),
          }),
        }),
      }),
    )
    .output(VpnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdVpnsVpnId: t.procedure
    .input(type({ org_id: 'string.uuid', vpn_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWebhooks: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(WebhookSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdWebhooks: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'created_time?': 'number',
        'enabled?': type('boolean').describe('whether webhook is enabled'),
        'for_site?': 'boolean',
        'headers?': type(type({}))
          .or('null')
          .describe(
            'custom headers : the headers name and value must be string, total bytes of headers name and value must be less than 1000',
          ),
        'id?': 'string.uuid',
        'modified_time?': 'number',
        'name?': type('string | null').describe('name of the webhook'),
        'secret?': type('string | null').describe(
          'only if `type`=`http-post`\nwhen `secret` is provided, two HTTP headers will be added:\n  * X-Mist-Signature-v2: HMAC_SHA256(secret, body)\n  * X-Mist-Signature: HMAC_SHA1(secret, body)',
        ),
        'site_id?': 'string.uuid',
        'splunk_token?': type('string | null').describe(
          'splunk token (If splunk_token is not defined for a type Splunk webhook, it will not send, regardless if the webhook receiver is configured to accept it.)',
        ),
        'topics?': type(
          type.enumerated(
            'alarms',
            'asset-raw',
            'asset-raw-rssi',
            'audits',
            'client-join',
            'client-sessions',
            'device-events',
            'device-updowns',
            'discovered-raw-rssi',
            'location',
            'mxedge-events',
            'nac-sessions',
            'occupancy-alerts',
            'rssizone',
            'sdkclient-scan-data',
            'vbeacon',
            'wifi-conn-raw',
            'wifi-unconn-raw',
            'zone',
          ),
        )
          .array()
          .describe(
            'N.B. For org webhooks, only device-events/alarms/audits/client-join/client-sessions/nac-sessions topics are supported.',
          ),
        'type?': type("'http-post' | 'splunk' | null").describe(
          'http-post (default) / splunk / google-pubsub / aws-sns',
        ),
        'url?': 'string | null',
        'verify_cert?': type('boolean').describe(
          'when url uses HTTPS, whether to verify the certificate',
        ),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWebhooksWebhookId: t.procedure
    .input(type({ org_id: 'string.uuid', webhook_id: 'string.uuid' }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdWebhooksWebhookId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        webhook_id: 'string.uuid',
        'created_time?': 'number',
        'enabled?': type('boolean').describe('whether webhook is enabled'),
        'for_site?': 'boolean',
        'headers?': type(type({}))
          .or('null')
          .describe(
            'custom headers : the headers name and value must be string, total bytes of headers name and value must be less than 1000',
          ),
        'id?': 'string.uuid',
        'modified_time?': 'number',
        'name?': type('string | null').describe('name of the webhook'),
        'secret?': type('string | null').describe(
          'only if `type`=`http-post`\nwhen `secret` is provided, two HTTP headers will be added:\n  * X-Mist-Signature-v2: HMAC_SHA256(secret, body)\n  * X-Mist-Signature: HMAC_SHA1(secret, body)',
        ),
        'site_id?': 'string.uuid',
        'splunk_token?': type('string | null').describe(
          'splunk token (If splunk_token is not defined for a type Splunk webhook, it will not send, regardless if the webhook receiver is configured to accept it.)',
        ),
        'topics?': type(
          type.enumerated(
            'alarms',
            'asset-raw',
            'asset-raw-rssi',
            'audits',
            'client-join',
            'client-sessions',
            'device-events',
            'device-updowns',
            'discovered-raw-rssi',
            'location',
            'mxedge-events',
            'nac-sessions',
            'occupancy-alerts',
            'rssizone',
            'sdkclient-scan-data',
            'vbeacon',
            'wifi-conn-raw',
            'wifi-unconn-raw',
            'zone',
          ),
        )
          .array()
          .describe(
            'N.B. For org webhooks, only device-events/alarms/audits/client-join/client-sessions/nac-sessions topics are supported.',
          ),
        'type?': type("'http-post' | 'splunk' | null").describe(
          'http-post (default) / splunk / google-pubsub / aws-sns',
        ),
        'url?': 'string | null',
        'verify_cert?': type('boolean').describe(
          'when url uses HTTPS, whether to verify the certificate',
        ),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdWebhooksWebhookId: t.procedure
    .input(type({ org_id: 'string.uuid', webhook_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWiredClientsCount: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'distinct?': "'port_id' | 'vlan' | 'mac' | 'device_mac' | 'site_id' | 'type'",
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWiredClientsSearch: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'site_id?': 'string',
        'device_mac?': 'string',
        'mac?': 'string',
        'port_id?': 'string',
        'vlan?': 'number.integer',
        'ip?': 'string',
        'manufacture?': 'string',
        'text?': 'string',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number',
        limit: 'number.integer',
        'next?': 'string',
        results: type(type(WiredClientResponseSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWlans: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(WlanSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdWlans: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'acct_interim_interval?': type('number.integer >= 0 & number.integer <= 65535').describe(
          'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
        ),
        'acct_servers?': type(AcctServerSchema)
          .array()
          .describe(
            'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
          ),
        'airwatch?': WlanAirwatchSchema,
        'allow_ipv6_ndp?': type('boolean').describe(
          'only applicable when limit_bcast==true, which allows or disallows ipv6 Neighbor Discovery packets to go through',
        ),
        'allow_mdns?': type('boolean').describe(
          'only applicable when limit_bcast==true, which allows mDNS / Bonjour packets to go through',
        ),
        'allow_ssdp?': type('boolean').describe(
          'only applicable when `limit_bcast`==`tru`e, which allows SSDP',
        ),
        'ap_ids?': type('string.uuid[] | null').describe('list of device ids'),
        'app_limit?': type({
          'apps?': type({}).describe(
            'map from app key to bandwidth in kbps. app key defined in Get Application List',
          ),
          'enabled?': 'boolean',
          'wxtag_ids?': type({}).describe(
            'map from wxtag_id of Hostname Wxlan Tags to bandwidth in kbps',
          ),
        }).describe('bandwidth limiting for apps (applies to up/down)'),
        'app_qos?': WlanAppQosSchema,
        'apply_to?': "'site' | 'wxtags' | 'aps' | null",
        'arp_filter?': type('boolean').describe('whether to enable smart arp filter'),
        'auth?': WlanAuthSchema,
        'auth_server_selection?': type("'ordered' | 'unordered' | null").describe(
          'When ordered, AP will prefer and go back to the first server if possible',
        ),
        'auth_servers?': type(AuthServerSchema)
          .array()
          .describe(
            'list of RADIUS authentication servers, at least one is needed if `auth type`==`eap`, order matters where the first one is treated as primary',
          ),
        'auth_servers_nas_id?': type('string | null').describe(
          'optional, up to 48 bytes, will be dynamically generated if not provided. used only for authentication servers',
        ),
        'auth_servers_nas_ip?': type('string | null').describe('optional, NAS-IP-ADDRESS to use'),
        'auth_servers_retries?': type('number.integer').describe('radius auth session retries'),
        'auth_servers_timeout?': type('number.integer').describe('radius auth session timeout'),
        'band?': type('string').describe(
          '`band` is deprecated and kept for backward compability. Use bands instead',
        ),
        'band_steer?': type('boolean').describe(
          'whether to enable band_steering, this works only when band==both',
        ),
        'band_steer_force_band5?': type('boolean').describe(
          'force dual-band capable client to connect to 5G',
        ),
        'bands?': type("'24' | '5' | '6'")
          .array()
          .describe('list of radios that the wlan should apply to'),
        'block_blacklist_clients?': type('boolean').describe(
          'whether to block the clients in the blacklist (up to first 256 macs)',
        ),
        'bonjour?': WlanBonjourSchema,
        'cisco_cwa?': WlanCiscoCwaSchema,
        'client_limit_down?': type('number.integer').describe('kbps'),
        'client_limit_down_enabled?': type('boolean').describe(
          'if downlink limiting per-client is enabled',
        ),
        'client_limit_up?': type('number.integer').describe('kbps'),
        'client_limit_up_enabled?': type('boolean').describe(
          'if uplink limiting per-client is enabled',
        ),
        'coa_servers?': type(type(CoaServerSchema).array())
          .or('null')
          .describe('list of COA (change of authorization) servers, optional'),
        'created_time?': 'number',
        'disable_11ax?': type('boolean').describe('some old WLAN drivers may not be compatible'),
        'disable_ht_vht_rates?': type('boolean').describe('to disable ht or vht rates'),
        'disable_uapsd?': type('boolean').describe('whether to disable U-APSD'),
        'disable_v1_roam_notify?': type('boolean').describe(
          'disable sending v2 roam notification messages',
        ),
        'disable_v2_roam_notify?': type('boolean').describe(
          'disable sending v2 roam notification messages',
        ),
        'disable_wmm?': type('boolean').describe('whether to disable WMM'),
        'dns_server_rewrite?': type(
          type({
            'enabled?': 'boolean',
            'radius_groups?': type({}).describe(
              'map between radius_group and the desired DNS server (IPv4 only)',
            ),
          }),
        )
          .or('null')
          .describe(
            'for radius_group-based DNS server (rewrite DNS request depending on the Group RADIUS server returns)',
          ),
        'dtim?': 'number.integer',
        'dynamic_psk?': type(
          type({
            'default_psk?': type('string')
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
              .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
              .describe('default PSK to use if cloud WLC is not available, 8-63 characters'),
            'default_vlan_id?': 'number.integer | null',
            'enabled?': 'boolean',
            'source?': "'radius' | 'cloud_psks'",
            'vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null').array(),
          }),
        )
          .or('null')
          .describe(
            'for dynamic PSK where we get per-user PSK from Radius\ndynamic_psk allows PSK to be selected at runtime depending on context (wlan/site/user/...) thus following configurations are assumed (currently)\n- PSK will come from RADIUS server\n- AP sends client MAC as username ans password (i.e. `enable_mac_auth` is assumed)\n- AP sends BSSID:SSID as Caller-Station-ID\n- `auth_servers` is required\n- PSK will come from cloud WLC if source is cloud_psks\n- default_psk will be used if cloud WLC is not available\n- `multi_psk_only` and `psk` is ignored\n- `pairwise` can only be wpa2-ccmp (for now, wpa3 support on the roadmap)',
          ),
        'dynamic_vlan?': type(
          type({
            'default_vlan_id?': type(
              'number.integer >= 1 & number.integer <= 4094 | null',
            ).describe('vlan_id to use when there’s no match from RADIUS'),
            'enabled?': type('boolean').describe('whether to enable dynamic vlan'),
            'local_vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null')
              .array()
              .describe('vlan_ids to be locally bridged'),
            'type?': type("'standard' | 'airespace-interface-name' | null").describe(
              'standard (using Tunnel-Private-Group-ID, widely supported), airespace-interface-name (Airespace/Cisco)',
            ),
            'vlans?': type({ '[string]': 'string' }).describe(
              'map between vlan_id (as string) to airespace interface names (comma-separated) or null for stndard mapping',
            ),
          }),
        )
          .or('null')
          .describe('for 802.1x'),
        'enable_local_keycaching?': type('boolean').describe(
          'enable AP-AP keycaching via multicast',
        ),
        'enable_wireless_bridging?': type('boolean').describe(
          'whether to enable wireless bridging, which allows more broadcast packets to go through\n(allows forwarding of DHCP response to client not associated with the AP)',
        ),
        'enabled?': type('boolean').describe('if this wlan is enabled'),
        'for_site?': 'boolean',
        'hide_ssid?': type('boolean').describe('whether to hide SSID in beacon'),
        'hostname_ie?': type('boolean').describe(
          'include hostname inside IE in AP beacons / probe responses',
        ),
        'hotspot20?': WlanHotspot20Schema,
        'id?': 'string.uuid',
        'interface?': type(
          "'all' | 'eth0' | 'eth1' | 'eth2' | 'eth3' | 'wxtunnel' | 'mxtunnel' | 'site_mxedge'",
        ).describe('where this WLAN will be connected to'),
        'isolation?': type('boolean').describe('whether to allow clients to talk to each other'),
        'l2_isolation?': type('boolean').describe(
          'if isolation is enabled, whether to deny clients to talk to L2 on the LAN',
        ),
        'legacy_overds?': type('boolean').describe(
          'legacy devices requires the Over-DS (for Fast BSS Transition) bit set (while our chip doesn’t support it). Warning! Enabling this will cause problem for iOS devices.',
        ),
        'limit_bcast?': type('boolean').describe(
          'whether to limit broadcast packets going to wireless (i.e. only allow certain bcast packets to go through)',
        ),
        'limit_probe_response?': type('boolean').describe(
          'limit probe response base on some heuristic rules',
        ),
        'max_idletime?': type('number.integer >= 60 & number.integer <= 86400').describe(
          'max idle time in seconds',
        ),
        'mist_nac?': type({
          'enabled?': type('boolean').describe(
            'when enabled:\n* `auth_servers` is ignored\n* `acct_servers` is ignored\n* `auth_servers_*` are ignored\n* `coa_servers` is ignored\n* `radsec` is ignored',
          ),
        }),
        'modified_time?': 'number',
        'msp_id?': 'string.uuid',
        'mxtunnel?': type({}).describe(
          'when `interface`=`site_medge`, the definition of the Mist Tunnels (key is the name)',
        ),
        'mxtunnel_id?': type('string.uuid | null').describe(
          'when `interface`=`mxtunnel`, id of the Mist Tunnel',
        ),
        'mxtunnel_name?': type('string | null').describe(
          'when `interface`=`site_medge`, name of the mxtunnel that in mxtunnels under Site Setting',
        ),
        'no_static_dns?': type('boolean').describe(
          'whether to only allow client to use DNS that we’ve learned from DHCP response',
        ),
        'no_static_ip?': type('boolean').describe(
          'whether to only allow client that we’ve learned from DHCP exchange to talk',
        ),
        'portal?': WlanPortalSchema,
        'portal_allowed_hostnames?': type('string[]').describe(
          'list of hostnames without http(s):// (matched by substring)',
        ),
        'portal_allowed_subnets?': type('string[]').describe('list of CIDRs'),
        'portal_api_secret?': type('string | null').describe(
          'api secret (auto-generated) that can be used to sign guest authorization requests',
        ),
        'portal_denied_hostnames?': type('string[]').describe(
          'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
        ),
        'portal_image?': type('string.url | null').describe('Url of portal background image'),
        'portal_sso_url?': 'string | null',
        'portal_template_url?': type('string | null').describe(
          'N.B portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
        ),
        'qos?': type({
          'class?': "'background' | 'best_effort' | 'video' | 'voice'",
          'overwrite?': type('boolean').describe('whether to overwrite QoS'),
        }),
        'radsec?': RadsecSchema,
        'rateset?': type({ '5?': WlanDataratesSchema, '24?': WlanDataratesSchema }),
        'roam_mode?': "'none' | 'NONE' | 'OKC' | '11r' | null",
        'schedule?': type({
          'enabled?': 'boolean',
          'hours?': type({}).describe(
            'time ranges, the key is mon / tue / wed / thu / fri / sat / sun, the value is time range in “HH:MM-HH:MM” (24-hour format), the minimum resolution is 30 minute',
          ),
        }).describe('WLAN operating schedule, default is disabled'),
        'site_id?': 'string.uuid',
        'sle_excluded?': type('boolean').describe('whether to exclude this WLAN from SLE metrics'),
        ssid: type('string').describe('the name of the SSID'),
        'template_id?': 'string.uuid | null',
        'thumbnail?': type('string.url | null').describe(
          'Url of portal background image thumbnail',
        ),
        'use_eapol_v1?': type('boolean').describe(
          'if `auth.type`==’eap’ or ‘psk’, should only be set for legacy client, such as pre-2004, 802.11b devices',
        ),
        'vlan_enabled?': type('boolean').describe('if vlan tagging is enabled'),
        'vlan_id?': 'number.integer >= 1 & number.integer <= 4094 | null',
        'vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null')
          .array()
          .describe('list of VLAN ids'),
        'vlan_pooling?': type('boolean').describe(
          'vlan pooling allows AP to place client on different VLAN using a deterministic algorithm',
        ),
        'wlan_limit_down?': type('number.integer').describe('kbps'),
        'wlan_limit_down_enabled?': type('boolean').describe(
          'if downlink limiting for whole wlan is enabled',
        ),
        'wlan_limit_up?': type('number.integer').describe('kbps'),
        'wlan_limit_up_enabled?': type('boolean').describe(
          'if uplink limiting for whole wlan is enabled',
        ),
        'wxtag_ids?': type('string.uuid[] | null').describe('list of wxtag_ids'),
        'wxtunnel_id?': type('string | null').describe(
          'when `interface`=`wxtunnel`, id of the WXLAN Tunnel',
        ),
        'wxtunnel_remote_id?': type('string | null').describe(
          'when `interface`=`wxtunnel`, remote tunnel identifier',
        ),
      }),
    )
    .output(WlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWlansDerived: t.procedure
    .input(type({ org_id: 'string.uuid', 'resolve?': 'boolean' }))
    .output(WlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWlansWlanId: t.procedure
    .input(type({ org_id: 'string.uuid', wlan_id: 'string.uuid' }))
    .output(type(WlanSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdWlansWlanId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        wlan_id: 'string.uuid',
        'acct_interim_interval?': type('number.integer >= 0 & number.integer <= 65535').describe(
          'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
        ),
        'acct_servers?': type(AcctServerSchema)
          .array()
          .describe(
            'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
          ),
        'airwatch?': WlanAirwatchSchema,
        'allow_ipv6_ndp?': type('boolean').describe(
          'only applicable when limit_bcast==true, which allows or disallows ipv6 Neighbor Discovery packets to go through',
        ),
        'allow_mdns?': type('boolean').describe(
          'only applicable when limit_bcast==true, which allows mDNS / Bonjour packets to go through',
        ),
        'allow_ssdp?': type('boolean').describe(
          'only applicable when `limit_bcast`==`tru`e, which allows SSDP',
        ),
        'ap_ids?': type('string.uuid[] | null').describe('list of device ids'),
        'app_limit?': type({
          'apps?': type({}).describe(
            'map from app key to bandwidth in kbps. app key defined in Get Application List',
          ),
          'enabled?': 'boolean',
          'wxtag_ids?': type({}).describe(
            'map from wxtag_id of Hostname Wxlan Tags to bandwidth in kbps',
          ),
        }).describe('bandwidth limiting for apps (applies to up/down)'),
        'app_qos?': WlanAppQosSchema,
        'apply_to?': "'site' | 'wxtags' | 'aps' | null",
        'arp_filter?': type('boolean').describe('whether to enable smart arp filter'),
        'auth?': WlanAuthSchema,
        'auth_server_selection?': type("'ordered' | 'unordered' | null").describe(
          'When ordered, AP will prefer and go back to the first server if possible',
        ),
        'auth_servers?': type(AuthServerSchema)
          .array()
          .describe(
            'list of RADIUS authentication servers, at least one is needed if `auth type`==`eap`, order matters where the first one is treated as primary',
          ),
        'auth_servers_nas_id?': type('string | null').describe(
          'optional, up to 48 bytes, will be dynamically generated if not provided. used only for authentication servers',
        ),
        'auth_servers_nas_ip?': type('string | null').describe('optional, NAS-IP-ADDRESS to use'),
        'auth_servers_retries?': type('number.integer').describe('radius auth session retries'),
        'auth_servers_timeout?': type('number.integer').describe('radius auth session timeout'),
        'band?': type('string').describe(
          '`band` is deprecated and kept for backward compability. Use bands instead',
        ),
        'band_steer?': type('boolean').describe(
          'whether to enable band_steering, this works only when band==both',
        ),
        'band_steer_force_band5?': type('boolean').describe(
          'force dual-band capable client to connect to 5G',
        ),
        'bands?': type("'24' | '5' | '6'")
          .array()
          .describe('list of radios that the wlan should apply to'),
        'block_blacklist_clients?': type('boolean').describe(
          'whether to block the clients in the blacklist (up to first 256 macs)',
        ),
        'bonjour?': WlanBonjourSchema,
        'cisco_cwa?': WlanCiscoCwaSchema,
        'client_limit_down?': type('number.integer').describe('kbps'),
        'client_limit_down_enabled?': type('boolean').describe(
          'if downlink limiting per-client is enabled',
        ),
        'client_limit_up?': type('number.integer').describe('kbps'),
        'client_limit_up_enabled?': type('boolean').describe(
          'if uplink limiting per-client is enabled',
        ),
        'coa_servers?': type(type(CoaServerSchema).array())
          .or('null')
          .describe('list of COA (change of authorization) servers, optional'),
        'created_time?': 'number',
        'disable_11ax?': type('boolean').describe('some old WLAN drivers may not be compatible'),
        'disable_ht_vht_rates?': type('boolean').describe('to disable ht or vht rates'),
        'disable_uapsd?': type('boolean').describe('whether to disable U-APSD'),
        'disable_v1_roam_notify?': type('boolean').describe(
          'disable sending v2 roam notification messages',
        ),
        'disable_v2_roam_notify?': type('boolean').describe(
          'disable sending v2 roam notification messages',
        ),
        'disable_wmm?': type('boolean').describe('whether to disable WMM'),
        'dns_server_rewrite?': type(
          type({
            'enabled?': 'boolean',
            'radius_groups?': type({}).describe(
              'map between radius_group and the desired DNS server (IPv4 only)',
            ),
          }),
        )
          .or('null')
          .describe(
            'for radius_group-based DNS server (rewrite DNS request depending on the Group RADIUS server returns)',
          ),
        'dtim?': 'number.integer',
        'dynamic_psk?': type(
          type({
            'default_psk?': type('string')
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
              .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
              .describe('default PSK to use if cloud WLC is not available, 8-63 characters'),
            'default_vlan_id?': 'number.integer | null',
            'enabled?': 'boolean',
            'source?': "'radius' | 'cloud_psks'",
            'vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null').array(),
          }),
        )
          .or('null')
          .describe(
            'for dynamic PSK where we get per-user PSK from Radius\ndynamic_psk allows PSK to be selected at runtime depending on context (wlan/site/user/...) thus following configurations are assumed (currently)\n- PSK will come from RADIUS server\n- AP sends client MAC as username ans password (i.e. `enable_mac_auth` is assumed)\n- AP sends BSSID:SSID as Caller-Station-ID\n- `auth_servers` is required\n- PSK will come from cloud WLC if source is cloud_psks\n- default_psk will be used if cloud WLC is not available\n- `multi_psk_only` and `psk` is ignored\n- `pairwise` can only be wpa2-ccmp (for now, wpa3 support on the roadmap)',
          ),
        'dynamic_vlan?': type(
          type({
            'default_vlan_id?': type(
              'number.integer >= 1 & number.integer <= 4094 | null',
            ).describe('vlan_id to use when there’s no match from RADIUS'),
            'enabled?': type('boolean').describe('whether to enable dynamic vlan'),
            'local_vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null')
              .array()
              .describe('vlan_ids to be locally bridged'),
            'type?': type("'standard' | 'airespace-interface-name' | null").describe(
              'standard (using Tunnel-Private-Group-ID, widely supported), airespace-interface-name (Airespace/Cisco)',
            ),
            'vlans?': type({ '[string]': 'string' }).describe(
              'map between vlan_id (as string) to airespace interface names (comma-separated) or null for stndard mapping',
            ),
          }),
        )
          .or('null')
          .describe('for 802.1x'),
        'enable_local_keycaching?': type('boolean').describe(
          'enable AP-AP keycaching via multicast',
        ),
        'enable_wireless_bridging?': type('boolean').describe(
          'whether to enable wireless bridging, which allows more broadcast packets to go through\n(allows forwarding of DHCP response to client not associated with the AP)',
        ),
        'enabled?': type('boolean').describe('if this wlan is enabled'),
        'for_site?': 'boolean',
        'hide_ssid?': type('boolean').describe('whether to hide SSID in beacon'),
        'hostname_ie?': type('boolean').describe(
          'include hostname inside IE in AP beacons / probe responses',
        ),
        'hotspot20?': WlanHotspot20Schema,
        'id?': 'string.uuid',
        'interface?': type(
          "'all' | 'eth0' | 'eth1' | 'eth2' | 'eth3' | 'wxtunnel' | 'mxtunnel' | 'site_mxedge'",
        ).describe('where this WLAN will be connected to'),
        'isolation?': type('boolean').describe('whether to allow clients to talk to each other'),
        'l2_isolation?': type('boolean').describe(
          'if isolation is enabled, whether to deny clients to talk to L2 on the LAN',
        ),
        'legacy_overds?': type('boolean').describe(
          'legacy devices requires the Over-DS (for Fast BSS Transition) bit set (while our chip doesn’t support it). Warning! Enabling this will cause problem for iOS devices.',
        ),
        'limit_bcast?': type('boolean').describe(
          'whether to limit broadcast packets going to wireless (i.e. only allow certain bcast packets to go through)',
        ),
        'limit_probe_response?': type('boolean').describe(
          'limit probe response base on some heuristic rules',
        ),
        'max_idletime?': type('number.integer >= 60 & number.integer <= 86400').describe(
          'max idle time in seconds',
        ),
        'mist_nac?': type({
          'enabled?': type('boolean').describe(
            'when enabled:\n* `auth_servers` is ignored\n* `acct_servers` is ignored\n* `auth_servers_*` are ignored\n* `coa_servers` is ignored\n* `radsec` is ignored',
          ),
        }),
        'modified_time?': 'number',
        'msp_id?': 'string.uuid',
        'mxtunnel?': type({}).describe(
          'when `interface`=`site_medge`, the definition of the Mist Tunnels (key is the name)',
        ),
        'mxtunnel_id?': type('string.uuid | null').describe(
          'when `interface`=`mxtunnel`, id of the Mist Tunnel',
        ),
        'mxtunnel_name?': type('string | null').describe(
          'when `interface`=`site_medge`, name of the mxtunnel that in mxtunnels under Site Setting',
        ),
        'no_static_dns?': type('boolean').describe(
          'whether to only allow client to use DNS that we’ve learned from DHCP response',
        ),
        'no_static_ip?': type('boolean').describe(
          'whether to only allow client that we’ve learned from DHCP exchange to talk',
        ),
        'portal?': WlanPortalSchema,
        'portal_allowed_hostnames?': type('string[]').describe(
          'list of hostnames without http(s):// (matched by substring)',
        ),
        'portal_allowed_subnets?': type('string[]').describe('list of CIDRs'),
        'portal_api_secret?': type('string | null').describe(
          'api secret (auto-generated) that can be used to sign guest authorization requests',
        ),
        'portal_denied_hostnames?': type('string[]').describe(
          'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
        ),
        'portal_image?': type('string.url | null').describe('Url of portal background image'),
        'portal_sso_url?': 'string | null',
        'portal_template_url?': type('string | null').describe(
          'N.B portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
        ),
        'qos?': type({
          'class?': "'background' | 'best_effort' | 'video' | 'voice'",
          'overwrite?': type('boolean').describe('whether to overwrite QoS'),
        }),
        'radsec?': RadsecSchema,
        'rateset?': type({ '5?': WlanDataratesSchema, '24?': WlanDataratesSchema }),
        'roam_mode?': "'none' | 'NONE' | 'OKC' | '11r' | null",
        'schedule?': type({
          'enabled?': 'boolean',
          'hours?': type({}).describe(
            'time ranges, the key is mon / tue / wed / thu / fri / sat / sun, the value is time range in “HH:MM-HH:MM” (24-hour format), the minimum resolution is 30 minute',
          ),
        }).describe('WLAN operating schedule, default is disabled'),
        'site_id?': 'string.uuid',
        'sle_excluded?': type('boolean').describe('whether to exclude this WLAN from SLE metrics'),
        ssid: type('string').describe('the name of the SSID'),
        'template_id?': 'string.uuid | null',
        'thumbnail?': type('string.url | null').describe(
          'Url of portal background image thumbnail',
        ),
        'use_eapol_v1?': type('boolean').describe(
          'if `auth.type`==’eap’ or ‘psk’, should only be set for legacy client, such as pre-2004, 802.11b devices',
        ),
        'vlan_enabled?': type('boolean').describe('if vlan tagging is enabled'),
        'vlan_id?': 'number.integer >= 1 & number.integer <= 4094 | null',
        'vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null')
          .array()
          .describe('list of VLAN ids'),
        'vlan_pooling?': type('boolean').describe(
          'vlan pooling allows AP to place client on different VLAN using a deterministic algorithm',
        ),
        'wlan_limit_down?': type('number.integer').describe('kbps'),
        'wlan_limit_down_enabled?': type('boolean').describe(
          'if downlink limiting for whole wlan is enabled',
        ),
        'wlan_limit_up?': type('number.integer').describe('kbps'),
        'wlan_limit_up_enabled?': type('boolean').describe(
          'if uplink limiting for whole wlan is enabled',
        ),
        'wxtag_ids?': type('string.uuid[] | null').describe('list of wxtag_ids'),
        'wxtunnel_id?': type('string | null').describe(
          'when `interface`=`wxtunnel`, id of the WXLAN Tunnel',
        ),
        'wxtunnel_remote_id?': type('string | null').describe(
          'when `interface`=`wxtunnel`, remote tunnel identifier',
        ),
      }),
    )
    .output(WlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdWlansWlanId: t.procedure
    .input(type({ org_id: 'string.uuid', wlan_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdWlansWlanIdPortalImage: t.procedure
    .input(type({ org_id: 'string.uuid', wlan_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdWlansWlanIdPortalImage: t.procedure
    .input(type({ org_id: 'string.uuid', wlan_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdWlansWlanIdPortalTemplate: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        wlan_id: 'string.uuid',
        'accessCodeAlternateEmail?': type('string').describe(
          '“Please provide valid alternate email”',
        ),
        'alignment?': type('string').describe('defines alignment on portal. “left” is default.'),
        'authButtonAmazon?': type('string').describe('label for Amazon auth button'),
        'authButtonAzure?': type('string').describe('label for Azure auth button'),
        'authButtonEmail?': type('string').describe('label for Email auth button'),
        'authButtonFacebook?': type('string').describe('label for Facebook auth button'),
        'authButtonGoogle?': type('string').describe('label for Google auth button'),
        'authButtonMicrosoft?': type('string').describe('label for Microsoft auth button'),
        'authButtonPassphrase?': type('string').describe('label for passphrase auth button'),
        'authButtonSms?': type('string').describe('label for SMS auth button'),
        'authButtonSponsor?': type('string').describe('label for Sponsor auth button'),
        'authLabel?': type('string').describe('“Connect to WiFi with”'),
        'backLink?': type('string').describe('label of the link to go back to /logon'),
        'color?': type('string').describe('“#1074bc”'),
        'colorDark?': type('string').describe('“#0b5183”'),
        'colorLight?': type('string').describe('“#3589c6”'),
        'company?': type('boolean').describe('whether company field is required'),
        'companyError?': type('string').describe('error message when company not provided'),
        'companyLabel?': type('string').describe('label of company field'),
        'email?': type('boolean').describe('whether email field is required'),
        'emailAccessDomainError?': type('string').describe(
          'error message when a user has valid social login but doesn’t match specified email domains.',
        ),
        'emailCancel?': type('string').describe(
          'Label for cancel confirmation code submission using email auth',
        ),
        'emailCodeCancel?': 'string',
        'emailCodeError?': type('string').describe('“Please provide valid alternate email”'),
        'emailCodeFieldLabel?': type('string').describe('“Confirmation Code”'),
        'emailCodeMessage?': type('string').describe(
          '“Enter the access number that was sent to your email address.”',
        ),
        'emailCodeSubmit?': type('string').describe('“Sign In'),
        'emailCodeTitle?': type('string').describe('“Access Code”'),
        'emailError?': type('string').describe('error message when email not provided'),
        'emailFieldLabel?': type('string').describe('“Enter your email address”'),
        'emailLabel?': type('string').describe('label of email field'),
        'emailMessage?': type('string').describe(
          '“We will email you an authentication code which you can use to connect to the WiFi network.”',
        ),
        'emailSubmit?': type('string').describe(
          'Label for confirmation code submit button using email auth',
        ),
        'emailTitle?': type('string').describe('“Sign in with Email”'),
        'field1?': type('boolean').describe('whether to ask field1'),
        'field1Error?': type('string').describe('error message when field1 not provided'),
        'field1Label?': type('string').describe('label of field1'),
        'field1Required?': type('boolean').describe('whether field1 is required field'),
        'field2?': type('boolean').describe('whether to ask field2'),
        'field2Error?': type('string').describe('error message when field2 not provided'),
        'field2Label?': type('string').describe('label of field2'),
        'field2Required?': type('boolean').describe('whether field2 is required field'),
        'field3?': type('boolean').describe('whether to ask field3'),
        'field3Error?': type('string').describe('error message when field3 not provided'),
        'field3Label?': type('string').describe('label of field3'),
        'field3Required?': type('boolean').describe('whether field3 is required field'),
        'field4?': type('boolean').describe('whether to ask field4'),
        'field4Error?': type('string').describe('error message when field4 not provided'),
        'field4Label?': type('string').describe('label of field4'),
        'field4Required?': type('boolean').describe('whether field4 is required field'),
        'message?': type('string').describe('“Please enjoy the complimentary Wifi”'),
        'name?': type('boolean').describe('whether name field is required'),
        'nameError?': type('string').describe('error message when name not provided'),
        'nameLabel?': type('string').describe('label of name field'),
        'optout?': type('boolean').describe(
          'whether to display “Do Not Store My Personal Information”',
        ),
        'optoutLabel?': type('string').describe('label for “Do Not Store My Personal Information”'),
        pageTitle: type('string').describe('“Welcome”'),
        'passphraseCancel?': type('string').describe('“Cancel”'),
        'passphraseError?': type('string').describe(
          'error message when invalid passphrase is provided',
        ),
        'passphraseLabel?': type('string').describe('Passphrase'),
        'passphraseMessage?': type('string').describe('“Login using passphrase”'),
        'passphraseSubmit?': type('string').describe('“Sign in”'),
        'passphraseTitle?': type('string').describe('Title for passphrase details page'),
        'poweredBy?': type('boolean').describe('whether to show “Powered by Mist”'),
        'requiredFieldLabel?': type('string').describe('label to denote required field'),
        'signInLabel?': type('string').describe('label of the button to /signin'),
        'smsCarrierDefault?': type('string').describe('“Please Select”'),
        'smsCarrierError?': type('string').describe('“Please select a mobile carrier”'),
        'smsCarrierFieldLabel?': type('string').describe('label for mobile carrier drop-down list'),
        'smsCodeCancel?': type('string').describe('Label for cancel confirmation code submission'),
        'smsCodeError?': type('string').describe('error message when confirmation code is invalid'),
        'smsCodeFieldLabel?': type('string').describe('“Confirmation Code”'),
        'smsCodeMessage?': type('string').describe('“Enter the confirmation code”'),
        'smsCodeSubmit?': type('string').describe('Label for confirmation code submit button'),
        'smsCodeTitle?': type('string').describe('“Access Code”'),
        'smsCountryFieldLabel?': type('string').describe('“Country Code”'),
        'smsCountryFormat?': type('string').describe('“+1”'),
        'smsHaveAccessCode?': type('string').describe(
          'Label for checkbox to specify that the user has access code',
        ),
        'smsMessageFormat?': type('string').describe(
          'format of access code sms message. {{code}} and {{duration}} are place holders and should be retained as is.',
        ),
        'smsNumberCancel?': type('string').describe(
          'label for canceling mobile details for SMS auth',
        ),
        'smsNumberError?': type('string').describe('“Invalid Mobile Number”'),
        'smsNumberFieldLabel?': type('string').describe('label for field to provide mobile number'),
        'smsNumberFormat?': type('string').describe('“2125551212 (digits only)”'),
        'smsNumberMessage?': type('string').describe(
          '“We will send an access code to your mobile number which you can use to connect to the WiFi network. Message and data rates may apply.”',
        ),
        'smsNumberSubmit?': type('string').describe('label for submit button for code generation'),
        'smsNumberTitle?': type('string').describe('Title for phone number details'),
        'smsUsernameFormat?': type('string').describe('“username”'),
        'smsValidityDuration?': type('number.integer').describe(
          'how long confirmation code should be considered valid (in minutes)',
        ),
        'sponsorBackLink?': type('string').describe('“Go back and edit request form”'),
        'sponsorCancel?': type('string').describe('“Cancel”'),
        'sponsorEmail?': type('string').describe('label for Sponsor Email'),
        'sponsorEmailError?': type('string').describe('“Please provide valid sponsor email”'),
        'sponsorEmailTemplate?': type('string').describe(
          'html template to replace/override default sponsor email template\n\nSponsor Email Template supports following template variables: \n * `approve_url`: Renders URL to approve the request; optionally &minutes=N query param can be appended to change the Authorization period of the guest, where N is a valid integer denoting number of minutes a guest remains authorized\n * `deny_url`: Renders URL to reject the request\n * `guest_email`: Renders Email ID of the guest\n * `guest_name`: Renders Name of the guest\n * `field1`: Renders value of the Custom Field 1\n * `field2`: Renders value of the Custom Field 2\n * `sponsor_link_validity_duration`: Renders validity time of the request (i.e. Approve/Deny URL)\n * `auth_expire_minutes`: Renders Wlan-level configured Guest Authorization Expiration time period (in minutes), If not configured then default (1 day in minutes)\n',
        ),
        'sponsorInfoApproved?': type('string').describe('“Your request was approved by”'),
        'sponsorInfoDenied?': type('string').describe('“Your request was denied by”'),
        'sponsorInfoPending?': type('string').describe('“Your notification has been sent to”'),
        'sponsorName?': type('string').describe('label for Sponsor Name'),
        'sponsorNameError?': type('string').describe('“Please provide sponsor’s name”'),
        'sponsorNotePending?': type('string').describe('“Please wait for them to acknowledge.”'),
        'sponsorRequestAccess?': type('string').describe(
          '‘submit button label request Wifi Access and notify sponsor about guest request',
        ),
        'sponsorSelectEmail?': type('string').describe('“Select Sponsor”'),
        'sponsorStatusApproved?': type('string').describe(
          'text to display if sponsor approves request',
        ),
        'sponsorStatusDenied?': type('string').describe(
          'text to display when sponsor denies request',
        ),
        'sponsorStatusPending?': type('string').describe(
          'text to display if request is still pending',
        ),
        'sponsorSubmit?': type('string').describe(
          'submit button label to notify sponsor about guest request',
        ),
        'sponsorsError?': type('string').describe('“Please select a sponsor”'),
        'sponsorsInfoApproved?': type('string').describe('“Your request was approved”'),
        'sponsorsInfoDenied?': type('string').describe('“Your request was denied”'),
        'sponsorsInfoPending?': type('string').describe(
          '“Your notification has been sent to the sponsors”',
        ),
        'tos?': 'boolean',
        'tosAcceptLabel?': type('string').describe('prefix of the label of the link to go to /tos'),
        'tosError?': type('string').describe('error message when tos not accepted'),
        'tosLink?': type('string').describe('label of the link to go to /tos'),
        'tosText?': type('string').describe('text of the Terms of Service'),
      }),
    )
    .output(PortalTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWxrules: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(WxlanRuleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdWxrules: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'action?': type("'allow' | 'block'").describe('type of action, allow / block'),
        'blocked_apps?': type('string[]').describe(
          'blocked apps (always blocking, ignoring action), the key of Get Application List',
        ),
        'created_time?': 'number',
        'dst_allow_wxtags?': type('string[]').describe(
          'tag list to indicate these tags are allowed access',
        ),
        'dst_deny_wxtags?': type('string[]').describe(
          'tag list to indicate these tags are blocked access',
        ),
        'enabled?': 'boolean',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'modified_time?': 'number',
        order: type('number').describe(
          'the order how rules would be looked up, > 0 and bigger order got matched first, -1 means LAST, uniqueness not checked',
        ),
        'site_id?': 'string.uuid',
        src_wxtags: type('string[]').describe('tag list to determine if this rule would match'),
      }),
    )
    .output(WxlanRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWxrulesDerived: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(WxlanRuleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWxrulesWxrulesId: t.procedure
    .input(type({ org_id: 'string.uuid', wxrules_id: 'string.uuid' }))
    .output(WxlanRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdWxrulesWxrulesId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        wxrules_id: 'string.uuid',
        'action?': type("'allow' | 'block'").describe('type of action, allow / block'),
        'blocked_apps?': type('string[]').describe(
          'blocked apps (always blocking, ignoring action), the key of Get Application List',
        ),
        'created_time?': 'number',
        'dst_allow_wxtags?': type('string[]').describe(
          'tag list to indicate these tags are allowed access',
        ),
        'dst_deny_wxtags?': type('string[]').describe(
          'tag list to indicate these tags are blocked access',
        ),
        'enabled?': 'boolean',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'modified_time?': 'number',
        order: type('number').describe(
          'the order how rules would be looked up, > 0 and bigger order got matched first, -1 means LAST, uniqueness not checked',
        ),
        'site_id?': 'string.uuid',
        src_wxtags: type('string[]').describe('tag list to determine if this rule would match'),
      }),
    )
    .output(WxlanRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdWxrulesWxrulesId: t.procedure
    .input(type({ org_id: 'string.uuid', wxrules_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWxtags: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(WxlanTagSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdWxtags: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'last_ips?': 'string[]',
        'mac?': 'string | null',
        'match?': type(
          "'ap_id' | 'app' | 'asset_mac' | 'client_mac' | 'hostname' | 'ip_range_subnet' | 'port' | 'radius_attr' | 'radius_group' | 'radius_username' | 'wlan_id' | 'psk_name' | 'psk_rule'",
        ).or('null'),
        'modified_time?': 'number',
        name: type('string').describe('The name'),
        'op?': "'in' | 'not_in'",
        'resource_mac?': 'string | null',
        'services?': 'string[]',
        'site_id?': 'string.uuid',
        'specs?': type(
          type({
            'port_range?': type('string').describe('matched dst port, "0" means any'),
            'protocol?': type('string').describe(
              'tcp / udp / icmp / gre / any / ":protocol_number", `protocol_number` is between 1-254',
            ),
            'subnets?': type('string[]').describe('matched dst subnet'),
          }),
        ).array(),
        'subnet?': 'string',
        type: "'match' | 'client' | 'resource' | 'subnet' | 'spec'",
        'values?': type('string[]').describe('list of values to match'),
      }),
    )
    .output(WxlanTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWxtagsApps: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(
      type(type(type({ group: 'string', key: 'string', name: 'string' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWxtagsWxtagId: t.procedure
    .input(type({ org_id: 'string.uuid', wxtag_id: 'string.uuid' }))
    .output(WxlanTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdWxtagsWxtagId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        wxtag_id: 'string.uuid',
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'last_ips?': 'string[]',
        'mac?': 'string | null',
        'match?': type(
          "'ap_id' | 'app' | 'asset_mac' | 'client_mac' | 'hostname' | 'ip_range_subnet' | 'port' | 'radius_attr' | 'radius_group' | 'radius_username' | 'wlan_id' | 'psk_name' | 'psk_rule'",
        ).or('null'),
        'modified_time?': 'number',
        name: type('string').describe('The name'),
        'op?': "'in' | 'not_in'",
        'resource_mac?': 'string | null',
        'services?': 'string[]',
        'site_id?': 'string.uuid',
        'specs?': type(
          type({
            'port_range?': type('string').describe('matched dst port, "0" means any'),
            'protocol?': type('string').describe(
              'tcp / udp / icmp / gre / any / ":protocol_number", `protocol_number` is between 1-254',
            ),
            'subnets?': type('string[]').describe('matched dst subnet'),
          }),
        ).array(),
        'subnet?': 'string',
        type: "'match' | 'client' | 'resource' | 'subnet' | 'spec'",
        'values?': type('string[]').describe('list of values to match'),
      }),
    )
    .output(WxlanTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdWxtagsWxtagId: t.procedure
    .input(type({ org_id: 'string.uuid', wxtag_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWxtagsWxtagIdClients: t.procedure
    .input(type({ org_id: 'string.uuid', wxtag_id: 'string.uuid' }))
    .output(
      type(type(type({ mac: 'string', since: 'number' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWxtunnels: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(type(type(WxlanTunnelSchema).array()).and(type('unknown[] >= 0')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdWxtunnels: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'created_time?': 'number',
        'dmvpn?': type({
          'enabled?': type('boolean').describe('whether DMVPN is enabled'),
          'holding_time?': type('number.integer').describe(
            'optional; the holding time for NHRP ‘registration requests’ and ‘resolution replies’ sent from the Mist AP (in seconds); default 600',
          ),
          'host_routes?': type('string[]').describe(
            'optional; list of IPv4 DMVPN peer host ip-addresses to which traffic is forwarded',
          ),
        }).describe('Dynamic Multipoint VPN configurations'),
        'for_mgmt?': type('boolean').describe(
          'determined during creation time and cannot be toggled. A management tunnel cannot be used by wxlan rule or by wlan',
        ),
        'for_site?': 'boolean',
        'hello_interval?': type('number.integer >= 1 & number.integer <= 300').describe(
          'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries.',
        ),
        'hello_retries?': 'number.integer >= 2 & number.integer <= 30',
        'hostname?': type('string').describe(
          'optional, overwrite the hostname in SCCRQ control message, default is “” or null, %H and %M can be used, which will be replace with corresponding values:\n* %H: name of the ap if provided (and will be stripped so it can be used for hostname) and fallbacks to MAC\n* %M: MAC (e.g. 5c5b350e0060)',
        ),
        'id?': 'string.uuid',
        'ipsec?': type({
          'enabled?': type('boolean').describe(
            'whether ipsec is enabled, requires DMVPN be enabled',
          ),
          psk: type('string').describe('ipsec pre-shared key'),
        }).describe('IPSec-related configurations; requires DMVPN be enabled'),
        'is_static?': type('boolean').describe(
          'whether it’s static/unmanaged (i.e. no control session). As the session configurations are not compatible, cannot be toggled.',
        ),
        'modified_time?': 'number',
        'mtu?': type('number.integer >= 0 & number.integer <= 1500').describe(
          '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU',
        ),
        name: type('string').describe('The name of the tunnel'),
        'peers?': type('string[]').describe('list of remote peers’ IP or hostname'),
        'router_id?': type('string').describe(
          'optional, overwrite the router-id in SCCRQ control message, default is “0” or null, can also be an IPv4 address',
        ),
        'secret?': type('string').describe('secret, ‘’ if no auth is used'),
        'sessions?': type(
          type(
            type({
              'ap_as_session_id?': type('string').describe(
                'if `use_ap_as_session_ids`==`true`, only apmac is supported right now. This is the name WLAN should use for wxtunnel_remote_id',
              ),
              'comment?': type('string').describe(
                'optional, user-specified string for display purpose',
              ),
              'enable_cookie?': 'boolean',
              'ethertype?': "'ethernet' | 'vlan'",
              'local_session_id?': type(
                'number.integer >= 1 & number.integer <= 4294967295',
              ).describe('1-4294967295'),
              'pseudo_802.1ad_enabled?': type('boolean').describe(
                'optional. Enables the pseudo 802.1ad QinQ mode where the AP device drops the outer vlan tag (QinQ). This mode is useful when tunneling Mist AP’s to some aggregation routers.',
              ),
              'remote_id?': type('string').describe(
                'remote-id of the session, has to be unique in the same tunnel',
              ),
              'remote_session_id?': type(
                'number.integer >= 1 & number.integer <= 4294967295',
              ).describe('1-4294967295'),
              'use_ap_as_session_ids?': type('boolean').describe(
                'whether to use AP (last 4 bytes of MAC currently) as session ids',
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'sessions to be established with the tunnel. Has to be >= 1 in order for this tunnel to be useful. For management tunnel, it can only have 1',
          ),
        'site_id?': 'string.uuid',
        'udp_port?': type('number.integer').describe('udp port if `use_udp`==`true`'),
        'use_udp?': type('boolean').describe(
          'whether to use UDP instead of IP (proto=115, which is default of L2TPv3)',
        ),
      }),
    )
    .output(WxlanTunnelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWxtunnelsWxtunnelId: t.procedure
    .input(type({ org_id: 'string.uuid', wxtunnel_id: 'string.uuid' }))
    .output(WxlanTunnelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdWxtunnelsWxtunnelId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        wxtunnel_id: 'string.uuid',
        'created_time?': 'number',
        'dmvpn?': type({
          'enabled?': type('boolean').describe('whether DMVPN is enabled'),
          'holding_time?': type('number.integer').describe(
            'optional; the holding time for NHRP ‘registration requests’ and ‘resolution replies’ sent from the Mist AP (in seconds); default 600',
          ),
          'host_routes?': type('string[]').describe(
            'optional; list of IPv4 DMVPN peer host ip-addresses to which traffic is forwarded',
          ),
        }).describe('Dynamic Multipoint VPN configurations'),
        'for_mgmt?': type('boolean').describe(
          'determined during creation time and cannot be toggled. A management tunnel cannot be used by wxlan rule or by wlan',
        ),
        'for_site?': 'boolean',
        'hello_interval?': type('number.integer >= 1 & number.integer <= 300').describe(
          'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries.',
        ),
        'hello_retries?': 'number.integer >= 2 & number.integer <= 30',
        'hostname?': type('string').describe(
          'optional, overwrite the hostname in SCCRQ control message, default is “” or null, %H and %M can be used, which will be replace with corresponding values:\n* %H: name of the ap if provided (and will be stripped so it can be used for hostname) and fallbacks to MAC\n* %M: MAC (e.g. 5c5b350e0060)',
        ),
        'id?': 'string.uuid',
        'ipsec?': type({
          'enabled?': type('boolean').describe(
            'whether ipsec is enabled, requires DMVPN be enabled',
          ),
          psk: type('string').describe('ipsec pre-shared key'),
        }).describe('IPSec-related configurations; requires DMVPN be enabled'),
        'is_static?': type('boolean').describe(
          'whether it’s static/unmanaged (i.e. no control session). As the session configurations are not compatible, cannot be toggled.',
        ),
        'modified_time?': 'number',
        'mtu?': type('number.integer >= 0 & number.integer <= 1500').describe(
          '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU',
        ),
        name: type('string').describe('The name of the tunnel'),
        'peers?': type('string[]').describe('list of remote peers’ IP or hostname'),
        'router_id?': type('string').describe(
          'optional, overwrite the router-id in SCCRQ control message, default is “0” or null, can also be an IPv4 address',
        ),
        'secret?': type('string').describe('secret, ‘’ if no auth is used'),
        'sessions?': type(
          type(
            type({
              'ap_as_session_id?': type('string').describe(
                'if `use_ap_as_session_ids`==`true`, only apmac is supported right now. This is the name WLAN should use for wxtunnel_remote_id',
              ),
              'comment?': type('string').describe(
                'optional, user-specified string for display purpose',
              ),
              'enable_cookie?': 'boolean',
              'ethertype?': "'ethernet' | 'vlan'",
              'local_session_id?': type(
                'number.integer >= 1 & number.integer <= 4294967295',
              ).describe('1-4294967295'),
              'pseudo_802.1ad_enabled?': type('boolean').describe(
                'optional. Enables the pseudo 802.1ad QinQ mode where the AP device drops the outer vlan tag (QinQ). This mode is useful when tunneling Mist AP’s to some aggregation routers.',
              ),
              'remote_id?': type('string').describe(
                'remote-id of the session, has to be unique in the same tunnel',
              ),
              'remote_session_id?': type(
                'number.integer >= 1 & number.integer <= 4294967295',
              ).describe('1-4294967295'),
              'use_ap_as_session_ids?': type('boolean').describe(
                'whether to use AP (last 4 bytes of MAC currently) as session ids',
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'sessions to be established with the tunnel. Has to be >= 1 in order for this tunnel to be useful. For management tunnel, it can only have 1',
          ),
        'site_id?': 'string.uuid',
        'udp_port?': type('number.integer').describe('udp port if `use_udp`==`true`'),
        'use_udp?': type('boolean').describe(
          'whether to use UDP instead of IP (proto=115, which is default of L2TPv3)',
        ),
      }),
    )
    .output(WxlanTunnelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdWxtunnelsWxtunnelId: t.procedure
    .input(type({ org_id: 'string.uuid', wxtunnel_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Recover: t.procedure
    .input(type({ email: 'string', recaptcha: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecoverVerifyToken: t.procedure
    .input(type({ token: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Register: t.procedure
    .input(
      type({
        'account_only?': type('boolean').describe('skip creating initial setup if true'),
        'allow_mist?': type('boolean').describe('whether to allow Mist to look at this org'),
        email: 'string',
        first_name: 'string',
        'invite_code?': type('string').describe('required initially'),
        last_name: 'string',
        org_name: 'string',
        password: 'string',
        recaptcha: 'string',
        'referer_invite_token?': type('string').describe(
          'the invite token to apply after account creation',
        ),
        'return_to?': type('string').describe('the url the user should be redirected back to'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RegisterVerifyToken: t.procedure
    .input(type({ token: 'string' }))
    .output(
      type({
        'detail?': 'string',
        'invite_not_applied?': 'boolean',
        'min_length?': 'number.integer',
        'return_to?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Self: t.procedure.output(AdminSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1Self: t.procedure
    .input(AdminSchema)
    .output(AdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Self: t.procedure.output(type({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SelfApitokens: t.procedure.output(type(ApitokenSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SelfApitokens: t.procedure
    .input(type({ 'name?': 'string' }))
    .output(ApitokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SelfApitokensApitokenId: t.procedure
    .input(type({ apitoken_id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SelfLogs: t.procedure
    .input(
      type({
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        page: 'number.integer',
        results: type(
          type(
            type({
              admin_id: 'string.uuid',
              admin_name: 'string',
              'after?': type({ auth: type({ type: 'string' }) }).describe(
                'field values after the change',
              ),
              'before?': type({ auth: type({ type: 'string' }) }).describe(
                'field values prior to the change',
              ),
              'for_site?': 'boolean',
              id: 'string.uuid',
              message: 'string',
              org_id: 'string.uuid',
              site_id: 'string.uuid',
              timestamp: 'number',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SelfOauthProvider: t.procedure
    .input(type({ provider: 'string', 'forward?': 'string' }))
    .output(type({ authorization_url: 'string', linked: 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SelfOauthProvider: t.procedure
    .input(type({ provider: 'string', code: 'string' }))
    .output(type({ action: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SelfSubscriptions: t.procedure
    .output(
      type(type(type({ org_id: 'string.uuid' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SelfTwoFactorToken: t.procedure
    .input(type({ 'by?': "'qrcode'" }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SelfTwoFactorVerify: t.procedure
    .input(type({ two_factor: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SelfUpdate: t.procedure
    .input(ModelObjectEmailSchema)
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SelfUpdateVerifyToken: t.procedure
    .input(type({ token: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteId: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(SiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteId: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        '?': type('string.uuid').describe('Site Template ID'),
        'address?': type('string').describe('full address of the site'),
        'alarmtemplate_id?': type('string.uuid | null').describe(
          'Alarm Template ID, this takes precedence over the Org-level alarmtemplate_id',
        ),
        'aptemplate_id?': type('string').describe('AP Template ID, used by APs'),
        'country_code?': type('string').describe(
          'country code for the site (for AP config generation), in two-character',
        ),
        'created_time?': 'number',
        'gatewaytemplate_id?': type('string.uuid | null').describe(
          'Gateway Template ID, used by gateways',
        ),
        'id?': 'string.uuid',
        'latlng?': type({
          'lat?': type('number').describe('latitude'),
          'lng?': type('number').describe('longitude'),
        }).describe('site location'),
        'modified_time?': 'number',
        name: 'string',
        'networktemplate_id?': type('string.uuid | null').describe(
          'Network Template ID, this takes precedence over Site Settings',
        ),
        'notes?': type('string').describe('optional, any notes about the site'),
        'org_id?': 'string.uuid',
        'rftemplate_id?': type('string.uuid | null').describe(
          'RF Template ID, this takes precedence over Site Settings',
        ),
        'secpolicy_id?': type('string.uuid | null').describe('SecPolicy ID'),
        'sitegroup_ids?': type('string.uuid[]').describe('sitegroups this site belongs to'),
        'timezone?': type('string').describe('Timezone the site is at'),
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteId: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdAlarmsAck: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        alarm_ids: 'string.uuid[]',
        'note?': type('string').describe('Some text note describing the intent'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdAlarmsAckAll: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'note?': type('string').describe('Some text note describing the intent'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdAlarmsCount: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'distinct?': "'type' | 'acked' | 'severity' | 'group'",
        'ack_admin_name?': 'string',
        'acked?': 'boolean',
        'type?': 'string',
        'severity?': 'string',
        'group?': 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdAlarmsSearch: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'type?': 'string',
        'ack_admin_name?': 'string',
        'acked?': 'boolean',
        'severity?': 'string',
        'group?': 'string',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(type(AlarmSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdAlarmsUnack: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        alarm_ids: 'string.uuid[]',
        'note?': type('string').describe('Some text note describing the intent'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdAlarmsUnackAll: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'note?': type('string').describe('Some text note describing the intent'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdAlarmsAlarmIdAck: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        alarm_id: 'string.uuid',
        'note?': type('string').describe('Some text note describing the intent'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdAlarmsAlarmIdUnack: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        alarm_id: 'string.uuid',
        'note?': type('string').describe('Some text note describing the intent'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdAnomalyClientClientMacMetric: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        client_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
        metric: 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        page: 'number.integer',
        results: type(type(AnomalySchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdAnomalyDeviceDeviceMacMetric: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        metric: 'string',
        device_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        page: 'number.integer',
        results: type(type(AnomalySchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdAnomalyMetric: t.procedure
    .input(type({ site_id: 'string.uuid', metric: 'string' }))
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        page: 'number.integer',
        results: type(type(AnomalySchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdApps: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(
      type(
        type(
          type({
            group: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            key: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            name: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdAssetfilters: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type(AssetFilterSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdAssetfilters: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'ap_mac?': 'string',
        'beam?': 'number.integer',
        'created_time?': 'number',
        'disasbled?': type('boolean').describe('whether the asset filter is disabled'),
        'eddystone_uid_namespace?': type('string').describe(
          'eddystone uid namespace used to filter assets',
        ),
        'eddystone_url?': type('string').describe('eddystone url used to filter assets'),
        'for_site?': 'boolean',
        'ibeacon_major?': type('number.integer').describe(
          'ibeacon major value used to filter assets',
        ),
        'ibeacon_uuid?': type('string.uuid').describe('ibeacon uuid used to filter assets'),
        'id?': 'string.uuid',
        'mfg_company_id?': type('number.integer').describe(
          'ble manufacturing-specific company-id used to filter assets',
        ),
        'modified_time?': 'number',
        name: 'string',
        'org_id?': 'string.uuid',
        'rssi?': 'number.integer',
        'service_uuid?': type('string.uuid').describe(
          'ble service data uuid used to filter assets',
        ),
      }),
    )
    .output(AssetFilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdAssetfiltersAssetfilterId: t.procedure
    .input(type({ site_id: 'string.uuid', assetfilter_id: 'string.uuid' }))
    .output(AssetFilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdAssetfiltersAssetfilterId: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        assetfilter_id: 'string.uuid',
        'ap_mac?': 'string',
        'beam?': 'number.integer',
        'created_time?': 'number',
        'disasbled?': type('boolean').describe('whether the asset filter is disabled'),
        'eddystone_uid_namespace?': type('string').describe(
          'eddystone uid namespace used to filter assets',
        ),
        'eddystone_url?': type('string').describe('eddystone url used to filter assets'),
        'for_site?': 'boolean',
        'ibeacon_major?': type('number.integer').describe(
          'ibeacon major value used to filter assets',
        ),
        'ibeacon_uuid?': type('string.uuid').describe('ibeacon uuid used to filter assets'),
        'id?': 'string.uuid',
        'mfg_company_id?': type('number.integer').describe(
          'ble manufacturing-specific company-id used to filter assets',
        ),
        'modified_time?': 'number',
        name: 'string',
        'org_id?': 'string.uuid',
        'rssi?': 'number.integer',
        'service_uuid?': type('string.uuid').describe(
          'ble service data uuid used to filter assets',
        ),
      }),
    )
    .output(AssetFilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdAssetfiltersAssetfilterId: t.procedure
    .input(type({ site_id: 'string.uuid', assetfilter_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdAssets: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type(AssetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdAssets: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        mac: type('string').describe('bluetooth MAC'),
        'map_id?': 'string.uuid',
        'modified_time?': 'number',
        name: type('string').describe('name / label of the device'),
        'org_id?': 'string.uuid',
        'tag_id?': 'string.uuid',
      }),
    )
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdAssetsImport: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'upsert?': "'True' | 'False'",
        body: type(
          type(
            type({
              mac: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(''),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdAssetsAssetId: t.procedure
    .input(type({ site_id: 'string.uuid', asset_id: 'string.uuid' }))
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdAssetsAssetId: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        asset_id: 'string.uuid',
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        mac: type('string').describe('bluetooth MAC'),
        'map_id?': 'string.uuid',
        'modified_time?': 'number',
        name: type('string').describe('name / label of the device'),
        'org_id?': 'string.uuid',
        'tag_id?': 'string.uuid',
      }),
    )
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdAssetsAssetId: t.procedure
    .input(type({ site_id: 'string.uuid', asset_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdBeacons: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type(type(BeaconSchema).array()).and(type('unknown[] >= 0')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdBeacons: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'created_time?': 'number',
        'eddystone_instance?': type('string').describe(
          'Eddystone-UID instance (6 bytes) in hexstring format',
        ),
        'eddystone_namespace?': type('string').describe(
          'Eddystone-UID namespace (10 bytes) in hexstring format',
        ),
        'eddystone_url?': type('string').describe('Eddystone-URL url'),
        'for_site?': 'boolean',
        'ibeacon_major?': type('number.integer').describe('bluetooth tag major'),
        'ibeacon_minor?': type('number.integer').describe('bluetooth tag minor'),
        'ibeacon_uuid?': type('string.uuid').describe('bluetooth tag UUID'),
        'id?': 'string.uuid',
        'mac?': type('string').describe(
          'optiona, MAC of the beacon, currently used only to identify battery voltage',
        ),
        'map_id?': type('string.uuid').describe('map where the device belongs to'),
        'modified_time?': 'number',
        'name?': type('string').describe('name / label of the device'),
        'org_id?': 'string.uuid',
        'power?': type('number.integer >= -12 & number.integer <= 100').describe('in dBm'),
        'type?': "'ibeacon' | 'eddystone-uid' | 'eddystone-url'",
        'x?': type('number').describe('x in pixel'),
        'y?': type('number').describe('y in pixel'),
      }),
    )
    .output(BeaconSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdBeaconsBeaconId: t.procedure
    .input(type({ site_id: 'string.uuid', beacon_id: 'string.uuid' }))
    .output(BeaconSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdBeaconsBeaconId: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        beacon_id: 'string.uuid',
        'created_time?': 'number',
        'eddystone_instance?': type('string').describe(
          'Eddystone-UID instance (6 bytes) in hexstring format',
        ),
        'eddystone_namespace?': type('string').describe(
          'Eddystone-UID namespace (10 bytes) in hexstring format',
        ),
        'eddystone_url?': type('string').describe('Eddystone-URL url'),
        'for_site?': 'boolean',
        'ibeacon_major?': type('number.integer').describe('bluetooth tag major'),
        'ibeacon_minor?': type('number.integer').describe('bluetooth tag minor'),
        'ibeacon_uuid?': type('string.uuid').describe('bluetooth tag UUID'),
        'id?': 'string.uuid',
        'mac?': type('string').describe(
          'optiona, MAC of the beacon, currently used only to identify battery voltage',
        ),
        'map_id?': type('string.uuid').describe('map where the device belongs to'),
        'modified_time?': 'number',
        'name?': type('string').describe('name / label of the device'),
        'org_id?': 'string.uuid',
        'power?': type('number.integer >= -12 & number.integer <= 100').describe('in dBm'),
        'type?': "'ibeacon' | 'eddystone-uid' | 'eddystone-url'",
        'x?': type('number').describe('x in pixel'),
        'y?': type('number').describe('y in pixel'),
      }),
    )
    .output(BeaconSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdBeaconsBeaconId: t.procedure
    .input(type({ site_id: 'string.uuid', beacon_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdCallEventsCount: t.procedure
    .input(type({ site_id: 'string.uuid', 'distinct?': "'type' | 'app'" }))
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdCallEventsSearch: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'type?': 'string',
        'ap?': 'string',
        'mac?': 'string',
        'app?': 'string',
      }),
    )
    .output(
      type({
        'end?': 'number.integer',
        'limit?': 'number.integer',
        'results?': type(EventCallSchema).array(),
        'start?': 'number.integer',
        'total?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdClientsCount: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        distinct: "'ssid' | 'ap' | 'ip' | 'vlan' | 'hostname' | 'os' | 'model' | 'device'",
        'ssid?': 'string',
        'ap?': 'string',
        'ip address?': 'string.ip.v4',
        'vlan?': 'string',
        'hostname?': 'string',
        'os?': 'string',
        'model?': 'string',
        'device?': 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdClientsDisconnect: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        body: type('string[]')
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdClientsEventsCount: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'distinct?': "'type' | 'proto' | 'band' | 'channel' | 'wlan_id' | 'ssid'",
        'type?': 'string',
        'reason_code?': 'number.integer',
        'ssid?': 'string',
        'ap?': 'string',
        'proto?': "'b' | 'g' | 'n' | 'ac' | 'ax' | 'a'",
        'band?': "'24' | '5'",
        'wlan_id?': 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdClientsEventsSearch: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'type?': 'string',
        'reason_code?': 'number.integer',
        'ssid?': 'string',
        'ap?': 'string',
        'proto?': "'b' | 'g' | 'n' | 'ac' | 'ax' | 'a'",
        'band?': "'24' | '5'",
        'wlan_id?': 'string',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(type(EventsClientSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdClientsSearch: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'mac?': 'string',
        'ip address?': 'string.ip.v4',
        'hostname?': 'string',
        'device?': 'string',
        'os?': 'string',
        'model?': 'string',
        'ap?': 'string',
        'ssid?': 'string',
        'text?': 'string',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(type(EventsClientSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdClientsSessionsCount: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'distinct?':
          "'ssid' | 'wlan_id' | 'ap' | 'mac' | 'client_family' | 'client_manufacture' | 'client_model' | 'client_os'",
        'ap?': 'string',
        'band?': 'string',
        'client_family?': 'string',
        'client_manufacture?': 'string',
        'client_model?': 'string',
        'client_os?': 'string',
        'ssid?': 'string',
        'wlan_id?': 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdClientsSessionsSearch: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'ap?': 'string',
        'band?': "'24' | '5'",
        'client_family?': 'string',
        'client_manufacture?': 'string',
        'client_model?': 'string',
        'client_username?': 'string',
        'client_os?': 'string',
        'ssid?': 'string',
        'wlan_id?': 'string',
        'psk_id?': 'string.uuid',
        'psk_name?': 'string',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(
          type(
            type({
              ap: 'string',
              band: 'string',
              client_manufacture: 'string',
              connect: 'number',
              disconnect: 'number',
              duration: 'number',
              mac: 'string',
              org_id: 'string.uuid',
              site_id: 'string.uuid',
              ssid: 'string',
              'tags?': 'string[]',
              timestamp: 'number',
              wlan_id: 'string.uuid',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdClientsUnauthorize: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        body: type('string[]')
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdClientsClientMacDisconnect: t.procedure
    .input(type({ site_id: 'string.uuid', client_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdClientsClientMacEvents: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        client_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
        'type?': "'b' | 'g' | 'n'",
        'proto?': "'a' | 'b' | 'g' | 'n' | 'ac' | 'ax'",
        'band?': 'string',
        'channel?': 'string',
        'wlan_id?': 'string',
        'ssid?': 'string',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(type(EventsClientSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdClientsClientMacUnauthorize: t.procedure
    .input(type({ site_id: 'string.uuid', client_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevices: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'type?': "'ap' | 'switch' | 'gateway' | 'all'",
        'name?': 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
      }),
    )
    .output(type(type(type(DeviceApSchema).or(DeviceSwitchSchema)).or(DeviceGatewaySchema)).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevices: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        body: type(type(DeviceApSchema).or(DeviceSwitchSchema)).or(DeviceGatewaySchema),
      }),
    )
    .output(type(type(DeviceApSchema).or(DeviceSwitchSchema)).or(DeviceGatewaySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesApChannels: t.procedure
    .input(type({ site_id: 'string.uuid', 'country_code?': 'string' }))
    .output(
      type({
        band24_40mhz_allowed: 'boolean',
        band24_channels: type({}),
        band24_enabled: 'boolean',
        band5_channels: type({}),
        band5_enabled: 'boolean',
        certified: 'boolean',
        code: 'number.integer',
        dfs_ok: 'boolean',
        key: 'string',
        name: 'string',
        uses: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesConfigHistoryCount: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'distinct?': 'string',
        'mac?': 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesConfigHistorySearch: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'device_type?': "'ap' | 'switch' | 'gateway'",
        'mac?': 'string',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(
          type(
            type({
              channel_24: 'number.integer',
              channel_5: 'number.integer',
              'radio_macs?': 'string[]',
              'radios?': type(type(type({ band: 'string', channel: 'number.integer' })).array())
                .and(type('unknown[] >= 1'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              secpolicy_violated: 'boolean',
              'ssids?': 'string[]',
              'ssids_24?': 'string[]',
              'ssids_5?': 'string[]',
              timestamp: 'number',
              version: 'string',
              'wlans?': type(
                type(
                  type({
                    auth: 'string',
                    'bands?': 'string[]',
                    id: 'string.uuid',
                    ssid: 'string',
                    'vlan_ids?': 'string[]',
                  }),
                ).array(),
              )
                .and(type('unknown[] >= 1'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesCount: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'distinct?':
          "'model' | 'version' | 'map_id' | 'hostname' | 'mxtunnel_status' | 'mxedge_id' | 'lldp_system_name' | 'lldp_system_desc' | 'lldp_port_id' | 'lldp_mgmt_addr'",
        'hostname?': 'string',
        'model?': 'string',
        'mac?': 'string',
        'version?': 'string',
        'mxtunnel_status?': 'string',
        'mxedge_id?': 'string',
        'lldp_system_name?': 'string',
        'lldp_system_desc?': 'string',
        'lldp_port_id?': 'string',
        'lldp_mgmt_addr?': 'string',
        'map_id?': 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number',
        limit: 'number.integer',
        percentage: 'number.integer',
        results: type(type(type({ count: 'number.integer', model: 'string' })).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesEventsCount: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'distinct?': "'model' | 'type' | 'type_code' | 'mac'",
        'model?': 'string',
        'type?': 'string',
        'type_code?': 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        percentage: 'number.integer',
        results: type(type(type({ count: 'number.integer', type: 'string' })).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesEventsSearch: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'device_type?': "'ap' | 'switch' | 'gateway'",
        'mac?': 'string',
        'model?': 'string',
        'text?': 'string',
        'timestamp?': 'string',
        'type?': 'string',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        next: 'string',
        results: type(type(EventsDeviceApSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesExport: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type('File').describe('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesImport: t.procedure
    .input(type({ site_id: 'string.uuid', body: type(DeviceApSchema).array() }))
    .output(type(type(type(DeviceApSchema).or(DeviceSwitchSchema)).or(DeviceGatewaySchema)).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesLastConfigCount: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'distinct?': "'version' | 'name' | 'site_id' | 'mac'",
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        percentage: 'number.integer',
        results: type(type(type({ ap: 'string', count: 'number.integer' })).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesLastConfigSearch: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'device_type?': "'ap' | 'switch' | 'gateway'",
        'mac?': 'string',
        'version?': 'string',
        'name?': 'string',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(
          type(
            type({
              channel_24: 'number.integer',
              channel_5: 'number.integer',
              'radio_macs?': 'string[]',
              'radios?': type(type(type({ band: 'string', channel: 'number.integer' })).array())
                .and(type('unknown[] >= 1'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              secpolicy_violated: 'boolean',
              'ssids?': 'string[]',
              'ssids_24?': 'string[]',
              'ssids_5?': 'string[]',
              timestamp: 'number',
              version: 'string',
              'wlans?': type(
                type(
                  type({
                    auth: 'string',
                    'bands?': 'string[]',
                    id: 'string.uuid',
                    ssid: 'string',
                    'vlan_ids?': 'string[]',
                  }),
                ).array(),
              )
                .and(type('unknown[] >= 1'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesReprovision: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesResetRadioConfig: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        bands: type('string[]').describe('list of bands'),
        'force?': type('boolean').describe(
          'whether to reset those with radio disabled. default is false (i.e. if user intentionally disables a radio, honor it)',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesRestart: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_ids: 'string.uuid[]',
        'node?': type('string').describe(
          'only for SSR: if node is not present, both nodes are restarted\nfor other devices: node should not be present',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesSearch: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'hostname?': 'string',
        'type?': "'ap' | 'switch' | 'gateway'",
        'model?': 'string',
        'mac?': 'string',
        'version?': 'string',
        'power_constrained?': 'boolean',
        'ip address?': 'string.ip.v4',
        'mxtunnel_status?': "'up' | 'down'",
        'mxedge_id?': 'string.uuid',
        'lldp_system_name?': 'string',
        'lldp_system_desc?': 'string',
        'lldp_port_id?': 'string',
        'lldp_mgmt_addr?': 'string',
        'band_24_channel?': 'number.integer',
        'band_5_channel?': 'number.integer',
        'band_6_channel?': 'number.integer',
        'eth0_port_speed?': 'number.integer',
        'sort?': "'timestamp' | 'mac' | 'model' | 'sku'",
        'desc-sort?': "'timestamp' | 'mac' | 'model' | 'sku'",
        'stats?': 'boolean',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(type(type(DeviceSearchApSchema).or(DeviceSearchSwitchGatewaySchema)).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesUpgrade: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'status?':
          "'downloading' | 'completed' | 'created' | 'downloaded' | 'upgrading' | 'cancelled' | 'failed'",
      }),
    )
    .output(type(DeviceUpgradeResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesUpgrade: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'canary_phases?': type('number.integer[]').describe(
          'phases for canary deployment. Each phase represents percentage of AP’s that need to be upgraded. default is [1, 10, 50, 100]',
        ),
        'device_ids?': 'string[]',
        'enable_p2p?': type('boolean').describe('whether to allow local AP-to-AP FW upgrade'),
        'force?': type('boolean').describe(
          'true will force upgrade when requested version is same as running version',
        ),
        'max_failure_percentage?': type('number >= 0 & number <= 100').describe(
          'percentage of failures allowed across the entire upgrade(not applicable for `big_bang`)',
        ),
        'max_failures?': type('number.integer[]').describe(
          'number of failures allowed within each phase(applicable for `canary` or `rrm`). Will be used if provided, else max_failure_percentage will be used',
        ),
        'models?': 'string[]',
        'p2p_cluster_size?': 'number.integer >= 0',
        'p2p_parallelism?': type('number.integer').describe(
          'number of parallel p2p download batches to creat',
        ),
        'reboot?': type('boolean').describe(
          'Reboot device immediately after upgrade is completed (Available on Junos OS devices)',
        ),
        'reboot_at?': type('number').describe(
          'reboot start time in epoch seconds, default is `start_time`',
        ),
        'rrm_first_batch_percentage?': type('number.integer').describe(
          'percentage of AP’s that need to be present in the first rrm batch',
        ),
        'rrm_max_batch_percentage?': type('number.integer').describe(
          'max percentage of AP’s that need to be present in each rrm batch',
        ),
        'rrm_mesh_upgrade?': type('string').describe(
          'sequential or parallel (default parallel). Whether to upgrade mesh AP’s parallelly or sequentially at the end of the upgrade',
        ),
        'rrm_node_order?': type("'fringe_to_center' | 'center_to_fringe'").describe(
          'Used in rrm to determine whether to start upgrade from fringe or center AP’s',
        ),
        'rrm_slow_ramp?': type('boolean').describe('true will make rrm batch sizes slowly ramp up'),
        'snapshot?': type('boolean').describe(
          'Perform recovery snapshot after device is rebooted (Available on Junos OS devices)',
        ),
        'start_time?': type('number').describe(
          'upgrade start time in epoch seconds, default is now',
        ),
        'strategy?': type("'big_bang' | 'canary' | 'serial' | 'rrm'").describe(
          '`big_bang` (upgrade all at once), `serial` (one at a time), `canary` or `rrm`',
        ),
        'version?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(DeviceUpgradeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesUpgradeUpgradeId: t.procedure
    .input(type({ site_id: 'string.uuid', upgrade_id: 'string.uuid' }))
    .output(DeviceUpgradeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesUpgradeUpgradeIdCancel: t.procedure
    .input(type({ site_id: 'string.uuid', upgrade_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesVersions: t.procedure
    .input(type({ site_id: 'string.uuid', 'type?': "'ap' | 'switch' | 'gateway'" }))
    .output(
      type(
        type(
          type({
            model: type('string').describe('AP model (as seen in the device stats)'),
            'tag?': type('string').describe(
              'annotation, stable / beta / alpha. Or it can be empty or nothing which is likely a dev build',
            ),
            version: type('string').describe('firmware version'),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesZerioze: t.procedure
    .input(
      type({ site_id: 'string.uuid', password: type('string').describe('FIPS zeroize password') }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesDeviceId: t.procedure
    .input(type({ site_id: 'string.uuid', device_id: 'string.uuid' }))
    .output(type(type(DeviceApSchema).or(DeviceSwitchSchema)).or(DeviceGatewaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdDevicesDeviceId: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        body: type(type(DeviceApSchema).or(DeviceSwitchSchema)).or(DeviceGatewaySchema),
      }),
    )
    .output(type(type(DeviceApSchema).or(DeviceSwitchSchema)).or(DeviceGatewaySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdDevicesDeviceId: t.procedure
    .input(type({ site_id: 'string.uuid', device_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdArp: t.procedure
    .input(type({ site_id: 'string.uuid', device_id: 'string.uuid' }))
    .output(type({ session: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdBouncePort: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        'port?': type('string').describe('the port to bounce'),
        'ports?': type('string[]').describe('list of ports to bounce'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdCableTest: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        port: type('string').describe('the port to run the cable test'),
      }),
    )
    .output(type({ session: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdCheckRadiusServer: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        password: type('string').describe('Specify the password associated with the username'),
        'profile?': type('string').describe(
          'Specify the access profile associated with the subscriber',
        ),
        user: type('string').describe('Specify the subscriber username to test'),
      }),
    )
    .output(type({ session: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdClearArp: t.procedure
    .input(type({ site_id: 'string.uuid', device_id: 'string.uuid' }))
    .output(type({ session: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdClearBgp: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        neighbor: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('neighbor ip-address or `all`'),
        'type?': "'in' | 'out' | 'hard' | 'soft'",
        'vrf?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('vrf name'),
      }),
    )
    .output(type({ session: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdClearBpduError: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        'port?': type('string').describe(
          'the port on which to clear the detected BPDU error, or `all` for all ports',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdClearMacs: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        'ports?': type('string[]').describe(
          'the ports on which to clear the detected BPDU error, or `["all"]` for all ports',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesDeviceIdConfigCmd: t.procedure
    .input(type({ site_id: 'string.uuid', device_id: 'string.uuid', 'sort?': "'true' | 'false'" }))
    .output(type({ cli: 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdDevicesDeviceIdHa: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        'mac?': type('string').describe(
          "when `op` ==`replacement_nodeX`, new node1\n's MAC, the device has to be standalone and assigned to the same site",
        ),
        op: "'swap' | 'replace_node1'",
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdHa: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        nodes: type(
          type(
            type({
              mac: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdDevicesDeviceIdHa: t.procedure
    .input(type({ site_id: 'string.uuid', device_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdImageImageNumber: t.procedure
    .input(
      type({ site_id: 'string.uuid', device_id: 'string.uuid', image_number: 'number.integer' }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdDevicesDeviceIdImageImageNumber: t.procedure
    .input(
      type({ site_id: 'string.uuid', device_id: 'string.uuid', image_number: 'number.integer' }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesDeviceIdIot: t.procedure
    .input(type({ site_id: 'string.uuid', device_id: 'string.uuid' }))
    .output(
      type({ '[string]': 'number.integer' }).describe(
        'The property key is the IoT port name (e.g. "A1")',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdDevicesDeviceIdIot: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        body: type({ '[string]': 'number.integer' }).describe(
          'the property key is the IoT port name (e.g A0)',
        ),
      }),
    )
    .output(
      type({ '[string]': 'number.integer' }).describe(
        'The property key is the IoT port name (e.g. "A1")',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdDevicesDeviceIdLocalPortConfig: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        'ae_disable_lacp?': type('boolean').describe(
          'To disable LACP support for the AE interface',
        ),
        'ae_idx?': type('number.integer').describe(
          'Users could force to use the designated AE name',
        ),
        'aggregated?': 'boolean',
        'critical?': type('boolean').describe('if want to generate port up/down alarm'),
        'description?': 'string',
        'disable_autoneg?': type('boolean').describe(
          'if `speed` and `duplex` are specified, whether to disable autonegotiation',
        ),
        'duplex?': "'auto' | 'full' | 'half'",
        'dynamic_usage?': type('string | null').describe(
          'Enable dynamic usage for this port. Set to `dynamic` to enable.',
        ),
        'esilag?': 'boolean',
        'mtu?': type('number.integer').describe(
          'media maximum transmission unit (MTU) is the largest data unit that can be forwarded without fragmentation',
        ),
        'no_local_overwrite?': type('boolean').describe(
          'prevent helpdesk to override the port config',
        ),
        'poe_disabled?': 'boolean',
        'speed?': "'auto' | '10m' | '100m' | '1g' | '2.5g' | '5g'",
        usage: type('string').describe(
          'port usage name. \n\nIf EVPN is used, use `evpn_uplink`or `evpn_downlink`',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdDevicesDeviceIdLocalPortConfig: t.procedure
    .input(type({ site_id: 'string.uuid', device_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdLocate: t.procedure
    .input(type({ site_id: 'string.uuid', device_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdPing: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        'count?': 'number.integer',
        'egress_interface?': type('string').describe(
          'Interface through which packet needs to egress',
        ),
        host: 'string.ip.v4',
        'size?': 'number.integer >= 56 & number.integer <= 65535',
      }),
    )
    .output(type({ session: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdPollStats: t.procedure
    .input(type({ site_id: 'string.uuid', device_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdReleaseDhcp: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        port: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The nework interface on which to release the current DHCP release'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdRequestZtpPassword: t.procedure
    .input(type({ site_id: 'string.uuid', device_id: 'string.uuid' }))
    .output(
      type({
        root_password: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdResolveDns: t.procedure
    .input(type({ site_id: 'string.uuid', device_id: 'string.uuid' }))
    .output(type({ session: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdRestart: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        'member?': type('string').describe('optional for VC member'),
        'node?': type('string').describe(
          'only for SSR: if node is not present, both nodes are restarted\nfor other devices: node should not be present',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdServicePing: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        'count?': 'number.integer',
        host: 'string.ip.v4',
        service: type('string').describe('ping packet takes the same path as the service'),
        'size?': 'number.integer >= 56 & number.integer <= 65535',
        'tenant?': type('string').describe('tenant context in which the packet is sent'),
      }),
    )
    .output(type({ session: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdShowRoute: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        'neighbor?': 'string',
        'prefix?': type('string').describe('route prefix'),
        'protocol?': type('string').describe('only bgp is supported'),
        'route?': type("'received' | 'advertised'").describe(
          'if specified, dump both received and advertised\n* for SSR, show bgp neighbors 10.250.18.202 received-routes/advertised-routes\n* for SRX, show route receive-protocol/advertise-protocol bgp 192.168.255.12',
        ),
        'vrf_name?': 'string',
      }),
    )
    .output(type({ session: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdShowSession: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string',
        'service_name?': type('string').describe(
          'The exact service name for which to display the active sessions',
        ),
      }),
    )
    .output(type({ session: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdSnapshot: t.procedure
    .input(type({ site_id: 'string.uuid', device_id: 'string.uuid' }))
    .output(
      type({
        'status_id?': type('string').describe('the internal status id'),
        'staus?': "'starting' | 'inprogress' | 'success' | 'error' | 'scheduled'",
        'timestamp?': 'number',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdSupport: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        'info?': type("'process' | 'outbound-ssh' | 'full'").describe(
          'optional choice: process, outbound-ssh, and full (default)',
        ),
        'node?': type('string').describe(
          'optional: for SSR, if node is not present, both nodes support files are uploaded',
        ),
        'num_messages_files?': type('number.integer >= 1 & number.integer <= 10').describe(
          'optional: number of most recent messages files to upload.',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdSyntheticTest: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        'hostname?': type('string').describe('if `type`==`dns`'),
        'ip?': type('string').describe('if `type`==`arp`'),
        'password?': type('string').describe('if `type`==`radius`'),
        'type?': "'dns' | 'arp' | 'dhcp' | 'curl' | 'radius' | 'speedtest' | 'dhcp6'",
        'url?': type('string').describe('if `type`==`curl`'),
        'username?': type('string').describe('if `type`==`radius`'),
        'vlan_id?': 'number.integer',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdTraceroute: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        'host?': type('string').describe('host name'),
        'port?': type('number.integer').describe('when protocol=udp, the udp port to use'),
        'protocol?': type("'udp' | 'icmp'").describe('udp (default) /icmp'),
        'timeout?': type('number.integer').describe(
          'maximum time in seconds to wait for the response',
        ),
      }),
    )
    .output(type({ session: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdUnlocate: t.procedure
    .input(type({ site_id: 'string.uuid', device_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdUpgrade: t.procedure
    .input(type({ site_id: 'string.uuid', device_id: 'string.uuid', version: 'string' }))
    .output(
      type({
        status: "'starting' | 'inprogress' | 'success' | 'error' | 'scheduled'",
        status_id: type('number.integer').describe('the internal status id'),
        timestamp: type('number').describe('timestamp'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesDeviceIdVc: t.procedure
    .input(type({ site_id: 'string.uuid', device_id: 'string.uuid' }))
    .output(type({ 'id?': DeviceSwitchVcSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdDevicesDeviceIdVc: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        'member?': type('number.integer').describe('Only if `op`==`renumber`'),
        'members?': type(
          type({
            'mac?': type('string').describe(
              'same as the mac of device_id. Required if `op`==`add`',
            ),
            'member?': type('number.integer').describe(
              'Required if `op`==`remove`. Optional if `op`==`add`',
            ),
            'vc_ports?': type('string[]').describe('Optional. Only if `op`==`add`'),
            'vc_role?': type("'master' | 'backup' | 'linecard'").describe(
              'Optional. Only if `op`==`add`',
            ),
          }),
        ).array(),
        'new-member?': type('number.integer').describe('Only if `op`==`renumber`'),
        'op?': "'add' | 'remove' | 'renumber'",
      }),
    )
    .output(type({ 'id?': DeviceSwitchVcSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdVc: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        'member?': type('number.integer').describe('Only if `op`==`renumber`'),
        'members?': type(
          type({
            'mac?': type('string').describe(
              'same as the mac of device_id. Required if `op`==`add`',
            ),
            'member?': type('number.integer').describe(
              'Required if `op`==`remove`. Optional if `op`==`add`',
            ),
            'vc_ports?': type('string[]').describe('Optional. Only if `op`==`add`'),
            'vc_role?': type("'master' | 'backup' | 'linecard'").describe(
              'Optional. Only if `op`==`add`',
            ),
          }),
        ).array(),
        'new-member?': type('number.integer').describe('Only if `op`==`renumber`'),
        'op?': "'add' | 'remove' | 'renumber'",
      }),
    )
    .output(type({ 'id?': DeviceSwitchVcSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdDevicesDeviceIdVc: t.procedure
    .input(type({ site_id: 'string.uuid', device_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdVcVcPort: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        members: type(type(type({ member: 'number', 'vc_ports?': 'string[]' })).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        op: "'set' | 'delete'",
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdEventsFastRoam: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'type?': "'success' | 'fail' | 'none'",
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': type('string').describe(
          'the link to query next set of results. value is null if no next page exists.',
        ),
        results: type(
          type(
            type({
              ap_mac: 'string',
              client_mac: 'string',
              fromap: 'string',
              latency: 'number',
              ssid: 'string',
              'subtype?': 'string',
              timestamp: type('number').describe('timestamp of the event in nsec'),
              'type?': type("'success' | 'fail' | 'none' | 'poor' | 'pingpong' | 'slow'").describe(
                'success / fail / none / poor/ pingpong / slow',
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdEventsInterference: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        page: 'number.integer',
        results: type(
          type(
            type({
              ap_id: 'string.uuid',
              band: 'number.integer',
              channel_util: 'number',
              'channels?': 'number.integer[]',
              rssi: 'number',
              source: 'string',
              timestamp: 'number',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdEventsSystemCount: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'distinct?': "'type'",
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdEventsSystemSearch: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'type?': 'string',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(type(EventsDeviceApSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdEvpnTopologies: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(JunosEvpnTopologySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdEvpnTopologies: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'id?': 'string',
        'name?': 'string',
        'pod_names?': type({ '[string]': 'string' }).describe('Property key is the pod number'),
        switches: type(
          type({
            'deviceprofile_id?': 'string',
            'downlink_ips?': 'string[]',
            'downlinks?': 'string[]',
            'esilaglinks?': 'string[]',
            'evpn_id?': 'number.integer',
            'mac?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'pod?': type('number.integer >= 1 & number.integer <= 255').describe(
              'optionally, for distribution / access / esilag-access, they can be placed into different pods.\ne.g. \n* for CLOS, to group dist / access switches into pods\n* for ERB/CRB, to group dist / esilag-access into pods',
            ),
            'role?': type(
              "'core' | 'distribution' | 'access' | 'collapsed-core' | 'none' | 'esilag-access'",
            ).describe('use `role`==`none` to remove a switch from the topology'),
            'site_id?': 'string',
            'uplinks?': 'string[]',
          }),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(JunosEvpnTopologySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdEvpnTopologiesEvpnTopologyId: t.procedure
    .input(type({ site_id: 'string.uuid', evpn_topology_id: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdEvpnTopologiesEvpnTopologyId: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        evpn_topology_id: 'string.uuid',
        'id?': 'string',
        'name?': 'string',
        'pod_names?': type({ '[string]': 'string' }).describe('Property key is the pod number'),
        switches: type(
          type({
            'deviceprofile_id?': 'string',
            'downlink_ips?': 'string[]',
            'downlinks?': 'string[]',
            'esilaglinks?': 'string[]',
            'evpn_id?': 'number.integer',
            'mac?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'pod?': type('number.integer >= 1 & number.integer <= 255').describe(
              'optionally, for distribution / access / esilag-access, they can be placed into different pods.\ne.g. \n* for CLOS, to group dist / access switches into pods\n* for ERB/CRB, to group dist / esilag-access into pods',
            ),
            'role?': type(
              "'core' | 'distribution' | 'access' | 'collapsed-core' | 'none' | 'esilag-access'",
            ).describe('use `role`==`none` to remove a switch from the topology'),
            'site_id?': 'string',
            'uplinks?': 'string[]',
          }),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(JunosEvpnTopologySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdEvpnTopologiesEvpnTopologyId: t.procedure
    .input(type({ site_id: 'string.uuid', evpn_topology_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdGuests: t.procedure
    .input(type({ site_id: 'string.uuid', 'wlan_id?': 'string' }))
    .output(type(GuestSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdGuestsCount: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'distinct?': "'auth_method' | 'ssid' | 'company'",
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdGuestsSearch: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'wlan_id?': 'string',
        'auth_method?': 'string',
        'ssid?': 'string',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        next: 'string',
        results: type(
          type(
            type({
              ap: 'string',
              auth_method: 'string',
              authorized_expiring_time: 'number',
              authorized_time: 'number',
              company: 'string',
              email: 'string',
              name: 'string',
              ssid: 'string',
              timestamp: 'number',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdGuestsGuestMac: t.procedure
    .input(type({ site_id: 'string.uuid', guest_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
    .output(GuestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdGuestsGuestMac: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        guest_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
        'authorized?': type('boolean').describe('whether the guest is current authorized'),
        'authorized_expiring_time?': type('number.integer').describe(
          'when the authorization would expire',
        ),
        'authorized_time?': type('number.integer').describe('when the guest was authorized'),
        'company?': type('string').describe('optional, the info provided by user'),
        'email?': type('string.email').describe('optional, the info provided by user'),
        'field1?': type('string').describe('optional, the info provided by user'),
        'field2?': 'string',
        'field3?': 'string',
        'field4?': 'string',
        'mac?': type('string').describe('mac'),
        'minutes?': type('number.integer').describe('minutes, the maximum is 259200 (180 days)'),
        'name?': type('string').describe('optional, the info provided by user'),
        'ssid?': 'string',
        'wlan_id?': 'string.uuid',
      }),
    )
    .output(GuestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdGuestsGuestMac: t.procedure
    .input(type({ site_id: 'string.uuid', guest_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdInsightsClientClientMacMetric: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        client_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
        metric: 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
        'interval?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        interval: 'number.integer',
        results: type(type(type({})).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('results depends on the `metric`'),
        start: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdInsightsDeviceDeviceMacMetric: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        metric: 'string',
        device_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
        'interval?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        interval: 'number.integer',
        results: type('string | number.integer').array(),
        'rt?': 'string[]',
        start: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdInsightsRogues: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'type?': "'honeypot' | 'lan' | 'others' | 'spoof'",
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
        'interval?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': type('string').describe(
          'link to next set of results. If more results aren’t present, next is null.',
        ),
        results: type(
          type(
            type({
              ap_mac: type('string').describe(
                'mac of the device that had strongest signal strength for ssid/bssid pair',
              ),
              avg_rssi: type('number').describe(
                'average signal strength of ap_mac for ssid/bssid pair',
              ),
              bssid: type('string').describe('bssid of the network detected as threat'),
              channel: type('string').describe('channel over which ap_mac heard ssid/bssid pair'),
              'delta_x?': type('number').describe(
                'X position relative to the reporting AP (`ap_mac`)',
              ),
              'delta_y?': type('number').describe(
                'Y position relative to the reporting AP (`ap_mac`)',
              ),
              num_aps: type('number.integer').describe('num of aps that heard the ssid/bssid pair'),
              'seen_on_lan?': type('boolean').describe(
                'whether the reporting AP see a wireless client (on LAN) connecting to it',
              ),
              'ssid?': type('string').describe('ssid of the network detected as threat'),
              'times_heard?': type('number.integer').describe(
                'represents number of times the pair was heard in the interval. Each count roughly corresponds to a minute.',
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdInsightsRoguesClients: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
        'interval?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        next: 'string',
        results: type(
          type(
            type({
              annotation: 'string',
              ap_mac: 'string',
              avg_rssi: 'number',
              band: 'string',
              bssid: 'string',
              client_mac: 'string',
              num_aps: 'number.integer',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdInsightsMetric: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        metric: 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
        'interval?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        interval: 'number.integer',
        results: type(type(type({})).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('results depends on the `metric`'),
        start: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdLicensesUsages: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(
      type({
        org_entitled: type({ '[string]': 'number.integer' }).describe(
          'license entitlement for the entire org',
        ),
        svna_enabled: type('boolean').describe(
          'license entitlement for the Switch device whether SVNA enabled',
        ),
        trial_enabled: 'boolean',
        usages: type({ '[string]': 'number.integer' }).describe(
          'subscriptions and their quantities',
        ),
        vna_enabled: type('boolean').describe(
          'license entitlement for the AP device whether VNA enabled',
        ),
        wvna_enabled: type('boolean').describe(
          'license entitlement for the Gateway device whether WVNA enabled',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdLocationCoverage: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'map_id?': 'string',
        'type?': "'sdkclient' | 'client' | 'asset'",
        'duration?': "'1d' | '5h' | '1h' | '30m'",
        'resolution?': "'default' | 'fine'",
        'client_type?': 'string',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
      }),
    )
    .output(
      type({
        beams_means: type('number[][]').describe(
          'list of [x, y, mean]s, x/y are in meters (UI would need to use map.ppm to calulate the pixel location from top-left).',
        ),
        end: 'number.integer',
        gridsize: type('number').describe('the size of grid, in meter'),
        result_def: type('string[]').describe('list of names annotating the fields in results'),
        results: type('number[][]').describe('list of results, see result_def.'),
        start: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdLocationMlCurrent: t.procedure
    .input(type({ site_id: 'string.uuid', 'map_id?': 'string' }))
    .output(
      type(type(type({})).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdLocationMlDefaults: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(
      type(type(type({})).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdLocationMlDeviceDeviceId: t.procedure
    .input(type({ site_id: 'string.uuid', device_id: 'string.uuid', body: ModelMlSchema }))
    .output(
      type(type(type({})).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdLocationMlDeviceDeviceId: t.procedure
    .input(type({ site_id: 'string.uuid', device_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdLocationMlMapMapId: t.procedure
    .input(type({ site_id: 'string.uuid', map_id: 'string.uuid', body: ModelMlSchema }))
    .output(
      type(type(type({})).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdLocationMlMapMapId: t.procedure
    .input(type({ site_id: 'string.uuid', map_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdLocationMlResetMapMapId: t.procedure
    .input(type({ site_id: 'string.uuid', map_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdLocationMlUpdates: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'device_id?': 'string',
        'map_ip?': 'string',
        'client_type?': 'string',
        'duration?': 'string',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'interval?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        interval: 'number.integer',
        start: 'number.integer',
        updates: type(
          type(
            type({
              client_type: 'string',
              completed: 'number',
              int: 'number',
              level: 'number',
              ple: 'number',
              timestamp: 'number',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdMaps: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type(MapSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMaps: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'created_time?': 'number',
        'flags?': type({}).describe('name/val pair objects for location engine to use'),
        'for_site?': 'boolean',
        'height?': type('number').describe('when type=image, height of the image map'),
        'height_m?': 'number',
        'id?': 'string.uuid',
        'latlng_br?': type({ 'lat?': 'string', 'lng?': 'string' }).describe(
          'when type=google, latitude / longitude of the bottom-right corner',
        ),
        'latlng_tl?': type({ 'lat?': 'string', 'lng?': 'string' }).describe(
          'when type=google, latitude / longitude of the top-left corner',
        ),
        'locked?': type('boolean').describe('whether this map is considered locked down'),
        'modified_time?': 'number',
        'name?': type('string').describe('The name of the map'),
        'occupancy_limit?': 'number.integer',
        'org_id?': 'string.uuid',
        'orientation?': type('number').describe(
          'orientation of the map, 0 means up is north, 90 means up is west',
        ),
        'origin_x?': type('number').describe('the user-annotated x origin, pixels'),
        'origin_y?': type('number').describe('the user-annotated y origin, pixels'),
        'ppm?': type('number').describe('when type=image, pixels per meter'),
        'sitesurvey_path?': type(
          type(
            type({
              'coordinate?': 'string',
              'id?': 'string.uuid',
              'name?': 'string',
              'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .describe('sitesurvey_path'),
        'thumbnail_url?': type('string').describe(
          'when type=image, the url for the thumbnail image / preview',
        ),
        'type?': "'image' | 'google'",
        'url?': type('string').describe('when type=image, the url'),
        'use_auto_orientation?': type('boolean').describe(
          'whether this map uses autooreintation values or ignores them',
        ),
        'use_auto_placement?': type('boolean').describe(
          'whether this map uses autoplacement values or ignores them',
        ),
        'view?': type("'roadmap' | 'satellite' | 'hybrid' | 'terrain' | null").describe(
          'when type=google',
        ),
        'wall_path?': type({
          'coordinate?': 'string',
          'name?': 'string',
          'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
        }).describe('a JSON blob for wall definition (same format as wayfinding_path)'),
        'wayfinding?': type({
          'micello?': type({
            'account_key?': 'string',
            'default_level_id?': 'number.integer',
            'map_id?': 'string.uuid',
          }),
          'snap_to_path?': 'boolean',
        }).describe('properties related to wayfinding'),
        'wayfinding_path?': type({
          'coordinate?': 'string',
          'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
        }).describe('a JSON blob for wayfinding (using Dijkstra’s algorithm)'),
        'width?': type('number').describe('when type=image, width of the image map'),
        'width_m?': 'number',
      }),
    )
    .output(MapSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMapsImport: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(
      type({
        aps: type(
          type(
            type({
              'action?':
                "'placed' | 'assigned-placed' | 'named-placed' | 'assigned-named-placed' | 'ignored'",
              'floorplan_id?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'height?': 'number',
              mac: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'map_id?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'orientation?': 'number',
              'reason?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'floorplans?': type(
          type(
            type({
              'action?': "'imported' | 'ignored'",
              'id?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'map_id?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'name?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'reason?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        site_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'summary?': type({
          num_ap_assigned: 'number',
          'num_inv_assigned?': 'number',
          'num_map_assigned?': 'number',
        }),
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdMapsMapId: t.procedure
    .input(type({ site_id: 'string.uuid', map_id: 'string.uuid' }))
    .output(MapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdMapsMapId: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        map_id: 'string.uuid',
        'created_time?': 'number',
        'flags?': type({}).describe('name/val pair objects for location engine to use'),
        'for_site?': 'boolean',
        'height?': type('number').describe('when type=image, height of the image map'),
        'height_m?': 'number',
        'id?': 'string.uuid',
        'latlng_br?': type({ 'lat?': 'string', 'lng?': 'string' }).describe(
          'when type=google, latitude / longitude of the bottom-right corner',
        ),
        'latlng_tl?': type({ 'lat?': 'string', 'lng?': 'string' }).describe(
          'when type=google, latitude / longitude of the top-left corner',
        ),
        'locked?': type('boolean').describe('whether this map is considered locked down'),
        'modified_time?': 'number',
        'name?': type('string').describe('The name of the map'),
        'occupancy_limit?': 'number.integer',
        'org_id?': 'string.uuid',
        'orientation?': type('number').describe(
          'orientation of the map, 0 means up is north, 90 means up is west',
        ),
        'origin_x?': type('number').describe('the user-annotated x origin, pixels'),
        'origin_y?': type('number').describe('the user-annotated y origin, pixels'),
        'ppm?': type('number').describe('when type=image, pixels per meter'),
        'sitesurvey_path?': type(
          type(
            type({
              'coordinate?': 'string',
              'id?': 'string.uuid',
              'name?': 'string',
              'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .describe('sitesurvey_path'),
        'thumbnail_url?': type('string').describe(
          'when type=image, the url for the thumbnail image / preview',
        ),
        'type?': "'image' | 'google'",
        'url?': type('string').describe('when type=image, the url'),
        'use_auto_orientation?': type('boolean').describe(
          'whether this map uses autooreintation values or ignores them',
        ),
        'use_auto_placement?': type('boolean').describe(
          'whether this map uses autoplacement values or ignores them',
        ),
        'view?': type("'roadmap' | 'satellite' | 'hybrid' | 'terrain' | null").describe(
          'when type=google',
        ),
        'wall_path?': type({
          'coordinate?': 'string',
          'name?': 'string',
          'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
        }).describe('a JSON blob for wall definition (same format as wayfinding_path)'),
        'wayfinding?': type({
          'micello?': type({
            'account_key?': 'string',
            'default_level_id?': 'number.integer',
            'map_id?': 'string.uuid',
          }),
          'snap_to_path?': 'boolean',
        }).describe('properties related to wayfinding'),
        'wayfinding_path?': type({
          'coordinate?': 'string',
          'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
        }).describe('a JSON blob for wayfinding (using Dijkstra’s algorithm)'),
        'width?': type('number').describe('when type=image, width of the image map'),
        'width_m?': 'number',
      }),
    )
    .output(MapSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdMapsMapId: t.procedure
    .input(type({ site_id: 'string.uuid', map_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMapsMapIdAutoOrient: t.procedure
    .input(type({ map_id: 'string.uuid', site_id: 'string.uuid' }))
    .output(
      type({
        'state?': type("'Not Started' | 'Enqueued' | 'Oriented'").describe(
          'The state of auto orient for a given map derived from an Enum',
        ),
        'time_queued?': type('number').describe(
          'Time when auto orient process was last queued for this map',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdMapsMapIdAutoOrient: t.procedure
    .input(type({ map_id: 'string.uuid', site_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdMapsMapIdAutoPlacement: t.procedure
    .input(type({ site_id: 'string.uuid', map_id: 'string.uuid' }))
    .output(
      type({
        'estimated_time_left?': type('number').describe('estimate of the time to completion'),
        'state?': type("'Not Started' | 'In Progress' | 'Localized'").describe(
          'The state of autoplacement for a given map.',
        ),
        'time_queued?': type('number').describe(
          'Time when autoplacement process was last queued for this map',
        ),
        'time_stopped?': type('number').describe(
          'time when autoplacement finished whether complete or prematurely terminated.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMapsMapIdAutoPlacement: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        map_id: 'string.uuid',
        'device_ids?': type('string[]').describe('list of device macs'),
        'force_collection?': type('boolean').describe(
          '* If `force_collection`==`false`: the API Iattempts to start localization with existing data. \n* If `force_collection`==`true`: maintenance the API attempts to start orchestration.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdMapsMapIdAutoPlacement: t.procedure
    .input(type({ site_id: 'string.uuid', map_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMapsMapIdClearAutoOrient: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        map_id: 'string.uuid',
        'device_ids?': type('string[]').describe('list of device macs'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMapsMapIdClearAutoplacement: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        map_id: 'string.uuid',
        'device_ids?': type('string[]').describe('list of device macs'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMapsMapIdImage: t.procedure
    .input(type({ site_id: 'string.uuid', map_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdMapsMapIdImage: t.procedure
    .input(type({ site_id: 'string.uuid', map_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMapsMapIdReplace: t.procedure
    .input(type({ site_id: 'string.uuid', map_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMapsMapIdRevertAutoOrient: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        map_id: 'string.uuid',
        'device_ids?': type('string[]').describe('list of device macs'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMapsMapIdRevertAutoplacement: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        map_id: 'string.uuid',
        'device_ids?': type('string[]').describe('list of device macs'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMapsMapIdSetMap: t.procedure
    .input(type({ site_id: 'string.uuid', map_id: 'string.uuid', 'device_ids?': 'string[]' }))
    .output(type({ 'locked?': 'string[]', 'moved?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMapsMapIdWayfindingImport: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        map_id: 'string.uuid',
        body: type(
          type({
            client_id: type('string.uuid').describe('the client id'),
            client_secret: type('string').describe('the client secret'),
            customer_id: type('number.integer').describe('the jibestream customer record id'),
            endpoint_url: type('string').describe('the map contents endpoint host'),
            map_id: type('string.uuid').describe('the jibestream map id'),
            mmpp: type('number.integer').describe('millimeter per pixel'),
            ppm: type('number').describe('pixel per meter, same as the map JSON value.'),
            vendor_name: type("'jibestream'").describe('the vendor ‘jibestream’'),
            venue_id: type('number.integer').describe('the venue or organization id'),
          }),
        ).or(
          type({
            account_key: type('string').describe('the account key that has access to the map'),
            default_level_id: type('number.integer').describe('micello floor/level id'),
            map_id: type('string.uuid').describe('micello map id'),
            vendor_name: type("'micello'").describe('the vendor ‘micello’'),
          }),
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdMxedges: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type(MxedgeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMxedges: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'magic?': 'string',
        model: 'string',
        'modified_time?': 'number',
        'mxagent_registered?': 'boolean',
        'mxcluster_id?': type('string.uuid').describe('MxCluster this MxEdge belongs to'),
        'mxedge_mgmt?': type({ 'mist_password?': 'string', 'root_password?': 'string' }),
        name: 'string',
        'ntp_servers?': 'string[]',
        'oob_ip_config?': type({
          'dns?': type('string[]').describe('if `type`=`static`'),
          'gateway?': type('string').describe('if `type`=`static`'),
          'ip?': type('string').describe('if `type`=`static`'),
          'netmask?': type('string').describe('if `type`=`static`'),
          'type?': "'static' | 'dhcp'",
        }).describe('ip configuration of the Mist Edge out-of-band management interface'),
        'org_id?': 'string.uuid',
        'proxy?': type({ 'url?': type('string').describe('Proxy Configuration to talk to Mist') }),
        'services?': type('string[]').describe('list of services to run, tunterm only for now'),
        'tunterm_dhcpd_config?': type({
          'enabled?': 'boolean',
          'servers?': type('string[]').describe(
            'list of DHCP servers; required if `type`==`relay`',
          ),
          'type?': "'relay'",
        })
          .narrow((data) =>
            Object.entries(data).every(
              ([key, value]) =>
                ['enabled', 'servers', 'type'].includes(key) ||
                type({
                  'enabled?': 'boolean',
                  'servers?': type('string[]').describe(
                    'list of DHCP servers; required if `type`==`relay`',
                  ),
                  'type?': "'relay'",
                }).allows(value),
            ),
          )
          .describe('global and per-VLAN. The property key is the VLAN ID'),
        'tunterm_extra_routes?': type({ '[string]': type({ 'via?': 'string' }) }).describe(
          'The property key is a CIDR',
        ),
        'tunterm_igmp_snooping_config?': type({
          'enabled?': 'boolean',
          'querier?': type({
            'max_response_time?': type('number.integer').describe(
              'querier’s query response interval, in tenths-of-seconds',
            ),
            'mtu?': type('number.integer').describe(
              'the MTU we use (needed when forming large IGMPv3 Reports)',
            ),
            'query_interval?': type('number.integer').describe(
              'querier’s query interval, in seconds',
            ),
            'robustness?': type('number.integer >= 1 & number.integer <= 7').describe(
              'querier’s robustness ',
            ),
            'version?': type('number.integer').describe('querier’s maximum protocol version'),
          }),
          'vlan_ids?': type('number.integer[]').describe(
            'the list of vlans on which tunterm performs IGMP snooping',
          ),
        }),
        'tunterm_ip_config?': type({
          gateway: 'string',
          ip: type('string').describe('untagged VLAN'),
          netmask: 'string',
        }).describe('ip configuration of the Mist Tunnel interface'),
        'tunterm_monitoring?': type(SiteTuntermMonitoringSchema).array(),
        'tunterm_other_ip_configs?': type({
          '[string]': type({ ip: 'string', netmask: 'string' }),
        }).describe('ip configs by VLAN ID. The property key is the VLAN ID'),
        'tunterm_port_config?': type({
          'downstream_ports?': type('string[]').describe(
            'list of ports to be used for downstream (to AP) purpose',
          ),
          'separate_upstream_downstream?': type('boolean').describe(
            'weather to separate upstream / downstream ports. default is false where all ports will be used.',
          ),
          'upstream_port_vlan_id?': type('number.integer').describe(
            'native VLAN id for upstream ports',
          ),
          'upstream_ports?': type('string[]').describe(
            'list of ports to be used for upstrea purpose (to LAN)',
          ),
        }).describe('ethernet port configurations'),
        'tunterm_registered?': 'boolean',
        'tunterm_switch_config?': type({ 'enabled?': 'boolean' })
          .narrow((data) =>
            Object.entries(data).every(
              ([key, value]) =>
                ['enabled'].includes(key) ||
                type({
                  'port_vlan_id?': 'number.integer',
                  'vlan_ids?': type('number.integer | string').array(),
                }).allows(value),
            ),
          )
          .describe('if custom vlan settings are desired'),
        'versions?': type({ 'mxagent?': 'string', 'tuntnerm?': 'string' }),
      }),
    )
    .output(MxedgeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdMxedgesMxedgeId: t.procedure
    .input(type({ site_id: 'string.uuid', mxedge_id: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdMxedgesMxedgeId: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        mxedge_id: 'string.uuid',
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'magic?': 'string',
        model: 'string',
        'modified_time?': 'number',
        'mxagent_registered?': 'boolean',
        'mxcluster_id?': type('string.uuid').describe('MxCluster this MxEdge belongs to'),
        'mxedge_mgmt?': type({ 'mist_password?': 'string', 'root_password?': 'string' }),
        name: 'string',
        'ntp_servers?': 'string[]',
        'oob_ip_config?': type({
          'dns?': type('string[]').describe('if `type`=`static`'),
          'gateway?': type('string').describe('if `type`=`static`'),
          'ip?': type('string').describe('if `type`=`static`'),
          'netmask?': type('string').describe('if `type`=`static`'),
          'type?': "'static' | 'dhcp'",
        }).describe('ip configuration of the Mist Edge out-of-band management interface'),
        'org_id?': 'string.uuid',
        'proxy?': type({ 'url?': type('string').describe('Proxy Configuration to talk to Mist') }),
        'services?': type('string[]').describe('list of services to run, tunterm only for now'),
        'tunterm_dhcpd_config?': type({
          'enabled?': 'boolean',
          'servers?': type('string[]').describe(
            'list of DHCP servers; required if `type`==`relay`',
          ),
          'type?': "'relay'",
        })
          .narrow((data) =>
            Object.entries(data).every(
              ([key, value]) =>
                ['enabled', 'servers', 'type'].includes(key) ||
                type({
                  'enabled?': 'boolean',
                  'servers?': type('string[]').describe(
                    'list of DHCP servers; required if `type`==`relay`',
                  ),
                  'type?': "'relay'",
                }).allows(value),
            ),
          )
          .describe('global and per-VLAN. The property key is the VLAN ID'),
        'tunterm_extra_routes?': type({ '[string]': type({ 'via?': 'string' }) }).describe(
          'The property key is a CIDR',
        ),
        'tunterm_igmp_snooping_config?': type({
          'enabled?': 'boolean',
          'querier?': type({
            'max_response_time?': type('number.integer').describe(
              'querier’s query response interval, in tenths-of-seconds',
            ),
            'mtu?': type('number.integer').describe(
              'the MTU we use (needed when forming large IGMPv3 Reports)',
            ),
            'query_interval?': type('number.integer').describe(
              'querier’s query interval, in seconds',
            ),
            'robustness?': type('number.integer >= 1 & number.integer <= 7').describe(
              'querier’s robustness ',
            ),
            'version?': type('number.integer').describe('querier’s maximum protocol version'),
          }),
          'vlan_ids?': type('number.integer[]').describe(
            'the list of vlans on which tunterm performs IGMP snooping',
          ),
        }),
        'tunterm_ip_config?': type({
          gateway: 'string',
          ip: type('string').describe('untagged VLAN'),
          netmask: 'string',
        }).describe('ip configuration of the Mist Tunnel interface'),
        'tunterm_monitoring?': type(SiteTuntermMonitoringSchema).array(),
        'tunterm_other_ip_configs?': type({
          '[string]': type({ ip: 'string', netmask: 'string' }),
        }).describe('ip configs by VLAN ID. The property key is the VLAN ID'),
        'tunterm_port_config?': type({
          'downstream_ports?': type('string[]').describe(
            'list of ports to be used for downstream (to AP) purpose',
          ),
          'separate_upstream_downstream?': type('boolean').describe(
            'weather to separate upstream / downstream ports. default is false where all ports will be used.',
          ),
          'upstream_port_vlan_id?': type('number.integer').describe(
            'native VLAN id for upstream ports',
          ),
          'upstream_ports?': type('string[]').describe(
            'list of ports to be used for upstrea purpose (to LAN)',
          ),
        }).describe('ethernet port configurations'),
        'tunterm_registered?': 'boolean',
        'tunterm_switch_config?': type({ 'enabled?': 'boolean' })
          .narrow((data) =>
            Object.entries(data).every(
              ([key, value]) =>
                ['enabled'].includes(key) ||
                type({
                  'port_vlan_id?': 'number.integer',
                  'vlan_ids?': type('number.integer | string').array(),
                }).allows(value),
            ),
          )
          .describe('if custom vlan settings are desired'),
        'versions?': type({ 'mxagent?': 'string', 'tuntnerm?': 'string' }),
      }),
    )
    .output(MxedgeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdMxedgesMxedgeId: t.procedure
    .input(type({ site_id: 'string.uuid', mxedge_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMxedgesMxedgeIdSupport: t.procedure
    .input(type({ site_id: 'string', mxedge_id: 'string' }))
    .output(
      type({
        'created_time?': 'number.integer',
        'for_site?': 'boolean',
        'id?': 'string',
        'magic?': 'string',
        'model?': 'string',
        'modified_time?': 'number.integer',
        'mxagent_registered?': 'boolean',
        'mxcluster_id?': 'string.uuid',
        'name?': 'string',
        'org_id?': 'string',
        'services?': 'string[]',
        'site_id?': 'string',
        'status?': 'string',
        'tunterm_ip_config?': type({ 'gateway?': 'string', 'ip?': 'string', 'netmask?': 'string' }),
        'tunterm_port_config?': type({
          'downstream_ports?': 'string[]',
          'separate_upstream_downstream?': 'boolean',
          'upstream_ports?': 'string[]',
        }),
        'tunterm_registered?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMxtunnelsMxtunnelIdPreemptAps: t.procedure
    .input(type({ site_id: 'string', mxtunnel_id: 'string' }))
    .output(type({ preempted_aps: 'string[]' }).describe(''))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdOtherdevices: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'vendor?': 'string',
        'mac?': 'string',
        'serial?': 'string',
        'model?': 'string',
        'name?': 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
      }),
    )
    .output(type(DeviceOtherSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdPcaps: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
        'client_mac?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        next: 'string',
        results: type(
          type(
            type({ 'ap_macs?': 'string[]', timestamp: 'number', type: 'string', url: 'string' }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        'total?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdPcapsCapture: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(
      type({
        'ap_mac?': 'string | null',
        'aps?': type('string[]').describe('List of target APs to capture packets'),
        'client_mac?': 'string | null',
        'duration?': 'number.integer',
        'failed?': type('string[]').describe('List of APs where configuration attempt failed'),
        'gateways?': type('string[]').describe(
          'List of target Gateways to capture packets if a gateway capture type is specified',
        ),
        id: type('string.uuid').describe('unique id for the capture'),
        'includes_mcast?': 'boolean',
        'max_num_packets?': type('number.integer').describe(
          'max number of packets configured by user',
        ),
        'max_pkt_len?': 'number.integer',
        'num_packets?': type('number.integer').describe(
          'total number of packets captured by all AP, not applicable for type [client, new_assoc]',
        ),
        'ok?': type('string[]').describe(
          'List of target APs successfully configured to capture packets',
        ),
        'radiotap_tcpdump_expression?': type('string').describe(
          'when `type`==`radiotap`, radiotap_tcpdump_expression expression provided by the user',
        ),
        'scan_tcpdump_expression?': type('string').describe(
          'when `type`==`scan`, scan_tcpdump_expression provided by the user',
        ),
        'ssid?': 'string | null',
        'started_time?': 'number.integer',
        'tcpdump_expression?': type('string').describe(
          'tcpdump expression provided by the user (common)',
        ),
        type: "'new_assoc' | 'client' | 'wired' | 'wireless' | 'radiotap' | 'gateway'",
        'wired_tcpdump_expression?': type('string').describe(
          'when `type`==`wired`, wired_tcpdump_expression provided by the user',
        ),
        'wireless_tcpdump_expression?': type('string').describe(
          'when `type`==`‘wireless’`, wireless_tcpdump_expression provided by the user',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdPcapsCapture: t.procedure
    .input(type({ site_id: 'string.uuid', body: CaptureSchema }))
    .output(
      type({
        'ap_count?': 'number.integer',
        'aps?': 'string[]',
        'client_mac?': 'string | null',
        'duration?': 'number',
        'enabled?': 'boolean',
        'expiry?': 'number',
        'format?': 'string',
        id: 'string.uuid',
        'include_mcast?': 'boolean',
        'invalid_aps?': type({}),
        'max_pkt_len?': 'number.integer',
        'num_packets?': 'number.integer',
        org_id: 'string.uuid',
        'raw?': 'boolean',
        site_id: 'string.uuid',
        'ssid?': 'string | null',
        'tcpdump_parser_expression?': 'string | null',
        timestamp: 'number',
        type: 'string',
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdPcapsCapture: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdPsks: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'ssid?': 'string',
        'role?': 'string',
        'name?': 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
      }),
    )
    .output(type(PskSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdPsks: t.procedure
    .input(type({ site_id: 'string.uuid', body: type(PskSchema).array() }))
    .output(type(PskSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdPsks: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'admin_sso_id?': type('string').describe('sso id for psk created from psk portal'),
        'created_time?': 'number',
        'email?': type('string').describe('email to send psk expiring notifications to'),
        'expire_time?': type('number.integer | null').describe(
          'Expire time for this PSK key (epoch time in seconds). Default `null` (as no expiration)',
        ),
        'expiry_notification_time?': type('number.integer').describe(
          'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
        ),
        'id?': 'string.uuid',
        'mac?': type('string').describe(
          'if `usage`==`single`, the mac that this PSK ties to, empty if `auto-binding`',
        ),
        'max_usage?': type('number.integer').describe(
          'For Org PSK Only. Max concurrent users for this PSK key. Default is 0 (unlimited)',
        ),
        'modified_time?': 'number',
        name: 'string',
        'note?': 'string',
        'notify_expiry?': type('boolean').describe(
          'If set to true, reminder notification will be sent when psk is about to expire',
        ),
        'notify_on_create_or_edit?': type('boolean').describe(
          'If set to true, notification will be sent when psk is created or edited',
        ),
        'old_passphrase?': type('string').describe(
          'previous passphrase of the PSK if it has been rotated',
        ),
        'org_id?': 'string.uuid',
        passphrase: type('string')
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('passphrase of the PSK (8-63 character or 64 in hex)'),
        'role?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        ssid: type('string').describe('SSID this PSK should be applicable to'),
        'usage?': "'multi' | 'single'",
        'vlan_id?': type('number.integer').describe('VLAN for this PSK key'),
      }),
    )
    .output(PskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdPsksImport: t.procedure
    .input(type({ site_id: 'string.uuid', body: type(PskSchema).array() }))
    .output(type(PskSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdPsksPskId: t.procedure
    .input(type({ site_id: 'string.uuid', psk_id: 'string.uuid' }))
    .output(PskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdPsksPskId: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        psk_id: 'string.uuid',
        'admin_sso_id?': type('string').describe('sso id for psk created from psk portal'),
        'created_time?': 'number',
        'email?': type('string').describe('email to send psk expiring notifications to'),
        'expire_time?': type('number.integer | null').describe(
          'Expire time for this PSK key (epoch time in seconds). Default `null` (as no expiration)',
        ),
        'expiry_notification_time?': type('number.integer').describe(
          'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
        ),
        'id?': 'string.uuid',
        'mac?': type('string').describe(
          'if `usage`==`single`, the mac that this PSK ties to, empty if `auto-binding`',
        ),
        'max_usage?': type('number.integer').describe(
          'For Org PSK Only. Max concurrent users for this PSK key. Default is 0 (unlimited)',
        ),
        'modified_time?': 'number',
        name: 'string',
        'note?': 'string',
        'notify_expiry?': type('boolean').describe(
          'If set to true, reminder notification will be sent when psk is about to expire',
        ),
        'notify_on_create_or_edit?': type('boolean').describe(
          'If set to true, notification will be sent when psk is created or edited',
        ),
        'old_passphrase?': type('string').describe(
          'previous passphrase of the PSK if it has been rotated',
        ),
        'org_id?': 'string.uuid',
        passphrase: type('string')
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('passphrase of the PSK (8-63 character or 64 in hex)'),
        'role?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        ssid: type('string').describe('SSID this PSK should be applicable to'),
        'usage?': "'multi' | 'single'",
        'vlan_id?': type('number.integer').describe('VLAN for this PSK key'),
      }),
    )
    .output(PskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdPsksPskId: t.procedure
    .input(type({ site_id: 'string.uuid', psk_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdRfdiags: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(type(RfdiagResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdRfdiags: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'duration?': type('number.integer <= 180').describe(
          'recording length in seconds, max is 180. Default value is also 180.',
        ),
        'mac?': type('string').describe('if `type`==`client` or `asset`, mac of the device'),
        name: type('string').describe(
          'name of the recording, the name of the sdk client would be a good default choice',
        ),
        'sdkclient_id?': type('string.uuid').describe(
          'if `type`==`sdkclient`, sdkclient_id of this recording',
        ),
        type: type("'sdkclient' | 'client' | 'asset'").describe('sdkclient / client/ asset'),
      }),
    )
    .output(RfdiagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdRfdiagsRfdiagId: t.procedure
    .input(type({ site_id: 'string.uuid', rfdiag_id: 'string.uuid' }))
    .output(RfdiagResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdRfdiagsRfdiagId: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        rfdiag_id: 'string.uuid',
        'duration?': type('number.integer <= 180').describe(
          'recording length in seconds, max is 180. Default value is also 180.',
        ),
        'mac?': type('string').describe('if `type`==`client` or `asset`, mac of the device'),
        name: type('string').describe(
          'name of the recording, the name of the sdk client would be a good default choice',
        ),
        'sdkclient_id?': type('string.uuid').describe(
          'if `type`==`sdkclient`, sdkclient_id of this recording',
        ),
        type: type("'sdkclient' | 'client' | 'asset'").describe('sdkclient / client/ asset'),
      }),
    )
    .output(RfdiagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdRfdiagsRfdiagId: t.procedure
    .input(type({ site_id: 'string.uuid', rfdiag_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdRfdiagsRfdiagIdDownload: t.procedure
    .input(type({ site_id: 'string.uuid', rfdiag_id: 'string.uuid' }))
    .output(type('File').describe('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdRfdiagsRfdiagIdStop: t.procedure
    .input(type({ site_id: 'string.uuid', rfdiag_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdRoguesEventsCount: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'distinct?': "'bssid' | 'ssid' | 'ap' | 'type'",
        'type?': "'honeypot' | 'lan' | 'others' | 'spoof'",
        'ssid?': 'string',
        'bssid?': 'string',
        'ap_mac?': 'string',
        'channel?': 'string',
        'seen_on_lan?': 'boolean',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdRoguesEventsSearch: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'type?': "'honeypot' | 'lan' | 'others' | 'spoof'",
        'ssid?': 'string',
        'bssid?': 'string',
        'ap_mac?': 'string',
        'channel?': 'number.integer',
        'seen_on_lan?': 'boolean',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(type(EventsRogueSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdRoguesRogueBssid: t.procedure
    .input(type({ site_id: 'string.uuid', rogue_bssid: type('string').and(/^[0-9a-fA-F]{12}$/) }))
    .output(type({ manufacture: 'string', seen_as_client: 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdRoguesRogueBssidDeauthClients: t.procedure
    .input(type({ site_id: 'string.uuid', rogue_bssid: type('string').and(/^[0-9a-fA-F]{12}$/) }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdRrmCurrent: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(RrmSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdRrmCurrentDevicesDeviceIdBandBand: t.procedure
    .input(type({ site_id: 'string.uuid', device_id: 'string.uuid', band: "'24' | '5' | '6'" }))
    .output(
      type({
        results: type(
          type(
            type({
              channel: 'number.integer',
              noise: 'number',
              'other_rssi?': type('number').describe(
                'the avg RSSI heard from other APs (that does NOT belongs to the same site)',
              ),
              'other_ssid?': type('string').describe(
                'SSID from other AP that we heard from with the max RSSI',
              ),
              util_score: type('number').describe(
                'utilization score, 0-1, lower means less utilization (cleaner RF)',
              ),
              util_score_non_wifi: type('number').describe(
                'non-wifi utilization score, 0-1, lower means less utilization (cleaner RF)',
              ),
              util_score_other: type('number').describe(
                'other utilization score, 0-1, lower means less utilization (cleaner RF)',
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdRrmEvents: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        band: "'24' | '5' | '6'",
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': type('string').describe(
          'the link to query next set of results. value is null if no next page exists.',
        ),
        results: type(
          type(
            type({
              ap_id: 'string.uuid',
              band: type("'24' | '5' | '6'").describe(''),
              bandwidth: type('20 | 40 | 80 | 160').describe('channel width for the band'),
              channel: type('number.integer').describe('channel for the band from rrm'),
              event: type(
                "'triggered-site-rrm' | 'interference-ap-co-channel' | 'rrm-radar' | 'scheduled-site-rrm' | 'interference-ap-non-wifi' | 'radar-detected' | 'neighbor-ap-down' | 'neighbor-ap-recovered'",
              ).describe(
                'schedule-site-rrm / triggered-site-rrm / interference-ap-co-channel / rrm-radar',
              ),
              power: type('number.integer').describe('tx power of the radio'),
              pre_bandwidth: type('0 | 20 | 40 | 80 | 160').describe(
                '(previously) channel width for the band , 0 means no previously available',
              ),
              pre_channel: type('number.integer').describe(
                '(previously) channel for the band, 0 means no previously available',
              ),
              pre_power: type('number').describe(
                '(previously) tx power of the radio, 0 means no previously available',
              ),
              pre_usage: 'string',
              timestamp: type('number').describe('timestamp of the event'),
              usage: 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdRrmOptimize: t.procedure
    .input(type({ site_id: 'string.uuid', bands: type('string[]').describe('list of bands') }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdRssizones: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type(RssizoneSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdRssizones: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'created_time?': 'number',
        devices: type(
          type({
            device_id: 'string.uuid',
            rssi: type('number.integer').describe('RSSI threshold'),
          }),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('List of devices and the respective RSSI values to be considered in the zone'),
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'modified_time?': 'number',
        'name?': type('string').describe('The name of the zone'),
        'org_id?': 'string.uuid',
      }),
    )
    .output(RssizoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdRssizonesRssizoneId: t.procedure
    .input(type({ site_id: 'string.uuid', rssizone_id: 'string.uuid' }))
    .output(type(RssizoneSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdRssizonesRssizoneId: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        rssizone_id: 'string.uuid',
        'created_time?': 'number',
        devices: type(
          type({
            device_id: 'string.uuid',
            rssi: type('number.integer').describe('RSSI threshold'),
          }),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('List of devices and the respective RSSI values to be considered in the zone'),
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'modified_time?': 'number',
        'name?': type('string').describe('The name of the zone'),
        'org_id?': 'string.uuid',
      }),
    )
    .output(RssizoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdRssizonesRssizoneId: t.procedure
    .input(type({ site_id: 'string.uuid', rssizone_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSetting: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(SiteSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdSetting: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'additional_config_cmds?': type('string[]').describe(
          'additional CLI commands to append to the generated switches config ',
        ),
        'analytic?': type({
          'enabled?': type('boolean').describe(
            'enable Advanced Analytic feature (using SUB-ANA license)',
          ),
        }),
        'ap_matching?': type({
          'enabled?': 'boolean',
          'rules?': type(
            type({
              'match_model?': 'string',
              'name?': 'string',
              'port_config?': type({ '[string]': ApPortConfigSchema }).describe(
                'The property key is the interface(s) (e.g. "eth1,eth2")',
              ),
            }),
          ).array(),
        }),
        'ap_port_config?': type({
          'model_specific?': type({
            '[string]': type({ '[string]': ApPortConfigSchema }).describe(
              'the property key is the interface(s) (e.g. "eth1,eth2")',
            ),
          }).describe('the property key is the AP model (e.g "AP32")'),
        }),
        'auto_placement?': type({
          'orientation?': 'number',
          'x?': 'number',
          'y?': 'number',
        }).describe("if we're able to determine its x/y/orientation, this will be populated"),
        'auto_preemption?': AutoPreemptionSchema,
        'auto_upgrade?': SiteAutoUpgradeSchema,
        'blacklist_url?': 'string',
        'ble_config?': ApBleSchema,
        'config_auto_revert?': type('boolean').describe('whether to enable ap auto config revert'),
        'created_time?': 'number',
        'device_updown_threshold?': type('number.integer >= 0 & number.integer <= 30').describe(
          'sending AP_DISCONNECTED event in device-updowns only if AP_CONNECTED is not seen within the threshold, in minutes',
        ),
        'dns_servers?': type('string[]').describe('list of NTP servers'),
        'dns_suffix?': type('string[]').describe('list of NTP servers'),
        'enable_channel_144?': type('boolean').describe(
          'whether to enable channel 144 (some older clients may not support it)',
        ),
        'engagement?': SiteEngagementSchema,
        'evpn_options?': JunosEvpnOptionsSchema,
        'flags?': type({ '[string]': 'string' }).describe(
          'name/val pair objects for location engine to use',
        ),
        'for_site?': 'boolean',
        'gateway_additional_config_cmds?': type('string[]').describe(
          'additional CLI commands to append to the generated config for gateways\n\n**Note**: no check is done',
        ),
        'gateway_mgmt?': SiteGatewaySchema,
        'id?': 'string.uuid',
        'led?': ApLedSchema,
        'modified_time?': 'number',
        'mxedge?': type({
          'mist_das?': MxedgeDasSchema,
          'radsec?': MxclusterRadsecSchema,
        }).describe('site mist edges form a cluster of radsecproxy servers'),
        'mxedge_mgmt?': MxedgeMgmtSchema,
        'mxtunnels?': SiteMxtunnelSchema,
        'networks?': type({ '[string]': JunosNetworksSchema }).describe(
          'the property key is the network name',
        ),
        'ntp_servers?': type('string[]').describe('list of NTP servers'),
        'occupancy?': SiteOccupancyAnalyticsSchema,
        'org_id?': 'string.uuid',
        'ospf_areas?': type({ '[string]': JunosOspfAreasSchema }).describe(
          'the property key is the OSPF area',
        ),
        'persist_config_on_device?': type('boolean').describe('whether to store the config on AP'),
        'port_usages?': type({ 'dynamic?': JunosPortUsagesDynamicSchema })
          .narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['dynamic'].includes(key) || JunosPortUsagesSchema.allows(value),
            ),
          )
          .describe('the property key is the port usage name'),
        'proxy?': type({ 'url?': 'string' }).describe(
          'Proxy Configuration for APs and Site Edges to talk to Mist',
        ),
        'radio_config?': ApRadioSchema,
        'radius_config?': JunosRadiusConfigSchema,
        'remote_syslog?': RemoteSyslogSchema,
        'report_gatt?': type('boolean').describe(
          'whether AP should periodically connect to BLE devices and report GATT device info (device name, manufacturer name, serial number, battery %, temperature, humidity)',
        ),
        'rogue?': SiteRogueSchema,
        'rtsa?': type({
          'app_waking?': 'boolean',
          'disable_dead_reckoning?': 'boolean',
          'disable_pressure_sensor?': 'boolean',
          'enabled?': 'boolean',
          'track_asset?': type('boolean').describe('asset tracking related'),
        }).describe('managed mobility'),
        'simple_alert?': SimpleAlertSchema,
        'skyatp?': type({ 'enabled?': 'boolean', 'send_ip_mac_mapping?': 'boolean' }),
        'srx_app?': type({ 'enabled?': 'boolean' }),
        'ssh_keys?': type('string[]').describe(
          'when limit_ssh_access = true in Org Setting, list of SSH public keys provided by Mist Support to install onto APs (see Org:Setting)',
        ),
        'ssr?': SiteSsrSchema,
        'status_portal?': type({ 'enabled?': 'boolean', 'hostnames?': 'string[]' }),
        'switch_matching?': type({
          'additional_config_cmds?': type('string[]').describe(
            'additional CLI commands to append if this rule matches\nNOTE: no check is done',
          ),
          'enabled?': 'boolean',
          'rules?': type(
            type({
              'additionalProperty?': type('string').describe(
                'Property key is `match_name[x:y]`, where x and y are the first and the last characters of the string to match. Value is the string to match.',
              ),
              'match_model?': 'string',
              'name?': 'string',
              'port_config?': type({ '[string]': type({ 'usage?': 'string' }) }).describe(
                'Object key is a comma separated list of interface names or interface ranges (e.g. ge-0/0/0, ge-0/0/0-5)',
              ),
            }),
          ).array(),
        }),
        'switch_mgmt?': SiteSwitchSchema,
        'track_anonymous_devices?': type('boolean').describe(
          'whether to track anonymous BLE assets (requires ‘track_asset’ enabled)',
        ),
        'tunterm_monitoring?': type(SiteTuntermMonitoringSchema).array(),
        'tunterm_monitoring_disabled?': 'boolean',
        'vars?': type({ '[string]': type('string').describe('the property key is the var name') }),
        'vna?': type({
          'enabled?': type('boolean').describe(
            'enable Virtual Network Assistant (using SUB-VNA license). This applied to AP / Switch / Gateway',
          ),
        }),
        'vrf_instances?': type({ '[string]': JunosVrfInstanceSchema }).describe(
          'the property key is the network name',
        ),
        'vrrp_groups?': type({ '[string]': JunosVrrpGroupSchema }).describe(
          'the property key is the vrrp group',
        ),
        'wan_vna?': type({ 'enabled?': 'boolean' }),
        'watched_station_url?': 'string',
        'whitelist_url?': 'string',
        'wids?': SiteWidsSchema,
        'wifi?': SiteWifiSchema,
        'wired_vna?': type({ 'enabled?': 'boolean' }),
        'zone_occupancy_alert?': SiteZoneOccupancyAlertSchema,
      }),
    )
    .output(SiteSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdSettingBlacklist: t.procedure
    .input(type({ site_id: 'string.uuid', macs: 'string[]' }))
    .output(type({ 'macs?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdSettingBlacklist: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdSettingWatchedStation: t.procedure
    .input(type({ site_id: 'string.uuid', macs: 'string[]' }))
    .output(type({ 'macs?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdSettingWatchedStation: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdSettingWhitelist: t.procedure
    .input(type({ site_id: 'string.uuid', macs: 'string[]' }))
    .output(type({ 'macs?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdSettingWhitelist: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSkyatpEventsCount: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'distinct?': "'type' | 'mac' | 'device_mac' | 'threat_level'",
        'type?': 'string',
        'mac?': 'string',
        'device_mac?': 'string',
        'threat_level?': 'number.integer',
        'ip address?': 'string.ip.v4',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSkyatpEventsSearch: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'type?': 'string',
        'mac?': 'string',
        'device_mac?': 'string',
        'threat_level?': 'number.integer',
        'ip address?': 'string.ip.v4',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(type(EventsSkyatpSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricClassifierClassifierSummary: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'ap' | 'switch' | 'gateway' | 'client'",
        scope_id: 'string',
        metric: 'string',
        classifier: 'string',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(SleClassifierSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricClassifiers: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'ap' | 'switch' | 'gateway' | 'client'",
        scope_id: 'string',
        metric: 'string',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricHistogram: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'ap' | 'switch' | 'gateway' | 'client'",
        scope_id: 'string',
        metric: 'string',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(SleHistogramSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactSummary: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'ap' | 'switch' | 'gateway' | 'client'",
        scope_id: 'string',
        metric: 'string',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
        'fields?':
          "'wlan' | 'device_type' | 'device_os' | 'band' | 'ap' | 'server' | 'mxedge' | 'switch' | 'client' | 'vlan' | 'interface' | 'chassis' | 'gateway' | 'peer_path' | 'gateway_zones'",
        'classifier?': 'string',
      }),
    )
    .output(SleImpactSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedApplications: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'switch' | 'gateway'",
        scope_id: 'string.uuid',
        metric: 'string',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
        'classifier?': 'string',
      }),
    )
    .output(SleImpactedApplicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedAps: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        scope: "'site'",
        scope_id: 'string.uuid',
        metric: 'string',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
        'classifier?': 'string',
      }),
    )
    .output(SleImpactedApsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedChassis: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'switch' | 'gateway'",
        scope_id: 'string.uuid',
        metric: 'string',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
        'classifier?': 'string',
      }),
    )
    .output(SleImpactedChassisSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedClients: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'switch' | 'gateway'",
        scope_id: 'string.uuid',
        metric: 'string',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
        'classifier?': 'string',
      }),
    )
    .output(SleImpactedClientsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedGateways: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        scope: "'site'",
        scope_id: 'string.uuid',
        metric: 'string',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
        'classifier?': 'string',
      }),
    )
    .output(SleImpactedGatewaysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedInterfaces: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'switch' | 'gateway'",
        scope_id: 'string.uuid',
        metric: 'string',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
        'classifier?': 'string',
      }),
    )
    .output(SleImpactedInterfacesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedSwitches: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        scope: "'site'",
        scope_id: 'string.uuid',
        metric: 'string',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
        'classifier?': 'string',
      }),
    )
    .output(SleImpactedSwitchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedUsers: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'ap'",
        scope_id: 'string.uuid',
        metric: 'string',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
        'classifier?': 'string',
      }),
    )
    .output(SleImpactedUsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricSummary: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'ap' | 'switch' | 'gateway' | 'client'",
        scope_id: 'string',
        metric: 'string',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(SleSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricThreshold: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'ap' | 'switch' | 'gateway' | 'client'",
        scope_id: 'string',
        metric: 'string',
      }),
    )
    .output(SleThresholdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdSleScopeScopeIdMetricMetricThreshold: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'ap' | 'switch' | 'gateway' | 'client'",
        scope_id: 'string',
        metric: 'string',
        'default?': 'number',
        'direction?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'maximum?': 'number',
        'minimum?': 'number',
        'threshold?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'units?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(SleThresholdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdSleScopeScopeIdMetricMetricThreshold: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'ap' | 'switch' | 'gateway' | 'client'",
        scope_id: 'string',
        metric: 'string',
        'default?': 'number',
        'direction?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'maximum?': 'number',
        'minimum?': 'number',
        'threshold?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'units?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(SleThresholdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetrics: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'ap' | 'switch' | 'gateway' | 'client'",
        scope_id: 'string',
      }),
    )
    .output(type({ enabled: 'string[]', supported: 'string[]' }).describe(''))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSsrUpgradeUpgradeId: t.procedure
    .input(type({ site_id: 'string.uuid', upgrade_id: 'string.uuid' }))
    .output(
      type({
        channel: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'device_type?': 'string',
        id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        status: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        targets: type({
          failed: 'string[]',
          queued: 'string[]',
          success: 'string[]',
          upgrading: 'string[]',
        }),
        versions: type({}),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdSsrDeviceIdUpgrade: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        'channel?': type("'stable' | 'beta' | 'alpha'").describe('upgrade channel to follow'),
        'reboot_at?': type('number.integer').describe(
          'eboot start time in epoch seconds, default is start_time, -1 disables reboot',
        ),
        'start_time?': type('number.integer').describe(
          '128T firmware download start time in epoch seconds, default is now, -1 disables download',
        ),
        version: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('128T firmware version to upgrade (e.g. 5.3.0-93)'),
      }),
    )
    .output(SsrUpgradeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStats: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(StatsSiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsAppsCount: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'distinct?':
          "'ap' | 'wcid' | 'ssid' | 'wlan_id app' | 'device_mac' | 'src_ip' | 'port_id' | 'app' | 'category' | 'service'",
        'device_mac?': 'string',
        'app?': 'string',
        'wired?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsAssets: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(type(StatsAssetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsAssetsAssetId: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(StatsAssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsAssetsCount: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'distinct?':
          "'mac' | 'map_id' | 'ibeacon_uuid' | 'ibeacon_major' | 'ibeacon_minor' | 'eddystone_uid_namespace' | 'eddystone_uid_instance' | 'eddystone_url' | 'by' | 'name' | 'device_name'",
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsAssetsSearch: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'mac?': 'string',
        'map_id?': 'string.uuid',
        'ibeacon_uuid?': 'string.uuid',
        'ibeacon_major?': 'number.integer',
        'ibeacon_minor?': 'number.integer',
        'eddystone_uid_namespace?': 'string',
        'eddystone_uid_instance?': 'string',
        'eddystone_url?': 'string',
        'device_name?': 'string',
        'by?': 'string',
        'name?': 'string',
        'ap_mac?': 'string',
        'beam?': 'string',
        'rssi?': 'string',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        'next?': 'string',
        results: type(type(StatsAssetSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsBeacons: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(type(StatsBeaconSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsBgpPeersCount: t.procedure
    .input(type({ site_id: 'string.uuid', 'state?': 'string', 'distinct?': 'string' }))
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsBgpPeersSearch: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(
      type({
        'end?': 'number',
        'limit?': 'number.integer',
        'results?': type(StatsBgpSchema).array(),
        'start?': 'number',
        'total?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsCallsCount: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'distrinct?': "'mac'",
        'app?': 'string',
        'start?': 'string',
        'end?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsCallsSearch: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'mac?': 'string',
        'app?': 'string',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        'end?': 'number',
        'limit?': 'number.integer',
        'next?': 'string',
        'results?': type(StatsCallSchema).array(),
        'start?': 'number',
        'total?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsClients: t.procedure
    .input(type({ site_id: 'string.uuid', 'wired?': 'boolean' }))
    .output(type(type(StatsClientDetailSchema).or(StatsClientWiredSchema)).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsClientsClientMac: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        client_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
        'wired?': 'boolean',
      }),
    )
    .output(type(StatsClientDetailSchema).or(StatsClientWiredSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsDevices: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
        'type?': "'ap' | 'switch' | 'gateways' | 'all'",
        'status?': "'all' | 'connected' | 'disconnected'",
      }),
    )
    .output(
      type(
        type(type(StatsDeviceApSchema).or(StatsDeviceSwitchSchema)).or(StatsDeviceGatewaySchema),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsDevicesDeviceId: t.procedure
    .input(type({ site_id: 'string.uuid', device_id: 'string.uuid' }))
    .output(
      type(type(StatsDeviceApSchema).or(StatsDeviceSwitchSchema)).or(StatsDeviceGatewaySchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsDevicesDeviceIdClients: t.procedure
    .input(type({ site_id: 'string.uuid', device_id: 'string.uuid' }))
    .output(type(StatsClientSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsDiscoveredAssets: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(type(AssetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsDiscoveredSwitchMetricsSearch: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'scope?': "'site' | 'switch'",
        'type?':
          "'inactive_wired_vlans' | 'switch_ap_affinity' | 'poe_compliance' | 'version_compliance'",
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number',
        limit: 'number.integer',
        'next?': 'string',
        results: type(
          type({
            'details?': type({}),
            'org_id?': 'string',
            'scope?': 'string',
            'score?': 'number.integer',
            'site_id?': 'string',
            'timestamp?': 'number.integer',
            'type?': 'string',
          }),
        ).array(),
        start: 'number',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsDiscoveredSwitchesCount: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'distinct?': "'system_name' | 'version' | 'model' | 'mgmt_addr'",
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number',
        limit: 'number.integer',
        percentage: 'number.integer',
        results: type(type(type({ count: 'number.integer', system_name: 'string' })).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsDiscoveredSwitchesMetrics: t.procedure
    .input(type({ site_id: 'string.uuid', 'threshold?': 'string', 'system_name?': 'string' }))
    .output(
      type({
        inactive_wired_vlans: type({ details: type({}), score: 'number' }),
        poe_compliance: type({
          details: type({ total_aps: 'number.integer', total_power: 'number' }),
          score: 'number',
        }),
        switch_ap_affinity: type({
          details: type({ system_name: 'string[]', threshold: 'number' }),
          score: 'number',
        }),
        version_compliance: type({
          details: type({
            major_versions: type(
              type(
                type({ major_count: 'number', model: 'string', 'system_names?': 'string[]' }),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            total_switch_count: 'number.integer',
          }),
          score: 'number',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsDiscoveredSwitchesSearch: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'adopted?': 'boolean',
        'system_name?': 'string',
        'hostname?': 'string',
        'vendor?': 'string',
        'model?': 'string',
        'version?': 'string',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number',
        limit: 'number.integer',
        'next?': 'string',
        results: type(
          type(
            type({
              'adopted?': 'boolean',
              'aps?': type(
                type({
                  'hostname?': 'string',
                  'mac?': 'string',
                  'poe_status?': 'boolean',
                  'port?': 'string',
                  'port_id?': 'string',
                  'power_draw?': 'number',
                  'when?': 'string',
                }),
              )
                .array()
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              'chassis_id?': 'string[]',
              'for_site?': 'boolean',
              model: 'string',
              org_id: 'string.uuid',
              site_id: 'string.uuid',
              system_desc: 'string',
              system_name: 'string',
              timestamp: 'number',
              vendor: 'string',
              version: 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsFilteredAssets: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'duration?': 'string',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
      }),
    )
    .output(type(AssetOfInterestSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsGatewaysMetrics: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(
      type({
        'config_success?': type('number').describe('config success score'),
        'version_compliance?': type({
          'major_version?': type({
            '[string]': type({ 'major_count?': 'number.integer', 'major_version?': 'string' }),
          }),
          'score?': 'number',
          'type?': 'string',
        }).describe('version compliance score, major version for gateway, type'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsMapsMapIdClients: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        map_id: 'string.uuid',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(type(StatsClientSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsMapsMapIdDiscoveredAssets: t.procedure
    .input(type({ site_id: 'string.uuid', map_id: 'string.uuid' }))
    .output(type(StatsAssetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsMapsMapIdSdkclients: t.procedure
    .input(type({ site_id: 'string.uuid', map_id: 'string.uuid' }))
    .output(type(StatsSdkclientSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsMapsMapIdUnconnectedClients: t.procedure
    .input(type({ site_id: 'string.uuid', map_id: 'string.uuid' }))
    .output(type(StatsUnconnectedClientsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsMxedges: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type(StatsMxedgeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsMxedgesMxedgeId: t.procedure
    .input(type({ site_id: 'string.uuid', mxedge_id: 'string.uuid' }))
    .output(StatsMxedgeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsPortsCount: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'distinct?':
          "'port_id' | 'port_mac' | 'full_duplex' | 'mac' | 'neighbor_mac' | 'neighbor_port_desc' | 'neighbor_system_name' | 'poe_disabled' | 'poe_mode' | 'poe_on' | 'speed' | 'up'",
        'full_duplex?': 'boolean',
        'mac?': 'string',
        'neighbor_mac?': 'string',
        'neighbor_port_desc?': 'string',
        'neighbor_system_name?': 'string',
        'poe_disabled?': 'boolean',
        'poe_mode?': 'string',
        'poe_on?': 'boolean',
        'port_id?': 'string',
        'port_mac?': 'string',
        'power_draw?': 'number',
        'tx_pkts?': 'number.integer',
        'rx_pkts?': 'number.integer',
        'rx_bytes?': 'number.integer',
        'tx_bps?': 'number.integer',
        'rx_bps?': 'number.integer',
        'tx_mcast_pkts?': 'number.integer',
        'tx_bcast_pkts?': 'number.integer',
        'rx_mcast_pkts?': 'number.integer',
        'rx_bcast_pkts?': 'number.integer',
        'speed?': 'number.integer',
        'stp_state?': "'forwarding' | 'blocking' | 'learning' | 'listening' | 'disabled'",
        'stp_role?': "'designated' | 'backup' | 'alternate' | 'root' | 'root-prevented'",
        'auth_state?': "'init' | 'authenticated' | 'authenticating' | 'held'",
        'up?': 'boolean',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(type(type({ count: 'number.integer', mac: 'string' })).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsPortsSearch: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'full_duplex?': 'boolean',
        'mac?': 'string',
        'neighbor_mac?': 'string',
        'neighbor_port_desc?': 'string',
        'neighbor_system_name?': 'string',
        'poe_disabled?': 'boolean',
        'poe_mode?': 'string',
        'poe_on?': 'boolean',
        'port_id?': 'string',
        'port_mac?': 'string',
        'power_draw?': 'number',
        'tx_pkts?': 'number.integer',
        'rx_pkts?': 'number.integer',
        'rx_bytes?': 'number.integer',
        'tx_bps?': 'number.integer',
        'rx_bps?': 'number.integer',
        'tx_errors?': 'number.integer',
        'rx_errors?': 'number.integer',
        'tx_mcast_pkts?': 'number.integer',
        'tx_bcast_pkts?': 'number.integer',
        'rx_mcast_pkts?': 'number.integer',
        'rx_bcast_pkts?': 'number.integer',
        'speed?': 'number.integer',
        'mac_limit?': 'number.integer',
        'mac_count?': 'number.integer',
        'up?': 'boolean',
        'stp_state?': "'forwarding' | 'blocking' | 'learning' | 'listening' | 'disabled'",
        'stp_role?': "'designated' | 'backup' | 'alternate' | 'root' | 'root-prevented'",
        'xcvr_part_number?': 'string',
        'auth_state?': "'init' | 'authenticated' | 'authenticating' | 'held'",
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        results: type(StatsSwitchPortSchema).array(),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsSdkclientsSdkclientId: t.procedure
    .input(type({ site_id: 'string.uuid', sdkclient_id: 'string.uuid' }))
    .output(StatsSdkclientDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsSwitchPortsCount: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'distinct?':
          "'port_id' | 'port_mac' | 'full_duplex' | 'mac' | 'neighbor_mac' | 'neighbor_port_desc' | 'neighbor_system_name' | 'poe_disabled' | 'poe_mode' | 'poe_on' | 'speed' | 'up'",
        'full_duplex?': 'boolean',
        'mac?': 'string',
        'neighbor_mac?': 'string',
        'neighbor_port_desc?': 'string',
        'neighbor_system_name?': 'string',
        'poe_disabled?': 'boolean',
        'poe_mode?': 'string',
        'poe_on?': 'boolean',
        'port_id?': 'string',
        'port_mac?': 'string',
        'power_draw?': 'number',
        'tx_pkts?': 'number.integer',
        'rx_pkts?': 'number.integer',
        'rx_bytes?': 'number.integer',
        'tx_bps?': 'number.integer',
        'rx_bps?': 'number.integer',
        'tx_mcast_pkts?': 'number.integer',
        'tx_bcast_pkts?': 'number.integer',
        'rx_mcast_pkts?': 'number.integer',
        'rx_bcast_pkts?': 'number.integer',
        'speed?': 'number.integer',
        'stp_state?': "'forwarding' | 'blocking' | 'learning' | 'listening' | 'disabled'",
        'stp_role?': "'designated' | 'backup' | 'alternate' | 'root' | 'root-prevented'",
        'auth_state?': "'init' | 'authenticated' | 'authenticating' | 'held'",
        'up?': 'boolean',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(type(type({ count: 'number.integer', mac: 'string' })).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsSwitchPortsSearch: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'full_duplex?': 'boolean',
        'mac?': 'string',
        'neighbor_mac?': 'string',
        'neighbor_port_desc?': 'string',
        'neighbor_system_name?': 'string',
        'poe_disabled?': 'boolean',
        'poe_mode?': 'string',
        'poe_on?': 'boolean',
        'port_id?': 'string',
        'port_mac?': 'string',
        'power_draw?': 'number',
        'tx_pkts?': 'number.integer',
        'rx_pkts?': 'number.integer',
        'rx_bytes?': 'number.integer',
        'tx_bps?': 'number.integer',
        'rx_bps?': 'number.integer',
        'tx_mcast_pkts?': 'number.integer',
        'tx_bcast_pkts?': 'number.integer',
        'rx_mcast_pkts?': 'number.integer',
        'rx_bcast_pkts?': 'number.integer',
        'speed?': 'number.integer',
        'stp_state?': "'forwarding' | 'blocking' | 'learning' | 'listening' | 'disabled'",
        'stp_role?': "'designated' | 'backup' | 'alternate' | 'root' | 'root-prevented'",
        'auth_state?': "'init' | 'authenticated' | 'authenticating' | 'held'",
        'up?': 'boolean',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        limit: 'number.integer',
        results: type(StatsSwitchPortSchema).array(),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsSwitchesMetrics: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(
      type({
        'version_compliance?': type({
          'details?': type({
            'major_versions?': type(
              type({
                'major_count?': 'number.integer',
                'major_version?': 'string',
                'model?': 'string',
                'system_names?': type(type({})).array(),
              }),
            ).array(),
          }),
          'score?': 'number.integer',
          'total_switch_count?': 'number.integer',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsWxrules: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type(StatsWxruleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsZones: t.procedure
    .input(type({ site_id: 'string.uuid', 'map_id?': 'string' }))
    .output(type(StatsZoneSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsZoneTypeZoneId: t.procedure
    .input(
      type({ site_id: 'string.uuid', zone_type: "'zones' | 'rssizones'", zone_id: 'string.uuid' }),
    )
    .output(StatsZoneDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdSubscriptions: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdSubscriptions: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSyntheticTest: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(
      type({
        'end_time?': 'number.integer',
        'id?': 'string',
        'report_url?': 'string',
        'start_time?': 'number.integer',
        'status?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdSyntheticTest: t.procedure
    .input(type({ site_id: 'string.uuid', 'email?': 'string' }))
    .output(type({ 'email?': 'string', 'id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdUisettings: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type(CurdUiSettingsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdUisettings: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        created_time: 'number',
        'defaultScopeId?': 'string',
        'defaultScopeType?': 'string',
        'defaultTimeRange?': type({
          'end?': 'number.integer',
          'endDate?': 'string',
          'interval?': 'string',
          'name?': 'string',
          'shortName?': 'string',
          'start?': 'number.integer',
          'usePreset?': 'boolean',
        }),
        description: 'string',
        for_site: 'boolean',
        id: 'string.uuid',
        'isCustomDataboard?': 'boolean',
        'isScopeLinked?': 'boolean',
        'isTimeRangeLinked?': 'boolean',
        modified_time: 'number',
        'name?': 'string',
        org_id: 'string.uuid',
        purpose: 'string',
        'tiles?': type(
          type(
            type({
              'chartBand?': 'string',
              'chartColor?': 'string',
              'chartDirection?': 'string',
              'chartRankBy?': 'string',
              'chartType?': 'string',
              'colspan?': 'number.integer',
              'column?': 'number.integer',
              'hideEmptyRows?': 'boolean',
              'id?': 'string',
              'metric?': type({ 'apiName?': 'string' }),
              'name?': 'string',
              'row?': 'number.integer',
              'rowspan?': 'number.integer',
              'scopeId?': 'string',
              'scopeType?': 'string',
              'sortedColumns?': 'unknown',
              'timeRange?': type({
                'end?': 'number',
                'endDate?': 'string',
                'interval?': 'string',
                'name?': 'string',
                'shortName?': 'string',
                'start?': 'number.integer',
                'usePreset?': 'boolean',
              }),
              'trendType?': 'string',
              'vizType?': 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(CurdUiSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdUisettingsDerived: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(CurdUiSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdUisettingsUisettingId: t.procedure
    .input(type({ site_id: 'string.uuid', uisetting_id: 'string.uuid' }))
    .output(CurdUiSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdUisettingsUisettingId: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        uisetting_id: 'string.uuid',
        created_time: 'number',
        'defaultScopeId?': 'string',
        'defaultScopeType?': 'string',
        'defaultTimeRange?': type({
          'end?': 'number.integer',
          'endDate?': 'string',
          'interval?': 'string',
          'name?': 'string',
          'shortName?': 'string',
          'start?': 'number.integer',
          'usePreset?': 'boolean',
        }),
        description: 'string',
        for_site: 'boolean',
        id: 'string.uuid',
        'isCustomDataboard?': 'boolean',
        'isScopeLinked?': 'boolean',
        'isTimeRangeLinked?': 'boolean',
        modified_time: 'number',
        'name?': 'string',
        org_id: 'string.uuid',
        purpose: 'string',
        'tiles?': type(
          type(
            type({
              'chartBand?': 'string',
              'chartColor?': 'string',
              'chartDirection?': 'string',
              'chartRankBy?': 'string',
              'chartType?': 'string',
              'colspan?': 'number.integer',
              'column?': 'number.integer',
              'hideEmptyRows?': 'boolean',
              'id?': 'string',
              'metric?': type({ 'apiName?': 'string' }),
              'name?': 'string',
              'row?': 'number.integer',
              'rowspan?': 'number.integer',
              'scopeId?': 'string',
              'scopeType?': 'string',
              'sortedColumns?': 'unknown',
              'timeRange?': type({
                'end?': 'number',
                'endDate?': 'string',
                'interval?': 'string',
                'name?': 'string',
                'shortName?': 'string',
                'start?': 'number.integer',
                'usePreset?': 'boolean',
              }),
              'trendType?': 'string',
              'vizType?': 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(CurdUiSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdUisettingsUisettingId: t.procedure
    .input(type({ site_id: 'string.uuid', uisetting_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdVbeacons: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type(VbeaconSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdVbeacons: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'major?': type('number.integer').describe('bluetooth tag major'),
        'map_id?': type('string.uuid').describe('map where the device belongs to'),
        'message?': type('string').describe(
          'a message that can be displayed when the sdkclient gets near the vbeacon',
        ),
        'minor?': type('number.integer').describe('bluetooth tag minor'),
        'modified_time?': 'number',
        'name?': type('string').describe('name / label of the device'),
        'org_id?': 'string.uuid',
        'power?': type('number.integer >= -30 & number.integer <= 100').describe(
          'required if `power_mode`==`custom`, -30 - 100, in dBm. For default power_mode, power = 4 dBm.',
        ),
        'power_mode?': type("'default' | 'custom'").describe('default / custom'),
        'url?': type('string').describe('URL to show, optional'),
        'uuid?': type('string.uuid').describe('bluetooth tag UUID'),
        'wayfinding_nodename?': type('string').describe(
          'the name to be used in wayfinding_path or wayfinding_grid blob',
        ),
        'x?': type('number').describe('x in pixel'),
        'y?': type('number').describe('y in pixel'),
      }),
    )
    .output(VbeaconSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdVbeaconsVbeaconId: t.procedure
    .input(type({ site_id: 'string.uuid', vbeacon_id: 'string.uuid' }))
    .output(VbeaconSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdVbeaconsVbeaconId: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        vbeacon_id: 'string.uuid',
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'major?': type('number.integer').describe('bluetooth tag major'),
        'map_id?': type('string.uuid').describe('map where the device belongs to'),
        'message?': type('string').describe(
          'a message that can be displayed when the sdkclient gets near the vbeacon',
        ),
        'minor?': type('number.integer').describe('bluetooth tag minor'),
        'modified_time?': 'number',
        'name?': type('string').describe('name / label of the device'),
        'org_id?': 'string.uuid',
        'power?': type('number.integer >= -30 & number.integer <= 100').describe(
          'required if `power_mode`==`custom`, -30 - 100, in dBm. For default power_mode, power = 4 dBm.',
        ),
        'power_mode?': type("'default' | 'custom'").describe('default / custom'),
        'url?': type('string').describe('URL to show, optional'),
        'uuid?': type('string.uuid').describe('bluetooth tag UUID'),
        'wayfinding_nodename?': type('string').describe(
          'the name to be used in wayfinding_path or wayfinding_grid blob',
        ),
        'x?': type('number').describe('x in pixel'),
        'y?': type('number').describe('y in pixel'),
      }),
    )
    .output(VbeaconSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdVbeaconsVbeaconId: t.procedure
    .input(type({ site_id: 'string.uuid', vbeacon_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWebhooks: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type(WebhookSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdWebhooks: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'created_time?': 'number',
        'enabled?': type('boolean').describe('whether webhook is enabled'),
        'for_site?': 'boolean',
        'headers?': type(type({}))
          .or('null')
          .describe(
            'custom headers : the headers name and value must be string, total bytes of headers name and value must be less than 1000',
          ),
        'id?': 'string.uuid',
        'modified_time?': 'number',
        'name?': type('string | null').describe('name of the webhook'),
        'org_id?': 'string.uuid',
        'secret?': type('string | null').describe(
          'only if `type`=`http-post`\nwhen `secret` is provided, two HTTP headers will be added:\n  * X-Mist-Signature-v2: HMAC_SHA256(secret, body)\n  * X-Mist-Signature: HMAC_SHA1(secret, body)',
        ),
        'splunk_token?': type('string | null').describe(
          'splunk token (If splunk_token is not defined for a type Splunk webhook, it will not send, regardless if the webhook receiver is configured to accept it.)',
        ),
        'topics?': type(
          type.enumerated(
            'alarms',
            'asset-raw',
            'asset-raw-rssi',
            'audits',
            'client-join',
            'client-sessions',
            'device-events',
            'device-updowns',
            'discovered-raw-rssi',
            'location',
            'mxedge-events',
            'nac-sessions',
            'occupancy-alerts',
            'rssizone',
            'sdkclient-scan-data',
            'vbeacon',
            'wifi-conn-raw',
            'wifi-unconn-raw',
            'zone',
          ),
        )
          .array()
          .describe(
            'N.B. For org webhooks, only device-events/alarms/audits/client-join/client-sessions/nac-sessions topics are supported.',
          ),
        'type?': type("'http-post' | 'splunk' | null").describe(
          'http-post (default) / splunk / google-pubsub / aws-sns',
        ),
        'url?': 'string | null',
        'verify_cert?': type('boolean').describe(
          'when url uses HTTPS, whether to verify the certificate',
        ),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWebhooksWebhookId: t.procedure
    .input(type({ site_id: 'string.uuid', webhook_id: 'string.uuid' }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdWebhooksWebhookId: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        webhook_id: 'string.uuid',
        'created_time?': 'number',
        'enabled?': type('boolean').describe('whether webhook is enabled'),
        'for_site?': 'boolean',
        'headers?': type(type({}))
          .or('null')
          .describe(
            'custom headers : the headers name and value must be string, total bytes of headers name and value must be less than 1000',
          ),
        'id?': 'string.uuid',
        'modified_time?': 'number',
        'name?': type('string | null').describe('name of the webhook'),
        'org_id?': 'string.uuid',
        'secret?': type('string | null').describe(
          'only if `type`=`http-post`\nwhen `secret` is provided, two HTTP headers will be added:\n  * X-Mist-Signature-v2: HMAC_SHA256(secret, body)\n  * X-Mist-Signature: HMAC_SHA1(secret, body)',
        ),
        'splunk_token?': type('string | null').describe(
          'splunk token (If splunk_token is not defined for a type Splunk webhook, it will not send, regardless if the webhook receiver is configured to accept it.)',
        ),
        'topics?': type(
          type.enumerated(
            'alarms',
            'asset-raw',
            'asset-raw-rssi',
            'audits',
            'client-join',
            'client-sessions',
            'device-events',
            'device-updowns',
            'discovered-raw-rssi',
            'location',
            'mxedge-events',
            'nac-sessions',
            'occupancy-alerts',
            'rssizone',
            'sdkclient-scan-data',
            'vbeacon',
            'wifi-conn-raw',
            'wifi-unconn-raw',
            'zone',
          ),
        )
          .array()
          .describe(
            'N.B. For org webhooks, only device-events/alarms/audits/client-join/client-sessions/nac-sessions topics are supported.',
          ),
        'type?': type("'http-post' | 'splunk' | null").describe(
          'http-post (default) / splunk / google-pubsub / aws-sns',
        ),
        'url?': 'string | null',
        'verify_cert?': type('boolean').describe(
          'when url uses HTTPS, whether to verify the certificate',
        ),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdWebhooksWebhookId: t.procedure
    .input(type({ site_id: 'string.uuid', webhook_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdWebhooksWebhookIdPing: t.procedure
    .input(type({ site_id: 'string.uuid', webhook_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWiredClientsCount: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'distinct?': "'port_id' | 'vlan' | 'mac'",
        'mac?': 'string',
        'device_mac?': 'string',
        'port_id?': 'string',
        'vlan?': 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        distinct: 'string',
        end: 'number.integer',
        limit: 'number.integer',
        results: type(
          type(
            type({ count: 'number.integer' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['count'].includes(key) || type('string').allows(value),
              ),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWiredClientsSearch: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'device_mac?': 'string',
        'mac?': 'string',
        'port_id?': 'string',
        'vlan?': 'string',
        'ip address?': 'string.ip.v4',
        'manufacture?': 'string',
        'text?': 'string',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number',
        limit: 'number.integer',
        'next?': 'string',
        results: type(type(WiredClientResponseSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWlans: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type(WlanSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdWlans: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'acct_interim_interval?': type('number.integer >= 0 & number.integer <= 65535').describe(
          'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
        ),
        'acct_servers?': type(AcctServerSchema)
          .array()
          .describe(
            'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
          ),
        'airwatch?': WlanAirwatchSchema,
        'allow_ipv6_ndp?': type('boolean').describe(
          'only applicable when limit_bcast==true, which allows or disallows ipv6 Neighbor Discovery packets to go through',
        ),
        'allow_mdns?': type('boolean').describe(
          'only applicable when limit_bcast==true, which allows mDNS / Bonjour packets to go through',
        ),
        'allow_ssdp?': type('boolean').describe(
          'only applicable when `limit_bcast`==`tru`e, which allows SSDP',
        ),
        'ap_ids?': type('string.uuid[] | null').describe('list of device ids'),
        'app_limit?': type({
          'apps?': type({}).describe(
            'map from app key to bandwidth in kbps. app key defined in Get Application List',
          ),
          'enabled?': 'boolean',
          'wxtag_ids?': type({}).describe(
            'map from wxtag_id of Hostname Wxlan Tags to bandwidth in kbps',
          ),
        }).describe('bandwidth limiting for apps (applies to up/down)'),
        'app_qos?': WlanAppQosSchema,
        'apply_to?': "'site' | 'wxtags' | 'aps' | null",
        'arp_filter?': type('boolean').describe('whether to enable smart arp filter'),
        'auth?': WlanAuthSchema,
        'auth_server_selection?': type("'ordered' | 'unordered' | null").describe(
          'When ordered, AP will prefer and go back to the first server if possible',
        ),
        'auth_servers?': type(AuthServerSchema)
          .array()
          .describe(
            'list of RADIUS authentication servers, at least one is needed if `auth type`==`eap`, order matters where the first one is treated as primary',
          ),
        'auth_servers_nas_id?': type('string | null').describe(
          'optional, up to 48 bytes, will be dynamically generated if not provided. used only for authentication servers',
        ),
        'auth_servers_nas_ip?': type('string | null').describe('optional, NAS-IP-ADDRESS to use'),
        'auth_servers_retries?': type('number.integer').describe('radius auth session retries'),
        'auth_servers_timeout?': type('number.integer').describe('radius auth session timeout'),
        'band?': type('string').describe(
          '`band` is deprecated and kept for backward compability. Use bands instead',
        ),
        'band_steer?': type('boolean').describe(
          'whether to enable band_steering, this works only when band==both',
        ),
        'band_steer_force_band5?': type('boolean').describe(
          'force dual-band capable client to connect to 5G',
        ),
        'bands?': type("'24' | '5' | '6'")
          .array()
          .describe('list of radios that the wlan should apply to'),
        'block_blacklist_clients?': type('boolean').describe(
          'whether to block the clients in the blacklist (up to first 256 macs)',
        ),
        'bonjour?': WlanBonjourSchema,
        'cisco_cwa?': WlanCiscoCwaSchema,
        'client_limit_down?': type('number.integer').describe('kbps'),
        'client_limit_down_enabled?': type('boolean').describe(
          'if downlink limiting per-client is enabled',
        ),
        'client_limit_up?': type('number.integer').describe('kbps'),
        'client_limit_up_enabled?': type('boolean').describe(
          'if uplink limiting per-client is enabled',
        ),
        'coa_servers?': type(type(CoaServerSchema).array())
          .or('null')
          .describe('list of COA (change of authorization) servers, optional'),
        'created_time?': 'number',
        'disable_11ax?': type('boolean').describe('some old WLAN drivers may not be compatible'),
        'disable_ht_vht_rates?': type('boolean').describe('to disable ht or vht rates'),
        'disable_uapsd?': type('boolean').describe('whether to disable U-APSD'),
        'disable_v1_roam_notify?': type('boolean').describe(
          'disable sending v2 roam notification messages',
        ),
        'disable_v2_roam_notify?': type('boolean').describe(
          'disable sending v2 roam notification messages',
        ),
        'disable_wmm?': type('boolean').describe('whether to disable WMM'),
        'dns_server_rewrite?': type(
          type({
            'enabled?': 'boolean',
            'radius_groups?': type({}).describe(
              'map between radius_group and the desired DNS server (IPv4 only)',
            ),
          }),
        )
          .or('null')
          .describe(
            'for radius_group-based DNS server (rewrite DNS request depending on the Group RADIUS server returns)',
          ),
        'dtim?': 'number.integer',
        'dynamic_psk?': type(
          type({
            'default_psk?': type('string')
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
              .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
              .describe('default PSK to use if cloud WLC is not available, 8-63 characters'),
            'default_vlan_id?': 'number.integer | null',
            'enabled?': 'boolean',
            'source?': "'radius' | 'cloud_psks'",
            'vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null').array(),
          }),
        )
          .or('null')
          .describe(
            'for dynamic PSK where we get per-user PSK from Radius\ndynamic_psk allows PSK to be selected at runtime depending on context (wlan/site/user/...) thus following configurations are assumed (currently)\n- PSK will come from RADIUS server\n- AP sends client MAC as username ans password (i.e. `enable_mac_auth` is assumed)\n- AP sends BSSID:SSID as Caller-Station-ID\n- `auth_servers` is required\n- PSK will come from cloud WLC if source is cloud_psks\n- default_psk will be used if cloud WLC is not available\n- `multi_psk_only` and `psk` is ignored\n- `pairwise` can only be wpa2-ccmp (for now, wpa3 support on the roadmap)',
          ),
        'dynamic_vlan?': type(
          type({
            'default_vlan_id?': type(
              'number.integer >= 1 & number.integer <= 4094 | null',
            ).describe('vlan_id to use when there’s no match from RADIUS'),
            'enabled?': type('boolean').describe('whether to enable dynamic vlan'),
            'local_vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null')
              .array()
              .describe('vlan_ids to be locally bridged'),
            'type?': type("'standard' | 'airespace-interface-name' | null").describe(
              'standard (using Tunnel-Private-Group-ID, widely supported), airespace-interface-name (Airespace/Cisco)',
            ),
            'vlans?': type({ '[string]': 'string' }).describe(
              'map between vlan_id (as string) to airespace interface names (comma-separated) or null for stndard mapping',
            ),
          }),
        )
          .or('null')
          .describe('for 802.1x'),
        'enable_local_keycaching?': type('boolean').describe(
          'enable AP-AP keycaching via multicast',
        ),
        'enable_wireless_bridging?': type('boolean').describe(
          'whether to enable wireless bridging, which allows more broadcast packets to go through\n(allows forwarding of DHCP response to client not associated with the AP)',
        ),
        'enabled?': type('boolean').describe('if this wlan is enabled'),
        'for_site?': 'boolean',
        'hide_ssid?': type('boolean').describe('whether to hide SSID in beacon'),
        'hostname_ie?': type('boolean').describe(
          'include hostname inside IE in AP beacons / probe responses',
        ),
        'hotspot20?': WlanHotspot20Schema,
        'id?': 'string.uuid',
        'interface?': type(
          "'all' | 'eth0' | 'eth1' | 'eth2' | 'eth3' | 'wxtunnel' | 'mxtunnel' | 'site_mxedge'",
        ).describe('where this WLAN will be connected to'),
        'isolation?': type('boolean').describe('whether to allow clients to talk to each other'),
        'l2_isolation?': type('boolean').describe(
          'if isolation is enabled, whether to deny clients to talk to L2 on the LAN',
        ),
        'legacy_overds?': type('boolean').describe(
          'legacy devices requires the Over-DS (for Fast BSS Transition) bit set (while our chip doesn’t support it). Warning! Enabling this will cause problem for iOS devices.',
        ),
        'limit_bcast?': type('boolean').describe(
          'whether to limit broadcast packets going to wireless (i.e. only allow certain bcast packets to go through)',
        ),
        'limit_probe_response?': type('boolean').describe(
          'limit probe response base on some heuristic rules',
        ),
        'max_idletime?': type('number.integer >= 60 & number.integer <= 86400').describe(
          'max idle time in seconds',
        ),
        'mist_nac?': type({
          'enabled?': type('boolean').describe(
            'when enabled:\n* `auth_servers` is ignored\n* `acct_servers` is ignored\n* `auth_servers_*` are ignored\n* `coa_servers` is ignored\n* `radsec` is ignored',
          ),
        }),
        'modified_time?': 'number',
        'msp_id?': 'string.uuid',
        'mxtunnel?': type({}).describe(
          'when `interface`=`site_medge`, the definition of the Mist Tunnels (key is the name)',
        ),
        'mxtunnel_id?': type('string.uuid | null').describe(
          'when `interface`=`mxtunnel`, id of the Mist Tunnel',
        ),
        'mxtunnel_name?': type('string | null').describe(
          'when `interface`=`site_medge`, name of the mxtunnel that in mxtunnels under Site Setting',
        ),
        'no_static_dns?': type('boolean').describe(
          'whether to only allow client to use DNS that we’ve learned from DHCP response',
        ),
        'no_static_ip?': type('boolean').describe(
          'whether to only allow client that we’ve learned from DHCP exchange to talk',
        ),
        'org_id?': 'string.uuid',
        'portal?': WlanPortalSchema,
        'portal_allowed_hostnames?': type('string[]').describe(
          'list of hostnames without http(s):// (matched by substring)',
        ),
        'portal_allowed_subnets?': type('string[]').describe('list of CIDRs'),
        'portal_api_secret?': type('string | null').describe(
          'api secret (auto-generated) that can be used to sign guest authorization requests',
        ),
        'portal_denied_hostnames?': type('string[]').describe(
          'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
        ),
        'portal_image?': type('string.url | null').describe('Url of portal background image'),
        'portal_sso_url?': 'string | null',
        'portal_template_url?': type('string | null').describe(
          'N.B portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
        ),
        'qos?': type({
          'class?': "'background' | 'best_effort' | 'video' | 'voice'",
          'overwrite?': type('boolean').describe('whether to overwrite QoS'),
        }),
        'radsec?': RadsecSchema,
        'rateset?': type({ '5?': WlanDataratesSchema, '24?': WlanDataratesSchema }),
        'roam_mode?': "'none' | 'NONE' | 'OKC' | '11r' | null",
        'schedule?': type({
          'enabled?': 'boolean',
          'hours?': type({}).describe(
            'time ranges, the key is mon / tue / wed / thu / fri / sat / sun, the value is time range in “HH:MM-HH:MM” (24-hour format), the minimum resolution is 30 minute',
          ),
        }).describe('WLAN operating schedule, default is disabled'),
        'sle_excluded?': type('boolean').describe('whether to exclude this WLAN from SLE metrics'),
        ssid: type('string').describe('the name of the SSID'),
        'template_id?': 'string.uuid | null',
        'thumbnail?': type('string.url | null').describe(
          'Url of portal background image thumbnail',
        ),
        'use_eapol_v1?': type('boolean').describe(
          'if `auth.type`==’eap’ or ‘psk’, should only be set for legacy client, such as pre-2004, 802.11b devices',
        ),
        'vlan_enabled?': type('boolean').describe('if vlan tagging is enabled'),
        'vlan_id?': 'number.integer >= 1 & number.integer <= 4094 | null',
        'vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null')
          .array()
          .describe('list of VLAN ids'),
        'vlan_pooling?': type('boolean').describe(
          'vlan pooling allows AP to place client on different VLAN using a deterministic algorithm',
        ),
        'wlan_limit_down?': type('number.integer').describe('kbps'),
        'wlan_limit_down_enabled?': type('boolean').describe(
          'if downlink limiting for whole wlan is enabled',
        ),
        'wlan_limit_up?': type('number.integer').describe('kbps'),
        'wlan_limit_up_enabled?': type('boolean').describe(
          'if uplink limiting for whole wlan is enabled',
        ),
        'wxtag_ids?': type('string.uuid[] | null').describe('list of wxtag_ids'),
        'wxtunnel_id?': type('string | null').describe(
          'when `interface`=`wxtunnel`, id of the WXLAN Tunnel',
        ),
        'wxtunnel_remote_id?': type('string | null').describe(
          'when `interface`=`wxtunnel`, remote tunnel identifier',
        ),
      }),
    )
    .output(WlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWlansDerived: t.procedure
    .input(type({ site_id: 'string.uuid', 'resolve?': 'boolean' }))
    .output(type(WlanSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWlansWlanId: t.procedure
    .input(type({ site_id: 'string.uuid', wlan_id: 'string.uuid' }))
    .output(WlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdWlansWlanId: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        wlan_id: 'string.uuid',
        'acct_interim_interval?': type('number.integer >= 0 & number.integer <= 65535').describe(
          'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
        ),
        'acct_servers?': type(AcctServerSchema)
          .array()
          .describe(
            'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
          ),
        'airwatch?': WlanAirwatchSchema,
        'allow_ipv6_ndp?': type('boolean').describe(
          'only applicable when limit_bcast==true, which allows or disallows ipv6 Neighbor Discovery packets to go through',
        ),
        'allow_mdns?': type('boolean').describe(
          'only applicable when limit_bcast==true, which allows mDNS / Bonjour packets to go through',
        ),
        'allow_ssdp?': type('boolean').describe(
          'only applicable when `limit_bcast`==`tru`e, which allows SSDP',
        ),
        'ap_ids?': type('string.uuid[] | null').describe('list of device ids'),
        'app_limit?': type({
          'apps?': type({}).describe(
            'map from app key to bandwidth in kbps. app key defined in Get Application List',
          ),
          'enabled?': 'boolean',
          'wxtag_ids?': type({}).describe(
            'map from wxtag_id of Hostname Wxlan Tags to bandwidth in kbps',
          ),
        }).describe('bandwidth limiting for apps (applies to up/down)'),
        'app_qos?': WlanAppQosSchema,
        'apply_to?': "'site' | 'wxtags' | 'aps' | null",
        'arp_filter?': type('boolean').describe('whether to enable smart arp filter'),
        'auth?': WlanAuthSchema,
        'auth_server_selection?': type("'ordered' | 'unordered' | null").describe(
          'When ordered, AP will prefer and go back to the first server if possible',
        ),
        'auth_servers?': type(AuthServerSchema)
          .array()
          .describe(
            'list of RADIUS authentication servers, at least one is needed if `auth type`==`eap`, order matters where the first one is treated as primary',
          ),
        'auth_servers_nas_id?': type('string | null').describe(
          'optional, up to 48 bytes, will be dynamically generated if not provided. used only for authentication servers',
        ),
        'auth_servers_nas_ip?': type('string | null').describe('optional, NAS-IP-ADDRESS to use'),
        'auth_servers_retries?': type('number.integer').describe('radius auth session retries'),
        'auth_servers_timeout?': type('number.integer').describe('radius auth session timeout'),
        'band?': type('string').describe(
          '`band` is deprecated and kept for backward compability. Use bands instead',
        ),
        'band_steer?': type('boolean').describe(
          'whether to enable band_steering, this works only when band==both',
        ),
        'band_steer_force_band5?': type('boolean').describe(
          'force dual-band capable client to connect to 5G',
        ),
        'bands?': type("'24' | '5' | '6'")
          .array()
          .describe('list of radios that the wlan should apply to'),
        'block_blacklist_clients?': type('boolean').describe(
          'whether to block the clients in the blacklist (up to first 256 macs)',
        ),
        'bonjour?': WlanBonjourSchema,
        'cisco_cwa?': WlanCiscoCwaSchema,
        'client_limit_down?': type('number.integer').describe('kbps'),
        'client_limit_down_enabled?': type('boolean').describe(
          'if downlink limiting per-client is enabled',
        ),
        'client_limit_up?': type('number.integer').describe('kbps'),
        'client_limit_up_enabled?': type('boolean').describe(
          'if uplink limiting per-client is enabled',
        ),
        'coa_servers?': type(type(CoaServerSchema).array())
          .or('null')
          .describe('list of COA (change of authorization) servers, optional'),
        'created_time?': 'number',
        'disable_11ax?': type('boolean').describe('some old WLAN drivers may not be compatible'),
        'disable_ht_vht_rates?': type('boolean').describe('to disable ht or vht rates'),
        'disable_uapsd?': type('boolean').describe('whether to disable U-APSD'),
        'disable_v1_roam_notify?': type('boolean').describe(
          'disable sending v2 roam notification messages',
        ),
        'disable_v2_roam_notify?': type('boolean').describe(
          'disable sending v2 roam notification messages',
        ),
        'disable_wmm?': type('boolean').describe('whether to disable WMM'),
        'dns_server_rewrite?': type(
          type({
            'enabled?': 'boolean',
            'radius_groups?': type({}).describe(
              'map between radius_group and the desired DNS server (IPv4 only)',
            ),
          }),
        )
          .or('null')
          .describe(
            'for radius_group-based DNS server (rewrite DNS request depending on the Group RADIUS server returns)',
          ),
        'dtim?': 'number.integer',
        'dynamic_psk?': type(
          type({
            'default_psk?': type('string')
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
              .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
              .describe('default PSK to use if cloud WLC is not available, 8-63 characters'),
            'default_vlan_id?': 'number.integer | null',
            'enabled?': 'boolean',
            'source?': "'radius' | 'cloud_psks'",
            'vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null').array(),
          }),
        )
          .or('null')
          .describe(
            'for dynamic PSK where we get per-user PSK from Radius\ndynamic_psk allows PSK to be selected at runtime depending on context (wlan/site/user/...) thus following configurations are assumed (currently)\n- PSK will come from RADIUS server\n- AP sends client MAC as username ans password (i.e. `enable_mac_auth` is assumed)\n- AP sends BSSID:SSID as Caller-Station-ID\n- `auth_servers` is required\n- PSK will come from cloud WLC if source is cloud_psks\n- default_psk will be used if cloud WLC is not available\n- `multi_psk_only` and `psk` is ignored\n- `pairwise` can only be wpa2-ccmp (for now, wpa3 support on the roadmap)',
          ),
        'dynamic_vlan?': type(
          type({
            'default_vlan_id?': type(
              'number.integer >= 1 & number.integer <= 4094 | null',
            ).describe('vlan_id to use when there’s no match from RADIUS'),
            'enabled?': type('boolean').describe('whether to enable dynamic vlan'),
            'local_vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null')
              .array()
              .describe('vlan_ids to be locally bridged'),
            'type?': type("'standard' | 'airespace-interface-name' | null").describe(
              'standard (using Tunnel-Private-Group-ID, widely supported), airespace-interface-name (Airespace/Cisco)',
            ),
            'vlans?': type({ '[string]': 'string' }).describe(
              'map between vlan_id (as string) to airespace interface names (comma-separated) or null for stndard mapping',
            ),
          }),
        )
          .or('null')
          .describe('for 802.1x'),
        'enable_local_keycaching?': type('boolean').describe(
          'enable AP-AP keycaching via multicast',
        ),
        'enable_wireless_bridging?': type('boolean').describe(
          'whether to enable wireless bridging, which allows more broadcast packets to go through\n(allows forwarding of DHCP response to client not associated with the AP)',
        ),
        'enabled?': type('boolean').describe('if this wlan is enabled'),
        'for_site?': 'boolean',
        'hide_ssid?': type('boolean').describe('whether to hide SSID in beacon'),
        'hostname_ie?': type('boolean').describe(
          'include hostname inside IE in AP beacons / probe responses',
        ),
        'hotspot20?': WlanHotspot20Schema,
        'id?': 'string.uuid',
        'interface?': type(
          "'all' | 'eth0' | 'eth1' | 'eth2' | 'eth3' | 'wxtunnel' | 'mxtunnel' | 'site_mxedge'",
        ).describe('where this WLAN will be connected to'),
        'isolation?': type('boolean').describe('whether to allow clients to talk to each other'),
        'l2_isolation?': type('boolean').describe(
          'if isolation is enabled, whether to deny clients to talk to L2 on the LAN',
        ),
        'legacy_overds?': type('boolean').describe(
          'legacy devices requires the Over-DS (for Fast BSS Transition) bit set (while our chip doesn’t support it). Warning! Enabling this will cause problem for iOS devices.',
        ),
        'limit_bcast?': type('boolean').describe(
          'whether to limit broadcast packets going to wireless (i.e. only allow certain bcast packets to go through)',
        ),
        'limit_probe_response?': type('boolean').describe(
          'limit probe response base on some heuristic rules',
        ),
        'max_idletime?': type('number.integer >= 60 & number.integer <= 86400').describe(
          'max idle time in seconds',
        ),
        'mist_nac?': type({
          'enabled?': type('boolean').describe(
            'when enabled:\n* `auth_servers` is ignored\n* `acct_servers` is ignored\n* `auth_servers_*` are ignored\n* `coa_servers` is ignored\n* `radsec` is ignored',
          ),
        }),
        'modified_time?': 'number',
        'msp_id?': 'string.uuid',
        'mxtunnel?': type({}).describe(
          'when `interface`=`site_medge`, the definition of the Mist Tunnels (key is the name)',
        ),
        'mxtunnel_id?': type('string.uuid | null').describe(
          'when `interface`=`mxtunnel`, id of the Mist Tunnel',
        ),
        'mxtunnel_name?': type('string | null').describe(
          'when `interface`=`site_medge`, name of the mxtunnel that in mxtunnels under Site Setting',
        ),
        'no_static_dns?': type('boolean').describe(
          'whether to only allow client to use DNS that we’ve learned from DHCP response',
        ),
        'no_static_ip?': type('boolean').describe(
          'whether to only allow client that we’ve learned from DHCP exchange to talk',
        ),
        'org_id?': 'string.uuid',
        'portal?': WlanPortalSchema,
        'portal_allowed_hostnames?': type('string[]').describe(
          'list of hostnames without http(s):// (matched by substring)',
        ),
        'portal_allowed_subnets?': type('string[]').describe('list of CIDRs'),
        'portal_api_secret?': type('string | null').describe(
          'api secret (auto-generated) that can be used to sign guest authorization requests',
        ),
        'portal_denied_hostnames?': type('string[]').describe(
          'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
        ),
        'portal_image?': type('string.url | null').describe('Url of portal background image'),
        'portal_sso_url?': 'string | null',
        'portal_template_url?': type('string | null').describe(
          'N.B portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
        ),
        'qos?': type({
          'class?': "'background' | 'best_effort' | 'video' | 'voice'",
          'overwrite?': type('boolean').describe('whether to overwrite QoS'),
        }),
        'radsec?': RadsecSchema,
        'rateset?': type({ '5?': WlanDataratesSchema, '24?': WlanDataratesSchema }),
        'roam_mode?': "'none' | 'NONE' | 'OKC' | '11r' | null",
        'schedule?': type({
          'enabled?': 'boolean',
          'hours?': type({}).describe(
            'time ranges, the key is mon / tue / wed / thu / fri / sat / sun, the value is time range in “HH:MM-HH:MM” (24-hour format), the minimum resolution is 30 minute',
          ),
        }).describe('WLAN operating schedule, default is disabled'),
        'sle_excluded?': type('boolean').describe('whether to exclude this WLAN from SLE metrics'),
        ssid: type('string').describe('the name of the SSID'),
        'template_id?': 'string.uuid | null',
        'thumbnail?': type('string.url | null').describe(
          'Url of portal background image thumbnail',
        ),
        'use_eapol_v1?': type('boolean').describe(
          'if `auth.type`==’eap’ or ‘psk’, should only be set for legacy client, such as pre-2004, 802.11b devices',
        ),
        'vlan_enabled?': type('boolean').describe('if vlan tagging is enabled'),
        'vlan_id?': 'number.integer >= 1 & number.integer <= 4094 | null',
        'vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null')
          .array()
          .describe('list of VLAN ids'),
        'vlan_pooling?': type('boolean').describe(
          'vlan pooling allows AP to place client on different VLAN using a deterministic algorithm',
        ),
        'wlan_limit_down?': type('number.integer').describe('kbps'),
        'wlan_limit_down_enabled?': type('boolean').describe(
          'if downlink limiting for whole wlan is enabled',
        ),
        'wlan_limit_up?': type('number.integer').describe('kbps'),
        'wlan_limit_up_enabled?': type('boolean').describe(
          'if uplink limiting for whole wlan is enabled',
        ),
        'wxtag_ids?': type('string.uuid[] | null').describe('list of wxtag_ids'),
        'wxtunnel_id?': type('string | null').describe(
          'when `interface`=`wxtunnel`, id of the WXLAN Tunnel',
        ),
        'wxtunnel_remote_id?': type('string | null').describe(
          'when `interface`=`wxtunnel`, remote tunnel identifier',
        ),
      }),
    )
    .output(WlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdWlansWlanId: t.procedure
    .input(type({ site_id: 'string.uuid', wlan_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdWlansWlanIdPortalImage: t.procedure
    .input(type({ site_id: 'string.uuid', wlan_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdWlansWlanIdPortalTemplate: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        wlan_id: 'string.uuid',
        'accessCodeAlternateEmail?': type('string').describe(
          '“Please provide valid alternate email”',
        ),
        'alignment?': type('string').describe('defines alignment on portal. “left” is default.'),
        'authButtonAmazon?': type('string').describe('label for Amazon auth button'),
        'authButtonAzure?': type('string').describe('label for Azure auth button'),
        'authButtonEmail?': type('string').describe('label for Email auth button'),
        'authButtonFacebook?': type('string').describe('label for Facebook auth button'),
        'authButtonGoogle?': type('string').describe('label for Google auth button'),
        'authButtonMicrosoft?': type('string').describe('label for Microsoft auth button'),
        'authButtonPassphrase?': type('string').describe('label for passphrase auth button'),
        'authButtonSms?': type('string').describe('label for SMS auth button'),
        'authButtonSponsor?': type('string').describe('label for Sponsor auth button'),
        'authLabel?': type('string').describe('“Connect to WiFi with”'),
        'backLink?': type('string').describe('label of the link to go back to /logon'),
        'color?': type('string').describe('“#1074bc”'),
        'colorDark?': type('string').describe('“#0b5183”'),
        'colorLight?': type('string').describe('“#3589c6”'),
        'company?': type('boolean').describe('whether company field is required'),
        'companyError?': type('string').describe('error message when company not provided'),
        'companyLabel?': type('string').describe('label of company field'),
        'email?': type('boolean').describe('whether email field is required'),
        'emailAccessDomainError?': type('string').describe(
          'error message when a user has valid social login but doesn’t match specified email domains.',
        ),
        'emailCancel?': type('string').describe(
          'Label for cancel confirmation code submission using email auth',
        ),
        'emailCodeCancel?': 'string',
        'emailCodeError?': type('string').describe('“Please provide valid alternate email”'),
        'emailCodeFieldLabel?': type('string').describe('“Confirmation Code”'),
        'emailCodeMessage?': type('string').describe(
          '“Enter the access number that was sent to your email address.”',
        ),
        'emailCodeSubmit?': type('string').describe('“Sign In'),
        'emailCodeTitle?': type('string').describe('“Access Code”'),
        'emailError?': type('string').describe('error message when email not provided'),
        'emailFieldLabel?': type('string').describe('“Enter your email address”'),
        'emailLabel?': type('string').describe('label of email field'),
        'emailMessage?': type('string').describe(
          '“We will email you an authentication code which you can use to connect to the WiFi network.”',
        ),
        'emailSubmit?': type('string').describe(
          'Label for confirmation code submit button using email auth',
        ),
        'emailTitle?': type('string').describe('“Sign in with Email”'),
        'field1?': type('boolean').describe('whether to ask field1'),
        'field1Error?': type('string').describe('error message when field1 not provided'),
        'field1Label?': type('string').describe('label of field1'),
        'field1Required?': type('boolean').describe('whether field1 is required field'),
        'field2?': type('boolean').describe('whether to ask field2'),
        'field2Error?': type('string').describe('error message when field2 not provided'),
        'field2Label?': type('string').describe('label of field2'),
        'field2Required?': type('boolean').describe('whether field2 is required field'),
        'field3?': type('boolean').describe('whether to ask field3'),
        'field3Error?': type('string').describe('error message when field3 not provided'),
        'field3Label?': type('string').describe('label of field3'),
        'field3Required?': type('boolean').describe('whether field3 is required field'),
        'field4?': type('boolean').describe('whether to ask field4'),
        'field4Error?': type('string').describe('error message when field4 not provided'),
        'field4Label?': type('string').describe('label of field4'),
        'field4Required?': type('boolean').describe('whether field4 is required field'),
        'message?': type('string').describe('“Please enjoy the complimentary Wifi”'),
        'name?': type('boolean').describe('whether name field is required'),
        'nameError?': type('string').describe('error message when name not provided'),
        'nameLabel?': type('string').describe('label of name field'),
        'optout?': type('boolean').describe(
          'whether to display “Do Not Store My Personal Information”',
        ),
        'optoutLabel?': type('string').describe('label for “Do Not Store My Personal Information”'),
        pageTitle: type('string').describe('“Welcome”'),
        'passphraseCancel?': type('string').describe('“Cancel”'),
        'passphraseError?': type('string').describe(
          'error message when invalid passphrase is provided',
        ),
        'passphraseLabel?': type('string').describe('Passphrase'),
        'passphraseMessage?': type('string').describe('“Login using passphrase”'),
        'passphraseSubmit?': type('string').describe('“Sign in”'),
        'passphraseTitle?': type('string').describe('Title for passphrase details page'),
        'poweredBy?': type('boolean').describe('whether to show “Powered by Mist”'),
        'requiredFieldLabel?': type('string').describe('label to denote required field'),
        'signInLabel?': type('string').describe('label of the button to /signin'),
        'smsCarrierDefault?': type('string').describe('“Please Select”'),
        'smsCarrierError?': type('string').describe('“Please select a mobile carrier”'),
        'smsCarrierFieldLabel?': type('string').describe('label for mobile carrier drop-down list'),
        'smsCodeCancel?': type('string').describe('Label for cancel confirmation code submission'),
        'smsCodeError?': type('string').describe('error message when confirmation code is invalid'),
        'smsCodeFieldLabel?': type('string').describe('“Confirmation Code”'),
        'smsCodeMessage?': type('string').describe('“Enter the confirmation code”'),
        'smsCodeSubmit?': type('string').describe('Label for confirmation code submit button'),
        'smsCodeTitle?': type('string').describe('“Access Code”'),
        'smsCountryFieldLabel?': type('string').describe('“Country Code”'),
        'smsCountryFormat?': type('string').describe('“+1”'),
        'smsHaveAccessCode?': type('string').describe(
          'Label for checkbox to specify that the user has access code',
        ),
        'smsMessageFormat?': type('string').describe(
          'format of access code sms message. {{code}} and {{duration}} are place holders and should be retained as is.',
        ),
        'smsNumberCancel?': type('string').describe(
          'label for canceling mobile details for SMS auth',
        ),
        'smsNumberError?': type('string').describe('“Invalid Mobile Number”'),
        'smsNumberFieldLabel?': type('string').describe('label for field to provide mobile number'),
        'smsNumberFormat?': type('string').describe('“2125551212 (digits only)”'),
        'smsNumberMessage?': type('string').describe(
          '“We will send an access code to your mobile number which you can use to connect to the WiFi network. Message and data rates may apply.”',
        ),
        'smsNumberSubmit?': type('string').describe('label for submit button for code generation'),
        'smsNumberTitle?': type('string').describe('Title for phone number details'),
        'smsUsernameFormat?': type('string').describe('“username”'),
        'smsValidityDuration?': type('number.integer').describe(
          'how long confirmation code should be considered valid (in minutes)',
        ),
        'sponsorBackLink?': type('string').describe('“Go back and edit request form”'),
        'sponsorCancel?': type('string').describe('“Cancel”'),
        'sponsorEmail?': type('string').describe('label for Sponsor Email'),
        'sponsorEmailError?': type('string').describe('“Please provide valid sponsor email”'),
        'sponsorEmailTemplate?': type('string').describe(
          'html template to replace/override default sponsor email template\n\nSponsor Email Template supports following template variables: \n * `approve_url`: Renders URL to approve the request; optionally &minutes=N query param can be appended to change the Authorization period of the guest, where N is a valid integer denoting number of minutes a guest remains authorized\n * `deny_url`: Renders URL to reject the request\n * `guest_email`: Renders Email ID of the guest\n * `guest_name`: Renders Name of the guest\n * `field1`: Renders value of the Custom Field 1\n * `field2`: Renders value of the Custom Field 2\n * `sponsor_link_validity_duration`: Renders validity time of the request (i.e. Approve/Deny URL)\n * `auth_expire_minutes`: Renders Wlan-level configured Guest Authorization Expiration time period (in minutes), If not configured then default (1 day in minutes)\n',
        ),
        'sponsorInfoApproved?': type('string').describe('“Your request was approved by”'),
        'sponsorInfoDenied?': type('string').describe('“Your request was denied by”'),
        'sponsorInfoPending?': type('string').describe('“Your notification has been sent to”'),
        'sponsorName?': type('string').describe('label for Sponsor Name'),
        'sponsorNameError?': type('string').describe('“Please provide sponsor’s name”'),
        'sponsorNotePending?': type('string').describe('“Please wait for them to acknowledge.”'),
        'sponsorRequestAccess?': type('string').describe(
          '‘submit button label request Wifi Access and notify sponsor about guest request',
        ),
        'sponsorSelectEmail?': type('string').describe('“Select Sponsor”'),
        'sponsorStatusApproved?': type('string').describe(
          'text to display if sponsor approves request',
        ),
        'sponsorStatusDenied?': type('string').describe(
          'text to display when sponsor denies request',
        ),
        'sponsorStatusPending?': type('string').describe(
          'text to display if request is still pending',
        ),
        'sponsorSubmit?': type('string').describe(
          'submit button label to notify sponsor about guest request',
        ),
        'sponsorsError?': type('string').describe('“Please select a sponsor”'),
        'sponsorsInfoApproved?': type('string').describe('“Your request was approved”'),
        'sponsorsInfoDenied?': type('string').describe('“Your request was denied”'),
        'sponsorsInfoPending?': type('string').describe(
          '“Your notification has been sent to the sponsors”',
        ),
        'tos?': 'boolean',
        'tosAcceptLabel?': type('string').describe('prefix of the label of the link to go to /tos'),
        'tosError?': type('string').describe('error message when tos not accepted'),
        'tosLink?': type('string').describe('label of the link to go to /tos'),
        'tosText?': type('string').describe('text of the Terms of Service'),
      }),
    )
    .output(PortalTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWxrules: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type(WxlanRuleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdWxrules: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'action?': type("'allow' | 'block'").describe('type of action, allow / block'),
        'blocked_apps?': type('string[]').describe(
          'blocked apps (always blocking, ignoring action), the key of Get Application List',
        ),
        'created_time?': 'number',
        'dst_allow_wxtags?': type('string[]').describe(
          'tag list to indicate these tags are allowed access',
        ),
        'dst_deny_wxtags?': type('string[]').describe(
          'tag list to indicate these tags are blocked access',
        ),
        'enabled?': 'boolean',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'modified_time?': 'number',
        order: type('number').describe(
          'the order how rules would be looked up, > 0 and bigger order got matched first, -1 means LAST, uniqueness not checked',
        ),
        'org_id?': 'string.uuid',
        src_wxtags: type('string[]').describe('tag list to determine if this rule would match'),
      }),
    )
    .output(WxlanRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWxrulesDerived: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type(WxlanRuleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWxrulesWxrulesId: t.procedure
    .input(type({ site_id: 'string.uuid', wxrules_id: 'string.uuid' }))
    .output(WxlanRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdWxrulesWxrulesId: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        wxrules_id: 'string.uuid',
        'action?': type("'allow' | 'block'").describe('type of action, allow / block'),
        'blocked_apps?': type('string[]').describe(
          'blocked apps (always blocking, ignoring action), the key of Get Application List',
        ),
        'created_time?': 'number',
        'dst_allow_wxtags?': type('string[]').describe(
          'tag list to indicate these tags are allowed access',
        ),
        'dst_deny_wxtags?': type('string[]').describe(
          'tag list to indicate these tags are blocked access',
        ),
        'enabled?': 'boolean',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'modified_time?': 'number',
        order: type('number').describe(
          'the order how rules would be looked up, > 0 and bigger order got matched first, -1 means LAST, uniqueness not checked',
        ),
        'org_id?': 'string.uuid',
        src_wxtags: type('string[]').describe('tag list to determine if this rule would match'),
      }),
    )
    .output(WxlanRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdWxrulesWxrulesId: t.procedure
    .input(type({ site_id: 'string.uuid', wxrules_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWxtags: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type(WxlanTagSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdWxtags: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'last_ips?': 'string[]',
        'mac?': 'string | null',
        'match?': type(
          "'ap_id' | 'app' | 'asset_mac' | 'client_mac' | 'hostname' | 'ip_range_subnet' | 'port' | 'radius_attr' | 'radius_group' | 'radius_username' | 'wlan_id' | 'psk_name' | 'psk_rule'",
        ).or('null'),
        'modified_time?': 'number',
        name: type('string').describe('The name'),
        'op?': "'in' | 'not_in'",
        'org_id?': 'string.uuid',
        'resource_mac?': 'string | null',
        'services?': 'string[]',
        'specs?': type(
          type({
            'port_range?': type('string').describe('matched dst port, "0" means any'),
            'protocol?': type('string').describe(
              'tcp / udp / icmp / gre / any / ":protocol_number", `protocol_number` is between 1-254',
            ),
            'subnets?': type('string[]').describe('matched dst subnet'),
          }),
        ).array(),
        'subnet?': 'string',
        type: "'match' | 'client' | 'resource' | 'subnet' | 'spec'",
        'values?': type('string[]').describe('list of values to match'),
      }),
    )
    .output(WxlanTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWxtagsApps: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(
      type(type(type({ group: 'string', key: 'string', name: 'string' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWxtagsWxtagId: t.procedure
    .input(type({ site_id: 'string.uuid', wxtag_id: 'string.uuid' }))
    .output(WxlanTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdWxtagsWxtagId: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        wxtag_id: 'string.uuid',
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        'last_ips?': 'string[]',
        'mac?': 'string | null',
        'match?': type(
          "'ap_id' | 'app' | 'asset_mac' | 'client_mac' | 'hostname' | 'ip_range_subnet' | 'port' | 'radius_attr' | 'radius_group' | 'radius_username' | 'wlan_id' | 'psk_name' | 'psk_rule'",
        ).or('null'),
        'modified_time?': 'number',
        name: type('string').describe('The name'),
        'op?': "'in' | 'not_in'",
        'org_id?': 'string.uuid',
        'resource_mac?': 'string | null',
        'services?': 'string[]',
        'specs?': type(
          type({
            'port_range?': type('string').describe('matched dst port, "0" means any'),
            'protocol?': type('string').describe(
              'tcp / udp / icmp / gre / any / ":protocol_number", `protocol_number` is between 1-254',
            ),
            'subnets?': type('string[]').describe('matched dst subnet'),
          }),
        ).array(),
        'subnet?': 'string',
        type: "'match' | 'client' | 'resource' | 'subnet' | 'spec'",
        'values?': type('string[]').describe('list of values to match'),
      }),
    )
    .output(WxlanTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdWxtagsWxtagId: t.procedure
    .input(type({ site_id: 'string.uuid', wxtag_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWxtagsWxtagIdClients: t.procedure
    .input(type({ site_id: 'string.uuid', wxtag_id: 'string.uuid' }))
    .output(
      type(type({ mac: 'string', since: 'number' }))
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWxtunnels: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type(type(WxlanTunnelSchema).array()).and(type('unknown[] >= 0')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdWxtunnels: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'created_time?': 'number',
        'dmvpn?': type({
          'enabled?': type('boolean').describe('whether DMVPN is enabled'),
          'holding_time?': type('number.integer').describe(
            'optional; the holding time for NHRP ‘registration requests’ and ‘resolution replies’ sent from the Mist AP (in seconds); default 600',
          ),
          'host_routes?': type('string[]').describe(
            'optional; list of IPv4 DMVPN peer host ip-addresses to which traffic is forwarded',
          ),
        }).describe('Dynamic Multipoint VPN configurations'),
        'for_mgmt?': type('boolean').describe(
          'determined during creation time and cannot be toggled. A management tunnel cannot be used by wxlan rule or by wlan',
        ),
        'for_site?': 'boolean',
        'hello_interval?': type('number.integer >= 1 & number.integer <= 300').describe(
          'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries.',
        ),
        'hello_retries?': 'number.integer >= 2 & number.integer <= 30',
        'hostname?': type('string').describe(
          'optional, overwrite the hostname in SCCRQ control message, default is “” or null, %H and %M can be used, which will be replace with corresponding values:\n* %H: name of the ap if provided (and will be stripped so it can be used for hostname) and fallbacks to MAC\n* %M: MAC (e.g. 5c5b350e0060)',
        ),
        'id?': 'string.uuid',
        'ipsec?': type({
          'enabled?': type('boolean').describe(
            'whether ipsec is enabled, requires DMVPN be enabled',
          ),
          psk: type('string').describe('ipsec pre-shared key'),
        }).describe('IPSec-related configurations; requires DMVPN be enabled'),
        'is_static?': type('boolean').describe(
          'whether it’s static/unmanaged (i.e. no control session). As the session configurations are not compatible, cannot be toggled.',
        ),
        'modified_time?': 'number',
        'mtu?': type('number.integer >= 0 & number.integer <= 1500').describe(
          '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU',
        ),
        name: type('string').describe('The name of the tunnel'),
        'org_id?': 'string.uuid',
        'peers?': type('string[]').describe('list of remote peers’ IP or hostname'),
        'router_id?': type('string').describe(
          'optional, overwrite the router-id in SCCRQ control message, default is “0” or null, can also be an IPv4 address',
        ),
        'secret?': type('string').describe('secret, ‘’ if no auth is used'),
        'sessions?': type(
          type(
            type({
              'ap_as_session_id?': type('string').describe(
                'if `use_ap_as_session_ids`==`true`, only apmac is supported right now. This is the name WLAN should use for wxtunnel_remote_id',
              ),
              'comment?': type('string').describe(
                'optional, user-specified string for display purpose',
              ),
              'enable_cookie?': 'boolean',
              'ethertype?': "'ethernet' | 'vlan'",
              'local_session_id?': type(
                'number.integer >= 1 & number.integer <= 4294967295',
              ).describe('1-4294967295'),
              'pseudo_802.1ad_enabled?': type('boolean').describe(
                'optional. Enables the pseudo 802.1ad QinQ mode where the AP device drops the outer vlan tag (QinQ). This mode is useful when tunneling Mist AP’s to some aggregation routers.',
              ),
              'remote_id?': type('string').describe(
                'remote-id of the session, has to be unique in the same tunnel',
              ),
              'remote_session_id?': type(
                'number.integer >= 1 & number.integer <= 4294967295',
              ).describe('1-4294967295'),
              'use_ap_as_session_ids?': type('boolean').describe(
                'whether to use AP (last 4 bytes of MAC currently) as session ids',
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'sessions to be established with the tunnel. Has to be >= 1 in order for this tunnel to be useful. For management tunnel, it can only have 1',
          ),
        'udp_port?': type('number.integer').describe('udp port if `use_udp`==`true`'),
        'use_udp?': type('boolean').describe(
          'whether to use UDP instead of IP (proto=115, which is default of L2TPv3)',
        ),
      }),
    )
    .output(WxlanTunnelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWxtunnelsWxtunnelId: t.procedure
    .input(type({ site_id: 'string.uuid', wxtunnel_id: 'string.uuid' }))
    .output(WxlanTunnelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdWxtunnelsWxtunnelId: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        wxtunnel_id: 'string.uuid',
        'created_time?': 'number',
        'dmvpn?': type({
          'enabled?': type('boolean').describe('whether DMVPN is enabled'),
          'holding_time?': type('number.integer').describe(
            'optional; the holding time for NHRP ‘registration requests’ and ‘resolution replies’ sent from the Mist AP (in seconds); default 600',
          ),
          'host_routes?': type('string[]').describe(
            'optional; list of IPv4 DMVPN peer host ip-addresses to which traffic is forwarded',
          ),
        }).describe('Dynamic Multipoint VPN configurations'),
        'for_mgmt?': type('boolean').describe(
          'determined during creation time and cannot be toggled. A management tunnel cannot be used by wxlan rule or by wlan',
        ),
        'for_site?': 'boolean',
        'hello_interval?': type('number.integer >= 1 & number.integer <= 300').describe(
          'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries.',
        ),
        'hello_retries?': 'number.integer >= 2 & number.integer <= 30',
        'hostname?': type('string').describe(
          'optional, overwrite the hostname in SCCRQ control message, default is “” or null, %H and %M can be used, which will be replace with corresponding values:\n* %H: name of the ap if provided (and will be stripped so it can be used for hostname) and fallbacks to MAC\n* %M: MAC (e.g. 5c5b350e0060)',
        ),
        'id?': 'string.uuid',
        'ipsec?': type({
          'enabled?': type('boolean').describe(
            'whether ipsec is enabled, requires DMVPN be enabled',
          ),
          psk: type('string').describe('ipsec pre-shared key'),
        }).describe('IPSec-related configurations; requires DMVPN be enabled'),
        'is_static?': type('boolean').describe(
          'whether it’s static/unmanaged (i.e. no control session). As the session configurations are not compatible, cannot be toggled.',
        ),
        'modified_time?': 'number',
        'mtu?': type('number.integer >= 0 & number.integer <= 1500').describe(
          '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU',
        ),
        name: type('string').describe('The name of the tunnel'),
        'org_id?': 'string.uuid',
        'peers?': type('string[]').describe('list of remote peers’ IP or hostname'),
        'router_id?': type('string').describe(
          'optional, overwrite the router-id in SCCRQ control message, default is “0” or null, can also be an IPv4 address',
        ),
        'secret?': type('string').describe('secret, ‘’ if no auth is used'),
        'sessions?': type(
          type(
            type({
              'ap_as_session_id?': type('string').describe(
                'if `use_ap_as_session_ids`==`true`, only apmac is supported right now. This is the name WLAN should use for wxtunnel_remote_id',
              ),
              'comment?': type('string').describe(
                'optional, user-specified string for display purpose',
              ),
              'enable_cookie?': 'boolean',
              'ethertype?': "'ethernet' | 'vlan'",
              'local_session_id?': type(
                'number.integer >= 1 & number.integer <= 4294967295',
              ).describe('1-4294967295'),
              'pseudo_802.1ad_enabled?': type('boolean').describe(
                'optional. Enables the pseudo 802.1ad QinQ mode where the AP device drops the outer vlan tag (QinQ). This mode is useful when tunneling Mist AP’s to some aggregation routers.',
              ),
              'remote_id?': type('string').describe(
                'remote-id of the session, has to be unique in the same tunnel',
              ),
              'remote_session_id?': type(
                'number.integer >= 1 & number.integer <= 4294967295',
              ).describe('1-4294967295'),
              'use_ap_as_session_ids?': type('boolean').describe(
                'whether to use AP (last 4 bytes of MAC currently) as session ids',
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'sessions to be established with the tunnel. Has to be >= 1 in order for this tunnel to be useful. For management tunnel, it can only have 1',
          ),
        'udp_port?': type('number.integer').describe('udp port if `use_udp`==`true`'),
        'use_udp?': type('boolean').describe(
          'whether to use UDP instead of IP (proto=115, which is default of L2TPv3)',
        ),
      }),
    )
    .output(WxlanTunnelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdWxtunnelsWxtunnelId: t.procedure
    .input(type({ site_id: 'string.uuid', wxtunnel_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdZones: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(type(ZoneSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdZones: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        map_id: type('string.uuid').describe('map where this zone is defined'),
        'modified_time?': 'number',
        name: type('string').describe('The name of the zone'),
        'org_id?': 'string.uuid',
        vertices: type(
          type({
            x: type('number').describe('x in pixel'),
            y: type('number').describe('y in pixel'),
          }),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'vertices used to define an area. It’s assumed that the last point connects to the first point and forms an closed area',
          ),
      }),
    )
    .output(ZoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdZonesZoneId: t.procedure
    .input(type({ site_id: 'string.uuid', zone_id: 'string.uuid' }))
    .output(ZoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdZonesZoneId: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        zone_id: 'string.uuid',
        'created_time?': 'number',
        'for_site?': 'boolean',
        'id?': 'string.uuid',
        map_id: type('string.uuid').describe('map where this zone is defined'),
        'modified_time?': 'number',
        name: type('string').describe('The name of the zone'),
        'org_id?': 'string.uuid',
        vertices: type(
          type({
            x: type('number').describe('x in pixel'),
            y: type('number').describe('y in pixel'),
          }),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'vertices used to define an area. It’s assumed that the last point connects to the first point and forms an closed area',
          ),
      }),
    )
    .output(ZoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdZonesZoneId: t.procedure
    .input(type({ site_id: 'string.uuid', zone_id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdZoneTypeCount: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        zone_type: "'zones' | 'rssizones'",
        'distinct?': "'user_type' | 'user' | 'scope_id' | 'scope'",
        'user_type?': "'client' | 'sdkclient' | 'asset'",
        'user?': 'string',
        'scope_id?': 'string',
        'scope?': "'site' | 'map' | 'zone' | 'rssizone'",
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number.integer',
        results: type(type({ count: 'number.integer', scope_id: 'string.uuid' }))
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number.integer',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdZoneTypeVisitsSearch: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        zone_type: "'zones' | 'rssizones'",
        'user_type?': "'client' | 'sdkclient' | 'asset'",
        'user?': 'string',
        'scope_id?': 'string',
        'scope?': "'site' | 'map' | 'zone' | 'rssizone'",
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
        'start?': 'number.integer >= 0',
        'end?': 'number.integer >= 0',
        'duration?': 'string',
      }),
    )
    .output(
      type({
        end: 'number',
        limit: 'number.integer',
        next: 'string',
        results: type(
          type(
            type({ enter: 'number.integer', scope: 'string', timestamp: 'number', user: 'string' }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        start: 'number',
        total: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UtilsTestTelstra: t.procedure
    .input(
      type({
        telstra_client_id: type('string').describe('Telstra client id'),
        telstra_client_secret: type('string').describe('Telstra client secret'),
        to: type('string').describe('Phone number of the recipient of SMS with country code'),
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UtilsTestTwilio: t.procedure
    .input(
      type({
        from: type('string').describe('One of the numbers you have in your Twilio account'),
        to: type('string').describe('Phone number of the recipient of SMS'),
        twilio_auth_token: type('string').describe('Auth Token associated with twilio account'),
        twilio_sid: type('string').describe('Twilio Account SID'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
