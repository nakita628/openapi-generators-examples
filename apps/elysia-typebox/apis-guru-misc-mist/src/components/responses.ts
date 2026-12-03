import { t } from 'elysia'
import {
  AdminSchema,
  AlarmSchema,
  AlarmtemplateSchema,
  AnomalySchema,
  ApitokenSchema,
  AptemplateSchema,
  AssetFilterSchema,
  AssetOfInterestSchema,
  AssetSchema,
  BeaconSchema,
  ConstDeviceApSchema,
  ConstDeviceGatewaySchema,
  ConstDeviceSwitchSchema,
  ConstDeviceUnknownSchema,
  DeviceApSchema,
  DeviceGatewaySchema,
  DeviceOtherSchema,
  DeviceSearchApSchema,
  DeviceSearchSwitchGatewaySchema,
  DeviceSwitchSchema,
  DeviceSwitchVcSchema,
  DeviceprofileSchema,
  EventCallSchema,
  EventsClientSchema,
  EventsDeviceApSchema,
  EventsRogueSchema,
  GatewaytemplateSchema,
  GuestSchema,
  InventorySchema,
  JunosEvpnTopologySchema,
  LicenseSchema,
  MapSchema,
  MspSchema,
  MxclusterSchema,
  MxedgeSchema,
  MxedgeUpgradeResponseSchema,
  MxtunnelSchema,
  NacRuleSchema,
  NacTagSchema,
  NetworkSchema,
  NetworktemplateSchema,
  OauthAppStatusSchema,
  OrgSchema,
  OrgSettingSchema,
  OrgSiteSleWanResponseSchema,
  OrgSiteSleWifiResponseSchema,
  OrgSiteSleWiredResponseSchema,
  OrggroupSchema,
  PortalTemplateSchema,
  PskPortalSchema,
  PskSchema,
  ResponseInventorySchema,
  RftemplateSchema,
  RrmSchema,
  RssizoneSchema,
  SdkinviteSchema,
  SdktemplateSchema,
  SecpolicySchema,
  ServicePolicySchema,
  ServiceSchema,
  SiteSchema,
  SiteSettingSchema,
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
  StatsAssetSchema,
  StatsBgpSchema,
  StatsCallSchema,
  StatsDeviceApSchema,
  StatsDeviceGatewaySchema,
  StatsDeviceOtherSchema,
  StatsDeviceSwitchSchema,
  StatsMxedgeSchema,
  StatsMxtunnelSchema,
  StatsOrgSchema,
  StatsWantunnelSchema,
  TemplateSchema,
  TicketSchema,
  VbeaconSchema,
  VpnSchema,
  WebhookSchema,
  WiredClientResponseSchema,
  WlanSchema,
  WxlanRuleSchema,
  WxlanTagSchema,
  WxlanTunnelSchema,
  ZoneSchema,
} from './schemas'

export const AdminResponseSchema = AdminSchema

export const AdminsArrayResponseSchema = t.Array(AdminSchema, { minItems: 0, uniqueItems: true })

export const AlarmsSearchResponseSchema = t.Object({
  end: t.Integer({ maximum: 9007199254740991 }),
  limit: t.Integer({ maximum: 9007199254740991 }),
  next: t.Optional(t.String()),
  results: t.Array(AlarmSchema, { minItems: 1, uniqueItems: true }),
  start: t.Integer({ maximum: 9007199254740991 }),
  total: t.Integer({ maximum: 9007199254740991 }),
})

export const AlarmtemplateResponseSchema = AlarmtemplateSchema

export const AlarmtemplatesArrayResponseSchema = t.Array(AlarmtemplateSchema)

export const AnomalyMetricsResponseSchema = t.Object({
  end: t.Integer({ maximum: 9007199254740991 }),
  limit: t.Integer({ maximum: 9007199254740991 }),
  page: t.Integer({ maximum: 9007199254740991 }),
  results: t.Array(AnomalySchema, { minItems: 1, uniqueItems: true }),
  start: t.Integer({ maximum: 9007199254740991 }),
})

export const ApitokenResponseSchema = ApitokenSchema

export const ApitokensArrayResponseSchema = t.Array(ApitokenSchema)

export const AptemplateResponseSchema = AptemplateSchema

export const AptemplatesArrayResponseSchema = t.Array(AptemplateSchema)

export const AssetResponseSchema = AssetSchema

export const AssetOfInterestArrayResponseSchema = t.Array(AssetOfInterestSchema)

export const AssetStatsResponseSchema = StatsAssetSchema

export const AssetfilterResponseSchema = AssetFilterSchema

export const AssetfiltersArrayResponseSchema = t.Array(AssetFilterSchema)

export const AssetsArrayResponseSchema = t.Array(AssetSchema)

export const AssetsArrayStatsResponseSchema = t.Array(StatsAssetSchema)

export const AssetsArrayStatsSearchResponseSchema = t.Object({
  end: t.Integer({ maximum: 9007199254740991 }),
  limit: t.Integer({ maximum: 9007199254740991 }),
  next: t.Optional(t.String()),
  results: t.Array(StatsAssetSchema, { minItems: 1, uniqueItems: true }),
  start: t.Integer({ maximum: 9007199254740991 }),
  total: t.Integer({ maximum: 9007199254740991 }),
})

export const BeaconResponseSchema = BeaconSchema

export const BeaconsArrayResponseSchema = t.Array(BeaconSchema, { minItems: 0 })

