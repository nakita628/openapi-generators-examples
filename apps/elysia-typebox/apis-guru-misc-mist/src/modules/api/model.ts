import { t, type UnwrapSchema } from 'elysia'
import {
  AssetOfInterestSchema,
  OrgSiteSleWanResponseSchema,
  OrgSiteSleWifiResponseSchema,
  OrgSiteSleWiredResponseSchema,
  AdminSchema,
  AlarmSchema,
  AlarmtemplateSchema,
  AnomalySchema,
  ApitokenSchema,
  AptemplateSchema,
  AssetSchema,
  AssetFilterSchema,
  BeaconSchema,
  ConstDeviceApSchema,
  ConstDeviceGatewaySchema,
  ConstDeviceSwitchSchema,
  ConstDeviceUnknownSchema,
  CurdUiSettingsSchema,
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
  GuestSchema,
  InventorySchema,
  MapSchema,
  MxclusterSchema,
  MxedgeSchema,
  MxedgeUpgradeResponseSchema,
  MxtunnelSchema,
  NacRuleSchema,
  NacTagSchema,
  NetworkSchema,
  NetworktemplateSchema,
  OrgSchema,
  OrggroupSchema,
  PskSchema,
  PskPortalSchema,
  RfdiagResponseSchema,
  RftemplateSchema,
  RssizoneSchema,
  SdkinviteSchema,
  SdktemplateSchema,
  SecpolicySchema,
  ServiceSchema,
  ServicePolicySchema,
  SiteSchema,
  SitegroupSchema,
  SitetemplateSchema,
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
  StatsDeviceSwitchSchema,
  StatsMxedgeSchema,
  StatsMxtunnelSchema,
  StatsOrgSchema,
  StatsSdkclientSchema,
  StatsSwitchPortSchema,
  StatsUnconnectedClientsSchema,
  StatsWantunnelSchema,
  StatsWxruleSchema,
  StatsZoneSchema,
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
} from '../../components/schemas'