export const BgpStatsArraySearchResponseSchema = t.Object({
  end: t.Optional(t.Number()),
  limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  results: t.Optional(t.Array(StatsBgpSchema)),
  start: t.Optional(t.Number()),
  total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const CallEventsArraySearchResponseSchema = t.Object({
  end: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  results: t.Optional(t.Array(EventCallSchema)),
  start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const CallStatsArrayResponseSchema = t.Object({
  end: t.Optional(t.Number()),
  limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  next: t.Optional(t.String()),
  results: t.Optional(t.Array(StatsCallSchema)),
  start: t.Optional(t.Number()),
  total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const CertificateResponseSchema = t.Object({ cert: t.String() })

export const ClientEventsSearchResponseSchema = t.Object({
  end: t.Integer({ maximum: 9007199254740991 }),
  limit: t.Integer({ maximum: 9007199254740991 }),
  next: t.Optional(t.String()),
  results: t.Array(EventsClientSchema, { minItems: 1, uniqueItems: true }),
  start: t.Integer({ maximum: 9007199254740991 }),
  total: t.Integer({ maximum: 9007199254740991 }),
})

export const ClientSessionsSearchResponseSchema = t.Object({
  end: t.Integer({ maximum: 9007199254740991 }),
  limit: t.Integer({ maximum: 9007199254740991 }),
  next: t.Optional(t.String()),
  results: t.Array(
    t.Object({
      ap: t.Readonly(t.String({ readOnly: true })),
      band: t.Readonly(t.String({ readOnly: true })),
      client_manufacture: t.Readonly(t.String({ readOnly: true })),
      connect: t.Readonly(t.Number({ readOnly: true })),
      disconnect: t.Readonly(t.Number({ readOnly: true })),
      duration: t.Readonly(t.Number({ readOnly: true })),
      mac: t.Readonly(t.String({ readOnly: true })),
      org_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
      site_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
      ssid: t.Readonly(t.String({ readOnly: true })),
      tags: t.ReadonlyOptional(t.Array(t.String(), { readOnly: true })),
      timestamp: t.Number(),
      wlan_id: t.String({ format: 'uuid' }),
    }),
    { minItems: 1, uniqueItems: true },
  ),
  start: t.Integer({ maximum: 9007199254740991 }),
  total: t.Integer({ maximum: 9007199254740991 }),
})

export const ClientsSearchResponseSchema = t.Object({
  end: t.Integer({ maximum: 9007199254740991 }),
  limit: t.Integer({ maximum: 9007199254740991 }),
  next: t.Optional(t.String()),
  results: t.Array(EventsClientSchema, { minItems: 1, uniqueItems: true }),
  start: t.Integer({ maximum: 9007199254740991 }),
  total: t.Integer({ maximum: 9007199254740991 }),
})

export const ConfigsHistorySearchResponseSchema = t.Object({
  end: t.Integer({ maximum: 9007199254740991 }),
  limit: t.Integer({ maximum: 9007199254740991 }),
  next: t.Optional(t.String()),
  results: t.Array(
    t.Object({
      channel_24: t.Integer({ maximum: 9007199254740991 }),
      channel_5: t.Integer({ maximum: 9007199254740991 }),
      radio_macs: t.Optional(t.Array(t.String())),
      radios: t.Optional(
        t.Array(t.Object({ band: t.String(), channel: t.Integer({ maximum: 9007199254740991 }) }), {
          minItems: 1,
          uniqueItems: true,
        }),
      ),
      secpolicy_violated: t.Boolean(),
      ssids: t.Optional(t.Array(t.String())),
      ssids_24: t.Optional(t.Array(t.String())),
      ssids_5: t.Optional(t.Array(t.String())),
      timestamp: t.Number(),
      version: t.String(),
      wlans: t.Optional(
        t.Array(
          t.Object({
            auth: t.String(),
            bands: t.Optional(t.Array(t.String())),
            id: t.String({ format: 'uuid' }),
            ssid: t.String(),
            vlan_ids: t.Optional(t.Array(t.String())),
          }),
          { minItems: 1, uniqueItems: true },
        ),
      ),
    }),
    { minItems: 1, uniqueItems: true },
  ),
  start: t.Integer({ maximum: 9007199254740991 }),
  total: t.Integer({ maximum: 9007199254740991 }),
})

export const ConstApplicationsResponseSchema = t.Array(
  t.Object({
    app_id: t.Optional(t.Boolean()),
    app_image_url: t.Optional(t.String()),
    app_probe: t.Optional(t.Boolean()),
    group: t.Optional(t.String()),
    key: t.Optional(t.String()),
    name: t.Optional(t.String()),
    signature_based: t.Optional(t.Boolean()),
    ssr_app_id: t.Optional(t.Boolean()),
  }),
)

export const ConstDeviceModelsResponseSchema = t.Array(
  t.Union([
    ConstDeviceApSchema,
    ConstDeviceSwitchSchema,
    ConstDeviceGatewaySchema,
    ConstDeviceUnknownSchema,
  ]),
)

export const DeviceResponseSchema = t.Union([
  DeviceApSchema,
  DeviceSwitchSchema,
  DeviceGatewaySchema,
])

export const DeviceConfigCmdResponseSchema = t.Object({ cli: t.Array(t.String()) })

export const DeviceIotResponseSchema = t.Record(
  t.String(),
  t.Integer({ maximum: 9007199254740991 }),
  { description: 'The property key is the IoT port name (e.g. "A1")' },
)

export const DeviceMetricResponseSchema = t.Object({
  end: t.Integer({ maximum: 9007199254740991 }),
  interval: t.Integer({ maximum: 9007199254740991 }),
  results: t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })])),
  rt: t.Optional(t.Array(t.String())),
  start: t.Integer({ maximum: 9007199254740991 }),
})

export const DeviceOtherResponseSchema = DeviceOtherSchema

export const DeviceOtherArrayResponseSchema = t.Array(DeviceOtherSchema)

export const DeviceOtherStatsResponseSchema = StatsDeviceOtherSchema

export const DeviceRadioChannelsResponseSchema = t.Object({
  band24_40mhz_allowed: t.Boolean(),
  band24_channels: t.Object({}),
  band24_enabled: t.Boolean(),
  band5_channels: t.Object({}),
  band5_enabled: t.Boolean(),
  certified: t.Boolean(),
  code: t.Integer({ maximum: 9007199254740991 }),
  dfs_ok: t.Boolean(),
  key: t.String(),
  name: t.String(),
  uses: t.String(),
})

export const DeviceUpgradeResponseSchema = DeviceUpgradeResponseSchema

export const DeviceUpgradeArrayResponseSchema = t.Array(DeviceUpgradeResponseSchema)

export const DeviceVersionResponseSchema = t.Array(
  t.Object({
    model: t.String({ description: 'AP model (as seen in the device stats)' }),
    tag: t.Optional(
      t.String({
        description:
          'annotation, stable / beta / alpha. Or it can be empty or nothing which is likely a dev build',
      }),
    ),
    version: t.String({ description: 'firmware version' }),
  }),
  { minItems: 1, uniqueItems: true },
)

export const DeviceprofileResponseSchema = DeviceprofileSchema

export const DeviceprofilesArrayResponseSchema = t.Array(DeviceprofileSchema)

export const DevicesArrayResponseSchema = t.Array(
  t.Union([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema]),
)

export const DevicesArrayStatsResponseSchema = t.Array(
  t.Union([StatsDeviceApSchema, StatsDeviceSwitchSchema, StatsDeviceGatewaySchema]),
)

export const DevicesEventsSearchResponseSchema = t.Object({
  end: t.Integer({ maximum: 9007199254740991 }),
  limit: t.Integer({ maximum: 9007199254740991 }),
  next: t.Optional(t.String()),
  results: t.Array(EventsDeviceApSchema, { minItems: 1, uniqueItems: true }),
  start: t.Integer({ maximum: 9007199254740991 }),
  total: t.Integer({ maximum: 9007199254740991 }),
})

export const DevicesSearchResponseSchema = t.Object({
  end: t.Integer({ maximum: 9007199254740991 }),
  limit: t.Integer({ maximum: 9007199254740991 }),
  next: t.Optional(t.String()),
  results: t.Array(t.Union([DeviceSearchApSchema, DeviceSearchSwitchGatewaySchema]), {
    minItems: 1,
    uniqueItems: true,
  }),
  start: t.Integer({ maximum: 9007199254740991 }),
  total: t.Integer({ maximum: 9007199254740991 }),
})

export const EventsFastroamResponseSchema = t.Object({
  end: t.Integer({ maximum: 9007199254740991 }),
  limit: t.Integer({ maximum: 9007199254740991 }),
  next: t.Optional(
    t.String({
      description: 'the link to query next set of results. value is null if no next page exists.',
    }),
  ),
  results: t.Array(
    t.Object({
      ap_mac: t.String(),
      client_mac: t.String(),
      fromap: t.String(),
      latency: t.Number(),
      ssid: t.String(),
      subtype: t.Optional(t.String()),
      timestamp: t.Number({ description: 'timestamp of the event in nsec' }),
      type: t.Optional(
        t.UnionEnum(['success', 'fail', 'none', 'poor', 'pingpong', 'slow'], {
          description: 'success / fail / none / poor/ pingpong / slow',
          default: undefined,
        }),
      ),
    }),
    { minItems: 1, uniqueItems: true },
  ),
  start: t.Integer({ maximum: 9007199254740991 }),
})

export const EventsInterferenceResponseSchema = t.Object({
  end: t.Integer({ maximum: 9007199254740991 }),
  limit: t.Integer({ maximum: 9007199254740991 }),
  page: t.Integer({ maximum: 9007199254740991 }),
  results: t.Array(
    t.Object({
      ap_id: t.String({ format: 'uuid' }),
      band: t.Integer({ maximum: 9007199254740991 }),
      channel_util: t.Number(),
      channels: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
      rssi: t.Number(),
      source: t.String(),
      timestamp: t.Number(),
    }),
    { minItems: 1, uniqueItems: true },
  ),
  start: t.Integer({ maximum: 9007199254740991 }),
  total: t.Integer({ maximum: 9007199254740991 }),
})

export const EventsSearchResponseSchema = t.Object({
  end: t.Integer({ maximum: 9007199254740991 }),
  limit: t.Integer({ maximum: 9007199254740991 }),
  next: t.Optional(t.String()),
  results: t.Array(EventsClientSchema, { minItems: 1, uniqueItems: true }),
  start: t.Integer({ maximum: 9007199254740991 }),
  total: t.Integer({ maximum: 9007199254740991 }),
})

export const EvpnTopologyResponseSchema = JunosEvpnTopologySchema

export const FileResponseSchema = t.File({ description: 'File' })

export const GatewaytemplateResponseSchema = GatewaytemplateSchema

export const GatewaytemplatesArrayResponseSchema = t.Array(GatewaytemplateSchema)

export const GuestResponseSchema = GuestSchema

export const GuestsArrayResponseSchema = t.Array(GuestSchema)

export const GuestsSearchResponseSchema = t.Object({
  end: t.Integer({ maximum: 9007199254740991 }),
  limit: t.Integer({ maximum: 9007199254740991 }),
  next: t.String(),
  results: t.Array(
    t.Object({
      ap: t.String(),
      auth_method: t.String(),
      authorized_expiring_time: t.Number(),
      authorized_time: t.Number(),
      company: t.String(),
      email: t.String(),
      name: t.String(),
      ssid: t.String(),
      timestamp: t.Number(),
    }),
    { minItems: 1, uniqueItems: true },
  ),
  start: t.Integer({ maximum: 9007199254740991 }),
  total: t.Integer({ maximum: 9007199254740991 }),
})

export const IdResponseSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
})