export const ApiModel = {
  getAlarmDefinitionsResponse200: t.Array(
    t.Object({
      display: t.String({ description: 'Description of the alarm type' }),
      fields: t.Array(t.String(), {
        description:
          'List of fields available in an alarm details payload (in REST APIs & Webhooks); e.g. `aps`, `switches`, `gateways`, `hostnames`, `ssids`, `bssids`',
      }),
      group: t.String({ description: 'Group to which the alarm belongs' }),
      key: t.String({ description: 'Key name of an alarm type' }),
      marvis_suggestion_category: t.Optional(
        t.String({ description: 'Marvis defined category to which the alarm belongs' }),
      ),
      severity: t.String({ description: 'Severity of the alarm' }),
    }),
    { minItems: 1, uniqueItems: true },
  ),
  getApChannelsQuery: t.Object({
    country_code: t.Optional(t.String({ pattern: '^[a-zA-Z]{2}$', example: 'US' })),
  }),
  getApChannelsResponse200: t.Object({
    band24_channels: t.Record(t.String(), t.Array(t.Integer({ maximum: 9007199254740991 })), {
      description: 'The property key is the channel width',
    }),
    band24_enabled: t.Boolean(),
    band5_channels: t.Record(t.String(), t.Array(t.Integer({ maximum: 9007199254740991 })), {
      description: 'The property key is the channel width',
    }),
    band5_enabled: t.Boolean(),
    code: t.Integer({ maximum: 9007199254740991 }),
    dfs_ok: t.Boolean(),
    key: t.String(),
    name: t.String(),
  }),
  getApLedDefinitionResponse200: t.Array(
    t.Object({ code: t.String(), description: t.String(), key: t.String(), name: t.String() }),
    { minItems: 1, uniqueItems: true },
  ),
  getApplicationsResponse200: t.Array(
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
  ),
  getCallEventsDefinitionsResponse200: t.Array(
    t.Object({
      description: t.Optional(t.String()),
      display: t.Optional(t.String()),
      example: t.Optional(
        t.Object({
          app: t.Optional(t.String()),
          meeting_id: t.Optional(t.String()),
          org_id: t.Optional(t.String()),
          site_id: t.Optional(t.String()),
          timestamp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          type: t.Optional(t.String()),
          wcid: t.Optional(t.String()),
        }),
      ),
      key: t.Optional(t.String()),
    }),
  ),
  getClientEventsDefinitionsResponse200: t.Array(
    t.Object({ display: t.String(), key: t.String() }),
    { minItems: 1, uniqueItems: true },
  ),
  getCountryCodesResponse200: t.Array(
    t.Object({ alpha2: t.String(), certified: t.Boolean(), name: t.String(), numeric: t.Number() }),
    { minItems: 1, uniqueItems: true },
  ),
  getGetawayDefaultConfigQuery: t.Object({
    model: t.Optional(t.String()),
    ha: t.Optional(t.String()),
  }),
  getGetawayDefaultConfigResponse200: t.Object({}),
  getDeviceEventsDefinitionsResponse200: t.Array(
    t.Object({
      description: t.Optional(t.String({ minLength: 1 })),
      display: t.Optional(t.String({ minLength: 1 })),
      example: t.Optional(t.Object({})),
      key: t.String({ minLength: 1 }),
    }),
    { minItems: 1, uniqueItems: true },
  ),
  getDeviceModelsResponse200: t.Array(
    t.Union([
      ConstDeviceApSchema,
      ConstDeviceSwitchSchema,
      ConstDeviceGatewaySchema,
      ConstDeviceUnknownSchema,
    ]),
  ),
  getSiteAvailableInsightMetricsResponse200: t.Record(
    t.String(),
    t.Object({
      description: t.Optional(t.String()),
      example: t.Optional(
        t.Array(
          t.Union([
            t.Union([t.Object({}), t.Null()]),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
            t.Union([t.Number(), t.Null()]),
            t.Union([t.String(), t.Null()]),
          ]),
        ),
      ),
      intervals: t.Optional(
        t.Record(
          t.String(),
          t.Object({ interval: t.Optional(t.Number()), max_age: t.Optional(t.Number()) }),
        ),
      ),
      report_intervals: t.Optional(
        t.Record(t.String(), t.Object({ interval: t.Optional(t.Number()) })),
      ),
      report_scopes: t.Optional(t.Array(t.String())),
      scopes: t.Optional(t.Array(t.String())),
      type: t.Optional(t.String()),
      unit: t.Optional(t.String()),
    }),
    { description: 'The property key is the metric name' },
  ),
  getSiteLanguagesResponse200: t.Array(
    t.Object({ display: t.String(), display_native: t.String(), key: t.String() }),
    { minItems: 1, uniqueItems: true },
  ),
  getMxEdgeEventsDefinitionsResponse200: t.Array(
    t.Object({
      description: t.Optional(t.String()),
      display: t.Optional(t.String()),
      example: t.Optional(t.Object({})),
      key: t.Optional(t.String()),
    }),
  ),
  getMxEdgeModelsResponse200: t.Array(
    t.Object({
      custom_ports: t.Optional(t.Boolean()),
      display: t.Optional(t.String()),
      model: t.Optional(t.String()),
      ports: t.Optional(
        t.Object({
          '0': t.Optional(
            t.Object({
              display: t.Optional(t.String()),
              speed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
          '1': t.Optional(
            t.Object({
              display: t.Optional(t.String()),
              speed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
          '2': t.Optional(
            t.Object({
              display: t.Optional(t.String()),
              speed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
          '3': t.Optional(
            t.Object({
              display: t.Optional(t.String()),
              speed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
        }),
      ),
    }),
  ),
  getSystemEventsDefinitionsResponse200: t.Array(
    t.Object({ display: t.String(), group: t.String(), key: t.String() }),
    { minItems: 1, uniqueItems: true },
  ),
  getTrafficTypesResponse200: t.Array(
    t.Object({
      dscp: t.Number(),
      failover_policy: t.String({ minLength: 1 }),
      name: t.String({ minLength: 1 }),
      traffic_class: t.String({ minLength: 1 }),
    }),
    { minItems: 1, uniqueItems: true, description: 'Get Traffic Types Constants' },
  ),
  getInstallerAlarmTemplatesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getInstallerAlarmTemplatesResponse200: t.Array(
    t.Object({ id: t.String({ format: 'uuid' }), name: t.String() }),
    { minItems: 1, uniqueItems: true },
  ),
  getInstallerDeviceProfiles_WIP_Params: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getInstallerDeviceProfiles_WIP_Response200: t.Array(
    t.Object({ id: t.String({ format: 'uuid' }), name: t.String() }),
    { minItems: 1, uniqueItems: true },
  ),
  getInstallerListOfRenctlyClaimedDevicesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getInstallerListOfRenctlyClaimedDevicesResponse200: t.Array(
    t.Object({
      connected: t.Boolean(),
      height: t.Optional(t.Number()),
      map_id: t.Optional(t.String({ format: 'uuid' })),
      orientation: t.Optional(t.Number()),
      x: t.Optional(t.Number()),
      y: t.Optional(t.Number()),
    }),
    { minItems: 1, uniqueItems: true },
  ),
  claimInstallerDevicesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  claimInstallerDevicesResponse200: t.Object({
    added: t.Array(t.String()),
    duplicated: t.Array(t.String()),
    error: t.Array(t.String()),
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
  }),
  provisionInstallerDevicesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  provisionInstallerDevicesResponse200: t.Object({}),
  provisionInstallerDevicesResponse400: t.Object({ detail: t.String() }),
  provisionInstallerDevicesResponse404: t.Object({ detail: t.Optional(t.String()) }),
  unassignInstallerRecentlyClaimedDeviceParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  unassignInstallerRecentlyClaimedDeviceResponse200: t.Object({}),
  startInstallerLocateDeviceParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  startInstallerLocateDeviceBody: t.Object({}),
  startInstallerLocateDeviceResponse200: t.Object({}),
  stopInstallerLocateDeviceParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  stopInstallerLocateDeviceResponse200: t.Object({}),
  addInstallerDeviceImageParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    image_name: t.String(),
    device_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  addInstallerDeviceImageBody: t.Form(
    {
      file: t.Optional(t.File({ description: 'binary file' })),
      json: t.Optional(t.String({ description: 'JSON string describing your upload' })),
    },
    { title: 'image_upload' },
  ),
  addInstallerDeviceImageResponse200: t.Object({}),
  deleteInstallerDeviceImageParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    image_name: t.String(),
    device_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  deleteInstallerDeviceImageResponse200: t.Object({}),
  getInstallerRfTemplatesNamesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getInstallerRfTemplatesNamesResponse200: t.Array(
    t.Object({ id: t.String({ format: 'uuid' }), name: t.String() }),
    { minItems: 1, uniqueItems: true },
  ),
  getInstallerSecPoliciesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getInstallerSecPoliciesResponse200: t.Array(
    t.Object({ id: t.String({ format: 'uuid' }), name: t.String() }),
    { minItems: 1, uniqueItems: true },
  ),
  getInstallerSiteGroupsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getInstallerSiteGroupsResponse200: t.Array(
    t.Object({ id: t.String({ format: 'uuid' }), name: t.String() }),
    { minItems: 1, uniqueItems: true },
  ),
  getInstallerSitesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getInstallerSitesResponse200: t.Array(
    t.Object({
      address: t.String(),
      country_code: t.String(),
      id: t.String({ format: 'uuid' }),
      latlng: t.Object({ lat: t.Number(), lng: t.Number() }),
      name: t.String(),
      timezone: t.String(),
    }),
    { minItems: 1, uniqueItems: true },
  ),
  createOrUpdateInstallerSitesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    site_name: t.String(),
  }),
  createOrUpdateInstallerSitesResponse200: t.Object({}),
  getInstallerMapsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    site_name: t.String(),
  }),
  getInstallerMapsResponse200: t.Array(MapSchema),
  importInstallerMapParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    site_name: t.String(),
  }),
  importInstallerMapBody: t.Form({
    csv: t.Optional(t.File()),
    file: t.Optional(t.File()),
    json: t.Optional(
      t.Form({
        import_all_floorplans: t.Optional(t.BooleanString({ default: false })),
        import_height: t.Optional(t.BooleanString({ default: false })),
        import_orientation: t.Optional(t.BooleanString({ default: false })),
        vendor_name: t.UnionEnum(['ibwave', 'ekahau'], { default: undefined }),
      }),
    ),
  }),
  importInstallerMapResponse200: t.Object({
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
  }),
  updateInstallerMapParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    site_name: t.String(),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  createInstallerMapParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    site_name: t.String(),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteInstallerMapParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    site_name: t.String(),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteInstallerMapResponse200: t.Object({}),
  optimizeInstallerRrmParams: t.Object({ site_name: t.String() }),
  optimizeInstallerRrmResponse200: t.Object({}),
  verifyAdminInviteParams: t.Object({ token: t.String() }),
  verifyAdminInviteResponse200: t.Object({}),
  verifyAdminInviteResponse404: t.Object({ detail: t.Optional(t.String()) }),
  loginBody: t.Object({
    email: t.String(),
    password: t.String(),
    two_factor: t.Optional(t.String()),
  }),
  loginResponse200: t.Object({
    email: t.Optional(t.String()),
    two_factor_passed: t.Optional(t.Boolean()),
    two_factor_required: t.Optional(t.Boolean()),
  }),
  loginResponse400: t.Object({ detail: t.String(), forward_url: t.Optional(t.String()) }),
  lookupResponse200: t.Object({ sso_url: t.Optional(t.String()) }),
  getOAuth2AuthorizationUrlForLoginParams: t.Object({ provider: t.String() }),
  getOAuth2AuthorizationUrlForLoginQuery: t.Object({
    forward: t.Optional(t.String({ example: 'http://manage.mist.com/oauth/callback.html' })),
  }),
  getOAuth2AuthorizationUrlForLoginResponse200: t.Object({
    authorization_url: t.String(),
    client_id: t.String(),
  }),
  loginOAuth2Params: t.Object({ provider: t.String() }),
  loginOAuth2Body: t.Object({ code: t.String() }),
  loginOAuth2Response200: t.Object({}),
  unlinkOAuth2ProviderParams: t.Object({ provider: t.String() }),
  unlinkOAuth2ProviderResponse200: t.Object({}),
  twoFactorBody: t.Object({ two_factor: t.String() }),
  twoFactorResponse200: t.Object({}),
  logoutResponse200: t.Object({
    forward_url: t.Optional(t.String({ description: 'if configured in SSO as custom_logout_url' })),
  }),
  activateSdkInviteParams: t.Object({ secret: t.String() }),
  activateSdkInviteResponse200: t.Object({
    name: t.String(),
    org_id: t.String({ format: 'uuid' }),
    secret: t.String(),
  }),
  getMspDetailsParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateMspParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteMspParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteMspResponse200: t.Object({}),
  getMspAdminsParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getMspAdminsResponse200: t.Array(AdminSchema, { minItems: 0, uniqueItems: true }),
  getMspAdminParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    admin_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateMspAdminParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    admin_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  revokeMspAdminParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    admin_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  revokeMspAdminResponse200: t.Object({}),
  claimMspLicenceParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  claimMspLicenceBody: t.Object(
    { code: t.String({ minLength: 1, description: 'activation code' }) },
    { description: '' },
  ),
  claimMspLicenceResponse200: t.Object({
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
  }),
  getMspSleParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    metric: t.String(),
  }),
  getMspSleQuery: t.Object({
    sle: t.Optional(t.String()),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    interval: t.Optional(t.String({ example: '10m' })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  getMspSleResponse200: t.Object(
    {
      end: t.Number(),
      interval: t.Number(),
      limit: t.Number(),
      results: t.Array(t.Record(t.String(), t.Unknown()), { uniqueItems: true }),
      start: t.Number(),
    },
    { description: '' },
  ),
  getMspInventoryByMacParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  getMspInventoryByMacResponse200: t.Object({
    for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    mac: t.Readonly(t.String({ readOnly: true })),
    model: t.Readonly(t.String({ readOnly: true })),
    org_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    serial: t.Readonly(t.String({ readOnly: true })),
    site_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    type: t.Readonly(t.String({ readOnly: true })),
  }),
  inviteMspAdminParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateMspAdminInviteParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    invite_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  uninviteMspAdminParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    invite_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  uninviteMspAdminResponse200: t.Object({}),
  getMspLicensesParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  moveOrDeleteMspLicenseToAnotherOrgParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  moveOrDeleteMspLicenseToAnotherOrgBody: t.Object({
    dst_org_id: t.Optional(
      t.String({ minLength: 1, description: 'required if `op`==`amend`, destination org id' }),
    ),
    notes: t.Optional(t.String({ description: 'required if `op`== `annotate`' })),
    op: t.UnionEnum(['amend', 'unamend', 'delete', 'annotate'], { default: undefined }),
    quantity: t.Optional(t.Number({ description: 'required if `op`==`amend`' })),
    subscription_id: t.Optional(
      t.String({ minLength: 1, description: 'required if `op`==`unamend` or `op`== `annotate`' }),
    ),
  }),
  moveOrDeleteMspLicenseToAnotherOrgResponse200: t.Object({}),
  postMspLogoParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  postMspLogoBody: t.Object({ logo_url: t.Optional(t.String()) }),
  postMspLogoResponse200: t.Object({}),
  deleteMspLogoParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteMspLogoResponse200: t.Object({}),
  getMspLogsParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getMspLogsQuery: t.Object({
    org_id: t.Optional(t.String()),
    admin_name: t.Optional(t.String()),
    message: t.Optional(t.String()),
  }),
  getMspLogsResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(
      t.Object({
        admin_id: t.Readonly(
          t.Union([
            t.String({ format: 'uuid', description: 'admin id', readOnly: true }),
            t.Null(),
          ]),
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
  }),
  countMspLogsParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countMspLogsQuery: t.Object({
    distinct: t.Optional(
      t.UnionEnum(['admin_id', 'admin_name', 'message', 'org_id'], { default: 'admin_name' }),
    ),
  }),
  countMspLogsResponse200: t.Object({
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
  }),
  getMspOrgGroupsParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getMspOrgGroupsResponse200: t.Array(OrggroupSchema),
  createMspOrgGroupParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getMspOrgGroupParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    orggroup_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateMspOrgGroupParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    orggroup_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteMspOrgGroupParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    orggroup_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteMspOrgGroupResponse200: t.Object({}),
  getMspOrgsParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getMspOrgsResponse200: t.Array(OrgSchema),
  manageMspOrgsParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  manageMspOrgsBody: t.Object({
    op: t.UnionEnum(['assign', 'unassign'], { default: undefined }),
    org_ids: t.Array(t.String(), { description: 'list of org_id' }),
  }),
  manageMspOrgsResponse200: t.Object({}),
  createMspOrgParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchMspOrgsParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchMspOrgsQuery: t.Object({
    name: t.Optional(t.String({ default: '' })),
    org_id: t.Optional(t.String({ format: 'uuid' })),
    sub_insufficient: t.Optional(t.Boolean()),
    trial_enabled: t.Optional(t.Boolean()),
    usage_types: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
  }),
  searchMspOrgsResponse200: t.Object({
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
        sub_me_entitled: t.ReadonlyOptional(
          t.Integer({ maximum: 9007199254740991, readOnly: true }),
        ),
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
  }),
  getMspOrgParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchMspOrgGroupParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchMspOrgGroupQuery: t.Object({
    type: t.Literal('orgs'),
    q: t.Optional(t.String({ example: 'search', default: '' })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchMspOrgGroupResponse200: t.Object({
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    page: t.Integer({ maximum: 9007199254740991 }),
    results: t.Array(
      t.Object({ id: t.String({ format: 'uuid' }), text: t.String(), type: t.String() }),
      { minItems: 1, uniqueItems: true },
    ),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  getMspSsoRolesParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getMspSsoRolesResponse200: t.Array(SsoroleSchema),
  createMspSsoRoleParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateMspSsoRoleParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    ssorole_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteMspSsoRoleParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    ssorole_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteMspSsoRoleResponse200: t.Object({}),
  getMspSsoParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getMspSsoResponse200: t.Array(SsoSchema),
  createMspSsoParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateMspSsoParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sso_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteMspSsoParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sso_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteMspSsoResponse200: t.Object({}),
  getMspSsoLatestFailuresParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sso_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getMspSsoLatestFailuresResponse200: t.Object({
    results: t.Array(
      t.Object({ detail: t.String(), saml_assertion_xml: t.String(), timestamp: t.Number() }),
      { minItems: 1, uniqueItems: true },
    ),
  }),
  getMspSsoSamlMetadataParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sso_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getMspSsoSamlMetadataResponse200: t.Object({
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
  }),
  downloadMspSsoSamlMetadataParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sso_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  downloadMspSsoSamlMetadataResponse200: t.File({ description: 'File' }),
  getMspOrgLicensesParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getMspOrgStatsParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getMspOrgStatsQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
  }),
  getMspOrgStatsResponse200: t.Array(StatsOrgSchema),
  getMspTicketsParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getMspTicketsQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  getMspTicketsResponse200: t.Array(TicketSchema),
  countMspTicketsParams: t.Object({
    msp_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countMspTicketsQuery: t.Object({
    distinct: t.Optional(t.UnionEnum(['status', 'type', 'org_id'], { default: 'status' })),
  }),
  countMspTicketsResponse200: t.Object({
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
  }),
  getOrgInfoParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgResponse200: t.Object({}),
  getOrg128TRegistrationCommandsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrg128TRegistrationCommandsResponse200: t.Object({
    conductor_cmd: t.Optional(t.String()),
    registration_code: t.Optional(t.String()),
    router_shell_cmd: t.Optional(t.String()),
  }),
  getOrgAdminsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgAdminsResponse200: t.Array(AdminSchema, { minItems: 0, uniqueItems: true }),
  updateOrgAdminParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    admin_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  revokeOrgAdminParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    admin_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  revokeOrgAdminResponse200: t.Object({}),
  multiAckOrgAlarmsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  multiAckOrgAlarmsBody: t.Object({
    alarm_ids: t.Array(t.String({ format: 'uuid' })),
    note: t.Optional(t.String({ description: 'Some text note describing the intent' })),
  }),
  multiAckOrgAlarmsResponse200: t.Object({}),
  ackOrgAllAlarmsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  ackOrgAllAlarmsResponse200: t.Object({}),
  countOrgAlarmsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countOrgAlarmsQuery: t.Object({
    distinct: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countOrgAlarmsResponse200: t.Object({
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
  }),
  searchOrgAlarmsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchOrgAlarmsQuery: t.Object({
    site_id: t.Optional(t.String()),
    type: t.Optional(t.String()),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
  }),
  searchOrgAlarmsResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(AlarmSchema, { minItems: 1, uniqueItems: true }),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  multiUnackOrgAlarmsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  multiUnackOrgAlarmsBody: t.Object({
    alarm_ids: t.Array(t.String({ format: 'uuid' })),
    note: t.Optional(t.String({ description: 'Some text note describing the intent' })),
  }),
  multiUnackOrgAlarmsResponse200: t.Object({}),
  unackOrgAllArlarmsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  unackOrgAllArlarmsResponse200: t.Object({}),
  ackOrgAlarmParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    alarm_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  ackOrgAlarmResponse200: t.Object({}),
  getOrgAlarmTemplatesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgAlarmTemplatesResponse200: t.Array(AlarmtemplateSchema),
  createOrgAlarmTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  suppressOrgAlarmParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  suppressOrgAlarmBody: t.Object(
    {
      applies: t.Object(
        {
          org_id: t.String({
            format: 'uuid',
            minLength: 1,
            description:
              'UUID of the current org (if provided, the alarms will be suppressed at org level)',
          }),
          site_ids: t.Array(t.String({ format: 'uuid' }), {
            description:
              'List of UUID of the sites within the org (if provided, the alarms will be suppressed for all the mentioned sites under the org)',
          }),
          sitegroup_ids: t.Array(t.String({ format: 'uuid' }), {
            description:
              'List of UUID of the site groups within the org (if provided, the alarms will be suppressed for all the sites under those site groups)',
          }),
        },
        {
          description:
            'Object defines the scope (within the org e.g. whole org, and/or some site-groups, and/or some sites) for which the alarm service has to be suppressed for some `duration`',
        },
      ),
      duration: t.Optional(
        t.Number({ minimum: 0, maximum: 86400, description: 'duration, in seconds', default: 60 }),
      ),
    },
    { description: '' },
  ),
  suppressOrgAlarmResponse200: t.Object({}),
  getOrgAlarmTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    alarmtemplate_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgAlarmTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    alarmtemplate_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgAlarmTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    alarmtemplate_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgAlarmTemplateResponse200: t.Object({}),
  getOrgApiTokensParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgApiTokensResponse200: t.Array(ApitokenSchema),
  createOrgApiTokenParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  createOrgApiTokenBody: t.Object(
    {
      name: t.String({ minLength: 1 }),
      privileges: t.Array(
        t.Object({
          role: t.UnionEnum(['admin', 'write', 'read'], { default: undefined }),
          scope: t.UnionEnum(['site', 'org', 'sitegroup'], { default: undefined }),
          site_id: t.String({ format: 'uuid', description: 'if `scope`==`site`' }),
          sitegroup_id: t.Optional(
            t.String({ format: 'uuid', description: 'if `scope`==`sitegroup`' }),
          ),
        }),
        {
          minItems: 1,
          uniqueItems: true,
          description: 'list of privileges the token has on the orgs/sites',
        },
      ),
    },
    { description: '' },
  ),
  getOrgApiTokenParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    apitoken_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgApiTokenParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    apitoken_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgApiTokenParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    apitoken_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgApiTokenResponse200: t.Object({}),
  getOrgAptemplatesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgAptemplatesResponse200: t.Array(AptemplateSchema),
  createOrgAptemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgAptemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    aptemplate_id: t.String({ format: 'uuid' }),
  }),
  updateOrgAptemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    aptemplate_id: t.String({ format: 'uuid' }),
  }),
  deleteOrgAptemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    aptemplate_id: t.String({ format: 'uuid' }),
  }),
  deleteOrgAptemplateResponse200: t.Object({}),
  getOrgAssetFiltersParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgAssetFiltersResponse200: t.Array(AssetFilterSchema),
  createOrgAssetFiltersParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgAssetFilterParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    assetfilter_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgAssetFiltersParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    assetfilter_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgAssetFilterParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    assetfilter_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgAssetFilterResponse200: t.Object({}),
  getOrgAssetsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgAssetsResponse200: t.Array(AssetSchema),
  createOrgAssetParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  importOrgAssetsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  importOrgAssetsBody: t.Array(
    t.Object({ mac: t.String({ minLength: 1 }), name: t.String({ minLength: 1 }) }),
    { minItems: 1, uniqueItems: true, description: '' },
  ),
  importOrgAssetsResponse200: t.Object({}),
  getOrgAssetParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    asset_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgAssetParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    asset_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgAssetParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    asset_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgAssetResponse200: t.Object({}),
  countOrgCallEventsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countOrgCallEventsQuery: t.Object({
    distinct: t.Optional(t.UnionEnum(['type', 'app'], { default: undefined })),
  }),
  countOrgCallEventsResponse200: t.Object({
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
  }),
  searchOrgCallEventsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchOrgCallEventsQuery: t.Object({
    type: t.Optional(t.String()),
    ap: t.Optional(t.String()),
    mac: t.Optional(t.String()),
    app: t.Optional(t.String()),
  }),
  searchOrgCallEventsResponse200: t.Object({
    end: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    results: t.Optional(t.Array(EventCallSchema)),
    start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getOrgCertificatesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgCertificatesResponse200: t.Object({ cert: t.String() }),
  clearOrgCertificatesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  clearOrgCertificatesResponse200: t.Object({ cert: t.String() }),
  claimOrgLicenseParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  claimOrgLicenseBody: t.Object({
    code: t.String({ description: 'activation code' }),
    type: t.UnionEnum(['all', 'license', 'inventory'], {
      description: 'what to claim',
      default: 'all',
    }),
  }),
  claimOrgLicenseResponse200: t.Object({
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
  }),
  countOrgClientsWirelessParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countOrgClientsWirelessQuery: t.Object({
    distinct: t.Optional(
      t.UnionEnum(['mac', 'hostname', 'device', 'os', 'model', 'ap', 'vlan', 'ssid', 'ip'], {
        default: 'device',
      }),
    ),
    mac: t.Optional(t.String()),
    hostname: t.Optional(t.String()),
    device: t.Optional(t.String()),
    os: t.Optional(t.String()),
    model: t.Optional(t.String()),
    ap: t.Optional(t.String()),
    vlan: t.Optional(t.String()),
    ssid: t.Optional(t.String()),
    'ip address': t.Optional(t.String({ format: 'ipv4', example: '192.168.1.1' })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countOrgClientsWirelessResponse200: t.Object({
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
  }),
  searchOrgClientsEventsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchOrgClientsEventsQuery: t.Object({
    type: t.Optional(t.String()),
    reason_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ssid: t.Optional(t.String()),
    ap: t.Optional(t.String()),
    proto: t.Optional(t.UnionEnum(['b', 'g', 'n', 'ac', 'ax', 'a'], { default: undefined })),
    band: t.Optional(t.UnionEnum(['24', '5'], { default: undefined })),
    wlan_id: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchOrgClientsEventsResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(EventsClientSchema, { minItems: 1, uniqueItems: true }),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  searchOrgClientsWirelessParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchOrgClientsWirelessQuery: t.Object({
    site_id: t.Optional(t.String()),
    mac: t.Optional(t.String()),
    'ip address': t.Optional(t.String({ format: 'ipv4', example: '192.168.1.1' })),
    hostname: t.Optional(t.String()),
    device: t.Optional(t.String()),
    os: t.Optional(t.String()),
    model: t.Optional(t.String()),
    ap: t.Optional(t.String()),
    psk_id: t.Optional(
      t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    ),
    psk_name: t.Optional(t.String()),
    vlan: t.Optional(t.String()),
    ssid: t.Optional(t.String()),
    text: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchOrgClientsWirelessResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(EventsClientSchema, { minItems: 1, uniqueItems: true }),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  countOrgWirelessClientsSessionsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countOrgWirelessClientsSessionsQuery: t.Object({
    distinct: t.UnionEnum(['ssid', 'ap', 'ip', 'vlan', 'hostname', 'os', 'model', 'device'], {
      default: 'device',
    }),
    ap: t.Optional(t.String()),
    band: t.Optional(t.UnionEnum(['24', '5'], { default: undefined })),
    client_family: t.Optional(t.String()),
    client_manufacture: t.Optional(t.String()),
    client_model: t.Optional(t.String()),
    client_os: t.Optional(t.String()),
    ssid: t.Optional(t.String()),
    wlan_id: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countOrgWirelessClientsSessionsResponse200: t.Object({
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
  }),
  searchOrgClientWirelessSessionsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchOrgClientWirelessSessionsQuery: t.Object({
    ap: t.Optional(t.String()),
    band: t.Optional(t.UnionEnum(['24', '5'], { default: undefined })),
    client_family: t.Optional(t.String()),
    client_manufacture: t.Optional(t.String()),
    client_model: t.Optional(t.String()),
    client_username: t.Optional(t.String()),
    client_os: t.Optional(t.String()),
    ssid: t.Optional(t.String()),
    wlan_id: t.Optional(t.String()),
    psk_id: t.Optional(
      t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    ),
    psk_name: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchOrgClientWirelessSessionsResponse200: t.Object({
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
  }),
  cloneOrgParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  cloneOrgBody: t.Object({ name: t.Optional(t.String()) }),
  getOrgCrlFileParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgCrlFileResponse200: t.File({ description: 'File' }),
  truncateOrgCrlFileParams: t.Object({ org_id: t.String() }),
  truncateOrgCrlFileBody: t.Object({
    days: t.Optional(t.Integer({ maximum: 9007199254740991, default: 30 })),
  }),
  truncateOrgCrlFileResponse200: t.Object({}),
  getOrgDeviceProfilesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgDeviceProfilesQuery: t.Object({
    type: t.Optional(t.UnionEnum(['ap', 'switch', 'gateway'], { default: 'ap' })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  getOrgDeviceProfilesResponse200: t.Array(DeviceprofileSchema),
  createOrgDeviceProfilesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgDeviceProfileParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    deviceprofile_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgDeviceProfileParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    deviceprofile_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgDeviceProfileParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    deviceprofile_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgDeviceProfileResponse200: t.Object({}),
  assignOrgDeviceProfileToDevicesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    deviceprofile_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  assignOrgDeviceProfileToDevicesResponse200: t.Object({ success: t.Array(t.String()) }),
  unassignOrgDeviceProfilesFromDevicesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    deviceprofile_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  unassignOrgDeviceProfilesFromDevicesResponse200: t.Object({ success: t.Array(t.String()) }),
  getOrgDevicesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgDevicesResponse200: t.Object({
    results: t.Array(t.Object({ mac: t.String(), name: t.String() }), {
      minItems: 1,
      uniqueItems: true,
    }),
  }),
  countOrgDevicesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countOrgDevicesQuery: t.Object({
    distinct: t.UnionEnum(
      [
        'hostname',
        'site_id',
        'model',
        'mac',
        'version',
        'ip',
        'mxtunnel_status',
        'mxedge_id',
        'lldp_system_name',
        'lldp_system_desc',
        'lldp_port_id',
        'lldp_mgmt_addr',
      ],
      { default: 'model' },
    ),
    hostname: t.Optional(t.String()),
    site_id: t.Optional(t.String()),
    model: t.Optional(t.String()),
    mac: t.Optional(t.String()),
    version: t.Optional(t.String()),
    'ip address': t.Optional(t.String({ format: 'ipv4', example: '192.168.1.1' })),
    mxtunnel_status: t.Optional(t.UnionEnum(['up', 'down'], { default: undefined })),
    mxedge_id: t.Optional(t.String()),
    lldp_system_name: t.Optional(t.String()),
    lldp_system_desc: t.Optional(t.String()),
    lldp_port_id: t.Optional(t.String()),
    lldp_mgmt_addr: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countOrgDevicesResponse200: t.Object({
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
  }),
  countOrgDevicesEventsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countOrgDevicesEventsQuery: t.Object({
    distinct: t.UnionEnum(
      ['org_id', 'site_id', 'ap', 'apfw', 'model', 'text', 'timestamp', 'type'],
      { default: 'model' },
    ),
    site_id: t.Optional(t.String()),
    ap: t.Optional(t.String()),
    apfw: t.Optional(t.String()),
    model: t.Optional(t.String()),
    text: t.Optional(t.String()),
    timestamp: t.Optional(t.String()),
    type: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countOrgDevicesEventsResponse200: t.Object({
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
  }),
  searchOrgDevicesEventsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchOrgDevicesEventsQuery: t.Object({
    mac: t.Optional(t.String()),
    model: t.Optional(t.String()),
    text: t.Optional(t.String()),
    timestamp: t.Optional(t.String()),
    type: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchOrgDevicesEventsResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(EventsDeviceApSchema, { minItems: 1, uniqueItems: true }),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  countOrgDeviceLastConfigsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countOrgDeviceLastConfigsQuery: t.Object({
    device_type: t.Optional(t.UnionEnum(['ap', 'switch', 'gateway'], { default: 'ap' })),
    distinct: t.Optional(
      t.UnionEnum(['mac', 'version', 'name', 'site_id'], { default: undefined }),
    ),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
  }),
  countOrgDeviceLastConfigsResponse200: t.Object({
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
  }),
  searchOrgDeviceLastConfigsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchOrgDeviceLastConfigsQuery: t.Object({
    device_type: t.Optional(t.UnionEnum(['ap', 'switch', 'gateway'], { default: 'ap' })),
    mac: t.Optional(t.String()),
    name: t.Optional(t.String()),
    version: t.Optional(t.String()),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchOrgDeviceLastConfigsResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(
      t.Object({
        channel_24: t.Integer({ maximum: 9007199254740991 }),
        channel_5: t.Integer({ maximum: 9007199254740991 }),
        radio_macs: t.Optional(t.Array(t.String())),
        radios: t.Optional(
          t.Array(
            t.Object({ band: t.String(), channel: t.Integer({ maximum: 9007199254740991 }) }),
            { minItems: 1, uniqueItems: true },
          ),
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
  }),
  getOrgApsMacsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgApsMacsResponse200: t.Array(
    t.Object({ mac: t.String({ minLength: 1 }), radio_macs: t.Array(t.Object({})) }),
    { minItems: 1, uniqueItems: true, description: '' },
  ),
  searchOrgDevicesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchOrgDevicesQuery: t.Object({
    hostname: t.Optional(t.String()),
    site_id: t.Optional(t.String()),
    model: t.Optional(t.String()),
    mac: t.Optional(t.String()),
    version: t.Optional(t.String()),
    power_constrained: t.Optional(t.Boolean()),
    'ip address': t.Optional(t.String({ format: 'ipv4', example: '192.168.1.1' })),
    mxtunnel_status: t.Optional(t.UnionEnum(['up', 'down'], { default: undefined })),
    mxedge_id: t.Optional(t.String()),
    lldp_system_name: t.Optional(t.String()),
    lldp_system_desc: t.Optional(t.String()),
    lldp_port_id: t.Optional(t.String()),
    lldp_mgmt_addr: t.Optional(t.String()),
    band_24_bandwith: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    band_5_bandwith: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    band_6_bandwith: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    band_24_channel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    band_5_channel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    band_6_channel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    eth0_port_speed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchOrgDevicesResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(t.Union([DeviceSearchApSchema, DeviceSearchSwitchGatewaySchema]), {
      minItems: 1,
      uniqueItems: true,
    }),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  getOrgMultiSitesDevicesUpgradesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgMultiSitesDevicesUpgradesResponse200: t.Array(
    t.Object({
      id: t.String({ format: 'uuid', minLength: 1, description: 'unique id for the org upgrade' }),
      upgrades: t.Array(
        t.Object({
          site_id: t.String({
            format: 'uuid',
            minLength: 1,
            description: 'id of the site upgrade',
          }),
          upgrade_id: t.String({
            format: 'uuid',
            minLength: 1,
            description: 'site the upgrade belongs to',
          }),
        }),
        { minItems: 1, uniqueItems: true, description: 'site upgrades part of this upgrade' },
      ),
    }),
    { minItems: 1, uniqueItems: true, description: '' },
  ),
  upgradeOrgMultiSitesDevicesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  upgradeOrgMultiSitesDevicesResponse200: t.Object({
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  }),
  getOrgMultiSitesUpgradeParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    upgrade_id: t.String({ format: 'uuid' }),
  }),
  getOrgEvpnTopologiesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  createOrgEvpnTopologyParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgEvpnTolopogyParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    evpn_topology_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgEvpnTopologyParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    evpn_topology_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgEvpnTopologyParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    evpn_topology_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgEvpnTopologyResponse200: t.Object({}),
  getOrgGatewayTemplatesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgGatewayTemplatesResponse200: t.Array(GatewaytemplateSchema),
  createOrgGatewayTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgGatewayTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    gatewaytemplate_id: t.String({
      format: 'uuid',
      example: '000000ab-00ab-00ab-00ab-0000000000ab',
    }),
  }),
  updateOrgGatewayTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    gatewaytemplate_id: t.String({
      format: 'uuid',
      example: '000000ab-00ab-00ab-00ab-0000000000ab',
    }),
  }),
  deleteOrgGatewayTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    gatewaytemplate_id: t.String({
      format: 'uuid',
      example: '000000ab-00ab-00ab-00ab-0000000000ab',
    }),
  }),
  deleteOrgGatewayTemplateResponse200: t.Object({}),
  getOrgGuestAuthorizationsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgGuestAuthorizationsResponse200: t.Array(GuestSchema),
  countOrgGuestAuthorizationsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countOrgGuestAuthorizationsQuery: t.Object({
    distinct: t.Optional(
      t.UnionEnum(['auth_method', 'ssid', 'company'], { default: 'auth_method' }),
    ),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countOrgGuestAuthorizationsResponse200: t.Object({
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
  }),
  searchOrgGuestAuthorizationParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchOrgGuestAuthorizationQuery: t.Object({
    wlan_id: t.Optional(t.String()),
    auth_method: t.Optional(t.String()),
    ssid: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchOrgGuestAuthorizationResponse200: t.Object({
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
  }),
  getOrgGuestAuthorizationParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    guest_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  updateOrgGuestAuthorizationParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    guest_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  deleteOrgGuestAuthorizationParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    guest_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  deleteOrgGuestAuthorizationResponse200: t.Object({}),
  getOrgSitesSleParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgSitesSleQuery: t.Object({
    sle: t.Optional(t.UnionEnum(['wan', 'wired', 'wifi'], { default: undefined })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    interval: t.Optional(t.String({ example: '10m' })),
  }),
  getOrgSitesSleResponse200: t.Union([
    OrgSiteSleWifiResponseSchema,
    OrgSiteSleWiredResponseSchema,
    OrgSiteSleWanResponseSchema,
  ]),
  getOrgSleParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    metric: t.String(),
  }),
  getOrgSleQuery: t.Object({
    sle: t.Optional(t.String()),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    interval: t.Optional(t.String({ example: '10m' })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  getOrgSleResponse200: t.Object(
    {
      end: t.Number(),
      interval: t.Number(),
      limit: t.Number(),
      results: t.Array(t.Record(t.String(), t.Unknown()), { uniqueItems: true }),
      start: t.Number(),
    },
    { description: '' },
  ),
  getOrgInventoryParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgInventoryQuery: t.Object({
    serial: t.Optional(t.String()),
    model: t.Optional(t.String()),
    type: t.Optional(t.UnionEnum(['ap', 'switch', 'gateway', 'mxedge'], { default: 'ap' })),
    mac: t.Optional(t.String()),
    site_id: t.Optional(t.String()),
    vc_mac: t.Optional(t.String()),
    vc: t.Optional(t.String()),
    unassigned: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  getOrgInventoryResponse200: t.Array(InventorySchema),
  updateOrgInventoryAssignmentParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgInventoryAssignmentBody: t.Object({
    disable_auto_config: t.Optional(
      t.Boolean({
        description:
          'if `op`==`assign`, a cloud-ready switch/gateway will be managed/configured by Mist by default, this disabled the behavior',
        default: false,
      }),
    ),
    macs: t.Optional(
      t.Array(t.String(), {
        description:
          'if `op`==`assign`, `op`==`unassign`,  `op`==`manage`or `op`==`unmanage` , list of MAC, e.g. ["5c5b350e0001"]',
      }),
    ),
    managed: t.Optional(
      t.Boolean({
        description:
          'if `op`==`assign`, an adopted switch/gateway will not be managed/configured by Mist by default, this enables the behavior',
        default: false,
      }),
    ),
    no_reassign: t.Optional(
      t.Boolean({
        description:
          'if `op`==`assign`, if true, treat site assignment against an already assigned AP as error',
      }),
    ),
    op: t.UnionEnum(['assign', 'unassign', 'delete', 'manage', 'unmanage'], {
      description:
        '* if `op`== `manage`: Upgrade to mist-managed\n* if `op`== `unmanage`: Downgrade to basic monitoring\n* if `op`== `assign`: Assign inventory to a site\n* if `op`== `unassign`: Unassign inventory to a site\n* if `op`== `delete`: Delete multiple inventory from org\n',
      default: undefined,
    }),
    serials: t.Optional(
      t.Array(t.String(), {
        description: 'if `op`==`delete`, list of serial numbers, e.g. ["FXLH2015150025"]',
      }),
    ),
    site_id: t.Optional(
      t.String({ format: 'uuid', description: 'if `op`==`assign`, target site id' }),
    ),
  }),
  updateOrgInventoryAssignmentResponse200: t.Object({
    error: t.Array(t.String()),
    op: t.UnionEnum(['delete', 'assign'], { default: undefined }),
    success: t.Array(t.String()),
  }),
  addOrgInventoryParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  addOrgInventoryBody: t.Array(t.String({ example: '6JG8E-PTFV2-A9Z2N' }), {
    minItems: 1,
    uniqueItems: true,
    description: 'List of device Claim Codes',
  }),
  addOrgInventoryResponse400: t.Object({}),
  reevaluateOrgAutoAssignmentParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  reevaluateOrgAutoAssignmentBody: t.Object({}),
  reevaluateOrgAutoAssignmentResponse200: t.Object({}),
  replaceOrgDevicesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  replaceOrgDevicesBody: t.Object({
    discard: t.Optional(
      t.Array(t.String(), { description: 'attributes that you don’t want to copy' }),
    ),
    inventory_mac: t.String({
      description:
        'mac of the inventory that will be replacing the old one. It has to be claimed and unassigned.',
    }),
    mac: t.String({ description: 'device mac' }),
    site_id: t.String({ format: 'uuid', description: 'the site_id of the device to be replaced' }),
  }),
  replaceOrgDevicesResponse200: t.Object({
    error: t.Array(t.String()),
    op: t.UnionEnum(['delete', 'assign'], { default: undefined }),
    success: t.Array(t.String()),
  }),
  inviteOrgAdminParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  inviteOrgAdminResponse200: t.Object({}),
  updateOrgAdminInviteParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    invite_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgAdminInviteResponse200: t.Object({}),
  uninviteOrgAdminParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    invite_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  uninviteOrgAdminResponse200: t.Object({}),
  getOrgJsiDevicesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgJsiDevicesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    model: t.Optional(t.String()),
    serial: t.Optional(t.String()),
    mac: t.Optional(t.String()),
  }),
  getOrgJsiDevicesResponse200: t.Array(
    t.Object({
      ext_ip: t.Optional(t.String({ description: 'when available' })),
      last_seen: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      mac: t.Optional(t.String()),
      model: t.Optional(t.String()),
      serial: t.Optional(t.String()),
    }),
  ),
  adoptOrgJsiDeviceParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  adoptOrgJsiDeviceResponse200: t.Object({ cmd: t.Optional(t.String()) }),
  createOrgJsiDeviceShellSessionParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  createOrgJsiDeviceShellSessionResponse200: t.Object({
    session: t.Optional(t.String()),
    url: t.Optional(t.String()),
  }),
  upgradeOrgJsiDeviceParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  upgradeOrgJsiDeviceBody: t.Object({ version: t.Optional(t.String()) }),
  upgradeOrgJsiDeviceResponse200: t.Object({}),
  getOrgJsiPastPurchasesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgJsiPastPurchasesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    model: t.Optional(t.String()),
    serial: t.Optional(t.String()),
  }),
  getOrgJsiPastPurchasesResponse200: t.Array(
    t.Object({
      contract_end_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      contract_id: t.Optional(t.String()),
      contract_sku: t.Optional(t.String()),
      contract_start_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      customer_po: t.Optional(t.String({ description: 'po number associated with this SKU' })),
      distributor: t.Optional(t.String({ description: 'distributor name' })),
      eol_time: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'end of life time' }),
      ),
      eos_time: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'end of support time' }),
      ),
      installed_address: t.Optional(
        t.String({
          description:
            'address where the device is installed. It is a combination of address , region , country , zip',
        }),
      ),
      model: t.Optional(t.String({ description: 'model of the install base inventory' })),
      order_id: t.Optional(t.String({ description: 'order ID associated with this SKU' })),
      reseller: t.Optional(t.String({ description: 'reseller name' })),
      serial: t.Optional(t.String({ description: 'serial Number of the inventory' })),
      sku: t.Optional(t.String({ description: 'serviceable device stock' })),
      type: t.Optional(t.UnionEnum(['ap', 'switch', 'gateway'], { default: undefined })),
      warranty_end_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      warranty_start_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      warranty_type: t.Optional(t.String()),
    }),
  ),
  getOrgJsiPastPurchasesResponse400: t.Object({ detail: t.Optional(t.String()) }),
  getOrgJunosDevicesRegistrationCommandsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgJunosDevicesRegistrationCommandsResponse200: t.Object(
    {
      registration_code: t.String({
        minLength: 1,
        description: 'Mist org-level registration code (JWT)',
      }),
    },
    { description: '' },
  ),
  getOrgLicencesSummaryParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  moveOrDeleteOrgLicenseToAnotherOrgParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  moveOrDeleteOrgLicenseToAnotherOrgBody: t.Object({
    amendment_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'if `op`==`unamend`, the ID of the operation to cancel',
      }),
    ),
    dst_org_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'if `op`==`amend`, the id of the org where the licence is moved',
      }),
    ),
    notes: t.Optional(t.String({ description: 'if `op`==`annotate`' })),
    op: t.UnionEnum(['amend', 'unamend', 'delete', 'annotate'], {
      description: 'to move a license, use the `amend` operation',
      default: undefined,
    }),
    quantity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'if `op`==`amend`, the number of licences to mo',
      }),
    ),
    subscription_id: t.Optional(
      t.String({ description: 'if `op`==`amend`, the ID of the subscription to use' }),
    ),
  }),
  moveOrDeleteOrgLicenseToAnotherOrgResponse200: t.Object({}),
  getOrgLicencesBySiteParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgLicencesBySiteResponse200: t.Array(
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
  ),
  getOrgLogsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgLogsQuery: t.Object({
    site_id: t.Optional(t.String()),
    admin_name: t.Optional(t.String()),
    message: t.Optional(t.String()),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  getOrgLogsResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(
      t.Object({
        admin_id: t.Readonly(
          t.Union([
            t.String({ format: 'uuid', description: 'admin id', readOnly: true }),
            t.Null(),
          ]),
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
  }),
  countOrgLogsByDistinctAttributesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countOrgLogsByDistinctAttributesQuery: t.Object({
    distinct: t.UnionEnum(['admin_id', 'admin_name', 'message', 'site_id'], {
      default: 'admin_name',
    }),
    admin_id: t.Optional(t.String()),
    admin_name: t.Optional(t.String()),
    site_id: t.Optional(t.String()),
    message: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countOrgLogsByDistinctAttributesResponse200: t.Object({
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
  }),
  importOrgMapsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  importOrgMapsBody: t.Form({
    auto_deviceprofile_assignment: t.Optional(
      t.BooleanString({
        description: 'boolean, whether to auto assign device to deviceprofile by name',
        default: false,
      }),
    ),
    csv: t.Optional(t.File({ description: 'csv file for ap name mapping, optional' })),
    file: t.Optional(t.File()),
    json: t.Optional(
      t.Form({
        import_all_floorpans: t.Optional(t.BooleanString({ default: false })),
        import_height: t.Optional(t.BooleanString({ default: true })),
        import_orientation: t.Optional(t.BooleanString({ default: true })),
        site_id: t.String({ format: 'uuid' }),
        vendor_name: t.UnionEnum(['ekahau', 'ibwave'], { default: undefined }),
      }),
    ),
  }),
  importOrgMapsResponse200: t.Object(
    {
      aps: t.Array(
        t.Object({
          action: t.Optional(
            t.UnionEnum(
              ['placed', 'assigned-placed', 'named-placed', 'assigned-named-placed', 'ignored'],
              { default: undefined },
            ),
          ),
          floorplan_id: t.Optional(t.String({ minLength: 1 })),
          height: t.Optional(t.Number()),
          mac: t.String({ minLength: 1 }),
          map_id: t.Optional(t.String({ minLength: 1 })),
          orientation: t.Optional(t.Number()),
          reason: t.Optional(t.String({ minLength: 1 })),
        }),
        { minItems: 1, uniqueItems: true },
      ),
      floorplans: t.Optional(
        t.Array(
          t.Object({
            action: t.Optional(t.UnionEnum(['imported', 'ignored'], { default: undefined })),
            id: t.Optional(t.String({ minLength: 1 })),
            map_id: t.Optional(t.String({ minLength: 1 })),
            name: t.Optional(t.String({ minLength: 1 })),
            reason: t.Optional(t.String({ minLength: 1 })),
          }),
          { minItems: 1, uniqueItems: true },
        ),
      ),
      site_id: t.String({ minLength: 1 }),
      summary: t.Optional(
        t.Object({
          num_ap_assigned: t.Number(),
          num_inv_assigned: t.Optional(t.Number()),
          num_map_assigned: t.Optional(t.Number()),
        }),
      ),
    },
    { description: '' },
  ),
  getOrgMxEdgeClustersParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgMxEdgeClustersResponse200: t.Array(MxclusterSchema),
  createOrgMxEdgeClusterParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgMxEdgeClusterParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    mxcluster_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgMxEdgeClusterParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    mxcluster_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgMxEdgeClusterParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    mxcluster_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgMxEdgeClusterResponse200: t.Object({}),
  getOrgMxEdgesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgMxEdgesQuery: t.Object({
    for_sites: t.Optional(t.UnionEnum(['any', 'true', 'false'], { default: 'any' })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  getOrgMxEdgesResponse200: t.Array(MxedgeSchema),
  createOrgMxEdgeParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  assignOrgMxEdgeToSiteParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  assignOrgMxEdgeToSiteBody: t.Object({ mxedge_ids: t.Array(t.String()), site_id: t.String() }),
  assignOrgMxEdgeToSiteResponse200: t.Object({ success: t.Array(t.String()) }),
  claimOrgMxEdgeParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  claimOrgMxEdgeBody: t.Object({ code: t.String() }),
  claimOrgMxEdgeResponse200: t.Object(
    { id: t.String({ format: 'uuid' }), magic: t.String() },
    { description: '' },
  ),
  unassignOrgMxEdgeFromSiteParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  unassignOrgMxEdgeFromSiteBody: t.Object({ mxedge_ids: t.Array(t.String()) }),
  unassignOrgMxEdgeFromSiteResponse200: t.Object({ success: t.Array(t.String()) }),
  getOrgMxEdgeUpgradesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgMxEdgeUpgradesResponse200: t.Array(MxedgeUpgradeResponseSchema),
  upgradeOrgMxEdgesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  upgradeOrgMxEdgesBody: t.Object({
    allow_downgrades: t.Optional(
      t.Object(
        {
          mxagent: t.Optional(t.Boolean({ default: false })),
          mxdas: t.Optional(t.Boolean({ default: false })),
          mxocproxy: t.Optional(t.Boolean({ default: false })),
          radsecproxy: t.Optional(t.Boolean({ default: false })),
          tunterm: t.Optional(t.Boolean({ default: false })),
        },
        {
          description:
            'whether downgrade is allowed when running version is higher than expected version for each service',
        },
      ),
    ),
    channel: t.Optional(
      t.UnionEnum(['stable', 'beta', 'alpha'], {
        description: 'upgrade channel to follow, stable (default) / beta / alpha',
        default: 'stable',
      }),
    ),
    distro: t.Optional(
      t.String({
        description:
          'distro upgrade, optional, to specific codename (e.g. bullseye) with highest qualified versions',
      }),
    ),
    mxedge_ids: t.Array(t.String({ format: 'uuid' }), {
      description: 'list of mxedge IDs to upgrade. If not specified, it means all the org mxedges.',
    }),
    strategy: t.Optional(
      t.UnionEnum(['big_bang', 'serial'], {
        description: '* `big_bang`: upgrade all at once\n* `serial`: one at a time\n',
        default: 'big_bang',
      }),
    ),
    versions: t.Optional(
      t.Object(
        {
          mxagent: t.String(),
          mxdas: t.Optional(t.String()),
          mxocproxy: t.Optional(t.String()),
          radsecproxy: t.Optional(t.String()),
          tunterm: t.String(),
        },
        {
          description: 'version to upgrade for each service, optional (ignored if distro upgrade)',
        },
      ),
    ),
  }),
  upgradeOrgMxEdgesResponse200: t.Object({}),
  getOrgMxEdgeUpgradeParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    upgrade_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgMxEdgeUpgradeInfoParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgMxEdgeUpgradeInfoQuery: t.Object({
    channel: t.Optional(t.UnionEnum(['stable', 'beta', 'alpha'], { default: 'stable' })),
  }),
  getOrgMxEdgeUpgradeInfoResponse200: t.Array(
    t.Object({ default: t.Optional(t.Boolean()), package: t.String(), version: t.String() }),
    { minItems: 1, uniqueItems: true },
  ),
  getOrgMxEdgeParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    mxedge_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgMxEdgeParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    mxedge_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgMxEdgeParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    mxedge_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgMxEdgeResponse200: t.Object({}),
  restartOrgMxEdgeParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    mxedge_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  restartOrgMxEdgeResponse200: t.Object({}),
  bounceOrgMxEdgeDataPortsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    mxedge_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  bounceOrgMxEdgeDataPortsBody: t.Object({
    hold_time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'in milli seconds, hold time between multiple port bounces',
      }),
    ),
    ports: t.Array(t.String(), { description: 'list of ports to bounce' }),
  }),
  bounceOrgMxEdgeDataPortsResponse200: t.Object({}),
  controlOrgMxEdgeServicesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    mxedge_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    name: t.UnionEnum(['tunterm', 'radsecproxy', 'mxagent', 'mxocproxy', 'mxdas'], {
      default: undefined,
    }),
    action: t.UnionEnum(['restart', 'start', 'stop'], { default: undefined }),
  }),
  controlOrgMxEdgeServicesResponse200: t.Object({}),
  uploadOrgMxEdgeSupportFilesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    mxedge_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  uploadOrgMxEdgeSupportFilesResponse200: t.Object({}),
  unregisterOrgMxEdgeParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    mxedge_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  unregisterOrgMxEdgeResponse200: t.Object({}),
  upgradeOrgMxEdgeParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    mxedge_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  upgradeOrgMxEdgeBody: t.Object({
    channel: t.Optional(
      t.UnionEnum(['stable', 'beta', 'alpha'], {
        description: 'upgrade channel to follow, stable (default) / beta / alpha',
        default: 'stable',
      }),
    ),
    mxedge_ids: t.Optional(t.Array(t.String(), { description: 'list of mxedge IDs to upgrade' })),
    versions: t.Optional(
      t.Object(
        {
          mxagent: t.Optional(t.String({ default: 'current' })),
          tunterm: t.Optional(t.String({ default: 'current' })),
        },
        {
          description:
            'version to upgrade for each service, optional, current (assumed) / latest / default / specific version (e.g. 2.5.100)',
        },
      ),
    ),
  }),
  upgradeOrgMxEdgeResponse200: t.Object({}),
  getOrgMxTunnelsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgMxTunnelsResponse200: t.Array(MxtunnelSchema),
  createOrgMxTunnelParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgMxTunnelParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    mxtunnel_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgMxTunnelParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    mxtunnel_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgMxTunnelParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    mxtunnel_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgMxTunnelResponse200: t.Object({}),
  getOrgNacRulesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgNacRulesResponse200: t.Array(NacRuleSchema),
  createOrgNacRuleParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgNacRuleParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    nacrule_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgNacRuleParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    nacrule_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgNacRuleParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    nacrule_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgNacRuleResponse200: t.Object({}),
  getOrgNacTagsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgNacTagsResponse200: t.Array(NacTagSchema),
  createOrgNacTagParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgNacTagParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    nactag_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgNacTagParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    nactag_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  DeleteOrgNacTagParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    nactag_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  DeleteOrgNacTagResponse200: t.Object({}),
  getOrgNetworksParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgNetworksResponse200: t.Array(NetworkSchema),
  createOrgNetworkParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgNetworkParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    network_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgNetworkParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    network_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgNetworkParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    network_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgNetworkResponse200: t.Object({}),
  getOrgNetworkTemplatesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgNetworkTemplatesResponse200: t.Array(NetworktemplateSchema),
  createOrgNetworkTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgNetworkTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    networktemplate_id: t.String({
      format: 'uuid',
      example: '000000ab-00ab-00ab-00ab-0000000000ab',
    }),
  }),
  updateOrgNetworkTemplatesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    networktemplate_id: t.String({
      format: 'uuid',
      example: '000000ab-00ab-00ab-00ab-0000000000ab',
    }),
  }),
  deleteOrgNetworkTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    networktemplate_id: t.String({
      format: 'uuid',
      example: '000000ab-00ab-00ab-00ab-0000000000ab',
    }),
  }),
  deleteOrgNetworkTemplateResponse200: t.Object({}),
  getOrgJuniperDevicesCommandParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgJuniperDevicesCommandQuery: t.Object({ site_id: t.Optional(t.String()) }),
  getOrgJuniperDevicesCommandResponse200: t.Object({ cmd: t.String() }),
  getOrgOtherDevicesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgOtherDevicesQuery: t.Object({
    vendor: t.Optional(t.String()),
    mac: t.Optional(t.String()),
    serial: t.Optional(t.String()),
    model: t.Optional(t.String()),
    name: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
  }),
  getOrgOtherDevicesResponse200: t.Array(DeviceOtherSchema),
  updateOrgOtherDevicesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgOtherDevicesBody: t.Object({
    device_mac: t.Optional(t.String()),
    macs: t.Optional(t.Array(t.String())),
    site_id: t.Optional(
      t.String({ description: 'Either a site_id OR a device_mac must be provided' }),
    ),
  }),
  updateOrgOtherDevicesResponse200: t.Object({}),
  getOrgOtherDeviceParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  updateOrgOtherDeviceParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  updateOrgOtherDeviceBody: t.Object({
    device_mac: t.Optional(t.String()),
    site_id: t.Optional(t.String()),
  }),
  deleteOrgOtherDeviceParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  deleteOrgOtherDeviceResponse200: t.Object({}),
  getOrgPmaDashboardsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgPmaDashboardsResponse200: t.Array(
    t.Object({ name: t.Optional(t.String()), url: t.Optional(t.String()) }),
  ),
  getOrgPskPortalsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgPskPortalsResponse200: t.Array(PskPortalSchema),
  createOrgPskPortalParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgPskPortalParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    pskportal_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgPskPortalParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    pskportal_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgPskPortalParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    pskportal_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgPskPortalResponse200: t.Object({}),
  getOrgPsksParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgPsksQuery: t.Object({
    name: t.Optional(t.String()),
    ssid: t.Optional(t.String()),
    role: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
  }),
  getOrgPsksResponse200: t.Array(PskSchema),
  updateOrgMultiPsksParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgMultiPsksBody: t.Array(PskSchema),
  updateOrgMultiPsksResponse200: t.Array(PskSchema),
  createOrgPskParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  createOrgPskQuery: t.Object({ upsert: t.Optional(t.Boolean()) }),
  importOrgPsksParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  importOrgPsksBody: t.Array(PskSchema, { minItems: 1, uniqueItems: true, description: '' }),
  importOrgPsksResponse200: t.Array(PskSchema),
  getOrgPskParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    psk_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgPskParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    psk_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgPskParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    psk_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgPskResponse200: t.Object({}),
  deleteOrgPskOldPassphraseParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    psk_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgPskOldPassphraseBody: t.Object({}),
  getOrgRfTemplatesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgRfTemplatesResponse200: t.Array(RftemplateSchema),
  createOrgRfTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgRfTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    rftemplate_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgRfTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    rftemplate_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgRfTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    rftemplate_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgRfTemplateResponse200: t.Object({}),
  updateSdkClientParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sdkclient_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSdkClientBody: t.Object({ name: t.Optional(t.String()) }),
  updateSdkClientResponse200: t.Object({}),
  getSdkInvitesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSdkInvitesResponse200: t.Array(SdkinviteSchema),
  createSdkInviteParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSdkInviteParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sdkinvite_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSdkInviteParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sdkinvite_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  revokeSdkInviteParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sdkinvite_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  revokeSdkInviteResponse200: t.Object({}),
  sendSdkInviteEmailParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sdkinvite_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  sendSdkInviteEmailResponse200: t.Object({}),
  getSdkInviteQrCodeParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sdkinvite_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSdkInviteQrCodeResponse200: t.File({ description: 'File' }),
  sendSdkInviteSmsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sdkinvite_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  sendSdkInviteSmsBody: t.Object({ number: t.String() }),
  sendSdkInviteSmsResponse200: t.Object({}),
  getSdkTemplatesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSdkTemplatesResponse200: t.Array(SdktemplateSchema),
  createSdkTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSdkTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sdktemplate_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSdkTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sdktemplate_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSdkTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sdktemplate_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSdkTemplateResponse200: t.Object({}),
  getOrgSecPoliciesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgSecPoliciesResponse200: t.Array(SecpolicySchema),
  createOrgSecPoliciesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgSecPolicyParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    secpolicy_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgSecPoliciesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    secpolicy_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgSecPolicyParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    secpolicy_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgSecPolicyResponse200: t.Object({}),
  getOrgServicePoliciesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgServicePoliciesResponse200: t.Array(ServicePolicySchema),
  createOrgServicePolicyParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgServicePolicyParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    servicepolicy_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgServicePolicyParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    servicepolicy_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgServicePolicyParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    servicepolicy_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgServicePolicyResponse200: t.Object({}),
  getOrgServicesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgServicesResponse200: t.Array(ServiceSchema),
  createOrgServiceParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgServiceParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    service_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgServiceParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    service_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgServiceParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    service_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgServiceResponse200: t.Object({}),
  getOrgSettingsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgSettingsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  createOrgClientsBlocklistParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  createOrgClientsBlocklistResponse200: t.Object({ macs: t.Optional(t.Array(t.String())) }),
  deleteOrgClientsBlocklistParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgClientsBlocklistResponse200: t.Object({}),
  setupOrgCradlepointConnectionToMistParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  setupOrgCradlepointConnectionToMistBody: t.Object({
    cp_api_id: t.Optional(t.String({ example: '84446d61-2206-4ea5-855a-0043f980be54' })),
    cp_api_key: t.Optional(t.String({ example: '79c329da9893e34099c7d8ad5cb9c941' })),
    ecm_api_id: t.Optional(t.String({ example: '73446d61-2206-4ea5-855a-0043f980be62' })),
    ecm_api_key: t.Optional(t.String({ example: '68b329da9893e34099c7d8ad5cb9c9405' })),
  }),
  setupOrgCradlepointConnectionToMistResponse200: t.Object({}),
  syncOrgCradlepointRoutersParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  syncOrgCradlepointRoutersResponse200: t.Object({}),
  linkOrgToJuniperJuniperAccountParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  linkOrgToJuniperJuniperAccountBody: t.Object({
    password: t.Optional(t.String()),
    username: t.Optional(t.String()),
  }),
  linkOrgToJuniperJuniperAccountResponse200: t.Object({
    account: t.Optional(
      t.Object({ linked_by: t.Optional(t.String()), name: t.Optional(t.String()) }),
    ),
  }),
  linkOrgToJuniperJuniperAccountResponse400: t.Object({ detail: t.Optional(t.String()) }),
  unlinkOrgFromJuniperCustomerIdParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  unlinkOrgFromJuniperCustomerIdBody: t.Object({
    account_name: t.String({ example: 'ABC Corp' }),
    linked_by: t.Optional(
      t.String({
        example: 'John Smith (john@abccorp.com)',
        description: 'required only if there are duplicate account_names',
      }),
    ),
  }),
  unlinkOrgFromJuniperCustomerIdResponse200: t.Object({}),
  setOrgCustomBucketParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  setOrgCustomBucketBody: t.Object({ bucket: t.String() }),
  setOrgCustomBucketResponse200: t.Object({
    bucket: t.Optional(t.String()),
    detail: t.Optional(t.String()),
  }),
  verifyOrgCustomBucketParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  verifyOrgCustomBucketBody: t.Object({ bucket: t.String(), verify_token: t.String() }),
  verifyOrgCustomBucketResponse200: t.Object({}),
  setupOrgZscalerCredentialParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  setupOrgZscalerCredentialBody: t.Object({
    cloud_name: t.Optional(t.String()),
    partner_key: t.Optional(t.String()),
    password: t.Optional(t.String()),
    username: t.Optional(t.String()),
  }),
  setupOrgZscalerCredentialResponse200: t.Object({}),
  getOrgOauthAppLinkedStatus_deprecatedParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    app_name: t.String(),
  }),
  getOrgOauthAppLinkedStatus_deprecatedQuery: t.Object({ forward: t.Optional(t.String()) }),
  deleteOrgOauthAppAuthorization_deprecatedParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    app_name: t.String(),
  }),
  getOrgOauthAppLinkedStatusParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    app_name: t.String(),
  }),
  getOrgOauthAppLinkedStatusQuery: t.Object({ forward: t.Optional(t.String()) }),
  deleteOrgOauthAppAuthorizationParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    app_name: t.String(),
  }),
  deleteOrgOauthAppAuthorizationBody: t.Object({
    account_id: t.String({ description: 'Linked app(zoom/teams) account id' }),
  }),
  getOrgSiteGroupsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgSiteGroupsResponse200: t.Array(SitegroupSchema, { minItems: 1, uniqueItems: true }),
  createOrgSiteGroupParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgSiteGroupParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sitegroup_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgSiteGroupParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sitegroup_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgSiteGroupBody: t.Object({ id: t.String({ format: 'uuid' }), name: t.String() }),
  deleteOrgSiteGroupParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sitegroup_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgSiteGroupResponse200: t.Object({}),
  getOrgSitesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgSitesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  getOrgSitesResponse200: t.Array(SiteSchema),
  createOrgSiteParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countOrgSitesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countOrgSitesQuery: t.Object({
    distinct: t.Optional(
      t.UnionEnum(
        [
          'analytic_enabled',
          'app_waking',
          'asset_enabled',
          'auto_upgrade_enabled',
          'auto_upgrade_version',
          'country_code',
          'honeypot_enabled',
          'id',
          'locate_unconnected',
          'mesh_enabled',
          'name',
          'rogue_enabled',
          'remote_syslog_enabled',
          'rtsa_enabled',
          'vna_enabled',
          'wifi_enabled',
        ],
        { default: 'id' },
      ),
    ),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countOrgSitesResponse200: t.Object({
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
  }),
  searchOrgSitesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchOrgSitesQuery: t.Object({
    analytic_enabled: t.Optional(t.Boolean()),
    app_waking: t.Optional(t.Boolean()),
    asset_enabled: t.Optional(t.Boolean()),
    auto_upgrade_enabled: t.Optional(t.Boolean()),
    auto_upgrade_version: t.Optional(t.String()),
    country_code: t.Optional(t.String()),
    honeypot_enabled: t.Optional(t.Boolean()),
    id: t.Optional(t.String()),
    locate_unconnected: t.Optional(t.Boolean()),
    mesh_enabled: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    rogue_enabled: t.Optional(t.Boolean()),
    remote_syslog_enabled: t.Optional(t.Boolean()),
    rtsa_enabled: t.Optional(t.Boolean()),
    vna_enabled: t.Optional(t.Boolean()),
    wifi_enabled: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchOrgSitesResponse200: t.Object(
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
  ),
  importOrgMapToSiteParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    site_name: t.String(),
  }),
  importOrgMapToSiteBody: t.Form({ csl: t.Optional(t.File()), file: t.Optional(t.File()) }),
  importOrgMapToSiteResponse200: t.Object({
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
  }),
  getOrgSiteTemplatesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgSiteTemplatesResponse200: t.Array(SitetemplateSchema),
  createOrgSiteTemplatesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgSiteTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sitetemplate_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgSiteTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sitetemplate_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgSiteTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sitetemplate_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgSiteTemplateResponse200: t.Object({}),
  getOrgSsoRolesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgSsoRolesResponse200: t.Array(SsoroleSchema),
  createOrgSsoRoleParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgSsoRoleParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    ssorole_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgSsoRoleParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    ssorole_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgSsoRoleParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    ssorole_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgSsoRoleResponse200: t.Object({}),
  getOrgSsosParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgSsosResponse200: t.Array(SsoSchema),
  createOrgSsoParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgSsoParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sso_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgSsoParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sso_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgSsoParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sso_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgSsoResponse200: t.Object({}),
  getOrgSsoLatestFailuresParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sso_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgSsoLatestFailuresQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  getOrgSsoLatestFailuresResponse200: t.Object({
    results: t.Array(
      t.Object({ detail: t.String(), saml_assertion_xml: t.String(), timestamp: t.Number() }),
      { minItems: 1, uniqueItems: true },
    ),
  }),
  getOrgSsoSamlMetadataParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sso_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgSsoSamlMetadataResponse200: t.Object({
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
  }),
  downloadOrgSsoSamlMetadataParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sso_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  downloadOrgSsoSamlMetadataResponse200: t.File({ description: 'File' }),
  getOrgSsrUpgradesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgSsrUpgradesResponse200: t.Array(SsrUpgradeResponseSchema),
  upgradeOrgSsrsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  upgradeOrgSsrsBody: t.Object(
    {
      channel: t.Optional(
        t.UnionEnum(['stable', 'beta', 'alpha'], {
          description: 'upgrade channel to follow',
          default: 'stable',
        }),
      ),
      device_ids: t.Array(t.String({ format: 'uuid' }), {
        description: 'list of 128T device IDs to upgrade',
      }),
      reboot_at: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'reboot start time in epoch seconds, default is start_time, -1 disables reboot',
        }),
      ),
      start_time: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            '128T firmware download start time in epoch seconds, default is now, -1 disables download',
        }),
      ),
      strategy: t.Optional(
        t.UnionEnum(['big_bang', 'serial'], {
          description: '* `big_bang`: upgrade all at once\n* `serial`: one at a time',
          default: 'big_bang',
        }),
      ),
      version: t.Optional(
        t.String({ minLength: 1, description: '128T firmware version to upgrade (e.g. 5.3.0-93)' }),
      ),
    },
    { description: '' },
  ),
  cancelOrgSsrUpgradeParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    upgrade_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  cancelOrgSsrUpgradeBody: t.Object({}),
  cancelOrgSsrUpgradeResponse200: t.Object({}),
  getOrgSsrUpgradeInfoParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgSsrUpgradeInfoQuery: t.Object({ channel: t.Optional(t.String()) }),
  getOrgSsrUpgradeInfoResponse200: t.Array(
    t.Object({
      _version: t.String({ minLength: 1 }),
      default: t.Optional(t.Boolean()),
      package: t.String({ minLength: 1 }),
      version: t.String({ minLength: 1 }),
    }),
    { minItems: 1, uniqueItems: true, description: '' },
  ),
  getOrgStatsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgStatsQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  getOrgAssetsStatsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgAssetsStatsQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  getOrgAssetsStatsResponse200: t.Array(StatsAssetSchema),
  countOrgAssetsByDistanceFieldParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countOrgAssetsByDistanceFieldQuery: t.Object({
    distinct: t.Optional(
      t.UnionEnum(['site_id', 'mac', 'map_id', 'ibeacon_uuid', 'ibeacon_major', 'ibeacon_minor'], {
        default: undefined,
      }),
    ),
  }),
  countOrgAssetsByDistanceFieldResponse200: t.Object({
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
  }),
  searchOrgAssetsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchOrgAssetsQuery: t.Object({
    site_id: t.Optional(t.String({ format: 'uuid' })),
    mac: t.Optional(t.String()),
    device_name: t.Optional(t.String()),
    name: t.Optional(t.String()),
    map_id: t.Optional(t.String({ format: 'uuid' })),
    ibeacon_uuid: t.Optional(t.String({ format: 'uuid' })),
    ibeacon_major: t.Optional(t.String()),
    ibeacon_minor: t.Optional(t.String()),
    eddystone_uid_namespace: t.Optional(t.String()),
    eddystone_uid_instance: t.Optional(t.String()),
    eddystone_url: t.Optional(t.String()),
    ap_mac: t.Optional(t.String()),
    beam: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rssi: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchOrgAssetsResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(StatsAssetSchema, { minItems: 1, uniqueItems: true }),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  countOrgBgpStatsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countOrgBgpStatsResponse200: t.Object({
    distinct: t.Optional(t.String()),
    end: t.Optional(t.Number()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    results: t.Optional(
      t.Array(
        t.Object({
          count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          mac: t.Optional(t.String()),
        }),
      ),
    ),
    start: t.Optional(t.Number()),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  searchOrgBgpStatsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchOrgBgpStatsResponse200: t.Object({
    end: t.Optional(t.Number()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    results: t.Optional(t.Array(StatsBgpSchema)),
    start: t.Optional(t.Number()),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getOrgDevicesStatsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgDevicesStatsQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    type: t.Optional(t.UnionEnum(['ap', 'switch', 'gateways', 'all'], { default: 'ap' })),
    status: t.Optional(t.UnionEnum(['all', 'connected', 'disconnected'], { default: 'all' })),
    site_id: t.Optional(t.String({ format: 'uuid' })),
    mac: t.Optional(t.String()),
    evpntopo_id: t.Optional(t.String({ format: 'uuid' })),
    evpn_unused: t.Optional(t.String()),
  }),
  getOrgDevicesStatsResponse200: t.Array(
    t.Union([StatsDeviceApSchema, StatsDeviceSwitchSchema, StatsDeviceGatewaySchema]),
  ),
  getOrgMxEdgesStatsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgMxEdgesStatsQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    for_site: t.Optional(t.UnionEnum(['true', 'false', 'any'], { default: 'false' })),
  }),
  getOrgMxEdgesStatsResponse200: t.Array(StatsMxedgeSchema),
  getOrgMxEdgeStatsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    mxedge_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgOtherDeviceStatsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  searchOrgSwOrGwPortsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchOrgSwOrGwPortsQuery: t.Object({
    full_duplex: t.Optional(t.Boolean()),
    mac: t.Optional(t.String()),
    neighbor_mac: t.Optional(t.String()),
    neighbor_port_desc: t.Optional(t.String()),
    neighbor_system_name: t.Optional(t.String()),
    poe_disabled: t.Optional(t.Boolean()),
    poe_mode: t.Optional(t.String()),
    poe_on: t.Optional(t.Boolean()),
    port_id: t.Optional(t.String()),
    port_mac: t.Optional(t.String()),
    power_draw: t.Optional(t.Number()),
    tx_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tx_bps: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_bps: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tx_errors: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_errors: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tx_mcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tx_bcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_mcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_bcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    speed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    mac_limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    mac_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    up: t.Optional(t.Boolean()),
    stp_state: t.Optional(
      t.UnionEnum(['forwarding', 'blocking', 'learning', 'listening', 'disabled'], {
        default: undefined,
      }),
    ),
    stp_role: t.Optional(
      t.UnionEnum(['designated', 'backup', 'alternate', 'root', 'root-prevented'], {
        default: undefined,
      }),
    ),
    auth_state: t.Optional(
      t.UnionEnum(['init', 'authenticated', 'authenticating', 'held'], { default: undefined }),
    ),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchOrgSwOrGwPortsResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(StatsSwitchPortSchema),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  countOrgByDisctinctAttributesOfSwitchPortsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countOrgByDisctinctAttributesOfSwitchPortsQuery: t.Object({
    distinct: t.Optional(
      t.UnionEnum(
        [
          'port_id',
          'port_mac',
          'full_duplex',
          'mac',
          'neighbor_mac',
          'neighbor_port_desc',
          'neighbor_system_name',
          'poe_disabled',
          'poe_mode',
          'poe_on',
          'speed',
          'up',
        ],
        { default: 'mac' },
      ),
    ),
    full_duplex: t.Optional(t.Boolean()),
    mac: t.Optional(t.String()),
    neighbor_mac: t.Optional(t.String()),
    neighbor_port_desc: t.Optional(t.String()),
    neighbor_system_name: t.Optional(t.String()),
    poe_disabled: t.Optional(t.Boolean()),
    poe_mode: t.Optional(t.String()),
    poe_on: t.Optional(t.Boolean()),
    port_id: t.Optional(t.String()),
    port_mac: t.Optional(t.String()),
    power_draw: t.Optional(t.Number()),
    tx_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tx_bps: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_bps: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tx_mcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tx_bcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_mcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_bcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    speed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    stp_state: t.Optional(
      t.UnionEnum(['forwarding', 'blocking', 'learning', 'listening', 'disabled'], {
        default: undefined,
      }),
    ),
    stp_role: t.Optional(
      t.UnionEnum(['designated', 'backup', 'alternate', 'root', 'root-prevented'], {
        default: undefined,
      }),
    ),
    auth_state: t.Optional(
      t.UnionEnum(['init', 'authenticated', 'authenticating', 'held'], { default: undefined }),
    ),
    up: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countOrgByDisctinctAttributesOfSwitchPortsResponse200: t.Object({
    distinct: t.String(),
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    results: t.Array(
      t.Object({ count: t.Integer({ maximum: 9007199254740991 }), mac: t.String() }),
      { minItems: 1, uniqueItems: true },
    ),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  countOrgTunnelsStatsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countOrgTunnelsStatsQuery: t.Object({
    distinct: t.Optional(t.Literal('auth_algo')),
    type: t.Optional(t.UnionEnum(['wxtunnel', 'wan'], { default: 'wxtunnel' })),
  }),
  countOrgTunnelsStatsResponse200: t.Object({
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
  }),
  searchOrgTunnelsStatsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchOrgTunnelsStatsQuery: t.Object({
    mxcluster_id: t.Optional(t.String()),
    site_id: t.Optional(t.String()),
    wxtunnel_id: t.Optional(t.String()),
    ap: t.Optional(t.String()),
    mac: t.Optional(t.String()),
    node: t.Optional(t.String()),
    peer_ip: t.Optional(t.String()),
    peer_host: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    tunnel_name: t.Optional(t.String()),
    protocol: t.Optional(t.String()),
    auth_algo: t.Optional(t.String()),
    encrypt_algo: t.Optional(t.String()),
    ike_version: t.Optional(t.String()),
    up: t.Optional(t.String()),
    type: t.Optional(t.UnionEnum(['wxtunnel', 'wan'], { default: 'wxtunnel' })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchOrgTunnelsStatsResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(t.Union([StatsMxtunnelSchema, StatsWantunnelSchema])),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  countOrgPeerPathStatsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countOrgPeerPathStatsQuery: t.Object({
    distinct: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countOrgPeerPathStatsResponse200: t.Object({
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
  }),
  searchOrgPeerPathStatsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchOrgPeerPathStatsQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
  }),
  searchOrgPeerPathStatsResponse200: t.Object({
    end: t.Number(),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(
      t.Object({
        is_active: t.Optional(
          t.Boolean({ description: 'Redundancy status of the associated interface' }),
        ),
        last_seen: t.Optional(t.Number()),
        latency: t.Optional(t.Number()),
        mac: t.Optional(t.String({ minLength: 1, description: 'router mac address' })),
        mos: t.Optional(t.Number()),
        mtu: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        org_id: t.Optional(t.String({ minLength: 1 })),
        peer_mac: t.Optional(t.String({ minLength: 1, description: 'peer router mac address' })),
        peer_port_id: t.Optional(
          t.String({ minLength: 1, description: 'peer router device interface' }),
        ),
        peer_router_name: t.Optional(t.String({ minLength: 1 })),
        peer_site_id: t.Optional(t.String({ minLength: 1 })),
        port_id: t.Optional(t.String({ minLength: 1, description: 'router device interface' })),
        router_name: t.Optional(t.String({ minLength: 1 })),
        site_id: t.Optional(t.String({ minLength: 1 })),
        type: t.Optional(t.String({ minLength: 1, description: '`ipsec`for SRX, `svr` for 128T' })),
        up: t.Optional(t.Boolean()),
        uptime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    start: t.Number(),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  subscribeOrgAlarmsReportsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  subscribeOrgAlarmsReportsResponse200: t.Object({}),
  unsubscribeOrgAlarmsReportsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  unsubscribeOrgAlarmsReportsResponse200: t.Object({}),
  getOrgTemplatesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgTemplatesResponse200: t.Array(TemplateSchema),
  createOrgTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    template_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    template_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    template_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgTemplateResponse200: t.Object({}),
  cloneOrgTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    template_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  cloneOrgTemplateBody: t.Object({ name: t.Optional(t.String()) }),
  getOrgTicketsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgTicketsQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  getOrgTicketsResponse200: t.Array(TicketSchema),
  createOrgTicketParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countOrgTicketsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countOrgTicketsQuery: t.Object({
    distinct: t.Optional(t.UnionEnum(['status', 'type'], { default: 'status' })),
  }),
  countOrgTicketsResponse200: t.Object({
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
  }),
  getOrgTicketParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    ticket_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgTicketParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    ticket_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  addOrgTicketCommentParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    ticket_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  addOrgTicketCommentBody: t.Object(
    { comment: t.Optional(t.String()) },
    { example: { comment: 'this is urgent' } },
  ),
  troubleshootOrgClientParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  troubleshootOrgClientQuery: t.Object({
    mac: t.Optional(t.String()),
    site_id: t.Optional(t.String({ format: 'uuid' })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    type: t.Optional(t.UnionEnum(['wireless', 'wired', 'wan'], { default: undefined })),
  }),
  troubleshootOrgClientResponse200: t.Object({
    end: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    results: t.Optional(
      t.Array(
        t.Object({
          category: t.Optional(t.String()),
          reason: t.Optional(t.String()),
          recommendation: t.Optional(t.String()),
          text: t.Optional(t.String()),
        }),
      ),
    ),
    start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getOrgsVpnsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgsVpnsResponse200: t.Array(VpnSchema),
  createOrgVpnsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgVpnParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    vpn_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgVpnParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    vpn_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgVpnParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    vpn_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgVpnResponse200: t.Object({}),
  getOrgWebhooksParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgWebhooksResponse200: t.Array(WebhookSchema),
  createOrgWebhookParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgWebhookParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    webhook_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgWebhookParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    webhook_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgWebhookParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    webhook_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgWebhookResponse200: t.Object({}),
  countOrgClientsWiredParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countOrgClientsWiredQuery: t.Object({
    distinct: t.Optional(
      t.UnionEnum(['port_id', 'vlan', 'mac', 'device_mac', 'site_id', 'type'], { default: 'mac' }),
    ),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countOrgClientsWiredResponse200: t.Object({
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
  }),
  searchOrgClientsWiredParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchOrgClientsWiredQuery: t.Object({
    site_id: t.Optional(t.String()),
    device_mac: t.Optional(t.String()),
    mac: t.Optional(t.String()),
    port_id: t.Optional(t.String()),
    vlan: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ip: t.Optional(t.String()),
    manufacture: t.Optional(t.String()),
    text: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchOrgClientsWiredResponse200: t.Object({
    end: t.Number(),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(WiredClientResponseSchema, { minItems: 1, uniqueItems: true }),
    start: t.Number(),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  getOrgWlansParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgWlansResponse200: t.Array(WlanSchema),
  createOrgWlanParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgWlanDerivedParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgWlanDerivedQuery: t.Object({ resolve: t.Optional(t.Boolean()) }),
  getOrgWLANParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wlan_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgWLANResponse200: t.Array(WlanSchema),
  updateOrgWlanParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wlan_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgWlanParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wlan_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgWlanResponse200: t.Object({}),
  uploadOrgWlanPortalImageParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wlan_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  uploadOrgWlanPortalImageBody: t.Form(
    {
      file: t.Optional(t.File({ description: 'binary file' })),
      json: t.Optional(t.String({ description: 'JSON string describing your upload' })),
    },
    { title: 'image_upload' },
  ),
  uploadOrgWlanPortalImageResponse200: t.Object({}),
  deleteOrgWlanPortalImageParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wlan_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgWlanPortalImageResponse200: t.Object({}),
  updateOrgWlanPortalTemplateParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wlan_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgWxRulesParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgWxRulesResponse200: t.Array(WxlanRuleSchema),
  createOrgWxRuleParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgWxRulesDerivedParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgWxRulesDerivedResponse200: t.Array(WxlanRuleSchema),
  getOrgWxRuleParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wxrules_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgWxRuleParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wxrules_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgWxRuleParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wxrules_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgWxRuleResponse200: t.Object({}),
  getOrgWxTagsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgWxTagsResponse200: t.Array(WxlanTagSchema),
  createOrgWxTagParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgApplicationListParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgApplicationListResponse200: t.Array(
    t.Object({ group: t.String(), key: t.String(), name: t.String() }),
    { minItems: 1, uniqueItems: true },
  ),
  getOrgWxTagParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wxtag_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgWxTagParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wxtag_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgWxTagParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wxtag_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgWxTagResponse200: t.Object({}),
  getOrgCurrentMatchingClientsOfAWxTagParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wxtag_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgCurrentMatchingClientsOfAWxTagResponse200: t.Array(
    t.Object({ mac: t.String(), since: t.Number() }),
    { minItems: 1, uniqueItems: true },
  ),
  getOrgWxTunnelsParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgWxTunnelsResponse200: t.Array(WxlanTunnelSchema, { minItems: 0 }),
  createOrgWxTunnelParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getOrgWxTunnelParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wxtunnel_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateOrgWxTunnelParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wxtunnel_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgWxTunnelParams: t.Object({
    org_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wxtunnel_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteOrgWxTunnelResponse200: t.Object({}),
  recoverPasswordBody: t.Object({ email: t.String(), recaptcha: t.String() }),
  recoverPasswordResponse200: t.Object({}),
  verifyRecoverPassswordParams: t.Object({ token: t.String() }),
  verifyRecoverPassswordResponse200: t.Object({}),
  registerNewAdminBody: t.Object({
    account_only: t.Optional(
      t.Boolean({ description: 'skip creating initial setup if true', default: false }),
    ),
    allow_mist: t.Optional(
      t.Boolean({ description: 'whether to allow Mist to look at this org', default: false }),
    ),
    email: t.String(),
    first_name: t.String(),
    invite_code: t.Optional(t.String({ description: 'required initially' })),
    last_name: t.String(),
    org_name: t.String(),
    password: t.String(),
    recaptcha: t.String(),
    referer_invite_token: t.Optional(
      t.String({ description: 'the invite token to apply after account creation' }),
    ),
    return_to: t.Optional(
      t.String({ description: 'the url the user should be redirected back to' }),
    ),
  }),
  registerNewAdminResponse200: t.Object({}),
  verifyRegistrationParams: t.Object({ token: t.String() }),
  verifyRegistrationResponse200: t.Object({
    detail: t.Optional(t.String()),
    invite_not_applied: t.Optional(t.Boolean()),
    min_length: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_to: t.Optional(t.String()),
  }),
  verifyRegistrationResponse400: t.Object({ detail: t.String() }),
  verifyRegistrationResponse404: t.Object({ detail: t.String() }),
  deleteSelfResponse200: t.Object({}),
  deleteSelfResponse400: t.Object({ detail: t.String(), org_id: t.String({ format: 'uuid' }) }),
  getApiTokensResponse200: t.Array(ApitokenSchema),
  createApiTokenBody: t.Object({ name: t.Optional(t.String()) }),
  deleteApiTokenParams: t.Object({ apitoken_id: t.String() }),
  deleteApiTokenResponse200: t.Object({}),
  getSelfAuditLogsQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  getSelfAuditLogsResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    page: t.Integer({ maximum: 9007199254740991 }),
    results: t.Array(
      t.Object({
        admin_id: t.String({ format: 'uuid' }),
        admin_name: t.String(),
        after: t.Optional(
          t.Object(
            { auth: t.Object({ type: t.String() }) },
            { description: 'field values after the change' },
          ),
        ),
        before: t.Optional(
          t.Object(
            { auth: t.Object({ type: t.String() }) },
            { description: 'field values prior to the change' },
          ),
        ),
        for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
        id: t.String({ format: 'uuid' }),
        message: t.String(),
        org_id: t.String({ format: 'uuid' }),
        site_id: t.String({ format: 'uuid' }),
        timestamp: t.Number(),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  getOAuth2UrlForLinkingParams: t.Object({ provider: t.String() }),
  getOAuth2UrlForLinkingQuery: t.Object({
    forward: t.Optional(t.String({ example: 'http://manage.mist.com/oauth/callback.html' })),
  }),
  getOAuth2UrlForLinkingResponse200: t.Object({
    authorization_url: t.String(),
    linked: t.Boolean(),
  }),
  linkOAuth2MistAccountParams: t.Object({ provider: t.String() }),
  linkOAuth2MistAccountBody: t.Object({ code: t.String() }),
  linkOAuth2MistAccountResponse200: t.Object({ action: t.String(), id: t.String() }),
  linkOAuth2MistAccountResponse400: t.Object({ error: t.String(), error_description: t.String() }),
  getAlarmSubscriptionsResponse200: t.Array(t.Object({ org_id: t.String({ format: 'uuid' }) }), {
    minItems: 1,
    uniqueItems: true,
  }),
  generateQrCodeForVerificationQuery: t.Object({
    by: t.Optional(t.Literal('qrcode', { default: 'qrcode' })),
  }),
  generateQrCodeForVerificationResponse200: t.Object({}),
  verifyTwoFactorBody: t.Object({ two_factor: t.String() }),
  verifyTwoFactorResponse200: t.Object({}),
  updateSelfEmailResponse200: t.Object({}),
  updateSelfEmailResponse400: t.Object({ detail: t.Optional(t.String()) }),
  verifySelfEmailParams: t.Object({ token: t.String() }),
  verifySelfEmailResponse200: t.Object({}),
  verifySelfEmailResponse400: t.Object({ detail: t.String() }),
  getSiteInfoParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSiteInfoParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteResponse200: t.Object({}),
  multiAckSiteAlarmsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  multiAckSiteAlarmsBody: t.Object({
    alarm_ids: t.Array(t.String({ format: 'uuid' })),
    note: t.Optional(t.String({ description: 'Some text note describing the intent' })),
  }),
  multiAckSiteAlarmsResponse200: t.Object({}),
  ackSiteAllAlarmsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  ackSiteAllAlarmsResponse200: t.Object({}),
  countSiteAlarmsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteAlarmsQuery: t.Object({
    distinct: t.Optional(t.UnionEnum(['type', 'acked', 'severity', 'group'], { default: 'type' })),
    ack_admin_name: t.Optional(t.String()),
    acked: t.Optional(t.Boolean()),
    type: t.Optional(t.String()),
    severity: t.Optional(t.String()),
    group: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countSiteAlarmsResponse200: t.Object({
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
  }),
  searchSiteAlarmsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchSiteAlarmsQuery: t.Object({
    type: t.Optional(t.String()),
    ack_admin_name: t.Optional(t.String()),
    acked: t.Optional(t.Boolean()),
    severity: t.Optional(t.String()),
    group: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchSiteAlarmsResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(AlarmSchema, { minItems: 1, uniqueItems: true }),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  multiUnackSiteAlarmsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  multiUnackSiteAlarmsBody: t.Object({
    alarm_ids: t.Array(t.String({ format: 'uuid' })),
    note: t.Optional(t.String({ description: 'Some text note describing the intent' })),
  }),
  multiUnackSiteAlarmsResponse200: t.Object({}),
  unackSiteAllArlarmsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  unackSiteAllArlarmsResponse200: t.Object({}),
  ackSiteAlarmParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    alarm_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  ackSiteAlarmResponse200: t.Object({}),
  unackSiteAlarmParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    alarm_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  unackSiteAlarmResponse200: t.Object({}),
  getSiteAnomalyEventsForClientParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    client_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
    metric: t.String(),
  }),
  getSiteAnomalyEventsForClientResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    page: t.Integer({ maximum: 9007199254740991 }),
    results: t.Array(AnomalySchema, { minItems: 1, uniqueItems: true }),
    start: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSiteAnomalyEventsforDeviceParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    metric: t.String(),
    device_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  getSiteAnomalyEventsforDeviceResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    page: t.Integer({ maximum: 9007199254740991 }),
    results: t.Array(AnomalySchema, { minItems: 1, uniqueItems: true }),
    start: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSiteAnomalyEventsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    metric: t.String(),
  }),
  getSiteAnomalyEventsResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    page: t.Integer({ maximum: 9007199254740991 }),
    results: t.Array(AnomalySchema, { minItems: 1, uniqueItems: true }),
    start: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSiteAppsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteAppsResponse200: t.Array(
    t.Object({
      group: t.String({ minLength: 1 }),
      key: t.String({ minLength: 1 }),
      name: t.String({ minLength: 1 }),
    }),
    { minItems: 1, uniqueItems: true, description: '' },
  ),
  getSiteAssetFiltersParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteAssetFiltersResponse200: t.Array(AssetFilterSchema),
  createSiteAssetFiltersParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteAssetFilterParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    assetfilter_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSiteAssetFilterParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    assetfilter_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteAssetFilterParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    assetfilter_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteAssetFilterResponse200: t.Object({}),
  getSiteAssetsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteAssetsResponse200: t.Array(AssetSchema),
  createSiteAssetParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  importSiteAssetsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  importSiteAssetsQuery: t.Object({
    upsert: t.Optional(t.UnionEnum(['True', 'False'], { default: 'False' })),
  }),
  importSiteAssetsBody: t.Array(
    t.Object({ mac: t.String({ minLength: 1 }), name: t.String({ minLength: 1 }) }),
    { minItems: 1, uniqueItems: true, description: '' },
  ),
  importSiteAssetsResponse200: t.Object({}),
  getSiteAssetParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    asset_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSiteAssetParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    asset_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteAssetParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    asset_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteAssetResponse200: t.Object({}),
  getSiteBeaconsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteBeaconsResponse200: t.Array(BeaconSchema, { minItems: 0 }),
  createSiteBeaconParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteBeaconParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    beacon_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSiteBeaconsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    beacon_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteBeaconsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    beacon_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteBeaconsResponse200: t.Object({}),
  countSiteCallEventsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteCallEventsQuery: t.Object({
    distinct: t.Optional(t.UnionEnum(['type', 'app'], { default: undefined })),
  }),
  countSiteCallEventsResponse200: t.Object({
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
  }),
  searchSiteCallEventsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchSiteCallEventsQuery: t.Object({
    type: t.Optional(t.String()),
    ap: t.Optional(t.String()),
    mac: t.Optional(t.String()),
    app: t.Optional(t.String()),
  }),
  searchSiteCallEventsResponse200: t.Object({
    end: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    results: t.Optional(t.Array(EventCallSchema)),
    start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  countSiteByDistinctAttributesOfClientsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteByDistinctAttributesOfClientsQuery: t.Object({
    distinct: t.UnionEnum(['ssid', 'ap', 'ip', 'vlan', 'hostname', 'os', 'model', 'device'], {
      default: 'device',
    }),
    ssid: t.Optional(t.String()),
    ap: t.Optional(t.String()),
    'ip address': t.Optional(t.String({ format: 'ipv4', example: '192.168.1.1' })),
    vlan: t.Optional(t.String()),
    hostname: t.Optional(t.String()),
    os: t.Optional(t.String()),
    model: t.Optional(t.String()),
    device: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countSiteByDistinctAttributesOfClientsResponse200: t.Object({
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
  }),
  disconnectSiteMultipleClientsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  disconnectSiteMultipleClientsBody: t.Array(t.String(), { minItems: 1, uniqueItems: true }),
  disconnectSiteMultipleClientsResponse200: t.Object({}),
  countSiteByDistinctAttributesOfClientsEventsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteByDistinctAttributesOfClientsEventsQuery: t.Object({
    distinct: t.Optional(
      t.UnionEnum(['type', 'proto', 'band', 'channel', 'wlan_id', 'ssid'], { default: undefined }),
    ),
    type: t.Optional(t.String()),
    reason_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ssid: t.Optional(t.String()),
    ap: t.Optional(t.String()),
    proto: t.Optional(t.UnionEnum(['b', 'g', 'n', 'ac', 'ax', 'a'], { default: undefined })),
    band: t.Optional(t.UnionEnum(['24', '5'], { default: undefined })),
    wlan_id: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countSiteByDistinctAttributesOfClientsEventsResponse200: t.Object({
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
  }),
  searchSiteClientsEventsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchSiteClientsEventsQuery: t.Object({
    type: t.Optional(t.String()),
    reason_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ssid: t.Optional(t.String()),
    ap: t.Optional(t.String()),
    proto: t.Optional(t.UnionEnum(['b', 'g', 'n', 'ac', 'ax', 'a'], { default: undefined })),
    band: t.Optional(t.UnionEnum(['24', '5'], { default: undefined })),
    wlan_id: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchSiteClientsEventsResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(EventsClientSchema, { minItems: 1, uniqueItems: true }),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  searchSiteClientsWirelessParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchSiteClientsWirelessQuery: t.Object({
    mac: t.Optional(t.String()),
    'ip address': t.Optional(t.String({ format: 'ipv4', example: '192.168.1.1' })),
    hostname: t.Optional(t.String()),
    device: t.Optional(t.String()),
    os: t.Optional(t.String()),
    model: t.Optional(t.String()),
    ap: t.Optional(t.String()),
    ssid: t.Optional(t.String()),
    text: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchSiteClientsWirelessResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(EventsClientSchema, { minItems: 1, uniqueItems: true }),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  countSiteByDistinctAttributesOfClientSessionsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteByDistinctAttributesOfClientSessionsQuery: t.Object({
    distinct: t.Optional(
      t.UnionEnum(
        [
          'ssid',
          'wlan_id',
          'ap',
          'mac',
          'client_family',
          'client_manufacture',
          'client_model',
          'client_os',
        ],
        { default: 'mac' },
      ),
    ),
    ap: t.Optional(t.String()),
    band: t.Optional(t.String()),
    client_family: t.Optional(t.String()),
    client_manufacture: t.Optional(t.String()),
    client_model: t.Optional(t.String()),
    client_os: t.Optional(t.String()),
    ssid: t.Optional(t.String()),
    wlan_id: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countSiteByDistinctAttributesOfClientSessionsResponse200: t.Object({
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
  }),
  searchSiteClientWirelessSessionsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchSiteClientWirelessSessionsQuery: t.Object({
    ap: t.Optional(t.String()),
    band: t.Optional(t.UnionEnum(['24', '5'], { default: undefined })),
    client_family: t.Optional(t.String()),
    client_manufacture: t.Optional(t.String()),
    client_model: t.Optional(t.String()),
    client_username: t.Optional(t.String()),
    client_os: t.Optional(t.String()),
    ssid: t.Optional(t.String()),
    wlan_id: t.Optional(t.String()),
    psk_id: t.Optional(
      t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    ),
    psk_name: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchSiteClientWirelessSessionsResponse200: t.Object({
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
  }),
  unauthorizeSiteMultipleClientsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  unauthorizeSiteMultipleClientsBody: t.Array(t.String(), { minItems: 1, uniqueItems: true }),
  unauthorizeSiteMultipleClientsResponse200: t.Object({}),
  disconnectSiteClientParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    client_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  disconnectSiteClientResponse200: t.Object({}),
  getSiteEventsForClientParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    client_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  getSiteEventsForClientQuery: t.Object({
    type: t.Optional(t.UnionEnum(['b', 'g', 'n'], { default: undefined })),
    proto: t.Optional(t.UnionEnum(['a', 'b', 'g', 'n', 'ac', 'ax'], { default: undefined })),
    band: t.Optional(t.String()),
    channel: t.Optional(t.String()),
    wlan_id: t.Optional(t.String()),
    ssid: t.Optional(t.String()),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  getSiteEventsForClientResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(EventsClientSchema, { minItems: 1, uniqueItems: true }),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  unauthorizeSiteClientParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    client_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  unauthorizeSiteClientResponse200: t.Object({}),
  getSiteDevicesParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteDevicesQuery: t.Object({
    type: t.Optional(t.UnionEnum(['ap', 'switch', 'gateway', 'all'], { default: 'ap' })),
    name: t.Optional(t.String({ default: '' })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
  }),
  getSiteDevicesResponse200: t.Array(
    t.Union([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema]),
  ),
  createSiteDeviceParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  createSiteDeviceBody: t.Union([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema], {
    example: {
      additional_config_cmds: ['set snmp community public'],
      deviceprofile_id: '6f4bf402-45f9-2a56-6c8b-7f83d3bc98e9',
      image1_url: 'https://url/to/image.png',
      ip_config: {
        dhcp: {
          enabled: true,
          ip_end: '192.167.70.200',
          ip_start: '192.167.70.100',
          servers: ['11.2.3.4'],
          type: 'relay',
        },
        dns: ['8.8.8.8', '4.4.4.4'],
        dns_suffix: ['.mist.local', '.mist.com'],
        gateway: '192.168.1.1',
        ip: '192.168.1.1',
        network: 'default',
        subnet: '192.168.1.0/24',
        type: 'static',
      },
      managed: false,
      name: 'corp-a135',
      networks: {},
      ntp_servers: ['pool.ntp.org', 'time.google.com'],
      oob_ip_config: {
        ip: '192.168.50.3',
        mgmt_only: true,
        netmask: '255.255.255.0',
        network: 'mgmt',
        type: 'static',
      },
      other_ip_configs: { guest: { ip: '10.3.3.1', netmask: '255.255.255.0', type: 'static' } },
      port_config: {
        '*': { usage: 'default' },
        'ge-0/0/0': { usage: 'wan' },
        'ge-0/0/1-5': { usage: 'lan' },
      },
      port_usages: {},
      radius_config: {
        acct_interim_interval: 0,
        acct_servers: [{ host: '1.2.3.4', port: 1812, secret: 'testing123' }],
        auth_servers: [
          { host: '1.2.3.4', port: 1812, secret: 'testing123' },
          { host: 'radius.internal', port: 1812, secret: 'testing123' },
        ],
        auth_servers_retries: 3,
        auth_servers_timeout: 5,
      },
      vars: { RADIUS_IP1: '172.31.2.5', RADIUS_SECRET: '11s64632d' },
      wan2_ip_config: {},
    },
  }),
  createSiteDeviceResponse200: t.Union([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema]),
  getSiteDeviceRadioChannelsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteDeviceRadioChannelsQuery: t.Object({ country_code: t.Optional(t.String()) }),
  getSiteDeviceRadioChannelsResponse200: t.Object({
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
  }),
  countSiteDeviceConfigHistoryParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteDeviceConfigHistoryQuery: t.Object({
    distinct: t.Optional(t.String()),
    mac: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countSiteDeviceConfigHistoryResponse200: t.Object({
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
  }),
  searchSiteDeviceConfigHistoryParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchSiteDeviceConfigHistoryQuery: t.Object({
    device_type: t.Optional(t.UnionEnum(['ap', 'switch', 'gateway'], { default: 'ap' })),
    mac: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchSiteDeviceConfigHistoryResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(
      t.Object({
        channel_24: t.Integer({ maximum: 9007199254740991 }),
        channel_5: t.Integer({ maximum: 9007199254740991 }),
        radio_macs: t.Optional(t.Array(t.String())),
        radios: t.Optional(
          t.Array(
            t.Object({ band: t.String(), channel: t.Integer({ maximum: 9007199254740991 }) }),
            { minItems: 1, uniqueItems: true },
          ),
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
  }),
  countSiteDevicesParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteDevicesQuery: t.Object({
    distinct: t.Optional(
      t.UnionEnum(
        [
          'model',
          'version',
          'map_id',
          'hostname',
          'mxtunnel_status',
          'mxedge_id',
          'lldp_system_name',
          'lldp_system_desc',
          'lldp_port_id',
          'lldp_mgmt_addr',
        ],
        { default: 'model' },
      ),
    ),
    hostname: t.Optional(t.String()),
    model: t.Optional(t.String()),
    mac: t.Optional(t.String()),
    version: t.Optional(t.String()),
    mxtunnel_status: t.Optional(t.String()),
    mxedge_id: t.Optional(t.String()),
    lldp_system_name: t.Optional(t.String()),
    lldp_system_desc: t.Optional(t.String()),
    lldp_port_id: t.Optional(t.String()),
    lldp_mgmt_addr: t.Optional(t.String()),
    map_id: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countSiteDevicesResponse200: t.Object({
    distinct: t.String(),
    end: t.Number(),
    limit: t.Integer({ maximum: 9007199254740991 }),
    percentage: t.Integer({ maximum: 9007199254740991 }),
    results: t.Array(
      t.Object({ count: t.Integer({ maximum: 9007199254740991 }), model: t.String() }),
      { minItems: 1, uniqueItems: true },
    ),
    start: t.Number(),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  countSiteDeviceEventsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteDeviceEventsQuery: t.Object({
    distinct: t.Optional(t.UnionEnum(['model', 'type', 'type_code', 'mac'], { default: 'model' })),
    model: t.Optional(t.String()),
    type: t.Optional(t.String()),
    type_code: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countSiteDeviceEventsResponse200: t.Object({
    distinct: t.String(),
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    percentage: t.Integer({ maximum: 9007199254740991 }),
    results: t.Array(
      t.Object({ count: t.Integer({ maximum: 9007199254740991 }), type: t.String() }),
      { minItems: 1, uniqueItems: true },
    ),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  searchSiteDevicesEventsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchSiteDevicesEventsQuery: t.Object({
    device_type: t.Optional(t.UnionEnum(['ap', 'switch', 'gateway'], { default: undefined })),
    mac: t.Optional(t.String()),
    model: t.Optional(t.String()),
    text: t.Optional(t.String()),
    timestamp: t.Optional(t.String()),
    type: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchSiteDevicesEventsResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.String(),
    results: t.Array(EventsDeviceApSchema, { minItems: 1, uniqueItems: true }),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  exportSiteDevicesParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  exportSiteDevicesResponse200: t.File({ description: 'File' }),
  importSiteDevicesParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  importSiteDevicesBody: t.Array(DeviceApSchema),
  importSiteDevicesResponse200: t.Array(
    t.Union([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema]),
  ),
  countSiteDeviceLastConfigParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteDeviceLastConfigQuery: t.Object({
    distinct: t.Optional(t.UnionEnum(['version', 'name', 'site_id', 'mac'], { default: 'mac' })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countSiteDeviceLastConfigResponse200: t.Object({
    distinct: t.String(),
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    percentage: t.Integer({ maximum: 9007199254740991 }),
    results: t.Array(
      t.Object({ ap: t.String(), count: t.Integer({ maximum: 9007199254740991 }) }),
      { minItems: 1, uniqueItems: true },
    ),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  searchSiteDeviceLastConfigsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchSiteDeviceLastConfigsQuery: t.Object({
    device_type: t.Optional(t.UnionEnum(['ap', 'switch', 'gateway'], { default: 'ap' })),
    mac: t.Optional(t.String()),
    version: t.Optional(t.String()),
    name: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchSiteDeviceLastConfigsResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(
      t.Object({
        channel_24: t.Integer({ maximum: 9007199254740991 }),
        channel_5: t.Integer({ maximum: 9007199254740991 }),
        radio_macs: t.Optional(t.Array(t.String())),
        radios: t.Optional(
          t.Array(
            t.Object({ band: t.String(), channel: t.Integer({ maximum: 9007199254740991 }) }),
            { minItems: 1, uniqueItems: true },
          ),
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
  }),
  reprovisionSiteAllApsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  reprovisionSiteAllApsResponse200: t.Object({}),
  resetSiteAllApsToUseRrmParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  resetSiteAllApsToUseRrmBody: t.Object({
    bands: t.Array(t.String(), { description: 'list of bands' }),
    force: t.Optional(
      t.Boolean({
        description:
          'whether to reset those with radio disabled. default is false (i.e. if user intentionally disables a radio, honor it)',
        default: false,
      }),
    ),
  }),
  resetSiteAllApsToUseRrmResponse200: t.Object({}),
  multiRestartSiteDevicesParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  multiRestartSiteDevicesBody: t.Object({
    device_ids: t.Array(t.String({ format: 'uuid' })),
    node: t.Optional(
      t.String({
        description:
          'only for SSR: if node is not present, both nodes are restarted\nfor other devices: node should not be present',
      }),
    ),
  }),
  multiRestartSiteDevicesResponse200: t.Object({}),
  searchSiteDevicesParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchSiteDevicesQuery: t.Object({
    hostname: t.Optional(t.String()),
    type: t.Optional(t.UnionEnum(['ap', 'switch', 'gateway'], { default: 'ap' })),
    model: t.Optional(t.String()),
    mac: t.Optional(t.String()),
    version: t.Optional(t.String()),
    power_constrained: t.Optional(t.Boolean()),
    'ip address': t.Optional(t.String({ format: 'ipv4', example: '192.168.1.1' })),
    mxtunnel_status: t.Optional(t.UnionEnum(['up', 'down'], { default: undefined })),
    mxedge_id: t.Optional(t.String({ format: 'uuid' })),
    lldp_system_name: t.Optional(t.String()),
    lldp_system_desc: t.Optional(t.String()),
    lldp_port_id: t.Optional(t.String()),
    lldp_mgmt_addr: t.Optional(t.String()),
    band_24_channel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    band_5_channel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    band_6_channel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    eth0_port_speed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.UnionEnum(['timestamp', 'mac', 'model', 'sku'], { default: 'timestamp' })),
    'desc-sort': t.Optional(
      t.UnionEnum(['timestamp', 'mac', 'model', 'sku'], { default: undefined }),
    ),
    stats: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchSiteDevicesResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(t.Union([DeviceSearchApSchema, DeviceSearchSwitchGatewaySchema]), {
      minItems: 1,
      uniqueItems: true,
    }),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSiteDevicesUpgradeParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteDevicesUpgradeQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(
        ['downloading', 'completed', 'created', 'downloaded', 'upgrading', 'cancelled', 'failed'],
        { default: undefined },
      ),
    ),
  }),
  getSiteDevicesUpgradeResponse200: t.Array(DeviceUpgradeResponseSchema),
  multiUpgradeSiteDevicesParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteUpgradeParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    upgrade_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  cancelSiteDeviceUpgradeParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    upgrade_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  cancelSiteDeviceUpgradeResponse200: t.Object({}),
  getSiteAvailableDeviceVersionsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteAvailableDeviceVersionsQuery: t.Object({
    type: t.Optional(t.UnionEnum(['ap', 'switch', 'gateway'], { default: 'ap' })),
  }),
  getSiteAvailableDeviceVersionsResponse200: t.Array(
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
  ),
  zeroizeSiteFipsAllApsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  zeroizeSiteFipsAllApsBody: t.Object({
    password: t.String({ description: 'FIPS zeroize password' }),
  }),
  zeroizeSiteFipsAllApsResponse200: t.Object({}),
  getSiteDeviceParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteDeviceResponse200: t.Union([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema]),
  updateSiteDeviceParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSiteDeviceBody: t.Union([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema], {
    example: { name: 'conference room' },
  }),
  updateSiteDeviceResponse200: t.Union([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema]),
  deleteSiteDeviceParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteDeviceResponse200: t.Object({}),
  arpFromDeviceParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  arpFromDeviceResponse200: t.Object({ session: t.String() }),
  portsBounceFromSwitchParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  portsBounceFromSwitchBody: t.Object({
    port: t.Optional(t.String({ description: 'the port to bounce' })),
    ports: t.Optional(t.Array(t.String(), { description: 'list of ports to bounce' })),
  }),
  portsBounceFromSwitchResponse200: t.Object({}),
  cableTestFromSwitchParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  cableTestFromSwitchBody: t.Object({
    port: t.String({ description: 'the port to run the cable test' }),
  }),
  cableTestFromSwitchResponse200: t.Object({ session: t.String() }),
  startSiteSwitchRadiusSyntheticTestParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  startSiteSwitchRadiusSyntheticTestBody: t.Object({
    password: t.String({ description: 'Specify the password associated with the username' }),
    profile: t.Optional(
      t.String({
        description: 'Specify the access profile associated with the subscriber',
        default: 'dot1x',
      }),
    ),
    user: t.String({ description: 'Specify the subscriber username to test' }),
  }),
  startSiteSwitchRadiusSyntheticTestResponse200: t.Object({ session: t.String() }),
  clearSiteSsrArpCacheParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  clearSiteSsrArpCacheBody: t.Object({}),
  clearSiteSsrArpCacheResponse200: t.Object({ session: t.String() }),
  clearSiteSsrBgpRoutesParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  clearSiteSsrBgpRoutesBody: t.Object(
    {
      neighbor: t.String({ minLength: 1, description: 'neighbor ip-address or `all`' }),
      type: t.Optional(t.UnionEnum(['in', 'out', 'hard', 'soft'], { default: 'hard' })),
      vrf: t.Optional(t.String({ minLength: 1, description: 'vrf name' })),
    },
    { description: '' },
  ),
  clearSiteSsrBgpRoutesResponse200: t.Object({ session: t.String() }),
  clearBpduErrosFromPortsOnSwitchParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  clearBpduErrosFromPortsOnSwitchBody: t.Object({
    port: t.Optional(
      t.String({
        description: 'the port on which to clear the detected BPDU error, or `all` for all ports',
      }),
    ),
  }),
  clearBpduErrosFromPortsOnSwitchResponse200: t.Object({}),
  clearAllLearnedMacsFromPortOnSwitchParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  clearAllLearnedMacsFromPortOnSwitchBody: t.Object({
    ports: t.Optional(
      t.Array(t.String(), {
        description:
          'the ports on which to clear the detected BPDU error, or `["all"]` for all ports',
      }),
    ),
  }),
  clearAllLearnedMacsFromPortOnSwitchResponse200: t.Object({}),
  getSiteDeviceConfigCmdParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteDeviceConfigCmdQuery: t.Object({
    sort: t.Optional(t.UnionEnum(['true', 'false'], { default: 'false' })),
  }),
  getSiteDeviceConfigCmdResponse200: t.Object({ cli: t.Array(t.String()) }),
  swapSiteDeviceHaClusterNodeParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  swapSiteDeviceHaClusterNodeBody: t.Object(
    {
      mac: t.Optional(
        t.String({
          description:
            "when `op` ==`replacement_nodeX`, new node1\n's MAC, the device has to be standalone and assigned to the same site",
        }),
      ),
      op: t.UnionEnum(['swap', 'replace_node1'], { default: 'swap' }),
    },
    { description: '' },
  ),
  swapSiteDeviceHaClusterNodeResponse200: t.Object({}),
  createSiteDeviceHaClusterParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  createSiteDeviceHaClusterBody: t.Object(
    {
      nodes: t.Array(t.Object({ mac: t.String({ minLength: 1 }) }), {
        minItems: 1,
        uniqueItems: true,
      }),
    },
    { description: '' },
  ),
  createSiteDeviceHaClusterResponse200: t.Object({}),
  deleteSiteDeviceHaClusterParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteDeviceHaClusterResponse200: t.Object({}),
  addSiteDeviceImageParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    image_number: t.Integer({ maximum: 9007199254740991 }),
  }),
  addSiteDeviceImageBody: t.Form(
    {
      file: t.Optional(t.File({ description: 'binary file' })),
      json: t.Optional(t.String({ description: 'JSON string describing your upload' })),
    },
    { title: 'image_upload' },
  ),
  addSiteDeviceImageResponse200: t.Object({}),
  deleteSiteDeviceImageParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    image_number: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteSiteDeviceImageResponse200: t.Object({}),
  getSiteDeviceIotPortParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteDeviceIotPortResponse200: t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
    description: 'The property key is the IoT port name (e.g. "A1")',
  }),
  setSiteDeviceIotPortParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  setSiteDeviceIotPortBody: t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
    example: { A1: 1, DO: 0 },
    description: 'the property key is the IoT port name (e.g A0)',
  }),
  setSiteDeviceIotPortResponse200: t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
    description: 'The property key is the IoT port name (e.g. "A1")',
  }),
  updateSiteLocalSwitchPortConfigParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSiteLocalSwitchPortConfigResponse200: t.Object({}),
  deleteSiteLocalSwitchPortConfigParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteLocalSwitchPortConfigResponse200: t.Object({}),
  startSiteLocateDeviceParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  startSiteLocateDeviceResponse200: t.Object({}),
  pingFromDeviceParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  pingFromDeviceBody: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    egress_interface: t.Optional(
      t.String({ description: 'Interface through which packet needs to egress' }),
    ),
    host: t.String({ format: 'ipv4' }),
    size: t.Optional(t.Integer({ minimum: 56, maximum: 65535, default: 56 })),
  }),
  pingFromDeviceResponse200: t.Object({ session: t.String() }),
  pollSiteSwitchStatsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  pollSiteSwitchStatsResponse200: t.Object({}),
  releaseSiteSsrDhcpLeaseParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  releaseSiteSsrDhcpLeaseBody: t.Object(
    {
      port: t.String({
        minLength: 1,
        description: 'The nework interface on which to release the current DHCP release',
      }),
    },
    { description: '' },
  ),
  releaseSiteSsrDhcpLeaseResponse200: t.Object({}),
  getSiteDeviceZtpPasswordParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteDeviceZtpPasswordResponse200: t.Object(
    { root_password: t.String({ minLength: 1 }) },
    { description: '' },
  ),
  testSiteSsrDnsResolutionParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  testSiteSsrDnsResolutionResponse200: t.Object({ session: t.String() }),
  restartSiteDeviceParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  restartSiteDeviceBody: t.Object({
    member: t.Optional(t.String({ description: 'optional for VC member' })),
    node: t.Optional(
      t.String({
        description:
          'only for SSR: if node is not present, both nodes are restarted\nfor other devices: node should not be present',
      }),
    ),
  }),
  restartSiteDeviceResponse200: t.Object({}),
  servicePingFromSsrParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  servicePingFromSsrBody: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    host: t.String({ format: 'ipv4' }),
    service: t.String({ description: 'ping packet takes the same path as the service' }),
    size: t.Optional(t.Integer({ minimum: 56, maximum: 65535, default: 56 })),
    tenant: t.Optional(t.String({ description: 'tenant context in which the packet is sent' })),
  }),
  servicePingFromSsrResponse200: t.Object({ session: t.String() }),
  getSiteSsrAndSrxRoutesParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteSsrAndSrxRoutesBody: t.Object({
    neighbor: t.Optional(t.String()),
    prefix: t.Optional(t.String({ description: 'route prefix' })),
    protocol: t.Optional(t.String({ description: 'only bgp is supported' })),
    route: t.Optional(
      t.UnionEnum(['received', 'advertised'], {
        description:
          'if specified, dump both received and advertised\n* for SSR, show bgp neighbors 10.250.18.202 received-routes/advertised-routes\n* for SRX, show route receive-protocol/advertise-protocol bgp 192.168.255.12',
        default: undefined,
      }),
    ),
    vrf_name: t.Optional(t.String()),
  }),
  getSiteSsrAndSrxRoutesResponse200: t.Object({ session: t.String() }),
  getSiteSsrAndSrxSessionsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String(),
  }),
  getSiteSsrAndSrxSessionsBody: t.Object({
    service_name: t.Optional(
      t.String({ description: 'The exact service name for which to display the active sessions' }),
    ),
  }),
  getSiteSsrAndSrxSessionsResponse200: t.Object({ session: t.String() }),
  createSiteDeviceSnapshotParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  createSiteDeviceSnapshotResponse200: t.Object({
    status_id: t.Optional(t.String({ description: 'the internal status id' })),
    staus: t.Optional(
      t.UnionEnum(['starting', 'inprogress', 'success', 'error', 'scheduled'], {
        default: undefined,
      }),
    ),
    timestamp: t.Optional(t.Number()),
  }),
  createSiteDeviceSnapshotResponse400: t.String(),
  uploadSiteDeviceSupportFileParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  uploadSiteDeviceSupportFileBody: t.Object({
    info: t.Optional(
      t.UnionEnum(['process', 'outbound-ssh', 'full'], {
        description: 'optional choice: process, outbound-ssh, and full (default)',
        default: 'full',
      }),
    ),
    node: t.Optional(
      t.String({
        description:
          'optional: for SSR, if node is not present, both nodes support files are uploaded',
      }),
    ),
    num_messages_files: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10,
        description: 'optional: number of most recent messages files to upload.',
        default: 1,
      }),
    ),
  }),
  uploadSiteDeviceSupportFileResponse200: t.Object({}),
  StartSiteDeviceSyntheticTestParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  StartSiteDeviceSyntheticTestBody: t.Object({
    hostname: t.Optional(t.String({ description: 'if `type`==`dns`' })),
    ip: t.Optional(t.String({ description: 'if `type`==`arp`' })),
    password: t.Optional(t.String({ description: 'if `type`==`radius`' })),
    type: t.Optional(
      t.UnionEnum(['dns', 'arp', 'dhcp', 'curl', 'radius', 'speedtest', 'dhcp6'], {
        default: undefined,
      }),
    ),
    url: t.Optional(t.String({ description: 'if `type`==`curl`' })),
    username: t.Optional(t.String({ description: 'if `type`==`radius`' })),
    vlan_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  tracerouteFromDeviceParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  tracerouteFromDeviceBody: t.Object({
    host: t.Optional(t.String({ description: 'host name' })),
    port: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'when protocol=udp, the udp port to use',
        default: 33434,
      }),
    ),
    protocol: t.Optional(
      t.UnionEnum(['udp', 'icmp'], { description: 'udp (default) /icmp', default: 'udp' }),
    ),
    timeout: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'maximum time in seconds to wait for the response',
        default: 60,
      }),
    ),
  }),
  tracerouteFromDeviceResponse200: t.Object({ session: t.String() }),
  stopSiteLocateDeviceParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  stopSiteLocateDeviceResponse200: t.Object({}),
  upgradeSiteDeviceParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  upgradeSiteDeviceBody: t.Object({ version: t.String({ default: 'stable' }) }),
  upgradeSiteDeviceResponse200: t.Object({
    status: t.UnionEnum(['starting', 'inprogress', 'success', 'error', 'scheduled'], {
      default: undefined,
    }),
    status_id: t.Integer({ maximum: 9007199254740991, description: 'the internal status id' }),
    timestamp: t.Number({ description: 'timestamp' }),
  }),
  getSiteVirtualChassisParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteVirtualChassisResponse200: t.Object({ id: t.Optional(DeviceSwitchVcSchema) }),
  updateSiteVirtualChassisMemberParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSiteVirtualChassisMemberResponse200: t.Object({ id: t.Optional(DeviceSwitchVcSchema) }),
  createSiteVirtualChassisParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  createSiteVirtualChassisResponse200: t.Object({ id: t.Optional(DeviceSwitchVcSchema) }),
  deleteSiteVirtualChassisParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteVirtualChassisResponse200: t.Object({}),
  setSiteVcPortParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  setSiteVcPortBody: t.Object(
    {
      members: t.Array(
        t.Object({ member: t.Number(), vc_ports: t.Optional(t.Array(t.String())) }),
        { minItems: 1, uniqueItems: true },
      ),
      op: t.UnionEnum(['set', 'delete'], { default: undefined }),
    },
    { description: '' },
  ),
  setSiteVcPortResponse200: t.Object({}),
  getSiteRoamingEventsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteRoamingEventsQuery: t.Object({
    type: t.Optional(t.UnionEnum(['success', 'fail', 'none'], { default: undefined })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  getSiteRoamingEventsResponse200: t.Object({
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
  }),
  getSiteInterferenceEventsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteInterferenceEventsQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  getSiteInterferenceEventsResponse200: t.Object({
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
  }),
  countSiteSystemEventsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteSystemEventsQuery: t.Object({
    distinct: t.Optional(t.Literal('type', { default: 'type' })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countSiteSystemEventsResponse200: t.Object({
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
  }),
  searchSiteSystemEventsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchSiteSystemEventsQuery: t.Object({
    type: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchSiteSystemEventsResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(EventsDeviceApSchema, { minItems: 1, uniqueItems: true }),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSiteEvpnTopologiesParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  createSiteEvpnTopologyParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteEvpnTolopogyParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    evpn_topology_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSiteEvpnTopologyParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    evpn_topology_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteEvpnTopologyParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    evpn_topology_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteEvpnTopologyResponse200: t.Object({}),
  getSiteAllGuestAuthorizationsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteAllGuestAuthorizationsQuery: t.Object({ wlan_id: t.Optional(t.String()) }),
  getSiteAllGuestAuthorizationsResponse200: t.Array(GuestSchema),
  countSiteGuestAuthorizationsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteGuestAuthorizationsQuery: t.Object({
    distinct: t.Optional(
      t.UnionEnum(['auth_method', 'ssid', 'company'], { default: 'auth_method' }),
    ),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countSiteGuestAuthorizationsResponse200: t.Object({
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
  }),
  searchSiteGuestAuthorizationParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchSiteGuestAuthorizationQuery: t.Object({
    wlan_id: t.Optional(t.String()),
    auth_method: t.Optional(t.String()),
    ssid: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchSiteGuestAuthorizationResponse200: t.Object({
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
  }),
  getSiteGuestAuthorizationParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    guest_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  updateSiteGuestAuthorizationParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    guest_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  deleteSiteGuestAuthorizationParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    guest_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  deleteSiteGuestAuthorizationResponse200: t.Object({}),
  getSiteInsightMetricsForClientParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    client_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
    metric: t.String(),
  }),
  getSiteInsightMetricsForClientQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    interval: t.Optional(t.String({ example: '10m' })),
  }),
  getSiteInsightMetricsForClientResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    interval: t.Integer({ maximum: 9007199254740991 }),
    results: t.Array(t.Object({}), {
      minItems: 1,
      uniqueItems: true,
      description: 'results depends on the `metric`',
    }),
    start: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSiteInsightMetricsForDeviceParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    metric: t.String(),
    device_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  getSiteInsightMetricsForDeviceQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    interval: t.Optional(t.String({ example: '10m' })),
  }),
  getSiteInsightMetricsForDeviceResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    interval: t.Integer({ maximum: 9007199254740991 }),
    results: t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })])),
    rt: t.Optional(t.Array(t.String())),
    start: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSiteRogueAPsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteRogueAPsQuery: t.Object({
    type: t.Optional(t.UnionEnum(['honeypot', 'lan', 'others', 'spoof'], { default: undefined })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    interval: t.Optional(t.String({ example: '10m' })),
  }),
  getSiteRogueAPsResponse200: t.Object({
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
        avg_rssi: t.Number({
          description: 'average signal strength of ap_mac for ssid/bssid pair',
        }),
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
  }),
  getSiteRogueClientsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteRogueClientsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    interval: t.Optional(t.String({ example: '10m' })),
  }),
  getSiteRogueClientsResponse200: t.Object({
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
  }),
  getSiteInsightMetricsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    metric: t.String(),
  }),
  getSiteInsightMetricsQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    interval: t.Optional(t.String({ example: '10m' })),
  }),
  getSiteInsightMetricsResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    interval: t.Integer({ maximum: 9007199254740991 }),
    results: t.Array(t.Object({}), {
      minItems: 1,
      uniqueItems: true,
      description: 'results depends on the `metric`',
    }),
    start: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSiteLicenseUsageParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteLicenseUsageResponse200: t.Object({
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
  }),
  getSiteBeamCoverageOverviewParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteBeamCoverageOverviewQuery: t.Object({
    map_id: t.Optional(t.String()),
    type: t.Optional(t.UnionEnum(['sdkclient', 'client', 'asset'], { default: 'sdkclient' })),
    duration: t.Optional(t.UnionEnum(['1d', '5h', '1h', '30m'], { default: '1h' })),
    resolution: t.Optional(t.UnionEnum(['default', 'fine'], { default: 'default' })),
    client_type: t.Optional(t.String()),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  getSiteBeamCoverageOverviewResponse200: t.Object({
    beams_means: t.Array(t.Array(t.Number()), {
      description:
        'list of [x, y, mean]s, x/y are in meters (UI would need to use map.ppm to calulate the pixel location from top-left).',
    }),
    end: t.Integer({ maximum: 9007199254740991 }),
    gridsize: t.Number({ description: 'the size of grid, in meter' }),
    result_def: t.Array(t.String(), {
      description: 'list of names annotating the fields in results',
    }),
    results: t.Array(t.Array(t.Number()), { description: 'list of results, see result_def.' }),
    start: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSiteMachineLearningCurrentStatParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteMachineLearningCurrentStatQuery: t.Object({ map_id: t.Optional(t.String()) }),
  getSiteMachineLearningCurrentStatResponse200: t.Array(t.Object({}), {
    minItems: 1,
    uniqueItems: true,
  }),
  getSiteDefaultPlfForModelsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteDefaultPlfForModelsResponse200: t.Array(t.Object({}), { minItems: 1, uniqueItems: true }),
  overwriteSiteMlForDeviceParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  overwriteSiteMlForDeviceResponse200: t.Array(t.Object({}), { minItems: 1, uniqueItems: true }),
  clearSiteMlOverwriteForDeviceParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  clearSiteMlOverwriteForDeviceResponse200: t.Object({}),
  overwriteSiteMlForMapParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  overwriteSiteMlForMapResponse200: t.Array(t.Object({}), { minItems: 1, uniqueItems: true }),
  clearSiteMlOverwriteForMapParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  clearSiteMlOverwriteForMapResponse200: t.Object({}),
  resetSiteMlStatsByMapParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  resetSiteMlStatsByMapResponse200: t.Object({}),
  getSiteMachineLearningEventsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteMachineLearningEventsQuery: t.Object({
    device_id: t.Optional(t.String()),
    map_ip: t.Optional(t.String()),
    client_type: t.Optional(t.String()),
    duration: t.Optional(t.String()),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    interval: t.Optional(t.String()),
  }),
  getSiteMachineLearningEventsResponse200: t.Object({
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
  }),
  getSiteMapsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteMapsResponse200: t.Array(MapSchema),
  createSiteMapParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  importSiteMapsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  importSiteMapsBody: t.Form({
    auto_deviceprofile_assignment: t.Optional(
      t.BooleanString({
        description: 'boolean, whether to auto assign device to deviceprofile by name',
      }),
    ),
    csv: t.Optional(t.File({ description: 'csv file for ap name mapping, optional' })),
    file: t.Optional(t.File()),
    json: t.Optional(
      t.Form({
        import_all_floorpans: t.Optional(t.BooleanString({ default: false })),
        import_height: t.Optional(t.BooleanString({ default: true })),
        import_orientation: t.Optional(t.BooleanString({ default: true })),
        site_id: t.String({ format: 'uuid' }),
        vendor_name: t.UnionEnum(['ekahau', 'ibwave'], { default: undefined }),
      }),
    ),
  }),
  importSiteMapsResponse200: t.Object(
    {
      aps: t.Array(
        t.Object({
          action: t.Optional(
            t.UnionEnum(
              ['placed', 'assigned-placed', 'named-placed', 'assigned-named-placed', 'ignored'],
              { default: undefined },
            ),
          ),
          floorplan_id: t.Optional(t.String({ minLength: 1 })),
          height: t.Optional(t.Number()),
          mac: t.String({ minLength: 1 }),
          map_id: t.Optional(t.String({ minLength: 1 })),
          orientation: t.Optional(t.Number()),
          reason: t.Optional(t.String({ minLength: 1 })),
        }),
        { minItems: 1, uniqueItems: true },
      ),
      floorplans: t.Optional(
        t.Array(
          t.Object({
            action: t.Optional(t.UnionEnum(['imported', 'ignored'], { default: undefined })),
            id: t.Optional(t.String({ minLength: 1 })),
            map_id: t.Optional(t.String({ minLength: 1 })),
            name: t.Optional(t.String({ minLength: 1 })),
            reason: t.Optional(t.String({ minLength: 1 })),
          }),
          { minItems: 1, uniqueItems: true },
        ),
      ),
      site_id: t.String({ minLength: 1 }),
      summary: t.Optional(
        t.Object({
          num_ap_assigned: t.Number(),
          num_inv_assigned: t.Optional(t.Number()),
          num_map_assigned: t.Optional(t.Number()),
        }),
      ),
    },
    { description: '' },
  ),
  getSiteMapParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSiteMapParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteMapParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteMapResponse200: t.Object({}),
  startSiteApAutoOrientationParams: t.Object({
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  startSiteApAutoOrientationResponse200: t.Object({
    state: t.Optional(
      t.UnionEnum(['Not Started', 'Enqueued', 'Oriented'], {
        description: 'The state of auto orient for a given map derived from an Enum',
        default: undefined,
      }),
    ),
    time_queued: t.Optional(
      t.Number({ description: 'Time when auto orient process was last queued for this map' }),
    ),
  }),
  deleteSiteApAutoOrientationParams: t.Object({
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteApAutoOrientationResponse200: t.Object({}),
  getSiteApAutoPlacementParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteApAutoPlacementResponse200: t.Object({
    estimated_time_left: t.Optional(
      t.Number({ description: 'estimate of the time to completion' }),
    ),
    state: t.Optional(
      t.UnionEnum(['Not Started', 'In Progress', 'Localized'], {
        description: 'The state of autoplacement for a given map.',
        default: undefined,
      }),
    ),
    time_queued: t.Optional(
      t.Number({ description: 'Time when autoplacement process was last queued for this map' }),
    ),
    time_stopped: t.Optional(
      t.Number({
        description: 'time when autoplacement finished whether complete or prematurely terminated.',
      }),
    ),
  }),
  runSiteApAutoplacementParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  runSiteApAutoplacementBody: t.Object({
    device_ids: t.Optional(t.Array(t.String(), { description: 'list of device macs' })),
    force_collection: t.Optional(
      t.Boolean({
        description:
          '* If `force_collection`==`false`: the API Iattempts to start localization with existing data. \n* If `force_collection`==`true`: maintenance the API attempts to start orchestration.',
        default: false,
      }),
    ),
  }),
  deleteSiteApAutoplacementParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  clearSiteApAutoOrientParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  clearSiteApAutoOrientBody: t.Object({
    device_ids: t.Optional(t.Array(t.String(), { description: 'list of device macs' })),
  }),
  clearSiteApAutoOrientResponse200: t.Object({}),
  clearSiteApAutoplacementParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  clearSiteApAutoplacementBody: t.Object({
    device_ids: t.Optional(t.Array(t.String(), { description: 'list of device macs' })),
  }),
  clearSiteApAutoplacementResponse200: t.Object({}),
  addSiteMapImageParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  addSiteMapImageBody: t.Form(
    {
      file: t.Optional(t.File({ description: 'binary file' })),
      json: t.Optional(t.String({ description: 'JSON string describing your upload' })),
    },
    { title: 'image_upload' },
  ),
  addSiteMapImageResponse200: t.Object({}),
  deleteSiteMapImageParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteMapImageResponse200: t.Object({}),
  replaceSiteMapImageParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  replaceSiteMapImageBody: t.Form(
    {
      file: t.File({ minSize: 1 }),
      json: t.Optional(
        t.Form({
          transform: t.Optional(
            t.Form(
              {
                rotate: t.Optional(t.Numeric()),
                scale: t.Optional(t.Numeric()),
                x: t.Optional(t.Numeric()),
                y: t.Optional(t.Numeric()),
              },
              {
                description:
                  'If `transform` is provided, all the locations of the objects on the map (AP, Zone, Vbeacon, Beacon) will be transformed as well (relative to the new Map)',
              },
            ),
          ),
        }),
      ),
    },
    { description: '' },
  ),
  replaceSiteMapImageResponse200: t.Object({}),
  revertSiteApAutoOrientParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  revertSiteApAutoOrientBody: t.Object({
    device_ids: t.Optional(t.Array(t.String(), { description: 'list of device macs' })),
  }),
  revertSiteApAutoOrientResponse200: t.Object({}),
  revertSiteApAutoplacementParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  revertSiteApAutoplacementBody: t.Object({
    device_ids: t.Optional(t.Array(t.String(), { description: 'list of device macs' })),
  }),
  revertSiteApAutoplacementResponse200: t.Object({}),
  bulkAssignSiteApsToMapParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  bulkAssignSiteApsToMapBody: t.Object({ device_ids: t.Optional(t.Array(t.String())) }),
  bulkAssignSiteApsToMapResponse200: t.Object({
    locked: t.Optional(t.Array(t.String())),
    moved: t.Optional(t.Array(t.String())),
  }),
  importSiteWayfindingsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  importSiteWayfindingsBody: t.Union([
    t.Object({
      client_id: t.String({ format: 'uuid', description: 'the client id' }),
      client_secret: t.String({ description: 'the client secret' }),
      customer_id: t.Integer({
        format: 'uuid',
        maximum: 9007199254740991,
        description: 'the jibestream customer record id',
      }),
      endpoint_url: t.String({ description: 'the map contents endpoint host' }),
      map_id: t.String({ format: 'uuid', description: 'the jibestream map id' }),
      mmpp: t.Integer({ maximum: 9007199254740991, description: 'millimeter per pixel' }),
      ppm: t.Number({ description: 'pixel per meter, same as the map JSON value.' }),
      vendor_name: t.Literal('jibestream', {
        description: 'the vendor ‘jibestream’',
        default: 'jibestream',
      }),
      venue_id: t.Integer({
        format: 'uuid',
        maximum: 9007199254740991,
        description: 'the venue or organization id',
      }),
    }),
    t.Object({
      account_key: t.String({ description: 'the account key that has access to the map' }),
      default_level_id: t.Integer({
        maximum: 9007199254740991,
        description: 'micello floor/level id',
      }),
      map_id: t.String({ format: 'uuid', description: 'micello map id' }),
      vendor_name: t.Literal('micello', {
        description: 'the vendor ‘micello’',
        default: 'micello',
      }),
    }),
  ]),
  importSiteWayfindingsResponse200: t.Object({}),
  getSiteMxEdgesParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteMxEdgesResponse200: t.Array(MxedgeSchema),
  createSiteMxEdgeParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteMxEdgeParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    mxedge_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSiteMxEdgeParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    mxedge_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteMxEdgeParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    mxedge_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteMxEdgeResponse200: t.Object({}),
  uploadSiteMxEdgeSupportFilesParams: t.Object({ site_id: t.String(), mxedge_id: t.String() }),
  uploadSiteMxEdgeSupportFilesResponse200: t.Object({
    created_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    for_site: t.Optional(t.Boolean()),
    id: t.Optional(t.String()),
    magic: t.Optional(t.String()),
    model: t.Optional(t.String()),
    modified_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    mxagent_registered: t.Optional(t.Boolean()),
    mxcluster_id: t.Optional(t.String({ format: 'uuid' })),
    name: t.Optional(t.String()),
    org_id: t.Optional(t.String()),
    services: t.Optional(t.Array(t.String())),
    site_id: t.Optional(t.String()),
    status: t.Optional(t.String()),
    tunterm_ip_config: t.Optional(
      t.Object({
        gateway: t.Optional(t.String()),
        ip: t.Optional(t.String()),
        netmask: t.Optional(t.String()),
      }),
    ),
    tunterm_port_config: t.Optional(
      t.Object({
        downstream_ports: t.Optional(t.Array(t.String())),
        separate_upstream_downstream: t.Optional(t.Boolean()),
        upstream_ports: t.Optional(t.Array(t.String())),
      }),
    ),
    tunterm_registered: t.Optional(t.Boolean()),
  }),
  preemptSitesMxTunnelParams: t.Object({ site_id: t.String(), mxtunnel_id: t.String() }),
  preemptSitesMxTunnelResponse200: t.Object(
    { preempted_aps: t.Array(t.String()) },
    { description: '' },
  ),
  getSiteOtherDevicesParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteOtherDevicesQuery: t.Object({
    vendor: t.Optional(t.String()),
    mac: t.Optional(t.String()),
    serial: t.Optional(t.String()),
    model: t.Optional(t.String()),
    name: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
  }),
  getSiteOtherDevicesResponse200: t.Array(DeviceOtherSchema),
  getSitePacketCapturesParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSitePacketCapturesQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    client_mac: t.Optional(t.String()),
  }),
  getSitePacketCapturesResponse200: t.Object({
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
  }),
  getSiteCapturingStatusParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteCapturingStatusResponse200: t.Object({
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
      t.String({
        description: 'when `type`==`scan`, scan_tcpdump_expression provided by the user',
      }),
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
  }),
  startSitePacketCaptureParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  startSitePacketCaptureResponse200: t.Object(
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
  ),
  stopSitePacketCaptureParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  stopSitePacketCaptureResponse200: t.Object({}),
  getSitePsksParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSitePsksQuery: t.Object({
    ssid: t.Optional(t.String()),
    role: t.Optional(t.String()),
    name: t.Optional(t.String({ default: '' })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
  }),
  getSitePsksResponse200: t.Array(PskSchema),
  updateSitePsksParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSitePsksBody: t.Array(PskSchema),
  updateSitePsksResponse200: t.Array(PskSchema),
  createSitePskParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  importSitePsksParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  importSitePsksBody: t.Array(PskSchema),
  importSitePsksResponse200: t.Array(PskSchema),
  getSitePskParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    psk_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSitePskParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    psk_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSitePskParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    psk_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSitePskResponse200: t.Object({}),
  getSiteSiteRfdiagRecordingParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteSiteRfdiagRecordingQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  getSiteSiteRfdiagRecordingResponse200: t.Array(RfdiagResponseSchema),
  startSiteRecordingParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteRfdiagRecordingParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    rfdiag_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSiteRfdiagRecordingParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    rfdiag_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteRfdiagRecordingParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    rfdiag_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteRfdiagRecordingResponse200: t.Object({}),
  downloadSiteRfdiagRecordingParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    rfdiag_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  downloadSiteRfdiagRecordingResponse200: t.File({ description: 'File' }),
  stopSiteRfdiagRecordingParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    rfdiag_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  stopSiteRfdiagRecordingResponse200: t.Object({}),
  countSiteRogueEventsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteRogueEventsQuery: t.Object({
    distinct: t.Optional(t.UnionEnum(['bssid', 'ssid', 'ap', 'type'], { default: 'bssid' })),
    type: t.Optional(t.UnionEnum(['honeypot', 'lan', 'others', 'spoof'], { default: undefined })),
    ssid: t.Optional(t.String()),
    bssid: t.Optional(t.String()),
    ap_mac: t.Optional(t.String()),
    channel: t.Optional(t.String()),
    seen_on_lan: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countSiteRogueEventsResponse200: t.Object({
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
  }),
  searchSiteRogueEventsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchSiteRogueEventsQuery: t.Object({
    type: t.Optional(t.UnionEnum(['honeypot', 'lan', 'others', 'spoof'], { default: undefined })),
    ssid: t.Optional(t.String()),
    bssid: t.Optional(t.String()),
    ap_mac: t.Optional(t.String()),
    channel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    seen_on_lan: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchSiteRogueEventsResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(EventsRogueSchema, { minItems: 1, uniqueItems: true }),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSiteRogueAPParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    rogue_bssid: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  getSiteRogueAPResponse200: t.Object({ manufacture: t.String(), seen_as_client: t.Boolean() }),
  deauthSiteClientsConnectedToARogueParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    rogue_bssid: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  deauthSiteClientsConnectedToARogueResponse200: t.Object({}),
  getSiteCurrentChannelPlanningParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteCurrentRrmConsiderationsForAnApOnASpecificBandParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    band: t.UnionEnum(['24', '5', '6'], { default: undefined }),
  }),
  getSiteCurrentRrmConsiderationsForAnApOnASpecificBandResponse200: t.Object({
    results: t.Array(
      t.Object({
        channel: t.Integer({ maximum: 9007199254740991 }),
        noise: t.Number(),
        other_rssi: t.Optional(
          t.Number({
            description:
              'the avg RSSI heard from other APs (that does NOT belongs to the same site)',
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
  }),
  getSiteRrmEventsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteRrmEventsQuery: t.Object({
    band: t.UnionEnum(['24', '5', '6'], { default: undefined }),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  getSiteRrmEventsResponse200: t.Object({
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
  }),
  optimizeSiteRrmParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  optimizeSiteRrmBody: t.Object({ bands: t.Array(t.String(), { description: 'list of bands' }) }),
  optimizeSiteRrmResponse200: t.Object({}),
  getSiteRssiZonesParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteRssiZonesResponse200: t.Array(RssizoneSchema),
  createSiteRssiZoneParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteRssiZoneParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    rssizone_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteRssiZoneResponse200: t.Array(RssizoneSchema),
  updateSiteRssiZoneParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    rssizone_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteRssiZoneParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    rssizone_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteRssiZoneResponse200: t.Object({}),
  getSiteSettingParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSiteSettingsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  createSiteClientsBlocklistParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  createSiteClientsBlocklistResponse200: t.Object({ macs: t.Optional(t.Array(t.String())) }),
  deleteSiteClientsBlocklistParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteClientsBlocklistResponse200: t.Object({}),
  createSiteWatchedStationsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  createSiteWatchedStationsResponse200: t.Object({ macs: t.Optional(t.Array(t.String())) }),
  deleteSiteWatchedStationsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteWatchedStationsResponse200: t.Object({}),
  createSiteClientsAllowlistParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  createSiteClientsAllowlistResponse200: t.Object({ macs: t.Optional(t.Array(t.String())) }),
  deleteSiteClientsAllowlistParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteClientsAllowlistResponse200: t.Object({}),
  countSiteByDistringAttributesOfSkyatpEventsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteByDistringAttributesOfSkyatpEventsQuery: t.Object({
    distinct: t.Optional(
      t.UnionEnum(['type', 'mac', 'device_mac', 'threat_level'], { default: 'type' }),
    ),
    type: t.Optional(t.String()),
    mac: t.Optional(t.String()),
    device_mac: t.Optional(t.String()),
    threat_level: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'ip address': t.Optional(t.String({ format: 'ipv4', example: '192.168.1.1' })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countSiteByDistringAttributesOfSkyatpEventsResponse200: t.Object({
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
  }),
  searchSiteSkyatpEventsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchSiteSkyatpEventsQuery: t.Object({
    type: t.Optional(t.String()),
    mac: t.Optional(t.String()),
    device_mac: t.Optional(t.String()),
    threat_level: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'ip address': t.Optional(t.String({ format: 'ipv4', example: '192.168.1.1' })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchSiteSkyatpEventsResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(EventsSkyatpSchema, { minItems: 1, uniqueItems: true }),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSiteSleClassifierDetailsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    scope: t.UnionEnum(['site', 'ap', 'switch', 'gateway', 'client'], { default: undefined }),
    scope_id: t.String(),
    metric: t.String(),
    classifier: t.String(),
  }),
  getSiteSleClassifierDetailsQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  getSiteSleMetricClassifiersParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    scope: t.UnionEnum(['site', 'ap', 'switch', 'gateway', 'client'], { default: undefined }),
    scope_id: t.String(),
    metric: t.String(),
  }),
  getSiteSleMetricClassifiersResponse200: t.Array(t.String()),
  getSiteSleHistogramParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    scope: t.UnionEnum(['site', 'ap', 'switch', 'gateway', 'client'], { default: undefined }),
    scope_id: t.String(),
    metric: t.String(),
  }),
  getSiteSleHistogramQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  getSiteSleImpactSummaryParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    scope: t.UnionEnum(['site', 'ap', 'switch', 'gateway', 'client'], { default: undefined }),
    scope_id: t.String(),
    metric: t.String(),
  }),
  getSiteSleImpactSummaryQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    fields: t.Optional(
      t.UnionEnum(
        [
          'wlan',
          'device_type',
          'device_os',
          'band',
          'ap',
          'server',
          'mxedge',
          'switch',
          'client',
          'vlan',
          'interface',
          'chassis',
          'gateway',
          'peer_path',
          'gateway_zones',
        ],
        { default: undefined },
      ),
    ),
    classifier: t.Optional(t.String()),
  }),
  getSiteSleImpactedApplicationsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    scope: t.UnionEnum(['site', 'switch', 'gateway'], { default: undefined }),
    scope_id: t.String({ format: 'uuid' }),
    metric: t.String(),
  }),
  getSiteSleImpactedApplicationsQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    classifier: t.Optional(t.String()),
  }),
  getSiteSleImpactedApsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    scope: t.Literal('site'),
    scope_id: t.String({ format: 'uuid' }),
    metric: t.String(),
  }),
  getSiteSleImpactedApsQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    classifier: t.Optional(t.String()),
  }),
  getSiteSleImpactedChassisParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    scope: t.UnionEnum(['site', 'switch', 'gateway'], { default: undefined }),
    scope_id: t.String({ format: 'uuid' }),
    metric: t.String(),
  }),
  getSiteSleImpactedChassisQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    classifier: t.Optional(t.String()),
  }),
  getSiteSleImpactedWiredClientsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    scope: t.UnionEnum(['site', 'switch', 'gateway'], { default: undefined }),
    scope_id: t.String({ format: 'uuid' }),
    metric: t.String(),
  }),
  getSiteSleImpactedWiredClientsQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    classifier: t.Optional(t.String()),
  }),
  getSiteSleImpactedGatewaysParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    scope: t.Literal('site'),
    scope_id: t.String({ format: 'uuid' }),
    metric: t.String(),
  }),
  getSiteSleImpactedGatewaysQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    classifier: t.Optional(t.String()),
  }),
  getSiteSleImpactedInterfacesParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    scope: t.UnionEnum(['site', 'switch', 'gateway'], { default: undefined }),
    scope_id: t.String({ format: 'uuid' }),
    metric: t.String(),
  }),
  getSiteSleImpactedInterfacesQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    classifier: t.Optional(t.String()),
  }),
  getSiteSleImpactedSwitchesParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    scope: t.Literal('site'),
    scope_id: t.String({ format: 'uuid' }),
    metric: t.String(),
  }),
  getSiteSleImpactedSwitchesQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    classifier: t.Optional(t.String()),
  }),
  getSiteSleImpactedWirelessClientsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    scope: t.UnionEnum(['site', 'ap'], { default: undefined }),
    scope_id: t.String({ format: 'uuid' }),
    metric: t.String(),
  }),
  getSiteSleImpactedWirelessClientsQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    classifier: t.Optional(t.String()),
  }),
  getSiteSleSummaryParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    scope: t.UnionEnum(['site', 'ap', 'switch', 'gateway', 'client'], { default: undefined }),
    scope_id: t.String(),
    metric: t.String(),
  }),
  getSiteSleSummaryQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  getSiteSleThresholdParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    scope: t.UnionEnum(['site', 'ap', 'switch', 'gateway', 'client'], { default: undefined }),
    scope_id: t.String(),
    metric: t.String(),
  }),
  updateSiteSleThresholdParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    scope: t.UnionEnum(['site', 'ap', 'switch', 'gateway', 'client'], { default: undefined }),
    scope_id: t.String(),
    metric: t.String(),
  }),
  replaceSiteSleThresholdParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    scope: t.UnionEnum(['site', 'ap', 'switch', 'gateway', 'client'], { default: undefined }),
    scope_id: t.String(),
    metric: t.String(),
  }),
  getSiteSlesMetricsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    scope: t.UnionEnum(['site', 'ap', 'switch', 'gateway', 'client'], { default: undefined }),
    scope_id: t.String(),
  }),
  getSiteSlesMetricsResponse200: t.Object(
    { enabled: t.Array(t.String()), supported: t.Array(t.String()) },
    { description: '' },
  ),
  getSiteSsrUpgradeParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    upgrade_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteSsrUpgradeResponse200: t.Object(
    {
      channel: t.String({ minLength: 1 }),
      device_type: t.Optional(t.String()),
      id: t.String({ minLength: 1 }),
      status: t.String({ minLength: 1 }),
      targets: t.Object({
        failed: t.Array(t.String()),
        queued: t.Array(t.String()),
        success: t.Array(t.String()),
        upgrading: t.Array(t.String()),
      }),
      versions: t.Object({}),
    },
    { description: '' },
  ),
  upgradeSiteSsrParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  upgradeSiteSsrBody: t.Object(
    {
      channel: t.Optional(
        t.UnionEnum(['stable', 'beta', 'alpha'], {
          description: 'upgrade channel to follow',
          default: 'stable',
        }),
      ),
      reboot_at: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'eboot start time in epoch seconds, default is start_time, -1 disables reboot',
        }),
      ),
      start_time: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            '128T firmware download start time in epoch seconds, default is now, -1 disables download',
        }),
      ),
      version: t.String({
        minLength: 1,
        description: '128T firmware version to upgrade (e.g. 5.3.0-93)',
        default: 'stable',
      }),
    },
    { description: '' },
  ),
  getSiteStatsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteAppsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteAppsQuery: t.Object({
    distinct: t.Optional(
      t.UnionEnum(
        [
          'ap',
          'wcid',
          'ssid',
          'wlan_id app',
          'device_mac',
          'src_ip',
          'port_id',
          'app',
          'category',
          'service',
        ],
        { default: undefined },
      ),
    ),
    device_mac: t.Optional(t.String()),
    app: t.Optional(t.String()),
    wired: t.Optional(t.String()),
  }),
  countSiteAppsResponse200: t.Object({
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
  }),
  getSiteAssetsStatsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteAssetsStatsQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  getSiteAssetsStatsResponse200: t.Array(StatsAssetSchema),
  getSiteAssetStatsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteAssetStatsQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countSiteAssetsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteAssetsQuery: t.Object({
    distinct: t.Optional(
      t.UnionEnum(
        [
          'mac',
          'map_id',
          'ibeacon_uuid',
          'ibeacon_major',
          'ibeacon_minor',
          'eddystone_uid_namespace',
          'eddystone_uid_instance',
          'eddystone_url',
          'by',
          'name',
          'device_name',
        ],
        { default: 'map_id' },
      ),
    ),
  }),
  countSiteAssetsResponse200: t.Object({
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
  }),
  searchSiteAssetsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchSiteAssetsQuery: t.Object({
    mac: t.Optional(t.String()),
    map_id: t.Optional(t.String({ format: 'uuid' })),
    ibeacon_uuid: t.Optional(t.String({ format: 'uuid' })),
    ibeacon_major: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ibeacon_minor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    eddystone_uid_namespace: t.Optional(t.String()),
    eddystone_uid_instance: t.Optional(t.String()),
    eddystone_url: t.Optional(t.String()),
    device_name: t.Optional(t.String()),
    by: t.Optional(t.String()),
    name: t.Optional(t.String()),
    ap_mac: t.Optional(t.String()),
    beam: t.Optional(t.String()),
    rssi: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchSiteAssetsResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(StatsAssetSchema, { minItems: 1, uniqueItems: true }),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSiteBeaconsStatsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteBeaconsStatsQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  getSiteBeaconsStatsResponse200: t.Array(StatsBeaconSchema),
  countSiteBgpStatsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteBgpStatsQuery: t.Object({
    state: t.Optional(t.String()),
    distinct: t.Optional(t.String()),
  }),
  countSiteBgpStatsResponse200: t.Object({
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
  }),
  searchSiteBgpStatsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchSiteBgpStatsResponse200: t.Object({
    end: t.Optional(t.Number()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    results: t.Optional(t.Array(StatsBgpSchema)),
    start: t.Optional(t.Number()),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  countSiteCallsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteCallsQuery: t.Object({
    distrinct: t.Optional(t.Literal('mac', { default: 'mac' })),
    app: t.Optional(t.String()),
    start: t.Optional(t.String()),
    end: t.Optional(t.String()),
  }),
  countSiteCallsResponse200: t.Object({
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
  }),
  searchSiteCallsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchSiteCallsQuery: t.Object({
    mac: t.Optional(t.String()),
    app: t.Optional(t.String({ example: 'zoom' })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchSiteCallsResponse200: t.Object({
    end: t.Optional(t.Number()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next: t.Optional(t.String()),
    results: t.Optional(t.Array(StatsCallSchema)),
    start: t.Optional(t.Number()),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getSiteClientsStatsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteClientsStatsQuery: t.Object({ wired: t.Optional(t.Boolean({ default: false })) }),
  getSiteClientsStatsResponse200: t.Array(
    t.Union([StatsClientDetailSchema, StatsClientWiredSchema]),
  ),
  getSiteClientStatsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    client_mac: t.String({ pattern: '^[0-9a-fA-F]{12}$', example: '0000000000ab' }),
  }),
  getSiteClientStatsQuery: t.Object({ wired: t.Optional(t.Boolean({ default: false })) }),
  getSiteClientStatsResponse200: t.Union([StatsClientDetailSchema, StatsClientWiredSchema]),
  getSiteDevicesStatsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteDevicesStatsQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    type: t.Optional(t.UnionEnum(['ap', 'switch', 'gateways', 'all'], { default: 'ap' })),
    status: t.Optional(t.UnionEnum(['all', 'connected', 'disconnected'], { default: 'all' })),
  }),
  getSiteDevicesStatsResponse200: t.Array(
    t.Union([StatsDeviceApSchema, StatsDeviceSwitchSchema, StatsDeviceGatewaySchema]),
  ),
  getSiteDeviceStatsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteDeviceStatsResponse200: t.Union([
    StatsDeviceApSchema,
    StatsDeviceSwitchSchema,
    StatsDeviceGatewaySchema,
  ]),
  getSiteAllClientsStatsByDeviceParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    device_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteAllClientsStatsByDeviceResponse200: t.Array(StatsClientSchema),
  getSiteDiscoveredAssetsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteDiscoveredAssetsQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  getSiteDiscoveredAssetsResponse200: t.Array(AssetSchema),
  searchSiteDiscoveredSwitchesMetricsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchSiteDiscoveredSwitchesMetricsQuery: t.Object({
    scope: t.Optional(t.UnionEnum(['site', 'switch'], { default: 'site' })),
    type: t.Optional(
      t.UnionEnum(
        ['inactive_wired_vlans', 'switch_ap_affinity', 'poe_compliance', 'version_compliance'],
        { default: undefined },
      ),
    ),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchSiteDiscoveredSwitchesMetricsResponse200: t.Object({
    end: t.Number(),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(
      t.Object({
        details: t.Optional(t.Object({})),
        org_id: t.Optional(t.String()),
        scope: t.Optional(t.String()),
        score: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        site_id: t.Optional(t.String()),
        timestamp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        type: t.Optional(t.String()),
      }),
    ),
    start: t.Number(),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  countSiteDiscoveredSwitchesParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteDiscoveredSwitchesQuery: t.Object({
    distinct: t.Optional(
      t.UnionEnum(['system_name', 'version', 'model', 'mgmt_addr'], { default: 'system_name' }),
    ),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countSiteDiscoveredSwitchesResponse200: t.Object({
    distinct: t.String(),
    end: t.Number(),
    limit: t.Integer({ maximum: 9007199254740991 }),
    percentage: t.Integer({ maximum: 9007199254740991 }),
    results: t.Array(
      t.Object({ count: t.Integer({ maximum: 9007199254740991 }), system_name: t.String() }),
      { minItems: 1, uniqueItems: true },
    ),
    start: t.Number(),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSiteDiscoveredSwitchesMetricsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteDiscoveredSwitchesMetricsQuery: t.Object({
    threshold: t.Optional(t.String()),
    system_name: t.Optional(t.String()),
  }),
  getSiteDiscoveredSwitchesMetricsResponse200: t.Object({
    inactive_wired_vlans: t.Object({ details: t.Object({}), score: t.Number() }),
    poe_compliance: t.Object({
      details: t.Object({
        total_aps: t.Integer({ maximum: 9007199254740991 }),
        total_power: t.Number(),
      }),
      score: t.Number(),
    }),
    switch_ap_affinity: t.Object({
      details: t.Object({ system_name: t.Array(t.String()), threshold: t.Number() }),
      score: t.Number(),
    }),
    version_compliance: t.Object({
      details: t.Object({
        major_versions: t.Array(
          t.Object({
            major_count: t.Number(),
            model: t.String(),
            system_names: t.Optional(t.Array(t.String())),
          }),
          { minItems: 1, uniqueItems: true },
        ),
        total_switch_count: t.Integer({ maximum: 9007199254740991 }),
      }),
      score: t.Number(),
    }),
  }),
  searchSiteDiscoveredSwitchesParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchSiteDiscoveredSwitchesQuery: t.Object({
    adopted: t.Optional(t.Boolean()),
    system_name: t.Optional(t.String()),
    hostname: t.Optional(t.String()),
    vendor: t.Optional(t.String()),
    model: t.Optional(t.String()),
    version: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchSiteDiscoveredSwitchesResponse200: t.Object({
    end: t.Number(),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(
      t.Object({
        adopted: t.Optional(t.Boolean()),
        aps: t.Optional(
          t.Array(
            t.Object({
              hostname: t.Optional(t.String()),
              mac: t.Optional(t.String()),
              poe_status: t.Optional(t.Boolean()),
              port: t.Optional(t.String()),
              port_id: t.Optional(t.String()),
              power_draw: t.Optional(t.Number()),
              when: t.Optional(t.String()),
            }),
            { uniqueItems: true },
          ),
        ),
        chassis_id: t.Optional(t.Array(t.String())),
        for_site: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
        model: t.String(),
        org_id: t.String({ format: 'uuid' }),
        site_id: t.String({ format: 'uuid' }),
        system_desc: t.String(),
        system_name: t.String(),
        timestamp: t.Number(),
        vendor: t.String(),
        version: t.String(),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    start: t.Number(),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSiteAssetsOfInterestParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteAssetsOfInterestQuery: t.Object({
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
  }),
  getSiteAssetsOfInterestResponse200: t.Array(AssetOfInterestSchema),
  getSiteGatewayMetricsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteGatewayMetricsResponse200: t.Object({
    config_success: t.Optional(t.Number({ example: 99.9, description: 'config success score' })),
    version_compliance: t.Optional(
      t.Object(
        {
          major_version: t.Optional(
            t.Record(
              t.String(),
              t.Object({
                major_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                major_version: t.Optional(t.String({ example: '19.4R2-S1.2' })),
              }),
            ),
          ),
          score: t.Optional(t.Number({ example: 99.9 })),
          type: t.Optional(t.String({ example: 'gateway' })),
        },
        { description: 'version compliance score, major version for gateway, type' },
      ),
    ),
  }),
  getSiteClientsStatsByMapParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteClientsStatsByMapQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  getSiteClientsStatsByMapResponse200: t.Array(StatsClientSchema),
  getSiteDiscoveredAssetByMapParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteDiscoveredAssetByMapResponse200: t.Array(StatsAssetSchema),
  getSiteSdkStatsByMapParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteSdkStatsByMapResponse200: t.Array(StatsSdkclientSchema),
  getSiteUnconnectedClientStatsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    map_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteUnconnectedClientStatsResponse200: t.Array(StatsUnconnectedClientsSchema),
  getSiteMxEdgesStatsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteMxEdgesStatsResponse200: t.Array(StatsMxedgeSchema),
  getSiteMxEdgeStatsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    mxedge_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteByDisctinctAttributesOPortsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteByDisctinctAttributesOPortsQuery: t.Object({
    distinct: t.Optional(
      t.UnionEnum(
        [
          'port_id',
          'port_mac',
          'full_duplex',
          'mac',
          'neighbor_mac',
          'neighbor_port_desc',
          'neighbor_system_name',
          'poe_disabled',
          'poe_mode',
          'poe_on',
          'speed',
          'up',
        ],
        { default: 'mac' },
      ),
    ),
    full_duplex: t.Optional(t.Boolean()),
    mac: t.Optional(t.String()),
    neighbor_mac: t.Optional(t.String()),
    neighbor_port_desc: t.Optional(t.String()),
    neighbor_system_name: t.Optional(t.String()),
    poe_disabled: t.Optional(t.Boolean()),
    poe_mode: t.Optional(t.String()),
    poe_on: t.Optional(t.Boolean()),
    port_id: t.Optional(t.String()),
    port_mac: t.Optional(t.String()),
    power_draw: t.Optional(t.Number()),
    tx_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tx_bps: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_bps: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tx_mcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tx_bcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_mcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_bcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    speed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    stp_state: t.Optional(
      t.UnionEnum(['forwarding', 'blocking', 'learning', 'listening', 'disabled'], {
        default: undefined,
      }),
    ),
    stp_role: t.Optional(
      t.UnionEnum(['designated', 'backup', 'alternate', 'root', 'root-prevented'], {
        default: undefined,
      }),
    ),
    auth_state: t.Optional(
      t.UnionEnum(['init', 'authenticated', 'authenticating', 'held'], { default: undefined }),
    ),
    up: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countSiteByDisctinctAttributesOPortsResponse200: t.Object({
    distinct: t.String(),
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    results: t.Array(
      t.Object({ count: t.Integer({ maximum: 9007199254740991 }), mac: t.String() }),
      { minItems: 1, uniqueItems: true },
    ),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  searchSiteSwOrGwPortsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchSiteSwOrGwPortsQuery: t.Object({
    full_duplex: t.Optional(t.Boolean()),
    mac: t.Optional(t.String()),
    neighbor_mac: t.Optional(t.String()),
    neighbor_port_desc: t.Optional(t.String()),
    neighbor_system_name: t.Optional(t.String()),
    poe_disabled: t.Optional(t.Boolean()),
    poe_mode: t.Optional(t.String()),
    poe_on: t.Optional(t.Boolean()),
    port_id: t.Optional(t.String()),
    port_mac: t.Optional(t.String()),
    power_draw: t.Optional(t.Number()),
    tx_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tx_bps: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_bps: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tx_errors: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_errors: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tx_mcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tx_bcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_mcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_bcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    speed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    mac_limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    mac_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    up: t.Optional(t.Boolean()),
    stp_state: t.Optional(
      t.UnionEnum(['forwarding', 'blocking', 'learning', 'listening', 'disabled'], {
        default: undefined,
      }),
    ),
    stp_role: t.Optional(
      t.UnionEnum(['designated', 'backup', 'alternate', 'root', 'root-prevented'], {
        default: undefined,
      }),
    ),
    xcvr_part_number: t.Optional(t.String()),
    auth_state: t.Optional(
      t.UnionEnum(['init', 'authenticated', 'authenticating', 'held'], { default: undefined }),
    ),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchSiteSwOrGwPortsResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    results: t.Array(StatsSwitchPortSchema),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSiteSdkStatsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    sdkclient_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteByDisctinctAttributesOfSwitchPortsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteByDisctinctAttributesOfSwitchPortsQuery: t.Object({
    distinct: t.Optional(
      t.UnionEnum(
        [
          'port_id',
          'port_mac',
          'full_duplex',
          'mac',
          'neighbor_mac',
          'neighbor_port_desc',
          'neighbor_system_name',
          'poe_disabled',
          'poe_mode',
          'poe_on',
          'speed',
          'up',
        ],
        { default: 'mac' },
      ),
    ),
    full_duplex: t.Optional(t.Boolean()),
    mac: t.Optional(t.String()),
    neighbor_mac: t.Optional(t.String()),
    neighbor_port_desc: t.Optional(t.String()),
    neighbor_system_name: t.Optional(t.String()),
    poe_disabled: t.Optional(t.Boolean()),
    poe_mode: t.Optional(t.String()),
    poe_on: t.Optional(t.Boolean()),
    port_id: t.Optional(t.String()),
    port_mac: t.Optional(t.String()),
    power_draw: t.Optional(t.Number()),
    tx_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tx_bps: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_bps: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tx_mcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tx_bcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_mcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_bcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    speed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    stp_state: t.Optional(
      t.UnionEnum(['forwarding', 'blocking', 'learning', 'listening', 'disabled'], {
        default: undefined,
      }),
    ),
    stp_role: t.Optional(
      t.UnionEnum(['designated', 'backup', 'alternate', 'root', 'root-prevented'], {
        default: undefined,
      }),
    ),
    auth_state: t.Optional(
      t.UnionEnum(['init', 'authenticated', 'authenticating', 'held'], { default: undefined }),
    ),
    up: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countSiteByDisctinctAttributesOfSwitchPortsResponse200: t.Object({
    distinct: t.String(),
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    results: t.Array(
      t.Object({ count: t.Integer({ maximum: 9007199254740991 }), mac: t.String() }),
      { minItems: 1, uniqueItems: true },
    ),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  searchSiteSwitchPortsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchSiteSwitchPortsQuery: t.Object({
    full_duplex: t.Optional(t.Boolean()),
    mac: t.Optional(t.String()),
    neighbor_mac: t.Optional(t.String()),
    neighbor_port_desc: t.Optional(t.String()),
    neighbor_system_name: t.Optional(t.String()),
    poe_disabled: t.Optional(t.Boolean()),
    poe_mode: t.Optional(t.String()),
    poe_on: t.Optional(t.Boolean()),
    port_id: t.Optional(t.String()),
    port_mac: t.Optional(t.String()),
    power_draw: t.Optional(t.Number()),
    tx_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tx_bps: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_bps: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tx_mcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tx_bcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_mcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rx_bcast_pkts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    speed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    stp_state: t.Optional(
      t.UnionEnum(['forwarding', 'blocking', 'learning', 'listening', 'disabled'], {
        default: undefined,
      }),
    ),
    stp_role: t.Optional(
      t.UnionEnum(['designated', 'backup', 'alternate', 'root', 'root-prevented'], {
        default: undefined,
      }),
    ),
    auth_state: t.Optional(
      t.UnionEnum(['init', 'authenticated', 'authenticating', 'held'], { default: undefined }),
    ),
    up: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchSiteSwitchPortsResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
    results: t.Array(StatsSwitchPortSchema),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSiteAdoptedSwitchesComplianceMetricsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteAdoptedSwitchesComplianceMetricsResponse200: t.Object({
    version_compliance: t.Optional(
      t.Object({
        details: t.Optional(
          t.Object({
            major_versions: t.Optional(
              t.Array(
                t.Object({
                  major_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  major_version: t.Optional(t.String()),
                  model: t.Optional(t.String()),
                  system_names: t.Optional(t.Array(t.Object({}))),
                }),
              ),
            ),
          }),
        ),
        score: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        total_switch_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  }),
  getSiteWxRulesUsageParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteWxRulesUsageResponse200: t.Array(StatsWxruleSchema),
  getSiteZonesStatsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteZonesStatsQuery: t.Object({ map_id: t.Optional(t.String()) }),
  getSiteZonesStatsResponse200: t.Array(StatsZoneSchema),
  getSiteZoneStatsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    zone_type: t.UnionEnum(['zones', 'rssizones'], { default: undefined }),
    zone_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  SubscribeSiteParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  SubscribeSiteResponse200: t.Object({}),
  UnsubscribeSiteParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  UnsubscribeSiteResponse200: t.Object({}),
  getSiteSyntheticTestStatusParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteSyntheticTestStatusResponse200: t.Object({
    end_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id: t.Optional(t.String()),
    report_url: t.Optional(t.String()),
    start_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    status: t.Optional(t.String()),
  }),
  triggerSiteSyntheticTestParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  triggerSiteSyntheticTestBody: t.Object({ email: t.Optional(t.String()) }),
  triggerSiteSyntheticTestResponse200: t.Object({
    email: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getSiteCurdSettingsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteCurdSettingsResponse200: t.Array(CurdUiSettingsSchema),
  createSiteCurdSettingsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteDerivedCurdSettingParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteCurdSettingParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    uisetting_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSiteCurdSettingParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    uisetting_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteCurdSettingParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    uisetting_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteCurdSettingResponse200: t.Object({}),
  getSiteVBeaconsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteVBeaconsResponse200: t.Array(VbeaconSchema),
  createSiteVBeaconParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteVBeaconParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    vbeacon_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSiteVBeaconParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    vbeacon_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteVBeaconParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    vbeacon_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteVBeaconResponse200: t.Object({}),
  getSiteWebhooksParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteWebhooksResponse200: t.Array(WebhookSchema),
  createSiteWebhookParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  createSiteWebhookResponse400: t.Object({
    detail: t.Optional(t.String()),
    webhook_id: t.Optional(t.String()),
  }),
  getSiteWebhookParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    webhook_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSiteWebhookParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    webhook_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteWebhookParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    webhook_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteWebhookResponse200: t.Object({}),
  pingSiteWebhookParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    webhook_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  pingSiteWebhookResponse200: t.Object({}),
  countSiteClientsWiredParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  countSiteClientsWiredQuery: t.Object({
    distinct: t.Optional(t.UnionEnum(['port_id', 'vlan', 'mac'], { default: 'mac' })),
    mac: t.Optional(t.String()),
    device_mac: t.Optional(t.String()),
    port_id: t.Optional(t.String()),
    vlan: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countSiteClientsWiredResponse200: t.Object({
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
  }),
  searchSiteClientsWiredParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  searchSiteClientsWiredQuery: t.Object({
    device_mac: t.Optional(t.String()),
    mac: t.Optional(t.String()),
    port_id: t.Optional(t.String()),
    vlan: t.Optional(t.String()),
    'ip address': t.Optional(t.String({ format: 'ipv4', example: '192.168.1.1' })),
    manufacture: t.Optional(t.String()),
    text: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchSiteClientsWiredResponse200: t.Object({
    end: t.Number(),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String()),
    results: t.Array(WiredClientResponseSchema, { minItems: 1, uniqueItems: true }),
    start: t.Number(),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSiteWlansParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteWlansResponse200: t.Array(WlanSchema),
  createSiteWlanParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteWlanDerivedParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteWlanDerivedQuery: t.Object({ resolve: t.Optional(t.Boolean({ default: false })) }),
  getSiteWlanDerivedResponse200: t.Array(WlanSchema),
  getSiteWlanParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wlan_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSiteWlanParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wlan_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteWlanParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wlan_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteWlanResponse200: t.Object({}),
  uploadSiteWlanPortalImageParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wlan_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  uploadSiteWlanPortalImageBody: t.Form(
    {
      file: t.Optional(t.File({ description: 'binary file' })),
      json: t.Optional(t.String({ description: 'JSON string describing your upload' })),
    },
    { title: 'image_upload' },
  ),
  uploadSiteWlanPortalImageResponse200: t.Object({}),
  updateSiteWlanPortalTemplateParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wlan_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteWxRulesParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteWxRulesResponse200: t.Array(WxlanRuleSchema),
  createSiteWxRuleParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteWxRulesDerivedParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteWxRulesDerivedResponse200: t.Array(WxlanRuleSchema),
  getSiteWxRuleParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wxrules_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSiteWxRuleParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wxrules_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteWxRuleParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wxrules_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteWxRuleResponse200: t.Object({}),
  getSiteWxTagsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteWxTagsResponse200: t.Array(WxlanTagSchema),
  createSiteWxTagParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteApplicationListParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteApplicationListResponse200: t.Array(
    t.Object({ group: t.String(), key: t.String(), name: t.String() }),
    { minItems: 1, uniqueItems: true },
  ),
  getSiteWxTagParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wxtag_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSiteWxTagParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wxtag_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteWxTagParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wxtag_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteWxTagResponse200: t.Object({}),
  getSiteCurrentMatchingClientsOfAWxTagParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wxtag_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteCurrentMatchingClientsOfAWxTagResponse200: t.Array(
    t.Object({ mac: t.String(), since: t.Number() }),
    { uniqueItems: true },
  ),
  getSiteWxTunnelsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteWxTunnelsResponse200: t.Array(WxlanTunnelSchema, { minItems: 0 }),
  createSiteWxTunnelParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteWxTunnelParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wxtunnel_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSiteWxTunnelParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wxtunnel_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteWxTunnelParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    wxtunnel_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteWxTunnelResponse200: t.Object({}),
  getSiteZonesParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteZonesResponse200: t.Array(ZoneSchema),
  createSiteZoneParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  getSiteZoneParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    zone_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  updateSiteZoneParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    zone_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteZoneParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    zone_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
  }),
  deleteSiteZoneResponse200: t.Object({}),
  countSiteZoneSessionsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    zone_type: t.UnionEnum(['zones', 'rssizones'], { default: undefined }),
  }),
  countSiteZoneSessionsQuery: t.Object({
    distinct: t.Optional(
      t.UnionEnum(['user_type', 'user', 'scope_id', 'scope'], { default: 'scope_id' }),
    ),
    user_type: t.Optional(t.UnionEnum(['client', 'sdkclient', 'asset'], { default: 'client' })),
    user: t.Optional(t.String()),
    scope_id: t.Optional(t.String()),
    scope: t.Optional(t.UnionEnum(['site', 'map', 'zone', 'rssizone'], { default: 'site' })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  countSiteZoneSessionsResponse200: t.Object({
    end: t.Integer({ maximum: 9007199254740991 }),
    results: t.Array(
      t.Object({
        count: t.Integer({ maximum: 9007199254740991 }),
        scope_id: t.String({ format: 'uuid' }),
      }),
      { uniqueItems: true },
    ),
    start: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  searchSiteZoneSessionsParams: t.Object({
    site_id: t.String({ format: 'uuid', example: '000000ab-00ab-00ab-00ab-0000000000ab' }),
    zone_type: t.UnionEnum(['zones', 'rssizones'], { default: undefined }),
  }),
  searchSiteZoneSessionsQuery: t.Object({
    user_type: t.Optional(t.UnionEnum(['client', 'sdkclient', 'asset'], { default: 'client' })),
    user: t.Optional(t.String()),
    scope_id: t.Optional(t.String()),
    scope: t.Optional(t.UnionEnum(['site', 'map', 'zone', 'rssizone'], { default: 'site' })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    end: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    duration: t.Optional(t.String({ example: '10m', default: '1d' })),
  }),
  searchSiteZoneSessionsResponse200: t.Object({
    end: t.Number(),
    limit: t.Integer({ maximum: 9007199254740991 }),
    next: t.String(),
    results: t.Array(
      t.Object({
        enter: t.Integer({ maximum: 9007199254740991 }),
        scope: t.String(),
        timestamp: t.Number(),
        user: t.String(),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    start: t.Number(),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  testSiteWlanTelstraSetupBody: t.Object({
    telstra_client_id: t.String({ description: 'Telstra client id' }),
    telstra_client_secret: t.String({ description: 'Telstra client secret' }),
    to: t.String({ description: 'Phone number of the recipient of SMS with country code' }),
  }),
  testSiteWlanTelstraSetupResponse200: t.Object({}),
  testSiteWlanTwilioSetupBody: t.Object({
    from: t.String({ description: 'One of the numbers you have in your Twilio account' }),
    to: t.String({ description: 'Phone number of the recipient of SMS' }),
    twilio_auth_token: t.String({ description: 'Auth Token associated with twilio account' }),
    twilio_sid: t.String({ description: 'Twilio Account SID' }),
  }),
  testSiteWlanTwilioSetupResponse200: t.Object({}),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