export const InsightMetricResponseSchema = t.Object({
  end: t.Integer({ maximum: 9007199254740991 }),
  interval: t.Integer({ maximum: 9007199254740991 }),
  results: t.Array(t.Object({}), {
    minItems: 1,
    uniqueItems: true,
    description: 'results depends on the `metric`',
  }),
  start: t.Integer({ maximum: 9007199254740991 }),
})

export const InsightRogueResponseSchema = t.Object({
  end: t.Integer({ maximum: 9007199254740991 }),
  limit: t.Integer({ maximum: 9007199254740991 }),
  next: t.Optional(
    t.String({
      description: 'link to next set of results. If more results aren’t present, next is null.',
    }),
  ),
  results: t.Array(
    t.Object({
      ap_mac: t.String({
        description: 'mac of the device that had strongest signal strength for ssid/bssid pair',
      }),
      avg_rssi: t.Number({ description: 'average signal strength of ap_mac for ssid/bssid pair' }),
      bssid: t.String({ description: 'bssid of the network detected as threat' }),
      channel: t.String({ description: 'channel over which ap_mac heard ssid/bssid pair' }),
      delta_x: t.Optional(
        t.Number({ description: 'X position relative to the reporting AP (`ap_mac`)' }),
      ),
      delta_y: t.Optional(
        t.Number({ description: 'Y position relative to the reporting AP (`ap_mac`)' }),
      ),
      num_aps: t.Integer({
        maximum: 9007199254740991,
        description: 'num of aps that heard the ssid/bssid pair',
      }),
      seen_on_lan: t.Optional(
        t.Boolean({
          description: 'whether the reporting AP see a wireless client (on LAN) connecting to it',
        }),
      ),
      ssid: t.Optional(t.String({ description: 'ssid of the network detected as threat' })),
      times_heard: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'represents number of times the pair was heard in the interval. Each count roughly corresponds to a minute.',
        }),
      ),
    }),
    { minItems: 0, uniqueItems: true },
  ),
  start: t.Integer({ maximum: 9007199254740991 }),
})

export const InsightRogueClientsResponseSchema = t.Object({
  end: t.Integer({ maximum: 9007199254740991 }),
  limit: t.Integer({ maximum: 9007199254740991 }),
  next: t.String(),
  results: t.Array(
    t.Object({
      annotation: t.String(),
      ap_mac: t.String(),
      avg_rssi: t.Number(),
      band: t.String(),
      bssid: t.String(),
      client_mac: t.String(),
      num_aps: t.Integer({ maximum: 9007199254740991 }),
    }),
    { minItems: 1, uniqueItems: true },
  ),
  start: t.Integer({ maximum: 9007199254740991 }),
})

export const LicenceResponseSchema = LicenseSchema

export const LicenceUsageResponseSchema = t.Array(
  t.Object({
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    fully_loaded: t.ReadonlyOptional(
      t.Record(t.String(), t.Integer({ maximum: 9007199254740991, readOnly: true }), {
        description: 'The property key is the service name (e.g. "SUB-MAN")',
        readOnly: true,
      }),
    ),
    num_devices: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    site_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    usages: t.Readonly(
      t.Record(t.String(), t.Integer({ maximum: 9007199254740991, readOnly: true }), {
        description:
          'subscriptions and their quantities. The property key is the service name (e.g. "SUB-MAN")',
        readOnly: true,
      }),
    ),
  }),
  { minItems: 1, uniqueItems: true },
)

export const LogsSearchResponseSchema = t.Object({
  end: t.Integer({ maximum: 9007199254740991 }),
  limit: t.Integer({ maximum: 9007199254740991 }),
  next: t.Optional(t.String()),
  results: t.Array(
    t.Object({
      admin_id: t.Readonly(
        t.Union([t.String({ format: 'uuid', description: 'admin id', readOnly: true }), t.Null()]),
      ),
      admin_name: t.Readonly(
        t.Union([
          t.String({ description: 'name of the admin that performs the action', readOnly: true }),
          t.Null(),
        ]),
      ),
      after: t.ReadonlyOptional(
        t.Object({}, { description: 'field values after the change', readOnly: true }),
      ),
      before: t.ReadonlyOptional(
        t.Object({}, { description: 'field values prior to the change', readOnly: true }),
      ),
      for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
      id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
      message: t.Readonly(t.String({ description: 'log message', readOnly: true })),
      org_id: t.Readonly(t.String({ format: 'uuid', description: 'org id', readOnly: true })),
      site_id: t.Readonly(t.String({ format: 'uuid', description: 'site id', readOnly: true })),
      timestamp: t.Readonly(t.Number({ description: 'start time, in epoch', readOnly: true })),
    }),
    { minItems: 1, uniqueItems: true },
  ),
  start: t.Integer({ maximum: 9007199254740991 }),
  total: t.Integer({ maximum: 9007199254740991 }),
})

export const MacsArrayResponseSchema = t.Object({ macs: t.Optional(t.Array(t.String())) })

export const MapResponseSchema = MapSchema

export const MapImportResponseSchema = t.Object({
  aps: t.Array(
    t.Object({
      action: t.UnionEnum(
        ['placed', 'assigned-placed', 'named-placed', 'assigned-named-placed', 'ignored'],
        { default: undefined },
      ),
      floorplan_id: t.String({ format: 'uuid' }),
      height: t.Optional(t.Number()),
      mac: t.String(),
      map_id: t.String({ format: 'uuid' }),
      orientation: t.Number(),
      reason: t.Optional(t.String()),
    }),
    { minItems: 1, uniqueItems: true },
  ),
  floorplans: t.Array(
    t.Object({
      action: t.String(),
      id: t.String({ format: 'uuid' }),
      map_id: t.String({ format: 'uuid' }),
      name: t.String(),
      reason: t.Optional(t.String()),
    }),
    { minItems: 1, uniqueItems: true },
  ),
  for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  site_id: t.String({ format: 'uuid' }),
  summary: t.Object({
    num_ap_assigned: t.Integer({ maximum: 9007199254740991 }),
    num_inv_assigned: t.Integer({ maximum: 9007199254740991 }),
    num_map_assigned: t.Integer({ maximum: 9007199254740991 }),
  }),
})

export const MapsArrayResponseSchema = t.Array(MapSchema)

export const MlResponseSchema = t.Array(t.Object({}), { minItems: 1, uniqueItems: true })

export const MlEventsResponseSchema = t.Object({
  end: t.Integer({ maximum: 9007199254740991 }),
  interval: t.Integer({ maximum: 9007199254740991 }),
  start: t.Integer({ maximum: 9007199254740991 }),
  updates: t.Array(
    t.Object({
      client_type: t.String(),
      completed: t.Number(),
      int: t.Number(),
      level: t.Number(),
      ple: t.Number(),
      timestamp: t.Number(),
    }),
    { minItems: 1, uniqueItems: true },
  ),
})

export const MspResponseSchema = MspSchema

export const MxEdgeUpgradeResponseSchema = MxedgeUpgradeResponseSchema

export const MxEdgeUpgradesArrayResponseSchema = t.Array(MxedgeUpgradeResponseSchema)

export const MxclusterResponseSchema = MxclusterSchema

export const MxclustersArrayResponseSchema = t.Array(MxclusterSchema)

export const MxedgeResponseSchema = MxedgeSchema

export const MxedgeStatsResponseSchema = StatsMxedgeSchema

export const MxedgeUpdateInfoResponseSchema = t.Array(
  t.Object({ default: t.Optional(t.Boolean()), package: t.String(), version: t.String() }),
  { minItems: 1, uniqueItems: true },
)

export const MxedgesArrayResponseSchema = t.Array(MxedgeSchema)

export const MxedgesArrayStatsResponseSchema = t.Array(StatsMxedgeSchema)

export const MxtunnelResponseSchema = MxtunnelSchema

export const MxtunnelsArrayResponseSchema = t.Array(MxtunnelSchema)

export const NacRuleResponseSchema = NacRuleSchema

export const NacRulesArrayResponseSchema = t.Array(NacRuleSchema)

export const NacTagResponseSchema = NacTagSchema

export const NacTagsArrayResponseSchema = t.Array(NacTagSchema)

export const NetworkResponseSchema = NetworkSchema

export const NetworksArrayResponseSchema = t.Array(NetworkSchema)

export const NetworktemplateResponseSchema = NetworktemplateSchema

export const NetworktemplatesArrayResponseSchema = t.Array(NetworktemplateSchema)

export const OKResponseSchema = t.Object({})

export const OauthAppLinkStatusResponseSchema = OauthAppStatusSchema

export const OrgResponseSchema = OrgSchema

export const OrgDeviceUpgradeResponseSchema = OrgDeviceUpgradeResponseSchema

export const OrgDevicesResponseSchema = t.Object({
  results: t.Array(t.Object({ mac: t.String(), name: t.String() }), {
    minItems: 1,
    uniqueItems: true,
  }),
})

export const OrgInventoryResponseSchema = t.Array(InventorySchema)

export const OrgInventoryAddResponseSchema = ResponseInventorySchema

export const OrgInventoryChangesResponseSchema = t.Object({
  error: t.Array(t.String()),
  op: t.UnionEnum(['delete', 'assign'], { default: undefined }),
  success: t.Array(t.String()),
})

export const OrgSettingResponseSchema = OrgSettingSchema

export const OrgSiteSleResponseSchema = t.Union([
  OrgSiteSleWifiResponseSchema,
  OrgSiteSleWiredResponseSchema,
  OrgSiteSleWanResponseSchema,
])

export const OrgStatsResponseSchema = StatsOrgSchema

export const OrggroupResponseSchema = OrggroupSchema

export const OrggroupsArrayResponseSchema = t.Array(OrggroupSchema)

export const OrggroupsSearchResponseSchema = t.Object({
  limit: t.Integer({ maximum: 9007199254740991 }),
  next: t.Optional(t.String()),
  page: t.Integer({ maximum: 9007199254740991 }),
  results: t.Array(
    t.Object({ id: t.String({ format: 'uuid' }), text: t.String(), type: t.String() }),
    { minItems: 1, uniqueItems: true },
  ),
  total: t.Integer({ maximum: 9007199254740991 }),
})

export const OrgsArrayResponseSchema = t.Array(OrgSchema)

export const OrgsArrayStatsResponseSchema = t.Array(StatsOrgSchema)

export const OrgsSearchResponseSchema = t.Object({
  end: t.Readonly(t.Number({ readOnly: true })),
  limit: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  next: t.Optional(t.String()),
  results: t.Array(
    t.Object({
      msp_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
      name: t.ReadonlyOptional(t.String({ description: 'org name', readOnly: true })),
      num_aps: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
      num_gateways: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
      num_sites: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
      num_switches: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
      num_unassigned_aps: t.ReadonlyOptional(
        t.Integer({ maximum: 9007199254740991, readOnly: true }),
      ),
      org_id: t.ReadonlyOptional(
        t.String({ format: 'uuid', description: 'org id', readOnly: true }),
      ),
      sub_ana_entitled: t.ReadonlyOptional(
        t.Integer({ maximum: 9007199254740991, readOnly: true }),
      ),
      sub_ana_required: t.ReadonlyOptional(
        t.Integer({ maximum: 9007199254740991, readOnly: true }),
      ),
      sub_ast_entitled: t.ReadonlyOptional(
        t.Integer({ maximum: 9007199254740991, readOnly: true }),
      ),
      sub_ast_required: t.ReadonlyOptional(
        t.Integer({ maximum: 9007199254740991, readOnly: true }),
      ),
      sub_eng_entitled: t.ReadonlyOptional(
        t.Integer({ maximum: 9007199254740991, readOnly: true }),
      ),
      sub_eng_required: t.ReadonlyOptional(
        t.Integer({ maximum: 9007199254740991, readOnly: true }),
      ),
      sub_ex12_required: t.ReadonlyOptional(
        t.Integer({ maximum: 9007199254740991, readOnly: true }),
      ),
      sub_insufficient: t.ReadonlyOptional(
        t.Boolean({ description: 'if this org has sufficient subscription', readOnly: true }),
      ),
      sub_man_entitled: t.ReadonlyOptional(
        t.Integer({ maximum: 9007199254740991, readOnly: true }),
      ),
      sub_man_required: t.ReadonlyOptional(
        t.Integer({ maximum: 9007199254740991, readOnly: true }),
      ),
      sub_me_entitled: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
      sub_vna_entitled: t.ReadonlyOptional(
        t.Integer({ maximum: 9007199254740991, readOnly: true }),
      ),
      sub_vna_required: t.ReadonlyOptional(
        t.Integer({ maximum: 9007199254740991, readOnly: true }),
      ),
      timestamp: t.ReadonlyOptional(t.Number({ readOnly: true })),
      trial_enabled: t.ReadonlyOptional(
        t.Boolean({ description: 'if this org is under trial period', readOnly: true }),
      ),
      usage_types: t.ReadonlyOptional(
        t.Array(t.String(), {
          description: 'a list of types that enabled by usage',
          readOnly: true,
        }),
      ),
    }),
    { minItems: 1, uniqueItems: true },
  ),
  start: t.Readonly(t.Number({ readOnly: true })),
  total: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
})

export const PcapStartResponseSchema = t.Object(
  {
    ap_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    aps: t.Optional(t.Array(t.String())),
    client_mac: t.Optional(t.Union([t.String(), t.Null()])),
    duration: t.Optional(t.Number()),
    enabled: t.Optional(t.Boolean()),
    expiry: t.Optional(t.Number()),
    format: t.Optional(t.String()),
    id: t.String({ format: 'uuid' }),
    include_mcast: t.Optional(t.Boolean()),
    invalid_aps: t.Optional(t.Object({})),
    max_pkt_len: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    num_packets: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    org_id: t.String({ format: 'uuid' }),
    raw: t.Optional(t.Boolean()),
    site_id: t.String({ format: 'uuid' }),
    ssid: t.Optional(t.Union([t.String(), t.Null()])),
    tcpdump_parser_expression: t.Optional(t.Union([t.String(), t.Null()])),
    timestamp: t.Number(),
    type: t.String(),
  },
  { description: '' },
)

export const PcapStatusResponseSchema = t.Object({
  ap_mac: t.Optional(t.Union([t.String(), t.Null()])),
  aps: t.Optional(t.Array(t.String(), { description: 'List of target APs to capture packets' })),
  client_mac: t.Optional(t.Union([t.String({ example: '60a10a773412' }), t.Null()])),
  duration: t.Optional(t.Integer({ maximum: 9007199254740991, example: 300 })),
  failed: t.Optional(
    t.Array(t.String(), { description: 'List of APs where configuration attempt failed' }),
  ),
  gateways: t.Optional(
    t.Array(t.String(), {
      description:
        'List of target Gateways to capture packets if a gateway capture type is specified',
    }),
  ),
  id: t.String({ format: 'uuid', description: 'unique id for the capture' }),
  includes_mcast: t.Optional(t.Boolean()),
  max_num_packets: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1000,
      description: 'max number of packets configured by user',
    }),
  ),
  max_pkt_len: t.Optional(t.Integer({ maximum: 9007199254740991, example: 128 })),
  num_packets: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'total number of packets captured by all AP, not applicable for type [client, new_assoc]',
    }),
  ),
  ok: t.Optional(
    t.Array(t.String(), {
      description: 'List of target APs successfully configured to capture packets',
    }),
  ),
  radiotap_tcpdump_expression: t.Optional(
    t.String({
      description:
        'when `type`==`radiotap`, radiotap_tcpdump_expression expression provided by the user',
    }),
  ),
  scan_tcpdump_expression: t.Optional(
    t.String({ description: 'when `type`==`scan`, scan_tcpdump_expression provided by the user' }),
  ),
  ssid: t.Optional(t.Union([t.String(), t.Null()])),
  started_time: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1435080709 })),
  tcpdump_expression: t.Optional(
    t.String({ description: 'tcpdump expression provided by the user (common)' }),
  ),
  type: t.UnionEnum(['new_assoc', 'client', 'wired', 'wireless', 'radiotap', 'gateway'], {
    example: 'client',
    default: undefined,
  }),
  wired_tcpdump_expression: t.Optional(
    t.String({
      description: 'when `type`==`wired`, wired_tcpdump_expression provided by the user',
    }),
  ),
  wireless_tcpdump_expression: t.Optional(
    t.String({
      description: 'when `type`==`‘wireless’`, wireless_tcpdump_expression provided by the user',
    }),
  ),
})

export const PcapsSearchResponseSchema = t.Object({
  end: t.Integer({ maximum: 9007199254740991 }),
  limit: t.Integer({ maximum: 9007199254740991 }),
  next: t.String(),
  results: t.Array(
    t.Object({
      ap_macs: t.Optional(t.Array(t.String())),
      timestamp: t.Number(),
      type: t.String(),
      url: t.String(),
    }),
    { minItems: 1, uniqueItems: true },
  ),
  start: t.Integer({ maximum: 9007199254740991 }),
  total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PortaltemplateResponseSchema = PortalTemplateSchema

export const PskResponseSchema = PskSchema

export const PskPortalResponseSchema = PskPortalSchema

export const PskPortalsArrayResponseSchema = t.Array(PskPortalSchema)

export const PsksArrayResponseSchema = t.Array(PskSchema)

export const RfdiagResponseSchema = RfdiagResponseSchema

export const RfdiagsArrayResponseSchema = t.Array(RfdiagResponseSchema)

export const RftemplateResponseSchema = RftemplateSchema

export const RftemplatesArrayResponseSchema = t.Array(RftemplateSchema)

export const RogueEventsSearchResponseSchema = t.Object({
  end: t.Integer({ maximum: 9007199254740991 }),
  limit: t.Integer({ maximum: 9007199254740991 }),
  next: t.Optional(t.String()),
  results: t.Array(EventsRogueSchema, { minItems: 1, uniqueItems: true }),
  start: t.Integer({ maximum: 9007199254740991 }),
  total: t.Integer({ maximum: 9007199254740991 }),
})

export const RrmResponseSchema = RrmSchema

export const RrmConsiderationResponseSchema = t.Object({
  results: t.Array(
    t.Object({
      channel: t.Integer({ maximum: 9007199254740991 }),
      noise: t.Number(),
      other_rssi: t.Optional(
        t.Number({
          description: 'the avg RSSI heard from other APs (that does NOT belongs to the same site)',
        }),
      ),
      other_ssid: t.Optional(
        t.String({ description: 'SSID from other AP that we heard from with the max RSSI' }),
      ),
      util_score: t.Number({
        description: 'utilization score, 0-1, lower means less utilization (cleaner RF)',
      }),
      util_score_non_wifi: t.Number({
        description: 'non-wifi utilization score, 0-1, lower means less utilization (cleaner RF)',
      }),
      util_score_other: t.Number({
        description: 'other utilization score, 0-1, lower means less utilization (cleaner RF)',
      }),
    }),
    { minItems: 1, uniqueItems: true },
  ),
})

export const RrmEventsResponseSchema = t.Object({
  end: t.Integer({ maximum: 9007199254740991 }),
  limit: t.Integer({ maximum: 9007199254740991 }),
  next: t.Optional(
    t.String({
      description: 'the link to query next set of results. value is null if no next page exists.',
    }),
  ),
  results: t.Array(
    t.Object({
      ap_id: t.String({ format: 'uuid' }),
      band: t.UnionEnum(['24', '5', '6'], { description: '', default: undefined }),
      bandwidth: t.UnionEnum([20, 40, 80, 160], {
        description: 'channel width for the band',
        default: undefined,
      }),
      channel: t.Integer({
        maximum: 9007199254740991,
        description: 'channel for the band from rrm',
      }),
      event: t.UnionEnum(
        [
          'triggered-site-rrm',
          'interference-ap-co-channel',
          'rrm-radar',
          'scheduled-site-rrm',
          'interference-ap-non-wifi',
          'radar-detected',
          'neighbor-ap-down',
          'neighbor-ap-recovered',
        ],
        {
          description:
            'schedule-site-rrm / triggered-site-rrm / interference-ap-co-channel / rrm-radar',
          default: undefined,
        },
      ),
      power: t.Integer({ maximum: 9007199254740991, description: 'tx power of the radio' }),
      pre_bandwidth: t.UnionEnum([0, 20, 40, 80, 160], {
        description: '(previously) channel width for the band , 0 means no previously available',
        default: undefined,
      }),
      pre_channel: t.Integer({
        maximum: 9007199254740991,
        description: '(previously) channel for the band, 0 means no previously available',
      }),
      pre_power: t.Number({
        description: '(previously) tx power of the radio, 0 means no previously available',
      }),
      pre_usage: t.String(),
      timestamp: t.Number({ description: 'timestamp of the event' }),
      usage: t.String(),
    }),
    { minItems: 1, uniqueItems: true },
  ),
  start: t.Integer({ maximum: 9007199254740991 }),
})

export const RssizoneResponseSchema = RssizoneSchema

export const RssizonesArrayResponseSchema = t.Array(RssizoneSchema)

export const SdkinviteResponseSchema = SdkinviteSchema

export const SdkinvitesArrayResponseSchema = t.Array(SdkinviteSchema)

export const SdktemplateResponseSchema = SdktemplateSchema

export const SdktemplatesArrayResponseSchema = t.Array(SdktemplateSchema)

export const SecpoliciesArrayResponseSchema = t.Array(SecpolicySchema)

export const SecpolicyResponseSchema = SecpolicySchema

export const ServiceResponseSchema = ServiceSchema

export const ServicePoliciesArrayResponseSchema = t.Array(ServicePolicySchema)

export const ServicePolicyResponseSchema = ServicePolicySchema

export const ServicesArrayResponseSchema = t.Array(ServiceSchema)

export const SessionResponseSchema = t.Object({ session: t.String() })

export const SiteResponseSchema = SiteSchema

export const SiteSettingsResponseSchema = SiteSettingSchema

export const SiteTemplateResponseSchema = SitetemplateSchema

export const SiteTemplatesArrayResponseSchema = t.Array(SitetemplateSchema)

export const SitegroupResponseSchema = SitegroupSchema

export const SitegroupsArrayResponseSchema = t.Array(SitegroupSchema, {
  minItems: 1,
  uniqueItems: true,
})

export const SitesArrayResponseSchema = t.Array(SiteSchema)

export const SitesSearchResponseSchema = t.Object(
  {
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(
      t.Object({
        auto_upgrade_enabled: t.Boolean(),
        auto_upgrade_version: t.Readonly(t.String({ readOnly: true })),
        country_code: t.Readonly(t.Union([t.String({ readOnly: true }), t.Null()])),
        honeypot_enabled: t.Boolean(),
        id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
        name: t.Readonly(t.String({ readOnly: true })),
        org_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
        site_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
        timestamp: t.Readonly(t.Number({ readOnly: true })),
        timezone: t.Readonly(t.String({ readOnly: true })),
        vna_enabled: t.Boolean(),
        wifi_enabled: t.Boolean(),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: '' },
)

export const SleClassifierSummaryResponseSchema = SleClassifierSummarySchema

export const SleHistogramResponseSchema = SleHistogramSchema

export const SleImpactSummaryResponseSchema = SleImpactSummarySchema

export const SleImpactedApplicationsResponseSchema = SleImpactedApplicationsSchema

export const SleImpactedApsResponseSchema = SleImpactedApsSchema

export const SleImpactedChassisResponseSchema = SleImpactedChassisSchema

export const SleImpactedClientsResponseSchema = SleImpactedClientsSchema

export const SleImpactedGatewaysResponseSchema = SleImpactedGatewaysSchema

export const SleImpactedInterfacesResponseSchema = SleImpactedInterfacesSchema

export const SleImpactedSwitchesResponseSchema = SleImpactedSwitchesSchema

export const SleImpactedUsersResponseSchema = SleImpactedUsersSchema

export const SleSummaryResponseSchema = SleSummarySchema

export const SleThresholdResponseSchema = SleThresholdSchema

export const SsoResponseSchema = SsoSchema

export const SsoLatestFailuresResponseSchema = t.Object({
  results: t.Array(
    t.Object({ detail: t.String(), saml_assertion_xml: t.String(), timestamp: t.Number() }),
    { minItems: 1, uniqueItems: true },
  ),
})

export const SsoSamlMetadataResponseSchema = t.Object({
  acs_url: t.Readonly(
    t.String({ example: 'https://api.mist.com/api/v1/saml/llDfa13f/login', readOnly: true }),
  ),
  entity_id: t.Readonly(
    t.String({ example: 'https://api.mist.com/api/v1/saml/llDfa13f/login', readOnly: true }),
  ),
  logout_url: t.Readonly(
    t.String({ example: 'https://api.mist.com/api/v1/saml/llDfa13f/logout', readOnly: true }),
  ),
  metadata_xml: t.Readonly(
    t.String({
      example:
        '<?xml version="1.0" encoding="UTF-8"?><md:EntityDescriptor xmlns:md="urn:oasis:names:tc:SAML:2.0:metadata" entityID="https://api.mist.com/api/v1/saml/llDfa13f/login" validUntil="2027-10-12T21:59:01Z" xmlns:ds="http://www.w3.org/2000/09/xmldsig#"><md:SPSSODescriptor AuthnRequestsSigned="false" WantAssertionsSigned="true" protocolSupportEnumeration="urn:oasis:names:tc:SAML:2.0:protocol"><md:NameIDFormat>urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified</md:NameIDFormat><md:AssertionConsumerService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://api.mist.com/api/v1/saml/llDfa13f/login" index="0" isDefault="true"/></md:SPSSODescriptor></md:EntityDescriptor>',
      readOnly: true,
    }),
  ),
})

export const SsoroleResponseSchema = SsoroleSchema

export const SsorolesArrayResponseSchema = t.Array(SsoroleSchema)

export const SsosArrayResponseSchema = t.Array(SsoSchema)

export const SsrUpgradeResponseSchema = SsrUpgradeResponseSchema

export const SsrUpgradesArrayResponseSchema = t.Array(SsrUpgradeResponseSchema)

export const TemplateResponseSchema = TemplateSchema

export const TemplatesArrayResponseSchema = t.Array(TemplateSchema)

export const TicketResponseSchema = TicketSchema

export const TicketsArrayResponseSchema = t.Array(TicketSchema)

export const TunnelsSearchResponseSchema = t.Object({
  end: t.Integer({ maximum: 9007199254740991 }),
  limit: t.Integer({ maximum: 9007199254740991 }),
  next: t.Optional(t.String()),
  results: t.Array(t.Union([StatsMxtunnelSchema, StatsWantunnelSchema])),
  start: t.Integer({ maximum: 9007199254740991 }),
  total: t.Integer({ maximum: 9007199254740991 }),
})

export const UpgradeStatusResponseSchema = t.Object({
  status: t.UnionEnum(['starting', 'inprogress', 'success', 'error', 'scheduled'], {
    default: undefined,
  }),
  status_id: t.Integer({ maximum: 9007199254740991, description: 'the internal status id' }),
  timestamp: t.Number({ description: 'timestamp' }),
})

export const VBeaconResponseSchema = VbeaconSchema

export const VBeaconsArrayResponseSchema = t.Array(VbeaconSchema)

export const VcResponseSchema = t.Object({ id: t.Optional(DeviceSwitchVcSchema) })

export const VpnResponseSchema = VpnSchema

export const VpnsArrayResponseSchema = t.Array(VpnSchema)

export const WebhookResponseSchema = WebhookSchema

export const WebhooksArrayResponseSchema = t.Array(WebhookSchema)

export const WiredClientsSearchResponseSchema = t.Object({
  end: t.Number(),
  limit: t.Integer({ maximum: 9007199254740991 }),
  next: t.Optional(t.String()),
  results: t.Array(WiredClientResponseSchema, { minItems: 1, uniqueItems: true }),
  start: t.Number(),
  total: t.Integer({ maximum: 9007199254740991 }),
})

export const WirelessClientSessionsSearchResponseSchema = t.Object({
  end: t.Number(),
  limit: t.Integer({ maximum: 9007199254740991 }),
  next: t.Optional(t.String()),
  results: t.Array(
    t.Object({
      ap: t.Readonly(t.String({ readOnly: true })),
      band: t.Readonly(t.String({ readOnly: true })),
      client_manufacture: t.Readonly(t.Union([t.String({ readOnly: true }), t.Null()])),
      connect: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
      disconnect: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
      duration: t.Readonly(t.Number({ readOnly: true })),
      for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
      mac: t.Readonly(t.String({ readOnly: true })),
      org_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
      site_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
      ssid: t.Readonly(t.String({ readOnly: true })),
      tags: t.ReadonlyOptional(t.Array(t.String(), { readOnly: true })),
      timestamp: t.Readonly(t.Number({ readOnly: true })),
      wlan_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    }),
    { minItems: 1, uniqueItems: true },
  ),
  start: t.Number(),
  total: t.Integer({ maximum: 9007199254740991 }),
})

export const WlanResponseSchema = WlanSchema

export const WlansArrayResponseSchema = t.Array(WlanSchema)

export const WxruleResponseSchema = WxlanRuleSchema

export const WxruleArrayResponseSchema = t.Array(WxlanRuleSchema)

export const WxtagResponseSchema = WxlanTagSchema

export const WxtagAppsResponseSchema = t.Array(
  t.Object({ group: t.String(), key: t.String(), name: t.String() }),
  { minItems: 1, uniqueItems: true },
)

export const WxtagArrayResponseSchema = t.Array(WxlanTagSchema)

export const WxtagClientsResponseSchema = t.Array(
  t.Object({ mac: t.String(), since: t.Number() }),
  { minItems: 1, uniqueItems: true },
)

export const WxtunnelResponseSchema = WxlanTunnelSchema

export const WxtunnelArrayResponseSchema = t.Array(WxlanTunnelSchema, { minItems: 0 })

export const ZoneResponseSchema = ZoneSchema

export const ZonesArrayResponseSchema = t.Array(ZoneSchema)

export const AssignSuccessResponseSchema = t.Object({ success: t.Array(t.String()) })

export const ClaimLicenseResponseSchema = t.Object({
  inventory_added: t.Array(
    t.Object({
      mac: t.String(),
      magic: t.String(),
      model: t.String(),
      serial: t.String(),
      type: t.String(),
    }),
    { minItems: 1, uniqueItems: true },
  ),
  inventory_duplicated: t.Array(
    t.Object({
      mac: t.String(),
      magic: t.String(),
      model: t.String(),
      serial: t.String(),
      type: t.String(),
    }),
    { minItems: 1, uniqueItems: true },
  ),
  license_added: t.Array(
    t.Object({
      end: t.Integer({ maximum: 9007199254740991 }),
      quantity: t.Integer({ maximum: 9007199254740991 }),
      start: t.Integer({ maximum: 9007199254740991 }),
      type: t.String(),
    }),
    { minItems: 1, uniqueItems: true },
  ),
  license_duplicated: t.Array(
    t.Object({
      end: t.Integer({ maximum: 9007199254740991 }),
      quantity: t.Integer({ maximum: 9007199254740991 }),
      start: t.Integer({ maximum: 9007199254740991 }),
      type: t.String(),
    }),
    { minItems: 1, uniqueItems: true },
  ),
  license_error: t.Array(t.Object({ order: t.String(), reason: t.String() }), {
    minItems: 1,
    uniqueItems: true,
  }),
})

export const ClaimMxedgeResponseSchema = t.Object(
  { id: t.String({ format: 'uuid' }), magic: t.String() },
  { description: '' },
)

export const CountResponseSchema = t.Object({
  distinct: t.String(),
  end: t.Integer({ maximum: 9007199254740991 }),
  limit: t.Integer({ maximum: 9007199254740991 }),
  results: t.Array(
    t.Object(
      { count: t.Integer({ maximum: 9007199254740991 }) },
      { additionalProperties: t.String() },
    ),
    { minItems: 1, uniqueItems: true },
  ),
  start: t.Integer({ maximum: 9007199254740991 }),
  total: t.Integer({ maximum: 9007199254740991 }),
})

export const GetLicenceUsageResponseSchema = t.Object({
  org_entitled: t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
    description: 'license entitlement for the entire org',
  }),
  svna_enabled: t.Boolean({
    description: 'license entitlement for the Switch device whether SVNA enabled',
  }),
  trial_enabled: t.Boolean(),
  usages: t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
    description: 'subscriptions and their quantities',
  }),
  vna_enabled: t.Boolean({
    description: 'license entitlement for the AP device whether VNA enabled',
  }),
  wvna_enabled: t.Boolean({
    description: 'license entitlement for the Gateway device whether WVNA enabled',
  }),
})
