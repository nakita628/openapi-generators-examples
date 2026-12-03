import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InstallerDevicesSchema,
  ModelArrayStringSchema,
  ModelMlSchema,
  ModelObjectDeviceIdSchema,
  ModelObjectEmailSchema,
  ModelObjectMacsArrayStringSchema,
  MspSchema,
  AdminSchema,
  AlarmtemplateSchema,
  ApitokenSchema,
  AptemplateSchema,
  AssetSchema,
  AssetFilterSchema,
  BeaconSchema,
  CaptureSchema,
  CurdUiSettingsSchema,
  DeviceApSchema,
  DeviceGatewaySchema,
  DeviceSwitchSchema,
  DeviceSwitchVcSchema,
  DeviceUpgradeSchema,
  DeviceprofileSchema,
  EventsDeviceApSchema,
  EventsSkyatpSchema,
  GatewaytemplateSchema,
  GuestSchema,
  ImageUploadSchema,
  JunosEvpnTopologySchema,
  JunosPortConfigSchema,
  MapSchema,
  MxclusterSchema,
  MxedgeSchema,
  MxtunnelSchema,
  NacRuleSchema,
  NacTagSchema,
  NetworkSchema,
  NetworktemplateSchema,
  NoteSchema,
  OrgSchema,
  OrgInfoSchema,
  OrgSettingSchema,
  OrggroupSchema,
  PskSchema,
  PskPortalSchema,
  RfdiagSchema,
  RftemplateSchema,
  RssizoneSchema,
  SdkinviteSchema,
  SdktemplateSchema,
  SecpolicySchema,
  ServiceSchema,
  ServicePolicySchema,
  SiteSchema,
  SiteSettingSchema,
  SitegroupSchema,
  SitetemplateSchema,
  SleThresholdSchema,
  SsoSchema,
  SsoroleSchema,
  StatsAssetSchema,
  StatsBeaconSchema,
  StatsClientSchema,
  StatsClientDetailSchema,
  StatsClientWiredSchema,
  StatsDeviceApSchema,
  StatsDeviceGatewaySchema,
  StatsDeviceSwitchSchema,
  StatsMxedgeSchema,
  StatsSdkclientSchema,
  StatsSdkclientDetailsSchema,
  StatsSiteSchema,
  StatsSwitchPortSchema,
  StatsUnconnectedClientsSchema,
  StatsWxruleSchema,
  StatsZoneSchema,
  StatsZoneDetailsSchema,
  TemplateSchema,
  TicketSchema,
  VbeaconSchema,
  VpnSchema,
  WebhookSchema,
  WlanSchema,
  WlanPortalTemplateSchema,
  WxlanRuleSchema,
  WxlanTagSchema,
  WxlanTunnelSchema,
  ZoneSchema,
  AdminResponse,
  AdminsArrayResponse,
  AlarmsSearchResponse,
  AlarmtemplateResponse,
  AlarmtemplatesArrayResponse,
  AnomalyMetricsResponse,
  ApitokenResponse,
  ApitokensArrayResponse,
  AptemplateResponse,
  AptemplatesArrayResponse,
  AssetResponse,
  AssetOfInterestArrayResponse,
  AssetStatsResponse,
  AssetfilterResponse,
  AssetfiltersArrayResponse,
  AssetsArrayResponse,
  AssetsArrayStatsResponse,
  AssetsArrayStatsSearchResponse,
  BeaconResponse,
  BeaconsArrayResponse,
  BgpStatsArraySearchResponse,
  CallEventsArraySearchResponse,
  CallStatsArrayResponse,
  CertificateResponse,
  ClientEventsSearchResponse,
  ClientSessionsSearchResponse,
  ClientsSearchResponse,
  ConfigsHistorySearchResponse,
  ConstApplicationsResponse,
  ConstDeviceModelsResponse,
  DeviceResponse,
  DeviceConfigCmdResponse,
  DeviceIotResponse,
  DeviceMetricResponse,
  DeviceOtherResponse,
  DeviceOtherArrayResponse,
  DeviceOtherStatsResponse,
  DeviceRadioChannelsResponse,
  DeviceUpgradeResponse,
  DeviceUpgradeArrayResponse,
  DeviceVersionResponse,
  DeviceprofileResponse,
  DeviceprofilesArrayResponse,
  DevicesArrayResponse,
  DevicesArrayStatsResponse,
  DevicesEventsSearchResponse,
  DevicesSearchResponse,
  EventsFastroamResponse,
  EventsInterferenceResponse,
  EventsSearchResponse,
  EvpnTopologyResponse,
  FileResponse,
  GatewaytemplateResponse,
  GatewaytemplatesArrayResponse,
  GuestResponse,
  GuestsArrayResponse,
  GuestsSearchResponse,
  IdResponse,
  InsightMetricResponse,
  InsightRogueResponse,
  InsightRogueClientsResponse,
  LicenceResponse,
  LicenceUsageResponse,
  LogsSearchResponse,
  MacsArrayResponse,
  MapResponse,
  MapImportResponse,
  MapsArrayResponse,
  MlResponse,
  MlEventsResponse,
  MspResponse,
  MxEdgeUpgradeResponse,
  MxEdgeUpgradesArrayResponse,
  MxclusterResponse,
  MxclustersArrayResponse,
  MxedgeResponse,
  MxedgeStatsResponse,
  MxedgeUpdateInfoResponse,
  MxedgesArrayResponse,
  MxedgesArrayStatsResponse,
  MxtunnelResponse,
  MxtunnelsArrayResponse,
  NacRuleResponse,
  NacRulesArrayResponse,
  NacTagResponse,
  NacTagsArrayResponse,
  NetworkResponse,
  NetworksArrayResponse,
  NetworktemplateResponse,
  NetworktemplatesArrayResponse,
  OKResponse,
  OauthAppLinkStatusResponse,
  OrgResponse,
  OrgDeviceUpgradeResponse,
  OrgDevicesResponse,
  OrgInventoryResponse,
  OrgInventoryAddResponse,
  OrgInventoryChangesResponse,
  OrgSettingResponse,
  OrgSiteSleResponse,
  OrgStatsResponse,
  OrggroupResponse,
  OrggroupsArrayResponse,
  OrggroupsSearchResponse,
  OrgsArrayResponse,
  OrgsArrayStatsResponse,
  OrgsSearchResponse,
  PcapStartResponse,
  PcapStatusResponse,
  PcapsSearchResponse,
  PortaltemplateResponse,
  PskResponse,
  PskPortalResponse,
  PskPortalsArrayResponse,
  PsksArrayResponse,
  RfdiagResponse,
  RfdiagsArrayResponse,
  RftemplateResponse,
  RftemplatesArrayResponse,
  RogueEventsSearchResponse,
  RrmResponse,
  RrmConsiderationResponse,
  RrmEventsResponse,
  RssizoneResponse,
  RssizonesArrayResponse,
  SdkinviteResponse,
  SdkinvitesArrayResponse,
  SdktemplateResponse,
  SdktemplatesArrayResponse,
  SecpoliciesArrayResponse,
  SecpolicyResponse,
  ServiceResponse,
  ServicePoliciesArrayResponse,
  ServicePolicyResponse,
  ServicesArrayResponse,
  SessionResponse,
  SiteResponse,
  SiteSettingsResponse,
  SiteTemplateResponse,
  SiteTemplatesArrayResponse,
  SitegroupResponse,
  SitegroupsArrayResponse,
  SitesArrayResponse,
  SitesSearchResponse,
  SleClassifierSummaryResponse,
  SleHistogramResponse,
  SleImpactSummaryResponse,
  SleImpactedApplicationsResponse,
  SleImpactedApsResponse,
  SleImpactedChassisResponse,
  SleImpactedClientsResponse,
  SleImpactedGatewaysResponse,
  SleImpactedInterfacesResponse,
  SleImpactedSwitchesResponse,
  SleImpactedUsersResponse,
  SleSummaryResponse,
  SleThresholdResponse,
  SsoResponse,
  SsoLatestFailuresResponse,
  SsoSamlMetadataResponse,
  SsoroleResponse,
  SsorolesArrayResponse,
  SsosArrayResponse,
  SsrUpgradeResponse,
  SsrUpgradesArrayResponse,
  TemplateResponse,
  TemplatesArrayResponse,
  TicketResponse,
  TicketsArrayResponse,
  TunnelsSearchResponse,
  UpgradeStatusResponse,
  VBeaconResponse,
  VBeaconsArrayResponse,
  VcResponse,
  VpnResponse,
  VpnsArrayResponse,
  WebhookResponse,
  WebhooksArrayResponse,
  WiredClientsSearchResponse,
  WirelessClientSessionsSearchResponse,
  WlanResponse,
  WlansArrayResponse,
  WxruleResponse,
  WxruleArrayResponse,
  WxtagResponse,
  WxtagAppsResponse,
  WxtagArrayResponse,
  WxtagClientsResponse,
  WxtunnelResponse,
  WxtunnelArrayResponse,
  ZoneResponse,
  ZonesArrayResponse,
  AssignSuccessResponse,
  ClaimLicenseResponse,
  ClaimMxedgeResponse,
  CountResponse,
  GetLicenceUsageResponse,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/const/alarm_defs',
    describeRoute({
      description:
        'Get brief definitions of all the supported alarm types.  The example field contains an example payload as you would recieve in the alarm webhook output.',
      operationId: 'getAlarmDefinitions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      display: 'Device offline',
                      example: {
                        aps: ['d420b02000fa'],
                        count: 1,
                        group: 'infrastructure',
                        hostnames: ['Vendor_AP2'],
                        id: 'f70c308f-7007-4866-9ecd-0d01842979ea',
                        last_seen: 1629753888,
                        org_id: '09dac91f-6e73-4100-89f7-698e0fafbb1b',
                        severity: 'warn',
                        site_id: 'dcfb31a1-d615-4361-8c95-b9dde05aa704',
                        timestamp: 1629753888,
                        type: 'device_down',
                      },
                      fields: ['aps', 'hostnames'],
                      group: 'infrastructure',
                      key: 'device_down',
                      severity: 'warn',
                    },
                  ],
                },
              },
              schema: resolver(
                z
                  .array(
                    z.object({
                      display: z.string().meta({ description: 'Description of the alarm type' }),
                      fields: z
                        .array(z.string())
                        .meta({
                          description:
                            'List of fields available in an alarm details payload (in REST APIs & Webhooks); e.g. `aps`, `switches`, `gateways`, `hostnames`, `ssids`, `bssids`',
                        }),
                      group: z.string().meta({ description: 'Group to which the alarm belongs' }),
                      key: z.string().meta({ description: 'Key name of an alarm type' }),
                      marvis_suggestion_category: z
                        .string()
                        .meta({ description: 'Marvis defined category to which the alarm belongs' })
                        .exactOptional(),
                      severity: z.string().meta({ description: 'Severity of the alarm' }),
                    }),
                  )
                  .min(1)
                  .refine((val) => new Set(val).size === val.length),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getAlarmDefinitions',
      tags: ['Constants'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/const/ap_channels',
    describeRoute({
      description: 'Get List of Available channels per country code',
      operationId: 'getApChannels',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    band24_channels: {
                      '20': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
                      '40': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
                    },
                    band24_enabled: true,
                    band5_channels: {
                      '20': [
                        36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 132, 136, 140, 149,
                        153, 157, 161, 165,
                      ],
                      '40': [
                        36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 132, 136, 149, 153, 157,
                        161,
                      ],
                      '80': [
                        36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 132, 136, 149, 153, 157,
                        161,
                      ],
                      dfs: [52, 56, 60, 64, 100, 104, 108, 112, 116, 132, 136, 140],
                    },
                    band5_enabled: true,
                    code: 840,
                    dfs_ok: true,
                    key: 'US',
                    name: 'United States',
                  },
                },
              },
              schema: resolver(
                z.object({
                  band24_channels: z
                    .record(z.string(), z.array(z.int()))
                    .meta({ description: 'The property key is the channel width' }),
                  band24_enabled: z.boolean(),
                  band5_channels: z
                    .record(z.string(), z.array(z.int()))
                    .meta({ description: 'The property key is the channel width' }),
                  band5_enabled: z.boolean(),
                  code: z.int(),
                  dfs_ok: z.boolean(),
                  key: z.string(),
                  name: z.string(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getApChannels',
      tags: ['Constants'],
    }),
    validator(
      'query',
      z.object({
        country_code: z
          .string()
          .regex(/^[a-zA-Z]{2}$/)
          .meta({ examples: ['US'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/const/ap_led_status',
    describeRoute({
      description: 'Get AP LED definition',
      operationId: 'getApLedDefinition',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      code: '02',
                      description:
                        'Has no link (Seen using power injectors, but not connected to a switch)',
                      key: 'NO_ETHERNET_LINK',
                      name: 'No ethernet link',
                    },
                  ],
                },
              },
              schema: resolver(
                z
                  .array(
                    z.object({
                      code: z.string(),
                      description: z.string(),
                      key: z.string(),
                      name: z.string(),
                    }),
                  )
                  .min(1)
                  .refine((val) => new Set(val).size === val.length),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getApLedDefinition',
      tags: ['Constants'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/const/applications',
    describeRoute({
      description: 'Get a list of applications that Juniper-Mist APs recognize',
      operationId: 'getApplications',
      responses: { '200': ConstApplicationsResponse },
      summary: 'getApplications',
      tags: ['Constants'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/const/call_events',
    describeRoute({
      description: 'Get Call Event Definitions',
      operationId: 'getCallEventsDefinitions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Example 1': {
                  value: [
                    {
                      description: 'Client joined the call',
                      display: 'Client joined the call',
                      example: {
                        app: 'zoom',
                        meeting_id: '87609329850',
                        org_id: '2818e386-8dec-2562-9ede-5b8a0fbbdc71',
                        site_id: '1916d52a-4a90-11e5-8b45-1258369c38a9',
                        timestamp: 1674777600,
                        type: 'CLIENTS_JOINED_CALL',
                        wcid: '82c70a73-e2e1-42f9-6da0-97db44b7b9ad',
                      },
                      key: 'CLIENT_JOINED_CALL',
                    },
                    {
                      description: 'Client got abruptly disconnected from the call',
                      display: 'Client disconnected abruptly from the call',
                      example: {
                        app: 'zoom',
                        meeting_id: '87609329850',
                        org_id: '2818e386-8dec-2562-9ede-5b8a0fbbdc71',
                        reason: 'Network connection error.',
                        site_id: '1916d52a-4a90-11e5-8b45-1258369c38a9',
                        timestamp: 1674777600,
                        type: 'CLIENT_DISCONNECTED_FROM_CALL',
                        wcid: '82c70a73-e2e1-42f9-6da0-97db44b7b9ad',
                      },
                      key: 'CLIENT_DISCONNECTED_FROM_CALL',
                    },
                    {
                      description: 'Client left the call',
                      display: 'Client left the call',
                      example: {
                        app: 'zoom',
                        meeting_id: '87609329850',
                        org_id: '2818e386-8dec-2562-9ede-5b8a0fbbdc71',
                        site_id: '1916d52a-4a90-11e5-8b45-1258369c38a9',
                        timestamp: 1674777600,
                        type: 'CLIENT_LEFT_CALL',
                        wcid: '82c70a73-e2e1-42f9-6da0-97db44b7b9ad',
                      },
                      key: 'CLIENT_LEFT_CALL',
                    },
                    {
                      description: 'Zoom/Teams CPU usage is high',
                      display: 'High CPU Observed',
                      example: {
                        app: 'zoom',
                        org_id: '2818e386-8dec-2562-9ede-5b8a0fbbdc71',
                        timestamp: 1674777600,
                        type: 'HIGH_CPU_OBSERVED',
                      },
                      key: 'HIGH_CPU_OBSERVED',
                    },
                  ],
                },
              },
              schema: resolver(
                z.array(
                  z.object({
                    description: z.string().exactOptional(),
                    display: z.string().exactOptional(),
                    example: z
                      .object({
                        app: z.string().exactOptional(),
                        meeting_id: z.string().exactOptional(),
                        org_id: z.string().exactOptional(),
                        site_id: z.string().exactOptional(),
                        timestamp: z.int().exactOptional(),
                        type: z.string().exactOptional(),
                        wcid: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    key: z.string().exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getCallEventsDefinitions',
      tags: ['Constants'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/const/client_events',
    describeRoute({
      description: 'Get List of available Client Events',
      operationId: 'getClientEventsDefinitions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': { value: [{ display: 'DHCP Success', key: 'CLIENT_IP_ASSIGNED' }] },
              },
              schema: resolver(
                z
                  .array(z.object({ display: z.string(), key: z.string() }))
                  .min(1)
                  .refine((val) => new Set(val).size === val.length),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getClientEventsDefinitions',
      tags: ['Constants'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/const/countries',
    describeRoute({
      description: 'Get List of available Country Codes',
      operationId: 'getCountryCodes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    { alpha2: 'US', certified: true, name: 'United States', numeric: 840 },
                    { alpha2: 'JP', certified: true, name: 'Japan', numeric: 392 },
                  ],
                },
              },
              schema: resolver(
                z
                  .array(
                    z.object({
                      alpha2: z.string(),
                      certified: z.boolean(),
                      name: z.string(),
                      numeric: z.number(),
                    }),
                  )
                  .min(1)
                  .refine((val) => new Set(val).size === val.length),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getCountryCodes',
      tags: ['Constants'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/const/default_gateway_config',
    describeRoute({
      description: 'Generate Default Gateway Config',
      operationId: 'getGetawayDefaultConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Example 1': {
                  value: {
                    dhcpd_config: { lan: { ip_end: '192.168.1.254', ip_start: '192.168.1.2' } },
                    ip_configs: { lan: { ip: '192.168.1.1', type: 'static' } },
                    networks: { lan: { name: 'lan', subnet: '192.168.1.0/24', vlan_id: 1 } },
                    path_preferences: { wan: { paths: [{ name: 'wan', type: 'wan' }] } },
                    port_config: {
                      'cl-1/0/0': {
                        ip_config: { type: 'dhcp' },
                        name: 'lte',
                        usage: 'wan',
                        wan_type: 'lte',
                      },
                      'ge-0/0/0,ge-0/0/7': {
                        ip_config: { type: 'dhcp' },
                        name: 'wan',
                        usage: 'wan',
                      },
                      'ge-0/0/1-6': { port_network: 'lan', usage: 'lan' },
                    },
                    service_policies: [
                      {
                        action: 'allow',
                        name: 'Internet',
                        path_preference: 'wan',
                        services: ['any'],
                        tenants: ['lan'],
                      },
                    ],
                  },
                },
              },
              schema: resolver(z.any()),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getGetawayDefaultConfig',
      tags: ['Constants'],
    }),
    validator(
      'query',
      z.object({ model: z.string().exactOptional(), ha: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/const/device_events',
    describeRoute({
      description: 'Get list of device events',
      operationId: 'getDeviceEventsDefinitions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      description: 'AP was assigned to a site',
                      display: 'AP Assigned',
                      example: {
                        ap: '5c5b35000001',
                        audit_id: 'e9a88814-fa81-5bdc-34b0-84e8735420e5',
                        org_id: '2818e386-8dec-2562-9ede-5b8a0fbbdc71',
                        site_id: '4ac1dcf4-9d8b-7211-65c4-057819f0862b',
                        timestamp: 1552408871,
                        type: 'AP_ASSIGNED',
                      },
                      key: 'AP_ASSIGNED',
                    },
                  ],
                },
              },
              schema: resolver(
                z
                  .array(
                    z.object({
                      description: z.string().min(1).exactOptional(),
                      display: z.string().min(1).exactOptional(),
                      example: z.object({}).exactOptional(),
                      key: z.string().min(1),
                    }),
                  )
                  .min(1)
                  .refine((val) => new Set(val).size === val.length),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getDeviceEventsDefinitions',
      tags: ['Constants'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/const/device_models',
    describeRoute({
      description: 'Get a list of AP device models for the Mist Site',
      operationId: 'getDeviceModels',
      responses: { '200': ConstDeviceModelsResponse },
      summary: 'getDeviceModels',
      tags: ['Constants'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/const/insight_metrics',
    describeRoute({
      description: 'Get Available Insight Metrics',
      operationId: 'getSiteAvailableInsightMetrics',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    bytes: {
                      description: 'aggregated bytes over time',
                      example: [185, 197, 250],
                      intervals: {
                        '10m': { interval: 600, max_age: 86400 },
                        '1h': { interval: 3600, max_age: 1209600 },
                      },
                      report_durations: {
                        '1d': { duration: 86400, interval: 3600 },
                        '1w': { duration: 604800, interval: 3600 },
                      },
                      report_scopes: ['site', 'org'],
                      scopes: ['site', 'ap', 'client'],
                      type: 'timeseries',
                      unit: 'byte',
                    },
                    num_clients: {
                      description: 'number of client over time',
                      example: [18, null, 15],
                      intervals: {
                        '10m': { interval: 600, max_age: 86400 },
                        '1h': { interval: 3600, max_age: 1209600 },
                      },
                      report_durations: {
                        '1d': { duration: 86400, interval: 3600 },
                        '1w': { duration: 604800, interval: 3600 },
                      },
                      report_scopes: ['site', 'org'],
                      scopes: ['site', 'ap', 'device'],
                      type: 'timeseries',
                      unit: '',
                    },
                  },
                },
              },
              schema: resolver(
                z
                  .record(
                    z.string(),
                    z.object({
                      description: z.string().exactOptional(),
                      example: z
                        .array(
                          z.union([
                            z.object({}).nullable(),
                            z.int().nullable(),
                            z.number().nullable(),
                            z.string().nullable(),
                          ]),
                        )
                        .exactOptional(),
                      intervals: z
                        .record(
                          z.string(),
                          z.object({
                            interval: z.number().exactOptional(),
                            max_age: z.number().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      report_intervals: z
                        .record(z.string(), z.object({ interval: z.number().exactOptional() }))
                        .exactOptional(),
                      report_scopes: z.array(z.string()).exactOptional(),
                      scopes: z.array(z.string()).exactOptional(),
                      type: z.string().exactOptional(),
                      unit: z.string().exactOptional(),
                    }),
                  )
                  .meta({ description: 'The property key is the metric name' }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteAvailableInsightMetrics',
      tags: ['Constants'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/const/languages',
    describeRoute({
      description: 'Get Languages',
      operationId: 'getSiteLanguages',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    { display: 'English (US)', display_native: 'English (US)', key: 'en-US' },
                    {
                      display: 'Chinese Traditional (Taiwan)',
                      display_native: '中文（台灣）',
                      key: 'zh-TW',
                    },
                  ],
                },
              },
              schema: resolver(
                z
                  .array(
                    z.object({ display: z.string(), display_native: z.string(), key: z.string() }),
                  )
                  .min(1)
                  .refine((val) => new Set(val).size === val.length),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteLanguages',
      tags: ['Constants'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/const/mxedge_events',
    describeRoute({
      description: 'Get List of available MX Edge Events',
      operationId: 'getMxEdgeEventsDefinitions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      description:
                        'Config change on ME was triggered as a result of change made by user',
                      display: 'ME Config changed by user',
                      example: {
                        audit_id: 'e9a88814-fa81-5bdc-34b0-84e8735420e5',
                        mxcluster_id: 'ed4665ed-c9ad-4835-8ca5-dda642765ad3',
                        mxedge_id: '387804a7-3474-85ce-15a2-f9a9684c9c90',
                        org_id: '2818e386-8dec-2562-9ede-5b8a0fbbdc71',
                        service: 'mxagent',
                        site_id: '4ac1dcf4-9d8b-7211-65c4-057819f0862b',
                        timestamp: 1552408871,
                        type: 'ME_CONFIG_CHANGED_BY_USER',
                      },
                      key: 'ME_CONFIG_CHANGED_BY_USER',
                    },
                  ],
                },
              },
              schema: resolver(
                z.array(
                  z.object({
                    description: z.string().exactOptional(),
                    display: z.string().exactOptional(),
                    example: z.object({}).exactOptional(),
                    key: z.string().exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getMxEdgeEventsDefinitions',
      tags: ['Constants'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/const/mxedge_models',
    describeRoute({
      description: 'get available Mx Edge models',
      operationId: 'getMxEdgeModels',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      custom_ports: true,
                      display: 'string',
                      model: 'string',
                      ports: {
                        '0': { display: 'string', speed: 0 },
                        '1': { display: 'string', speed: 0 },
                        '2': { display: 'string', speed: 0 },
                        '3': { display: 'string', speed: 0 },
                      },
                    },
                  ],
                },
              },
              schema: resolver(
                z.array(
                  z.object({
                    custom_ports: z.boolean().exactOptional(),
                    display: z.string().exactOptional(),
                    model: z.string().exactOptional(),
                    ports: z
                      .object({
                        '0': z
                          .object({
                            display: z.string().exactOptional(),
                            speed: z.int().exactOptional(),
                          })
                          .exactOptional(),
                        '1': z
                          .object({
                            display: z.string().exactOptional(),
                            speed: z.int().exactOptional(),
                          })
                          .exactOptional(),
                        '2': z
                          .object({
                            display: z.string().exactOptional(),
                            speed: z.int().exactOptional(),
                          })
                          .exactOptional(),
                        '3': z
                          .object({
                            display: z.string().exactOptional(),
                            speed: z.int().exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getMxEdgeModels',
      tags: ['Constants'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/const/system_events',
    describeRoute({
      deprecated: true,
      description: 'Get list of available system events',
      operationId: 'getSystemEventsDefinitions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [{ display: 'AP Reboot', group: 'ap_health', key: 'ap_reboot' }],
                },
              },
              schema: resolver(
                z
                  .array(z.object({ display: z.string(), group: z.string(), key: z.string() }))
                  .min(1)
                  .refine((val) => new Set(val).size === val.length),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSystemEventsDefinitions',
      tags: ['Constants'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/const/traffic_types',
    describeRoute({
      description: 'Get List of identified traffic',
      operationId: 'getTrafficTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    { dscp: 0, failover_policy: 'string', name: 'string', traffic_class: 'string' },
                  ],
                },
              },
              schema: resolver(
                z
                  .array(
                    z.object({
                      dscp: z.number(),
                      failover_policy: z.string().min(1),
                      name: z.string().min(1),
                      traffic_class: z.string().min(1),
                    }),
                  )
                  .min(1)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({ description: 'Get Traffic Types Constants' }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getTrafficTypes',
      tags: ['Constants'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/alarmtemplates',
    describeRoute({
      description: 'Get the list of alarm templates',
      operationId: 'getInstallerAlarmTemplates',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [{ id: '684dfc5c-fe77-2290-eb1d-ef3d677fe168', name: 'AlarmTemplate 1' }],
                },
              },
              schema: resolver(
                z
                  .array(z.object({ id: z.uuid(), name: z.string() }))
                  .min(1)
                  .refine((val) => new Set(val).size === val.length),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getInstallerAlarmTemplates',
      tags: ['Installer'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/deviceprofiles',
    describeRoute({
      description: 'Get Device Profiles',
      operationId: 'getInstallerDeviceProfiles_WIP_',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [{ id: '6f4bf402-45f9-2a56-6c8b-7f83d3bc98e9', name: 'DeviceProfile 1' }],
                },
              },
              schema: resolver(
                z
                  .array(z.object({ id: z.uuid(), name: z.string() }))
                  .min(1)
                  .refine((val) => new Set(val).size === val.length),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getInstallerDeviceProfiles_WIP_',
      tags: ['Installer'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/devices',
    describeRoute({
      description: 'Get recently claimed devices',
      operationId: 'getInstallerListOfRenctlyClaimedDevices',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      connected: true,
                      mac: '5c5b35000018',
                      model: 'AP41',
                      serial: 'FXLH2015150025',
                    },
                    {
                      connected: false,
                      deviceprofile_name: 'SJ1',
                      name: 'hallway',
                      site_name: 'SJ1',
                    },
                    {
                      connected: true,
                      height: 2.7,
                      map_id: '845a23bf-bed9-e43c-4c86-6fa474be7ae5',
                      orientation: 90,
                      x: 150,
                      y: 300,
                    },
                  ],
                },
              },
              schema: resolver(
                z
                  .array(
                    z.object({
                      connected: z.boolean(),
                      height: z.number().exactOptional(),
                      map_id: z.uuid().exactOptional(),
                      orientation: z.number().exactOptional(),
                      x: z.number().exactOptional(),
                      y: z.number().exactOptional(),
                    }),
                  )
                  .min(1)
                  .refine((val) => new Set(val).size === val.length),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getInstallerListOfRenctlyClaimedDevices',
      tags: ['Installer'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/devices',
    describeRoute({
      description: 'This mirrors `POST /api/v1/orgs/{org_id}/inventory` (see Inventory API)',
      operationId: 'claimInstallerDevices',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    added: ['6JG8E-PTFV2-A9Z2N'],
                    duplicated: ['DVH4V-SNMSZ-PDXBR'],
                    error: ['PO1025335ohoh'],
                    inventory_added: [
                      {
                        mac: '5c5b35000018',
                        magic: '6JG8EPTFV2A9Z2N',
                        model: 'AP41',
                        serial: 'FXLH2015150025',
                        type: 'ap',
                      },
                    ],
                    inventory_duplicated: [
                      {
                        mac: '5c5b35000012',
                        magic: 'DVH4VSNMSZPDXBR',
                        model: 'AP41',
                        serial: 'FXLH2015150027',
                        type: 'ap',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                z.object({
                  added: z.array(z.string()),
                  duplicated: z.array(z.string()),
                  error: z.array(z.string()),
                  inventory_added: z
                    .array(
                      z.object({
                        mac: z.string(),
                        magic: z.string(),
                        model: z.string(),
                        serial: z.string(),
                        type: z.string(),
                      }),
                    )
                    .min(1)
                    .refine((val) => new Set(val).size === val.length),
                  inventory_duplicated: z
                    .array(
                      z.object({
                        mac: z.string(),
                        magic: z.string(),
                        model: z.string(),
                        serial: z.string(),
                        type: z.string(),
                      }),
                    )
                    .min(1)
                    .refine((val) => new Set(val).size === val.length),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request if none of the entries are valid' },
      },
      summary: 'claimInstallerDevices',
      tags: ['Installer'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', ModelArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac',
    describeRoute({
      description:
        'Provision or Replace a device \n\nIf replacing_mac is in the request payload, other attributes are ignored, we attempt to replace existing device (with mac replacing_mac) with the inventory device being configured. The replacement device must be in the inventory but not assigned, and the replacing_mac device must be assigned to a site, and satisfy grace period requirements. The Device replaced will become unassigned.',
      operationId: 'provisionInstallerDevices',
      responses: {
        '200': OKResponse,
        '400': {
          content: {
            'application/json': {
              examples: {
                'invalid mac given for replacing_mac': {
                  value: { detail: 'invalid replacing_mac' },
                },
                'inventory device is already assigned': {
                  value: { detail: 'device already assigned' },
                },
                outsite_of_grace_period: { value: { detail: 'outside of grace period' } },
                'replacing_mac device is not assigned to a site': {
                  value: { detail: 'replacing_mac device is unassigned' },
                },
                'replacing_mac device last modified outside of grace period': {
                  value: { detail: 'replacing_mac device outside of grace period' },
                },
              },
              schema: resolver(z.object({ detail: z.string() })),
            },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                'replacing_mac device is not in org inventory': {
                  value: { detail: 'replacing_mac inventory not found' },
                },
                'replacing_mac device not found': {
                  value: { detail: 'replacing_mac device not found' },
                },
              },
              schema: resolver(z.object({ detail: z.string().exactOptional() })),
            },
          },
          description: 'Not Found',
        },
      },
      summary: 'provisionInstallerDevices',
      tags: ['Installer'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    validator('json', InstallerDevicesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac',
    describeRoute({
      description: 'Unassign recently claimed devices',
      operationId: 'unassignInstallerRecentlyClaimedDevice',
      responses: { '200': OKResponse },
      summary: 'unassignInstallerRecentlyClaimedDevice',
      tags: ['Installer'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac/locate',
    describeRoute({
      description:
        'Locate a Device by blinking it’s LED, it’s a persisted state that has to be stopped by calling Stop Locating API',
      operationId: 'startInstallerLocateDevice',
      responses: { '200': OKResponse },
      summary: 'startInstallerLocateDevice',
      tags: ['Installer'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    validator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac/unlocate',
    describeRoute({
      description: 'Stop it',
      operationId: 'stopInstallerLocateDevice',
      responses: { '200': OKResponse },
      summary: 'stopInstallerLocateDevice',
      tags: ['Installer'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac/:image_name',
    describeRoute({
      description: 'Add image',
      operationId: 'addInstallerDeviceImage',
      responses: { '200': OKResponse },
      summary: 'addInstallerDeviceImage',
      tags: ['Installer'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        image_name: z.string(),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    validator('form', ImageUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac/:image_name',
    describeRoute({
      description: 'delete image',
      operationId: 'deleteInstallerDeviceImage',
      responses: { '200': OKResponse },
      summary: 'deleteInstallerDeviceImage',
      tags: ['Installer'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        image_name: z.string(),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/rftemplates',
    describeRoute({
      description: 'Get RF Template',
      operationId: 'getInstallerRfTemplatesNames',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [{ id: 'bb8a9017-1e36-5d6c-6f2b-551abe8a76a2', name: 'RFTemplate 1' }],
                },
              },
              schema: resolver(
                z
                  .array(z.object({ id: z.uuid(), name: z.string() }))
                  .min(1)
                  .refine((val) => new Set(val).size === val.length),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getInstallerRfTemplatesNames',
      tags: ['Installer'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/secpolicies',
    describeRoute({
      description: 'Get Secuity Policies',
      operationId: 'getInstallerSecPolicies',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [{ id: '3bcd0beb-5d0a-4cbd-92c1-14aea91e98ef', name: 'SecuPolicy 1' }],
                },
              },
              schema: resolver(
                z
                  .array(z.object({ id: z.uuid(), name: z.string() }))
                  .min(1)
                  .refine((val) => new Set(val).size === val.length),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getInstallerSecPolicies',
      tags: ['Installer'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/sitegroups',
    describeRoute({
      description: 'Get Site Groups',
      operationId: 'getInstallerSiteGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [{ id: '581328b6-e382-f54e-c9dc-999983183a34', name: 'SiteGroup 1' }],
                },
              },
              schema: resolver(
                z
                  .array(z.object({ id: z.uuid(), name: z.string() }))
                  .min(1)
                  .refine((val) => new Set(val).size === val.length),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getInstallerSiteGroups',
      tags: ['Installer'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/sites',
    describeRoute({
      description: 'Get Sites',
      operationId: 'getInstallerSites',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      address: '1601 S. Deanza Blvd., Cupertino, CA, 95014',
                      country_code: 'US',
                      id: '4ac1dcf4-9d8b-7211-65c4-057819f0862b',
                      latlng: { lat: 37.295833, lng: -122.032946 },
                      name: 'Mist Office',
                      timezone: 'America/Los_Angeles',
                    },
                  ],
                },
              },
              schema: resolver(
                z
                  .array(
                    z.object({
                      address: z.string(),
                      country_code: z.string(),
                      id: z.uuid(),
                      latlng: z.object({ lat: z.number(), lng: z.number() }),
                      name: z.string(),
                      timezone: z.string(),
                    }),
                  )
                  .min(1)
                  .refine((val) => new Set(val).size === val.length),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getInstallerSites',
      tags: ['Installer'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/installer/orgs/:org_id/sites/:site_name',
    describeRoute({
      description:
        'Often the Installers are asked to assign Devices to Sites. The Sites can either be pre-created or created/modified by the Installer. If this is an update, the same grace period also applies.',
      operationId: 'createOrUpdateInstallerSites',
      responses: { '200': OKResponse },
      summary: 'createOrUpdateInstallerSites',
      tags: ['Installer'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: z.string(),
      }),
    ),
    validator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps',
    describeRoute({
      description: 'Get Maps',
      operationId: 'getInstallerMaps',
      responses: { '200': MapsArrayResponse },
      summary: 'getInstallerMaps',
      tags: ['Installer'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps/import',
    describeRoute({
      description:
        'Import data from files is a multipart POST which has an file, an optional json, and an optional csv, to create floorplan, assign & place ap if name or mac matches',
      operationId: 'importInstallerMap',
      responses: { '200': MapImportResponse },
      summary: 'importInstallerMap',
      tags: ['Installer'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: z.string(),
      }),
    ),
    validator(
      'form',
      z.object({
        csv: z.file().exactOptional(),
        file: z.file().exactOptional(),
        json: z
          .object({
            import_all_floorplans: z.stringbool().default(false).exactOptional(),
            import_height: z.stringbool().default(false).exactOptional(),
            import_orientation: z.stringbool().default(false).exactOptional(),
            vendor_name: z.enum(['ibwave', 'ekahau']),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps/:map_id',
    describeRoute({
      description: 'Update map',
      operationId: 'updateInstallerMap',
      responses: { '200': MapResponse },
      summary: 'updateInstallerMap',
      tags: ['Installer'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: z.string(),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', MapSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps/:map_id',
    describeRoute({
      description: 'Create a MAP',
      operationId: 'createInstallerMap',
      responses: { '200': MapResponse },
      summary: 'createInstallerMap',
      tags: ['Installer'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: z.string(),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', MapSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps/:map_id',
    describeRoute({
      description: 'Delete Map',
      operationId: 'deleteInstallerMap',
      responses: { '200': OKResponse },
      summary: 'deleteInstallerMap',
      tags: ['Installer'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: z.string(),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/sites/:site_name/optimize',
    describeRoute({
      description:
        'After installation is considered complete (APs are placed on maps, all powered up), you can trigger an optimize operation where RRM will kick in (and maybe other things in the future) before it’s automatically scheduled.',
      operationId: 'optimizeInstallerRrm',
      responses: { '200': OKResponse },
      summary: 'optimizeInstallerRrm',
      tags: ['Installer'],
    }),
    validator('param', z.object({ site_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invite/verify/:token',
    describeRoute({
      description:
        '**Note**: another call to ```GET /api/v1/self``` is required to see the new set of privileges',
      operationId: 'verifyAdminInvite',
      responses: {
        '200': OKResponse,
        '404': {
          content: {
            'application/json': {
              examples: {
                'invalid secret': { value: { detail: 'invalid secret' } },
                'invite created by self': { value: { detail: 'invite created by self' } },
              },
              schema: resolver(z.object({ detail: z.string().exactOptional() })),
            },
          },
          description: 'Not Found',
        },
      },
      summary: 'verifyAdminInvite',
      tags: ['Admin'],
    }),
    validator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/login',
    describeRoute({
      description: 'Log in with email/password',
      operationId: 'login',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '2FA Required': {
                  value: {
                    email: 'test@mistsys.com',
                    two_factor_passed: false,
                    two_factor_required: true,
                  },
                },
                OK: { value: {} },
              },
              schema: resolver(
                z.object({
                  email: z.string().exactOptional(),
                  two_factor_passed: z.boolean().exactOptional(),
                  two_factor_required: z.boolean().exactOptional(),
                }),
              ),
            },
          },
          description: 'Login Success',
          headers: {
            'Set-Cookie': {
              description: 'Session Cookie if login/password authentication is successful',
              schema: {
                example:
                  'csrftoken=vwvBuq9qkqaKh7lu8tNc0gkvBfEaLAmx; expires=Tue, 15-Mar-2016 19:47:20 GMT; Max-Age=31449600; Path=/',
                type: 'string',
              },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    detail: 'sso admin login needs to be initiated by IdP',
                    forward_url: 'https://my.sso/idp_sso_url',
                  },
                },
              },
              schema: resolver(
                z.xor([z.object({ detail: z.string(), forward_url: z.string().exactOptional() })]),
              ),
            },
          },
          description: 'Login Failed',
        },
      },
      summary: 'login',
      tags: ['Login'],
    }),
    validator(
      'json',
      z.object({ email: z.string(), password: z.string(), two_factor: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/login/lookup',
    describeRoute({
      description: 'Login Lookup',
      operationId: 'lookup',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'SSO user exists': { value: { sso_url: 'https://my.sso/idp_sso_url' } },
                'local user exists': { value: {} },
              },
              schema: resolver(z.object({ sso_url: z.string().exactOptional() })),
            },
          },
          description: 'account exists',
        },
        '404': { description: 'user does not exist' },
      },
      summary: 'lookup',
      tags: ['Login'],
    }),
    validator('json', ModelObjectEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/login/oauth/:provider',
    describeRoute({
      description: 'Obtain Authorization URL for Login',
      operationId: 'getOAuth2AuthorizationUrlForLogin',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    authorization_url: 'https://accounts.google.com/o/oauth2/v2/auth?.....',
                    client_id: '173131512-mpbnju32.apps.googleusercontent.com',
                  },
                },
              },
              schema: resolver(z.object({ authorization_url: z.string(), client_id: z.string() })),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getOAuth2AuthorizationUrlForLogin',
      tags: ['Login With OAuth2'],
    }),
    validator('param', z.object({ provider: z.string() })),
    validator(
      'query',
      z.object({
        forward: z
          .string()
          .meta({ examples: ['http://manage.mist.com/oauth/callback.html'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/login/oauth/:provider',
    describeRoute({
      description: 'Login via OAuth2',
      operationId: 'loginOAuth2',
      responses: { '200': OKResponse },
      summary: 'loginOAuth2',
      tags: ['Login With OAuth2'],
    }),
    validator('param', z.object({ provider: z.string() })),
    validator('json', z.object({ code: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/login/oauth/:provider',
    describeRoute({
      description: 'Unlink OAuth2 Provider',
      operationId: 'unlinkOAuth2Provider',
      responses: { '200': OKResponse },
      summary: 'unlinkOAuth2Provider',
      tags: ['Login With OAuth2'],
    }),
    validator('param', z.object({ provider: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/login/two_factor',
    describeRoute({
      description: 'Send 2FA Code',
      operationId: 'twoFactor',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: 'two_factor code is correct',
          headers: {},
        },
        '401': { description: 'two_factor code is incorrect or the user hasn’t login yet' },
        '404': { description: 'the user doesn’t have 2FA enabled' },
      },
      summary: 'twoFactor',
      tags: ['Login With OAuth2'],
    }),
    validator('json', z.object({ two_factor: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/logout',
    describeRoute({
      description: 'Logout',
      operationId: 'logout',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': { value: { forward_url: 'https://my.sso/custom_logout_url' } },
              },
              schema: resolver(
                z.object({
                  forward_url: z
                    .string()
                    .meta({ description: 'if configured in SSO as custom_logout_url' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'logout',
      tags: ['Login'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/mobile/verify/:secret',
    describeRoute({
      description: 'Verify secret',
      operationId: 'activateSdkInvite',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    name: "Macy's",
                    org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                    secret: 'device-specific-secret',
                  },
                },
              },
              schema: resolver(
                z.object({ name: z.string(), org_id: z.uuid(), secret: z.string() }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'activateSdkInvite',
      tags: ['Mobile'],
    }),
    validator('param', z.object({ secret: z.string() })),
    validator('json', ModelObjectDeviceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps',
    describeRoute({
      description: 'Create MSP account',
      operationId: 'createMsp',
      responses: { '200': MspResponse },
      summary: 'createMsp',
      tags: ['Msps'],
    }),
    validator('json', MspSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id',
    describeRoute({
      description: 'Get MSP Detail',
      operationId: 'getMspDetails',
      responses: { '200': MspResponse },
      summary: 'getMspDetails',
      tags: ['Msps Admins'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id',
    describeRoute({
      description: 'Update MSP',
      operationId: 'updateMsp',
      responses: { '200': MspResponse },
      summary: 'updateMsp',
      tags: ['Msps'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', MspSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id',
    describeRoute({
      description:
        'Deleting MSP removes the MSP and OrgGroup under the MSP as well as all privileges associated with them. It does not remove any Org or Admins',
      operationId: 'deleteMsp',
      responses: { '200': OKResponse },
      summary: 'deleteMsp',
      tags: ['Msps'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/admins',
    describeRoute({
      description: 'Get MSP Admins',
      operationId: 'getMspAdmins',
      responses: { '200': AdminsArrayResponse },
      summary: 'getMspAdmins',
      tags: ['Msps Admins'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/admins/:admin_id',
    describeRoute({
      description: 'Get MSP Admins',
      operationId: 'getMspAdmin',
      responses: { '200': AdminResponse },
      summary: 'getMspAdmin',
      tags: ['Msps Admins'],
    }),
    validator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/admins/:admin_id',
    describeRoute({
      description: 'Update MSP Admin',
      operationId: 'updateMspAdmin',
      responses: { '200': AdminResponse },
      summary: 'updateMspAdmin',
      tags: ['Msps Admins'],
    }),
    validator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/admins/:admin_id',
    describeRoute({
      description:
        'This removes all privileges this admin has against the MSP. This goes deep all the way to the sites',
      operationId: 'revokeMspAdmin',
      responses: { '200': OKResponse },
      summary: 'revokeMspAdmin',
      tags: ['Msps Admins'],
    }),
    validator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/claim',
    describeRoute({
      description: 'Claim an Order by Activation Code',
      operationId: 'claimMspLicence',
      responses: {
        '200': ClaimLicenseResponse,
        '400': { description: 'Response when the key is invalid (or already used)' },
      },
      summary: 'claimMspLicence',
      tags: ['Msps Licenses'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z
        .object({ code: z.string().min(1).meta({ description: 'activation code' }) })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/insights/:metric',
    describeRoute({
      description: 'Get MSP SLEs (all/worst Orgs ...)',
      operationId: 'getMspSle',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'orgs-sle': {
                  value: {
                    end: 1643706000,
                    interval: 3600,
                    limit: 100,
                    results: [
                      {
                        'ap-availability': 0.9919400860511628,
                        'ap-health': 0.967607512909879,
                        capacity: 0.7484652273070254,
                        coverage: 0.91217567374857,
                        num_aps: 13,
                        num_clients: 12,
                        org_id: '978c48e6-6ef6-11e6-8bbf-02e208b2d34f',
                        roaming: 0.991735537682683,
                        'roaming-exp': 0.991735537682683,
                        'successful-connect': 0.46052632135780236,
                        throughput: 0.6775702123846302,
                        'time-to-connect': 0.9349112447196916,
                      },
                      {
                        'ap-availability': 0.9990384613092129,
                        'ap-health': 0.48201754375507955,
                        capacity: 0.9702673450306101,
                        coverage: 0.8335392334930375,
                        num_aps: 1,
                        num_clients: 6,
                        org_id: '49ff76e0-a283-4e7d-b38d-041f1e9aff3c',
                        roaming: 1,
                        'roaming-exp': 1,
                        'successful-connect': 1,
                        throughput: 0,
                        'time-to-connect': 1,
                      },
                      {
                        'ap-availability': 1,
                        'ap-health': 0.982456140612301,
                        capacity: 1,
                        coverage: 0.9276041182442488,
                        num_aps: 2,
                        num_clients: 3,
                        org_id: '9b9b48f1-15a4-459e-86cc-9cbec9005983',
                        roaming: 1,
                        'roaming-exp': 1,
                        'successful-connect': 1,
                        throughput: 1,
                        'time-to-connect': 0.8125,
                      },
                      {
                        'ap-availability': 0.9981132070973234,
                        'ap-health': 0.9991228068084047,
                        capacity: 1,
                        coverage: 1,
                        num_aps: 1,
                        num_clients: 0,
                        org_id: 'eb0e1671-7a6b-472b-94c3-c187dafe5274',
                        roaming: 1,
                        'roaming-exp': 1,
                        'successful-connect': 1,
                        throughput: 0,
                        'time-to-connect': 0.5,
                      },
                    ],
                    start: 1643670000,
                  },
                },
              },
              schema: resolver(
                z
                  .object({
                    end: z.number(),
                    interval: z.number(),
                    limit: z.number(),
                    results: z
                      .array(z.record(z.string(), z.any()))
                      .refine((val) => new Set(val).size === val.length),
                    start: z.number(),
                  })
                  .meta({ description: '' }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getMspSle',
      tags: ['Msps SLEs'],
    }),
    validator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        metric: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        sle: z.string().exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        interval: z
          .string()
          .meta({ examples: ['10m'] })
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/inventory/:device_mac',
    describeRoute({
      description: 'Get Inventoy By device MAC address',
      operationId: 'getMspInventoryByMac',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    mac: '5c5b35000018',
                    model: 'AP200',
                    org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                    serial: 'FXLH2015150025',
                    site_id: '4ac1dcf4-9d8b-7211-65c4-057819f0862b',
                    type: 'ap',
                  },
                },
              },
              schema: resolver(
                z.object({
                  for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
                  mac: z.string().meta({ readOnly: true }),
                  model: z.string().meta({ readOnly: true }),
                  org_id: z.uuid().meta({ readOnly: true }),
                  serial: z.string().meta({ readOnly: true }),
                  site_id: z.uuid().meta({ readOnly: true }),
                  type: z.string().meta({ readOnly: true }),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getMspInventoryByMac',
      tags: ['Msps Inventory'],
    }),
    validator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/invites',
    describeRoute({
      description:
        'Invite MSP Admin\n\n**Note**: An email will also be sent to the user with a link to https://manage.mist.com/verify/invite?token=:token',
      operationId: 'inviteMspAdmin',
      responses: { '200': AdminResponse },
      summary: 'inviteMspAdmin',
      tags: ['Msps Invites'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/invites/:invite_id',
    describeRoute({
      description: 'Update MSP admin invite',
      operationId: 'updateMspAdminInvite',
      responses: { '200': AdminResponse },
      summary: 'updateMspAdminInvite',
      tags: ['Msps Invites'],
    }),
    validator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        invite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/invites/:invite_id',
    describeRoute({
      description: 'Delete admin invite',
      operationId: 'uninviteMspAdmin',
      responses: { '200': OKResponse },
      summary: 'uninviteMspAdmin',
      tags: ['Msps Invites'],
    }),
    validator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        invite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/licenses',
    describeRoute({
      description: 'Get Msp Licenses',
      operationId: 'getMspLicenses',
      responses: { '200': LicenceResponse },
      summary: 'getMspLicenses',
      tags: ['Msps Licenses'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/licenses',
    describeRoute({
      description: 'Move or Delete MSP Licenses',
      operationId: 'moveOrDeleteMspLicenseToAnotherOrg',
      responses: { '200': OKResponse },
      summary: 'moveOrDeleteMspLicenseToAnotherOrg',
      tags: ['Msps Licenses'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z.object({
        dst_org_id: z
          .string()
          .min(1)
          .meta({ description: 'required if `op`==`amend`, destination org id' })
          .exactOptional(),
        notes: z.string().meta({ description: 'required if `op`== `annotate`' }).exactOptional(),
        op: z.enum(['amend', 'unamend', 'delete', 'annotate']),
        quantity: z.number().meta({ description: 'required if `op`==`amend`' }).exactOptional(),
        subscription_id: z
          .string()
          .min(1)
          .meta({ description: 'required if `op`==`unamend` or `op`== `annotate`' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/logo',
    describeRoute({
      description: 'Upload Logo (only for advanced msp tier)',
      operationId: 'postMspLogo',
      responses: { '200': OKResponse },
      summary: 'postMspLogo',
      tags: ['Msps Logo'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', z.object({ logo_url: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/logo',
    describeRoute({
      description: 'Delete MSP Logo',
      operationId: 'deleteMspLogo',
      responses: { '200': OKResponse },
      summary: 'deleteMspLogo',
      tags: ['Msps Logo'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/logs',
    describeRoute({
      description: 'Get a list of change logs for the current MSP',
      operationId: 'getMspLogs',
      responses: { '200': LogsSearchResponse },
      summary: 'getMspLogs',
      tags: ['Msps Logs'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        org_id: z.string().exactOptional(),
        admin_name: z.string().exactOptional(),
        message: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/logs/count',
    describeRoute({
      description: 'Count by Distinct Attributes of Audit Logs',
      operationId: 'countMspLogs',
      responses: { '200': CountResponse },
      summary: 'countMspLogs',
      tags: ['Msps Logs'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z
          .enum(['admin_id', 'admin_name', 'message', 'org_id'])
          .default('admin_name')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/orggroups',
    describeRoute({
      description: 'Get MSP Org Groups',
      operationId: 'getMspOrgGroups',
      responses: { '200': OrggroupsArrayResponse },
      summary: 'getMspOrgGroups',
      tags: ['Msps Org Groups'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/orggroups',
    describeRoute({
      description: 'Create MSP Org Group',
      operationId: 'createMspOrgGroup',
      responses: { '200': OrggroupResponse },
      summary: 'createMspOrgGroup',
      tags: ['Msps Org Groups'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', OrggroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/orggroups/:orggroup_id',
    describeRoute({
      description: 'Get MSP Org Group Details',
      operationId: 'getMspOrgGroup',
      responses: { '200': OrggroupResponse },
      summary: 'getMspOrgGroup',
      tags: ['Msps Org Groups'],
    }),
    validator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        orggroup_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/orggroups/:orggroup_id',
    describeRoute({
      description: 'Update MSP Org Group',
      operationId: 'updateMspOrgGroup',
      responses: { '200': OrggroupResponse },
      summary: 'updateMspOrgGroup',
      tags: ['Msps Org Groups'],
    }),
    validator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        orggroup_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', OrggroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/orggroups/:orggroup_id',
    describeRoute({
      description: 'Delete MSP Org Group',
      operationId: 'deleteMspOrgGroup',
      responses: { '200': OKResponse },
      summary: 'deleteMspOrgGroup',
      tags: ['Msps Org Groups'],
    }),
    validator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        orggroup_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/orgs',
    describeRoute({
      description: 'Get MSP Orgs',
      operationId: 'getMspOrgs',
      responses: { '200': OrgsArrayResponse },
      summary: 'getMspOrgs',
      tags: ['Msps Orgs'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/orgs',
    describeRoute({
      description: 'Assign or Unassign Orgs to an MSP account',
      operationId: 'manageMspOrgs',
      responses: { '200': OKResponse },
      summary: 'manageMspOrgs',
      tags: ['Msps Orgs'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z.object({
        op: z.enum(['assign', 'unassign']),
        org_ids: z.array(z.string()).meta({ description: 'list of org_id' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/orgs',
    describeRoute({
      description: 'Create an Org under MSP',
      operationId: 'createMspOrg',
      responses: { '200': OrgResponse },
      summary: 'createMspOrg',
      tags: ['Msps Orgs'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', OrgSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/orgs/search',
    describeRoute({
      description: 'Search Org in MSP',
      operationId: 'searchMspOrgs',
      responses: { '200': OrgsSearchResponse },
      summary: 'searchMspOrgs',
      tags: ['Msps Orgs'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        name: z.string().default('').exactOptional(),
        org_id: z.uuid().exactOptional(),
        sub_insufficient: z.stringbool().exactOptional(),
        trial_enabled: z.stringbool().exactOptional(),
        usage_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/orgs/:org_id',
    describeRoute({
      description: 'Get MSP Org Details',
      operationId: 'getMspOrg',
      responses: { '200': OrgResponse },
      summary: 'getMspOrg',
      tags: ['Msps Orgs'],
    }),
    validator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/search',
    describeRoute({
      description: 'Search in MSP Orgs',
      operationId: 'searchMspOrgGroup',
      responses: { '200': OrggroupsSearchResponse },
      summary: 'searchMspOrgGroup',
      tags: ['Msps Search'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        type: z.literal('orgs'),
        q: z
          .string()
          .default('')
          .meta({ examples: ['search'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/ssoroles',
    describeRoute({
      description: 'Get MSP SSO Roles',
      operationId: 'getMspSsoRoles',
      responses: { '200': SsorolesArrayResponse },
      summary: 'getMspSsoRoles',
      tags: ['Msps SSO Roles'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/ssoroles',
    describeRoute({
      description: 'Create MSP Role',
      operationId: 'createMspSsoRole',
      responses: { '200': SsoroleResponse },
      summary: 'createMspSsoRole',
      tags: ['Msps SSO Roles'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', SsoroleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/ssoroles/:ssorole_id',
    describeRoute({
      description: 'Update SSO Role',
      operationId: 'updateMspSsoRole',
      responses: { '200': SsoroleResponse },
      summary: 'updateMspSsoRole',
      tags: ['Msps SSO Roles'],
    }),
    validator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ssorole_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', SsoroleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/ssoroles/:ssorole_id',
    describeRoute({
      description: 'Delete MSP SSO Roles',
      operationId: 'deleteMspSsoRole',
      responses: { '200': OKResponse },
      summary: 'deleteMspSsoRole',
      tags: ['Msps SSO Roles'],
    }),
    validator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ssorole_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/ssos',
    describeRoute({
      description: 'Get MSP SSO Config',
      operationId: 'getMspSso',
      responses: { '200': SsosArrayResponse },
      summary: 'getMspSso',
      tags: ['Msps SSO'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/ssos',
    describeRoute({
      description: 'Create MSP SSO profile',
      operationId: 'createMspSso',
      responses: { '200': SsoResponse },
      summary: 'createMspSso',
      tags: ['Msps SSO'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', SsoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/ssos/:sso_id',
    describeRoute({
      description: 'Update MSP SSO config',
      operationId: 'updateMspSso',
      responses: { '200': SsoResponse },
      summary: 'updateMspSso',
      tags: ['Msps SSO'],
    }),
    validator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', SsoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/ssos/:sso_id',
    describeRoute({
      description: 'Delete MSP SSO Config',
      operationId: 'deleteMspSso',
      responses: { '200': OKResponse },
      summary: 'deleteMspSso',
      tags: ['Msps SSO'],
    }),
    validator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/ssos/:sso_id/failures',
    describeRoute({
      description: 'Get MSP SSO Latest Failures',
      operationId: 'getMspSsoLatestFailures',
      responses: { '200': SsoLatestFailuresResponse },
      summary: 'getMspSsoLatestFailures',
      tags: ['Msps SSO'],
    }),
    validator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/ssos/:sso_id/metadata',
    describeRoute({
      description: 'Get MSP SSO SAML Metadata',
      operationId: 'getMspSsoSamlMetadata',
      responses: { '200': SsoSamlMetadataResponse },
      summary: 'getMspSsoSamlMetadata',
      tags: ['Msps SSO'],
    }),
    validator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/ssos/:sso_id/metadata.xml',
    describeRoute({
      description:
        'Download MSP SSO SAML Metadata\n\nExample of metadata.xml:\n```xml\n<?xml version="1.0" encoding="UTF-8"?><md:EntityDescriptor xmlns:md="urn:oasis:names:tc:SAML:2.0:metadata" entityID="https://api.mist.com/api/v1/saml/5hdF5g/login" validUntil="2027-10-12T21:59:01Z" xmlns:ds="http://www.w3.org/2000/09/xmldsig#">\n    <md:SPSSODescriptor AuthnRequestsSigned="false" WantAssertionsSigned="true" protocolSupportEnumeration="urn:oasis:names:tc:SAML:2.0:protocol">\n        <md:SingleLogoutService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://api.mist.com/api/v1/saml/5hdF5g/logout" />\n        <md:NameIDFormat>urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified</md:NameIDFormat>\n        <md:AssertionConsumerService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://api.mist.com/api/v1/saml/5hdF5g/login" index="0" isDefault="true"/>\n        <md:AttributeConsumingService index="0">\n            <md:ServiceName xml:lang="en-US">Mist</md:ServiceName>\n            <md:RequestedAttribute Name="Role" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:basic" isRequired="true"/>\n            <md:RequestedAttribute Name="FirstName" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:basic" isRequired="false"/>\n            <md:RequestedAttribute Name="LastName" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:basic" isRequired="false"/>\n        </md:AttributeConsumingService>\n    </md:SPSSODescriptor>\n</md:EntityDescriptor>\n```',
      operationId: 'downloadMspSsoSamlMetadata',
      responses: { '200': FileResponse },
      summary: 'downloadMspSsoSamlMetadata',
      tags: ['Msps SSO'],
    }),
    validator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/stats/licenses',
    describeRoute({
      description: 'Get MSP Licences',
      operationId: 'getMspOrgLicenses',
      responses: { '200': LicenceResponse },
      summary: 'getMspOrgLicenses',
      tags: ['Msps Stats'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/stats/orgs',
    describeRoute({
      description: 'Get MSP Orgs Stats',
      operationId: 'getMspOrgStats',
      responses: { '200': OrgsArrayStatsResponse },
      summary: 'getMspOrgStats',
      tags: ['Msps Stats'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/tickets',
    describeRoute({
      description: 'Get Tickets of a MSP',
      operationId: 'getMspTickets',
      responses: { '200': TicketsArrayResponse },
      summary: 'getMspTickets',
      tags: ['Msps Tickets'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/tickets/count',
    describeRoute({
      description: 'Count tickets',
      operationId: 'countMspTickets',
      responses: { '200': CountResponse },
      summary: 'countMspTickets',
      tags: ['Msps Tickets'],
    }),
    validator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z.enum(['status', 'type', 'org_id']).default('status').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs',
    describeRoute({
      description:
        'Org admin can invite people to manage the org. Furthermore, he can dictate the level of security those accounts are. The check is enforced when the invited admin tries to “accept” the invitation and every time the admin tries to login',
      operationId: 'createOrg',
      responses: { '200': OrgResponse },
      summary: 'createOrg',
      tags: ['Orgs'],
    }),
    validator('json', OrgSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id',
    describeRoute({
      description: 'Get Organization information',
      operationId: 'getOrgInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    alarmtemplate_id: null,
                    allow_mist: true,
                    created_time: 1652905706,
                    id: '2818e386-8dec-2562-9ede-5b8a0fbbdc71',
                    modified_time: 1652905706,
                    msp_id: 'b9d42c2e-88ee-41f8-b798-f009ce7fe909',
                    msp_logo_url: 'https://.../logo/b9d42c2e-88ee-41f8-b798-f009ce7fe909.jpeg',
                    msp_name: 'MSP',
                    name: 'Org',
                    session_expiry: 1440,
                  },
                },
              },
              schema: resolver(OrgInfoSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getOrg',
      tags: ['Orgs'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id',
    describeRoute({
      description: 'Update Org',
      operationId: 'updateOrg',
      responses: { '200': OrgResponse },
      summary: 'updateOrg',
      tags: ['Orgs'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', OrgSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id',
    describeRoute({
      description: 'Delete Org',
      operationId: 'deleteOrg',
      responses: { '200': OKResponse },
      summary: 'deleteOrg',
      tags: ['Orgs'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/128routers/register_cmd',
    describeRoute({
      description: '128T devices can be managed/adopted by Mist.',
      operationId: 'getOrg128TRegistrationCommands',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    conductor_cmd:
                      'register mist eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJvcmdfaWQiOiIyODE4ZTM4Ni04ZGVjLTI1NjItOWVkZS01YjhhMGZiYmRjNzEiLCJzdmMiOiIxMjhyb3V0ZXIiLCJwcm92aWRlciI6ImF3cyIsImVudiI6ImxvY2FsIiwiZXB0ZXJtX3VybCI6IndzczovL2xvY2FsL3dzIiwiaWF0IjoxNjEzODQ3NDg0LCJleHAiOjE2NDUzODM0ODR9.YnhgThKYAj1uaooi6j-zY8dMipp5YqJxnn79B9TB5XQ',
                    registration_code:
                      'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJvcmdfaWQiOiIyODE4ZTM4Ni04ZGVjLTI1NjItOWVkZS01YjhhMGZiYmRjNzEiLCJzdmMiOiIxMjhyb3V0ZXIiLCJwcm92aWRlciI6ImF3cyIsImVudiI6ImxvY2FsIiwiZXB0ZXJtX3VybCI6IndzczovL2xvY2FsL3dzIiwiaWF0IjoxNjEzODQ3NDg0LCJleHAiOjE2NDUzODM0ODR9.YnhgThKYAj1uaooi6j-zY8dMipp5YqJxnn79B9TB5XQ',
                    router_shell_cmd:
                      '128agent register --registration-code eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJvcmdfaWQiOiIyODE4ZTM4Ni04ZGVjLTI1NjItOWVkZS01YjhhMGZiYmRjNzEiLCJzdmMiOiIxMjhyb3V0ZXIiLCJwcm92aWRlciI6ImF3cyIsImVudiI6ImxvY2FsIiwiZXB0ZXJtX3VybCI6IndzczovL2xvY2FsL3dzIiwiaWF0IjoxNjEzODQ3NDg0LCJleHAiOjE2NDUzODM0ODR9.YnhgThKYAj1uaooi6j-zY8dMipp5YqJxnn79B9TB5XQ',
                  },
                },
              },
              schema: resolver(
                z.object({
                  conductor_cmd: z.string().exactOptional(),
                  registration_code: z.string().exactOptional(),
                  router_shell_cmd: z.string().exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getOrg128TRegistrationCommands',
      tags: ['Orgs 128T'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/admins',
    describeRoute({
      description: 'Get a list of people who can manage the Site/Org under the Org',
      operationId: 'getOrgAdmins',
      responses: { '200': AdminsArrayResponse },
      summary: 'getOrgAdmins',
      tags: ['Orgs Admins'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/admins/:admin_id',
    describeRoute({
      description: 'Invite Org Admin',
      operationId: 'updateOrgAdmin',
      responses: { '200': AdminResponse },
      summary: 'updateOrgAdmin',
      tags: ['Orgs Admins'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/admins/:admin_id',
    describeRoute({
      description: 'This removes all privileges this admin has against the org',
      operationId: 'revokeOrgAdmin',
      responses: { '200': OKResponse },
      summary: 'revokeOrgAdmin',
      tags: ['Orgs Admins'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/ack',
    describeRoute({
      description: 'Ack multiple Org Alarms',
      operationId: 'multiAckOrgAlarms',
      responses: { '200': OKResponse },
      summary: 'multiAckOrgAlarms',
      tags: ['Orgs Alarms'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z.object({
        alarm_ids: z.array(z.uuid()),
        note: z
          .string()
          .meta({ description: 'Some text note describing the intent' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/ack_all',
    describeRoute({
      description:
        'Ack all Org Alarms\n\n**N.B.**: Batch size for multiple alarm ack and unack has to be less or or equal to 1000.',
      operationId: 'ackOrgAllAlarms',
      responses: { '200': OKResponse },
      summary: 'ackOrgAllAlarms',
      tags: ['Orgs Alarms'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/alarms/count',
    describeRoute({
      description: 'Count Org Alarms',
      operationId: 'countOrgAlarms',
      responses: { '200': CountResponse },
      summary: 'countOrgAlarms',
      tags: ['Orgs Alarms'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/alarms/search',
    describeRoute({
      description: 'Search Org Alarms',
      operationId: 'searchOrgAlarms',
      responses: { '200': AlarmsSearchResponse },
      summary: 'searchOrgAlarms',
      tags: ['Orgs Alarms'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        site_id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/unack',
    describeRoute({
      description: 'Unack multiple Org Alarms',
      operationId: 'multiUnackOrgAlarms',
      responses: { '200': OKResponse },
      summary: 'multiUnackOrgAlarms',
      tags: ['Orgs Alarms'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z.object({
        alarm_ids: z.array(z.uuid()),
        note: z
          .string()
          .meta({ description: 'Some text note describing the intent' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/unack_all',
    describeRoute({
      description:
        'Unack all Org Alarms\n\n**N.B.**: Batch size for multiple alarm ack and unack has to be less or or equal to 1000.',
      operationId: 'unackOrgAllArlarms',
      responses: { '200': OKResponse },
      summary: 'unackOrgAllArlarms',
      tags: ['Orgs Alarms'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/:alarm_id/ack',
    describeRoute({
      description: 'Ack Org Alarm',
      operationId: 'ackOrgAlarm',
      responses: { '200': OKResponse },
      summary: 'ackOrgAlarm',
      tags: ['Orgs Alarms'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarm_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/alarmtemplates',
    describeRoute({
      description: 'Get Org Alarm Templates',
      operationId: 'getOrgAlarmTemplates',
      responses: { '200': AlarmtemplatesArrayResponse },
      summary: 'getOrgAlarmTemplates',
      tags: ['Orgs Alarm Templates'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarmtemplates',
    describeRoute({
      description:
        'Available rules can be found in Orgs>Consts>getAlarmDefs\n\nThe delivery dict is only required if different from the template delivery settings.',
      operationId: 'createOrgAlarmTemplate',
      responses: { '200': AlarmtemplateResponse },
      summary: 'createOrgAlarmTemplate',
      tags: ['Orgs Alarm Templates'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', AlarmtemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarmtemplates/suppress',
    describeRoute({
      description:
        'In certain situations, for example, scheduled maintanance, you may want to suspend alarms to be triggered for a period of time.',
      operationId: 'suppressOrgAlarm',
      responses: { '200': OKResponse },
      summary: 'suppressOrgAlarm',
      tags: ['Orgs Alarm Templates'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z
        .object({
          applies: z
            .object({
              org_id: z
                .uuid()
                .min(1)
                .meta({
                  description:
                    'UUID of the current org (if provided, the alarms will be suppressed at org level)',
                }),
              site_ids: z
                .array(z.uuid())
                .meta({
                  description:
                    'List of UUID of the sites within the org (if provided, the alarms will be suppressed for all the mentioned sites under the org)',
                }),
              sitegroup_ids: z
                .array(z.uuid())
                .meta({
                  description:
                    'List of UUID of the site groups within the org (if provided, the alarms will be suppressed for all the sites under those site groups)',
                }),
            })
            .meta({
              description:
                'Object defines the scope (within the org e.g. whole org, and/or some site-groups, and/or some sites) for which the alarm service has to be suppressed for some `duration`',
            }),
          duration: z
            .number()
            .min(0)
            .max(86400)
            .default(60)
            .meta({ description: 'duration, in seconds' })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/alarmtemplates/:alarmtemplate_id',
    describeRoute({
      description: 'Get Org Alarm Template Details',
      operationId: 'getOrgAlarmTemplate',
      responses: { '200': AlarmtemplateResponse },
      summary: 'getOrgAlarmTemplate',
      tags: ['Orgs Alarm Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarmtemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/alarmtemplates/:alarmtemplate_id',
    describeRoute({
      description: 'Update Org Alarm Template',
      operationId: 'updateOrgAlarmTemplate',
      responses: { '200': AlarmtemplateResponse },
      summary: 'updateOrgAlarmTemplate',
      tags: ['Orgs Alarm Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarmtemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', AlarmtemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/alarmtemplates/:alarmtemplate_id',
    describeRoute({
      description: 'Delete Org Alarm Template',
      operationId: 'deleteOrgAlarmTemplate',
      responses: { '200': OKResponse },
      summary: 'deleteOrgAlarmTemplate',
      tags: ['Orgs Alarm Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarmtemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/apitokens',
    describeRoute({
      description: 'get organization api tokens',
      operationId: 'getOrgApiTokens',
      responses: { '200': ApitokensArrayResponse },
      summary: 'getOrgApiTokens',
      tags: ['Orgs API Tokens'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/apitokens',
    describeRoute({
      description:
        'Create Org API Token\nNote that the token key is only available during creation time.',
      operationId: 'createOrgApiToken',
      responses: { '200': ApitokenResponse },
      summary: 'createOrgApiToken',
      tags: ['Orgs API Tokens'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z
        .object({
          name: z.string().min(1),
          privileges: z
            .array(
              z.object({
                role: z.enum(['admin', 'write', 'read']),
                scope: z.enum(['site', 'org', 'sitegroup']),
                site_id: z.uuid().meta({ description: 'if `scope`==`site`' }),
                sitegroup_id: z
                  .uuid()
                  .meta({ description: 'if `scope`==`sitegroup`' })
                  .exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .meta({ description: 'list of privileges the token has on the orgs/sites' }),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/apitokens/:apitoken_id',
    describeRoute({
      description: 'Get Org API Token',
      operationId: 'getOrgApiToken',
      responses: { '200': ApitokenResponse },
      summary: 'getOrgApiToken',
      tags: ['Orgs API Tokens'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        apitoken_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/apitokens/:apitoken_id',
    describeRoute({
      description: 'Update Org API Token',
      operationId: 'updateOrgApiToken',
      responses: { '200': ApitokenResponse },
      summary: 'updateOrgApiToken',
      tags: ['Orgs API Tokens'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        apitoken_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', ApitokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/apitokens/:apitoken_id',
    describeRoute({
      description: 'Delete Org API Token',
      operationId: 'deleteOrgApiToken',
      responses: { '200': OKResponse },
      summary: 'deleteOrgApiToken',
      tags: ['Orgs API Tokens'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        apitoken_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/aptemplates',
    describeRoute({
      description: 'Get AP Templates',
      operationId: 'getOrgAptemplates',
      responses: { '200': AptemplatesArrayResponse },
      summary: 'getOrgAptemplates',
      tags: ['Orgs AP Templates'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/aptemplates',
    describeRoute({
      description: 'Create Org AP Template',
      operationId: 'createOrgAptemplate',
      responses: { '200': AptemplateResponse },
      summary: 'createOrgAptemplate',
      tags: ['Orgs AP Templates'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', AptemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/aptemplates/:aptemplate_id',
    describeRoute({
      description: 'Get AP Template',
      operationId: 'getOrgAptemplate',
      responses: { '200': AptemplateResponse },
      summary: 'getOrgAptemplate',
      tags: ['Orgs AP Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        aptemplate_id: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/aptemplates/:aptemplate_id',
    describeRoute({
      description: 'Update AP Template',
      operationId: 'updateOrgAptemplate',
      responses: { '200': AptemplateResponse },
      summary: 'updateOrgAptemplate',
      tags: ['Orgs AP Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        aptemplate_id: z.uuid(),
      }),
    ),
    validator('json', AptemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/aptemplates/:aptemplate_id',
    describeRoute({
      description: 'Delete existing AP Template',
      operationId: 'deleteOrgAptemplate',
      responses: { '200': OKResponse },
      summary: 'deleteOrgAptemplate',
      tags: ['Orgs AP Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        aptemplate_id: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/assetfilters',
    describeRoute({
      description:
        'Get the list of all BLE asset filters for the given site. Each asset filter in the list operates independently. For a filter object to match an asset, all of the filter properties must match (logical ‘AND’ of each filter property). For example, the “Visitor Tags” filter below will match an asset when both the “ibeacon\\_uuid” and “ibeacon_major” properties match the asset. All non-matching assets are ignored.',
      operationId: 'getOrgAssetFilters',
      responses: { '200': AssetfiltersArrayResponse },
      summary: 'getOrgAssetFilters',
      tags: ['Orgs Asset Filters'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/assetfilters',
    describeRoute({
      description:
        'Create Asset Filter\n\nCreates a single BLE asset filter for the given site. Any subset of filter properties can be included in the filter. A matching asset must meet the conditions of all given filter properties (logical ‘AND’).',
      operationId: 'createOrgAssetFilters',
      responses: { '200': AssetfilterResponse },
      summary: 'createOrgAssetFilters',
      tags: ['Orgs Asset Filters'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', AssetFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/assetfilters/:assetfilter_id',
    describeRoute({
      description: 'Get Org Asset Filter Details',
      operationId: 'getOrgAssetFilter',
      responses: { '200': AssetfilterResponse },
      summary: 'getOrgAssetFilter',
      tags: ['Orgs Asset Filters'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        assetfilter_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/assetfilters/:assetfilter_id',
    describeRoute({
      description: 'Updates an existing BLE asset filter for the given site.',
      operationId: 'updateOrgAssetFilters',
      responses: { '200': AssetfilterResponse },
      summary: 'updateOrgAssetFilters',
      tags: ['Orgs Asset Filters'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        assetfilter_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', AssetFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/assetfilters/:assetfilter_id',
    describeRoute({
      description: 'Deletes an existing BLE asset filter for the given site.',
      operationId: 'deleteOrgAssetFilter',
      responses: { '200': OKResponse },
      summary: 'deleteOrgAssetFilter',
      tags: ['Orgs Asset Filters'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        assetfilter_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/assets',
    describeRoute({
      description: 'Get Org Assets',
      operationId: 'getOrgAssets',
      responses: { '200': AssetsArrayResponse },
      summary: 'getOrgAssets',
      tags: ['Orgs Assets'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/assets',
    describeRoute({
      description: 'Create Org Asset',
      operationId: 'createOrgAsset',
      responses: { '200': AssetResponse },
      summary: 'createOrgAsset',
      tags: ['Orgs Assets'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/assets/import',
    describeRoute({
      description:
        'Impert Org Assets. \n\nIt can be done via a CSV file or a JSON payload.\n\n#### CSV File Format\n```csv\nname,mac\n"asset_name",5c5b53010101\n``` ',
      operationId: 'importOrgAssets',
      responses: { '200': OKResponse },
      summary: 'importOrgAssets',
      tags: ['Orgs Assets'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z
        .array(z.object({ mac: z.string().min(1), name: z.string().min(1) }))
        .min(1)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: '' }),
    ),
    validator(
      'form',
      z.object({ file: z.file().meta({ description: 'CSV file' }).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/assets/:asset_id',
    describeRoute({
      description: 'Get Org Asset Details',
      operationId: 'getOrgAsset',
      responses: { '200': AssetResponse },
      summary: 'getOrgAsset',
      tags: ['Orgs Assets'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        asset_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/assets/:asset_id',
    describeRoute({
      description: 'Update Org Asset',
      operationId: 'updateOrgAsset',
      responses: { '200': AssetResponse },
      summary: 'updateOrgAsset',
      tags: ['Orgs Assets'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        asset_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/assets/:asset_id',
    describeRoute({
      description: 'Delete Org Asset',
      operationId: 'deleteOrgAsset',
      responses: { '200': OKResponse, '201': { description: 'Created' } },
      summary: 'deleteOrgAsset',
      tags: ['Orgs Assets'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        asset_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/call/events/count',
    describeRoute({
      description: 'Count Org Call Events',
      operationId: 'countOrgCallEvents',
      responses: { '200': CountResponse },
      summary: 'countOrgCallEvents',
      tags: ['Orgs Calls'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('query', z.object({ distinct: z.enum(['type', 'app']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/call/events/search',
    describeRoute({
      description: 'Search Org Call Events',
      operationId: 'searchOrgCallEvents',
      responses: { '200': CallEventsArraySearchResponse },
      summary: 'searchOrgCallEvents',
      tags: ['Orgs Calls'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        type: z.string().exactOptional(),
        ap: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        app: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/cert',
    describeRoute({
      description: 'Get Org Certificates',
      operationId: 'getOrgCertificates',
      responses: { '200': CertificateResponse },
      summary: 'getOrgCertificates',
      tags: ['Orgs Cert'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/cert/regenerate',
    describeRoute({
      description: 'Clear Org Certificates',
      operationId: 'clearOrgCertificates',
      responses: { '200': CertificateResponse },
      summary: 'clearOrgCertificates',
      tags: ['Orgs Cert'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/claim',
    describeRoute({
      description: 'Claim Org licenses / activation codes',
      operationId: 'claimOrgLicense',
      responses: {
        '200': ClaimLicenseResponse,
        '400': { description: 'invalid key (or already used)' },
      },
      summary: 'claimOrgLicense',
      tags: ['Orgs Claim'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z.object({
        code: z.string().meta({ description: 'activation code' }),
        type: z
          .enum(['all', 'license', 'inventory'])
          .default('all')
          .meta({ description: 'what to claim' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/clients/count',
    describeRoute({
      description: 'Count Org Wireless Clients',
      operationId: 'countOrgClientsWireless',
      responses: { '200': CountResponse },
      summary: 'countOrgClientsWireless',
      tags: ['Orgs Clients'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z
          .enum(['mac', 'hostname', 'device', 'os', 'model', 'ap', 'vlan', 'ssid', 'ip'])
          .default('device')
          .exactOptional(),
        mac: z.string().exactOptional(),
        hostname: z.string().exactOptional(),
        device: z.string().exactOptional(),
        os: z.string().exactOptional(),
        model: z.string().exactOptional(),
        ap: z.string().exactOptional(),
        vlan: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        'ip address': z
          .ipv4()
          .meta({ examples: ['192.168.1.1'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/clients/events/search',
    describeRoute({
      description: 'Get Org Clients Events',
      operationId: 'searchOrgClientsEvents',
      responses: { '200': EventsSearchResponse },
      summary: 'searchOrgClientsEvents',
      tags: ['Orgs Clients'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        type: z.string().exactOptional(),
        reason_code: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ssid: z.string().exactOptional(),
        ap: z.string().exactOptional(),
        proto: z.enum(['b', 'g', 'n', 'ac', 'ax', 'a']).exactOptional(),
        band: z.enum(['24', '5']).exactOptional(),
        wlan_id: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/clients/search',
    describeRoute({
      description: 'Search Org Wireless Clients',
      operationId: 'searchOrgClientsWireless',
      responses: { '200': ClientsSearchResponse },
      summary: 'searchOrgClientsWireless',
      tags: ['Orgs Clients'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        site_id: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        'ip address': z
          .ipv4()
          .meta({ examples: ['192.168.1.1'] })
          .exactOptional(),
        hostname: z.string().exactOptional(),
        device: z.string().exactOptional(),
        os: z.string().exactOptional(),
        model: z.string().exactOptional(),
        ap: z.string().exactOptional(),
        psk_id: z
          .uuid()
          .meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] })
          .exactOptional(),
        psk_name: z.string().exactOptional(),
        vlan: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        text: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/clients/sessions/count',
    describeRoute({
      description: 'Count Org Wireless Clients Sessions',
      operationId: 'countOrgWirelessClientsSessions',
      responses: { '200': CountResponse },
      summary: 'getMxEdgeModels',
      tags: ['Orgs Clients'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z
          .enum(['ssid', 'ap', 'ip', 'vlan', 'hostname', 'os', 'model', 'device'])
          .default('device'),
        ap: z.string().exactOptional(),
        band: z.enum(['24', '5']).exactOptional(),
        client_family: z.string().exactOptional(),
        client_manufacture: z.string().exactOptional(),
        client_model: z.string().exactOptional(),
        client_os: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        wlan_id: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/clients/sessions/search',
    describeRoute({
      description: 'Search Org Wireless Clients Sessions',
      operationId: 'searchOrgClientWirelessSessions',
      responses: { '200': WirelessClientSessionsSearchResponse },
      summary: 'searchOrgClientWirelessSessions',
      tags: ['Orgs Clients'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        ap: z.string().exactOptional(),
        band: z.enum(['24', '5']).exactOptional(),
        client_family: z.string().exactOptional(),
        client_manufacture: z.string().exactOptional(),
        client_model: z.string().exactOptional(),
        client_username: z.string().exactOptional(),
        client_os: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        wlan_id: z.string().exactOptional(),
        psk_id: z
          .uuid()
          .meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] })
          .exactOptional(),
        psk_name: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/clone',
    describeRoute({
      description:
        'Create an Org by cloning from another one. Org Settings, Templates, Wxlan Tags, Wxlan Tunnels, Wxlan Rules, Org Wlans will be copied. Sites and Site Groups will not be copied, and therefore, the copied template will not be applied to any site/sitegroups.',
      operationId: 'cloneOrg',
      responses: { '200': OrgResponse },
      summary: 'cloneOrg',
      tags: ['Orgs'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/crl',
    describeRoute({
      description: 'Get Org CRL File',
      operationId: 'getOrgCrlFile',
      responses: { '200': FileResponse },
      summary: 'getOrgCrlFile',
      tags: ['Orgs CRL'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/crl/truncate',
    describeRoute({
      description:
        'By default, all certs used by recently unclaimed devices within 9 month will be included in CRL. If the list grows too big, you can truncate it',
      operationId: 'truncateOrgCrlFile',
      responses: { '200': OKResponse },
      summary: 'truncateOrgCrlFile',
      tags: ['Orgs Cert'],
    }),
    validator('param', z.object({ org_id: z.string() })),
    validator('json', z.object({ days: z.int().default(30).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/deviceprofiles',
    describeRoute({
      description: 'Get Org Device Profiles',
      operationId: 'getOrgDeviceProfiles',
      responses: { '200': DeviceprofilesArrayResponse },
      summary: 'getOrgDeviceProfiles',
      tags: ['Orgs Device Profiles'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        type: z.enum(['ap', 'switch', 'gateway']).default('ap').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/deviceprofiles',
    describeRoute({
      description: 'Create Device Profile',
      operationId: 'createOrgDeviceProfiles',
      responses: { '200': DeviceprofileResponse },
      summary: 'createOrgDeviceProfiles',
      tags: ['Orgs Device Profiles'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', DeviceprofileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id',
    describeRoute({
      description: 'Get Org device Profile Details',
      operationId: 'getOrgDeviceProfile',
      responses: { '200': DeviceprofileResponse },
      summary: 'getOrgDeviceProfile',
      tags: ['Orgs Device Profiles'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        deviceprofile_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id',
    describeRoute({
      description: 'Update Org Device Profile',
      operationId: 'updateOrgDeviceProfile',
      responses: { '200': DeviceprofileResponse },
      summary: 'updateOrgDeviceProfiles',
      tags: ['Orgs Device Profiles'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        deviceprofile_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', DeviceprofileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id',
    describeRoute({
      description: 'Delete Org Device Profile',
      operationId: 'deleteOrgDeviceProfile',
      responses: { '200': OKResponse },
      summary: 'deleteOrgDeviceProfile',
      tags: ['Orgs Device Profiles'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        deviceprofile_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id/assign',
    describeRoute({
      description: 'Assign Org Device Profile to Devices',
      operationId: 'assignOrgDeviceProfileToDevices',
      responses: { '200': AssignSuccessResponse },
      summary: 'assignOrgDeviceProfileToDevices',
      tags: ['Orgs Device Profiles'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        deviceprofile_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id/unassign',
    describeRoute({
      description: 'Unassign Org Device Profile from Devices',
      operationId: 'unassignOrgDeviceProfilesFromDevices',
      responses: { '200': AssignSuccessResponse },
      summary: 'unassignOrgDeviceProfilesFromDevices',
      tags: ['Orgs Device Profiles'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        deviceprofile_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices',
    describeRoute({
      description: 'Get Org Devices',
      operationId: 'getOrgDevices',
      responses: { '200': OrgDevicesResponse },
      summary: 'getOrgDevices',
      tags: ['Orgs Devices'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/count',
    describeRoute({
      description: 'Count Org Devices',
      operationId: 'countOrgDevices',
      responses: { '200': CountResponse },
      summary: 'countOrgDevices',
      tags: ['Orgs Devices'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z
          .enum([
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
          ])
          .default('model'),
        hostname: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        model: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        version: z.string().exactOptional(),
        'ip address': z
          .ipv4()
          .meta({ examples: ['192.168.1.1'] })
          .exactOptional(),
        mxtunnel_status: z.enum(['up', 'down']).exactOptional(),
        mxedge_id: z.string().exactOptional(),
        lldp_system_name: z.string().exactOptional(),
        lldp_system_desc: z.string().exactOptional(),
        lldp_port_id: z.string().exactOptional(),
        lldp_mgmt_addr: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/events/count',
    describeRoute({
      description: 'Count Org Devices Events',
      operationId: 'countOrgDevicesEvents',
      responses: { '200': CountResponse },
      summary: 'countOrgDevicesEvents',
      tags: ['Orgs Devices'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z
          .enum(['org_id', 'site_id', 'ap', 'apfw', 'model', 'text', 'timestamp', 'type'])
          .default('model'),
        site_id: z.string().exactOptional(),
        ap: z.string().exactOptional(),
        apfw: z.string().exactOptional(),
        model: z.string().exactOptional(),
        text: z.string().exactOptional(),
        timestamp: z.string().exactOptional(),
        type: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/events/search',
    describeRoute({
      description: 'Search Org Devices Events',
      operationId: 'searchOrgDevicesEvents',
      responses: { '200': DevicesEventsSearchResponse },
      summary: 'searchOrgDevicesEvents',
      tags: ['Orgs Devices'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        mac: z.string().exactOptional(),
        model: z.string().exactOptional(),
        text: z.string().exactOptional(),
        timestamp: z.string().exactOptional(),
        type: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/last_config/count',
    describeRoute({
      description:
        'Counts the number of entries in device config history for distinct field with given filters',
      operationId: 'countOrgDeviceLastConfigs',
      responses: { '200': CountResponse },
      summary: 'countOrgDeviceLastConfigs',
      tags: ['Orgs Devices'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        device_type: z.enum(['ap', 'switch', 'gateway']).default('ap').exactOptional(),
        distinct: z.enum(['mac', 'version', 'name', 'site_id']).exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/last_config/search',
    describeRoute({
      description: 'Search Device Last Configs',
      operationId: 'searchOrgDeviceLastConfigs',
      responses: { '200': ConfigsHistorySearchResponse },
      summary: 'searchOrgDeviceLastConfigs',
      tags: ['Orgs Devices'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        device_type: z.enum(['ap', 'switch', 'gateway']).default('ap').exactOptional(),
        mac: z.string().exactOptional(),
        name: z.string().exactOptional(),
        version: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/radio_macs',
    describeRoute({
      description: 'Get Org AP Device Mac and Radio MACs',
      operationId: 'getOrgApsMacs',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      mac: '5c5b35000001',
                      radio_macs: ['5c5b35000040', '5c5b35000050', '5c5b35000060'],
                    },
                    {
                      mac: '5c5b45000001',
                      radio_macs: ['5c5b45000040', '5c5b45000050', '5c5b45000060'],
                    },
                  ],
                },
              },
              schema: resolver(
                z
                  .array(z.object({ mac: z.string().min(1), radio_macs: z.array(z.object({})) }))
                  .min(1)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({ description: '' }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getOrgApsMacs',
      tags: ['Orgs Devices'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/search',
    describeRoute({
      description: 'Search Org Devices',
      operationId: 'searchOrgDevices',
      responses: { '200': DevicesSearchResponse },
      summary: 'searchOrgDevices',
      tags: ['Orgs Devices'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        hostname: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        model: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        version: z.string().exactOptional(),
        power_constrained: z.stringbool().exactOptional(),
        'ip address': z
          .ipv4()
          .meta({ examples: ['192.168.1.1'] })
          .exactOptional(),
        mxtunnel_status: z.enum(['up', 'down']).exactOptional(),
        mxedge_id: z.string().exactOptional(),
        lldp_system_name: z.string().exactOptional(),
        lldp_system_desc: z.string().exactOptional(),
        lldp_port_id: z.string().exactOptional(),
        lldp_mgmt_addr: z.string().exactOptional(),
        band_24_bandwith: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        band_5_bandwith: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        band_6_bandwith: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        band_24_channel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        band_5_channel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        band_6_channel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        eth0_port_speed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/upgrade',
    describeRoute({
      description: 'get Site multi devces upgrades',
      operationId: 'getOrgMultiSitesDevicesUpgrades',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .array(
                    z.object({
                      id: z.uuid().min(1).meta({ description: 'unique id for the org upgrade' }),
                      upgrades: z
                        .array(
                          z.object({
                            site_id: z
                              .uuid()
                              .min(1)
                              .meta({ description: 'id of the site upgrade' }),
                            upgrade_id: z
                              .uuid()
                              .min(1)
                              .meta({ description: 'site the upgrade belongs to' }),
                          }),
                        )
                        .min(1)
                        .refine((val) => new Set(val).size === val.length)
                        .meta({ description: 'site upgrades part of this upgrade' }),
                    }),
                  )
                  .min(1)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({ description: '' }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getOrgMultiSitesDevicesUpgrades',
      tags: ['Orgs Devices'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/devices/upgrade',
    describeRoute({
      description: 'Upgrade Multiple Sites',
      operationId: 'upgradeOrgMultiSitesDevices',
      responses: { '200': IdResponse },
      summary: 'upgradeOrgMultiSitesDevices',
      tags: ['Orgs Devices'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', DeviceUpgradeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/upgrade/:upgrade_id',
    describeRoute({
      description: 'Get Multi Site Upgrade',
      operationId: 'getOrgMultiSitesUpgrade',
      responses: { '200': OrgDeviceUpgradeResponse },
      summary: 'getOrgMultiSitesUpgrade',
      tags: ['Orgs Devices'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        upgrade_id: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/evpn_topologies',
    describeRoute({
      description: 'Get the existing EVPN topology',
      operationId: 'getOrgEvpnTopologies',
      responses: { '200': EvpnTopologyResponse },
      summary: 'getOrgEvpnTopologies',
      tags: ['Orgs Devices EVPN'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/evpn_topologies',
    describeRoute({
      description:
        'While all the `evpn_id` / `downlink_ips` can be specifidd by hand, the easiest way is to call the `build_vpn_topology` API, allowing you to examine the diff, and update it yourself. You can also simply call it with `overwrite=true` which will apply the updates for you.\n\n**Notes:**\n1. You can use `core` / `distribution` / `access` to create a CLOS topology\n2. You can also use `core` / `distribution` to form a 2-tier EVPN topology where ESI-Lag is configured distribution to connect to access switches\n3. In a small/medium campus, `collapsed-core` can be used where core switches are the inter-connected to do EVPN\n4. The API uses a few pre-defined parameters and best-practices to generate the configs. It can be customized by using `evpn_options` in Site Setting / Network Template. (e.g. a different subnet for the underlay)\n\n#### Collapsed Core\nIn a small-medium campus, EVPN can also be enabled only at the core switches (up to 4) by assigning all participating switches with `collapsed-core role`. When there are more than 2 switches, a ring-like topology will be formed.\n\n#### ESI-Lag\nIf the access switchess does not have EVPN support, you can take advantage of EVPN by setting up ESI-Lag on distribution switches\n\n#### Leaf / Access / Collapsed-Core\nFor leaf nodes in a EVPN topology, you’d have to configure the IPs for networks that would participate in EVPN. Optionally, VRFs to isolate traffic from one tenant verus another',
      operationId: 'createOrgEvpnTopology',
      responses: { '200': EvpnTopologyResponse },
      summary: 'createOrgEvpnTopology',
      tags: ['Orgs Devices EVPN'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', JunosEvpnTopologySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/evpn_topologies/:evpn_topology_id',
    describeRoute({
      description: 'Get One EVPN Topology Detail',
      operationId: 'getOrgEvpnTolopogy',
      responses: { '200': { description: 'OK' } },
      summary: 'getOrgEvpnTolopogy',
      tags: ['Orgs Devices EVPN'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        evpn_topology_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/evpn_topologies/:evpn_topology_id',
    describeRoute({
      description: 'Update the EVPN Topolgy',
      operationId: 'updateOrgEvpnTopology',
      responses: { '200': EvpnTopologyResponse },
      summary: 'updateOrgEvpnTopology',
      tags: ['Orgs Devices EVPN'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        evpn_topology_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', JunosEvpnTopologySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/evpn_topologies/:evpn_topology_id',
    describeRoute({
      description: 'Delete the Org EVPN Topology',
      operationId: 'deleteOrgEvpnTopology',
      responses: { '200': OKResponse },
      summary: 'deleteOrgEvpnTopology',
      tags: ['Orgs Devices EVPN'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        evpn_topology_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/gatewaytemplates',
    describeRoute({
      description: 'Get Organization Gateway Templates',
      operationId: 'getOrgGatewayTemplates',
      responses: { '200': GatewaytemplatesArrayResponse },
      summary: 'getOrgGatewayTemplates',
      tags: ['Orgs Gateway Templates'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/gatewaytemplates',
    describeRoute({
      description: 'Create Org Gateway Template',
      operationId: 'createOrgGatewayTemplate',
      responses: { '200': GatewaytemplateResponse },
      summary: 'createOrgGatewayTemplate',
      tags: ['Orgs Gateway Templates'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', GatewaytemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/gatewaytemplates/:gatewaytemplate_id',
    describeRoute({
      description: 'Get Organization Gateway Template details',
      operationId: 'getOrgGatewayTemplate',
      responses: { '200': GatewaytemplateResponse },
      summary: 'getOrgGatewayTemplate',
      tags: ['Orgs Gateway Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        gatewaytemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/gatewaytemplates/:gatewaytemplate_id',
    describeRoute({
      description: 'Update Organization Gateway Template',
      operationId: 'updateOrgGatewayTemplate',
      responses: { '200': GatewaytemplateResponse },
      summary: 'updateOrgGatewayTemplate',
      tags: ['Orgs Gateway Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        gatewaytemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', GatewaytemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/gatewaytemplates/:gatewaytemplate_id',
    describeRoute({
      description: 'Delete Organization Gateway Template',
      operationId: 'deleteOrgGatewayTemplate',
      responses: { '200': OKResponse },
      summary: 'deleteOrgGatewayTemplate',
      tags: ['Orgs Gateway Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        gatewaytemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/guests',
    describeRoute({
      description: 'Get Org Guest Authorizations',
      operationId: 'getOrgGuestAuthorizations',
      responses: { '200': GuestsArrayResponse },
      summary: 'getOrgGuestAuthorizations',
      tags: ['Orgs Guests'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/guests/count',
    describeRoute({
      description: 'Count Org Authorized Guest',
      operationId: 'countOrgGuestAuthorizations',
      responses: { '200': CountResponse },
      summary: 'countOrgGuestAuthorizations',
      tags: ['Orgs Guests'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z.enum(['auth_method', 'ssid', 'company']).default('auth_method').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/guests/search',
    describeRoute({
      description: 'Search Authorized Guest',
      operationId: 'searchOrgGuestAuthorization',
      responses: { '200': GuestsSearchResponse },
      summary: 'searchOrgGuestAuthorization',
      tags: ['Orgs Guests'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        wlan_id: z.string().exactOptional(),
        auth_method: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/guests/:guest_mac',
    describeRoute({
      description: 'Get Guest Authorization',
      operationId: 'getOrgGuestAuthorization',
      responses: { '200': GuestResponse },
      summary: 'getOrgGuestAuthorization',
      tags: ['Orgs Guests'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        guest_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/guests/:guest_mac',
    describeRoute({
      description: 'Update Guest Authorization',
      operationId: 'updateOrgGuestAuthorization',
      responses: { '200': GuestResponse },
      summary: 'updateOrgGuestAuthorization',
      tags: ['Orgs Guests'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        guest_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    validator('json', GuestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/guests/:guest_mac',
    describeRoute({
      description: 'Delete Guest Authorization',
      operationId: 'deleteOrgGuestAuthorization',
      responses: { '200': OKResponse },
      summary: 'deleteOrgGuestAuthorization',
      tags: ['Orgs Guests'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        guest_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/insights/sites-sle',
    describeRoute({
      description: 'Get Org Sites SLE',
      operationId: 'getOrgSitesSle',
      responses: { '200': OrgSiteSleResponse },
      summary: 'getOrgSitesSle',
      tags: ['Orgs SLEs'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        sle: z.enum(['wan', 'wired', 'wifi']).exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        interval: z
          .string()
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/insights/:metric',
    describeRoute({
      description: 'Get Org SLEs (all/worst sites, Mx Edges, ...)',
      operationId: 'getOrgSle',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'worst-sites-by-sle': {
                  value: {
                    end: 1643706000,
                    interval: 3600,
                    limit: 100,
                    results: [
                      {
                        'ap-availability': 0.9919400860511628,
                        'ap-health': 0.967607512909879,
                        capacity: 0.7484652273070254,
                        coverage: 0.91217567374857,
                        num_aps: 13,
                        num_clients: 12,
                        roaming: 0.991735537682683,
                        'roaming-exp': 0.991735537682683,
                        site_id: '978c48e6-6ef6-11e6-8bbf-02e208b2d34f',
                        'successful-connect': 0.46052632135780236,
                        throughput: 0.6775702123846302,
                        'time-to-connect': 0.9349112447196916,
                      },
                      {
                        'ap-availability': 0.9990384613092129,
                        'ap-health': 0.48201754375507955,
                        capacity: 0.9702673450306101,
                        coverage: 0.8335392334930375,
                        num_aps: 1,
                        num_clients: 6,
                        roaming: 1,
                        'roaming-exp': 1,
                        site_id: '49ff76e0-a283-4e7d-b38d-041f1e9aff3c',
                        'successful-connect': 1,
                        throughput: 0,
                        'time-to-connect': 1,
                      },
                      {
                        'ap-availability': 1,
                        'ap-health': 0.982456140612301,
                        capacity: 1,
                        coverage: 0.9276041182442488,
                        num_aps: 2,
                        num_clients: 3,
                        roaming: 1,
                        'roaming-exp': 1,
                        site_id: '9b9b48f1-15a4-459e-86cc-9cbec9005983',
                        'successful-connect': 1,
                        throughput: 1,
                        'time-to-connect': 0.8125,
                      },
                      {
                        'ap-availability': 0.9981132070973234,
                        'ap-health': 0.9991228068084047,
                        capacity: 1,
                        coverage: 1,
                        num_aps: 1,
                        num_clients: 0,
                        roaming: 1,
                        'roaming-exp': 1,
                        site_id: 'eb0e1671-7a6b-472b-94c3-c187dafe5274',
                        'successful-connect': 1,
                        throughput: 0,
                        'time-to-connect': 0.5,
                      },
                    ],
                    start: 1643670000,
                  },
                },
              },
              schema: resolver(
                z
                  .object({
                    end: z.number(),
                    interval: z.number(),
                    limit: z.number(),
                    results: z
                      .array(z.record(z.string(), z.any()))
                      .refine((val) => new Set(val).size === val.length),
                    start: z.number(),
                  })
                  .meta({ description: '' }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getOrgSle',
      tags: ['Orgs SLEs'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        metric: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        sle: z.string().exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        interval: z
          .string()
          .meta({ examples: ['10m'] })
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/inventory',
    describeRoute({
      description:
        'Get Org Inventory\n\n### VC (Virtual-Chassis) Management\nIdeally VC should be managed as a single device - where - one managed entity where config / monitoring is anchored against (with a stable identify MAC) - all members appears in the inventory\n\nIn our implementation, we strive to achieve that without manual user configurations by \n1. during claim or adoption a VC, we require FPC0 to exist and will use its MAC as identify for the entire chassis\n2. other VC members will be automatically populated when they’re all present\n\nThe perceivable result is \n1. from `/sites/:site_id/stats/devices/:fpc0_mac` API, you’d see the VC where module_stat contains the VC members \n2. from `/orgs/:org_id/inventory?vc=true` API, you’d see all VC members with vc_mac pointing to the FPC0',
      operationId: 'getOrgInventory',
      responses: { '200': OrgInventoryResponse },
      summary: 'getOrgInventory',
      tags: ['Orgs Inventory'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        serial: z.string().exactOptional(),
        model: z.string().exactOptional(),
        type: z.enum(['ap', 'switch', 'gateway', 'mxedge']).default('ap').exactOptional(),
        mac: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        vc_mac: z.string().exactOptional(),
        vc: z.string().exactOptional(),
        unassigned: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/inventory',
    describeRoute({
      description: 'Update Org Inventory',
      operationId: 'updateOrgInventoryAssignment',
      responses: { '200': OrgInventoryChangesResponse },
      summary: 'updateOrgInventoryAssignment',
      tags: ['Orgs Inventory'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z.object({
        disable_auto_config: z
          .boolean()
          .default(false)
          .meta({
            description:
              'if `op`==`assign`, a cloud-ready switch/gateway will be managed/configured by Mist by default, this disabled the behavior',
          })
          .exactOptional(),
        macs: z
          .array(z.string())
          .meta({
            description:
              'if `op`==`assign`, `op`==`unassign`,  `op`==`manage`or `op`==`unmanage` , list of MAC, e.g. ["5c5b350e0001"]',
          })
          .exactOptional(),
        managed: z
          .boolean()
          .default(false)
          .meta({
            description:
              'if `op`==`assign`, an adopted switch/gateway will not be managed/configured by Mist by default, this enables the behavior',
          })
          .exactOptional(),
        no_reassign: z
          .boolean()
          .meta({
            description:
              'if `op`==`assign`, if true, treat site assignment against an already assigned AP as error',
          })
          .exactOptional(),
        op: z
          .enum(['assign', 'unassign', 'delete', 'manage', 'unmanage'])
          .meta({
            description:
              '* if `op`== `manage`: Upgrade to mist-managed\n* if `op`== `unmanage`: Downgrade to basic monitoring\n* if `op`== `assign`: Assign inventory to a site\n* if `op`== `unassign`: Unassign inventory to a site\n* if `op`== `delete`: Delete multiple inventory from org\n',
          }),
        serials: z
          .array(z.string())
          .meta({
            description: 'if `op`==`delete`, list of serial numbers, e.g. ["FXLH2015150025"]',
          })
          .exactOptional(),
        site_id: z
          .uuid()
          .meta({ description: 'if `op`==`assign`, target site id' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/inventory',
    describeRoute({
      description: 'Add Device to Org Inventory',
      operationId: 'addOrgInventory',
      responses: {
        '200': OrgInventoryAddResponse,
        '400': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: {} } },
              schema: resolver(z.object({})),
            },
          },
          description: 'if none of the entries are valid',
        },
      },
      summary: 'addOrgInventory',
      tags: ['Orgs Inventory'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z
        .array(z.string().meta({ examples: ['6JG8E-PTFV2-A9Z2N'] }))
        .min(1)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: 'List of device Claim Codes' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/inventory/reevaluate_auto_assignment',
    describeRoute({
      description: 'Reevaluate Auto Assignment',
      operationId: 'reevaluateOrgAutoAssignment',
      responses: { '200': OKResponse },
      summary: 'reevaluateOrgAutoAssignment',
      tags: ['Orgs Inventory'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/inventory/replace',
    describeRoute({
      description:
        'It’s a common request we get from the customers. When a AP HW has problem and need a replacement, they would want to copy the existing attributes (Device Config) of this old AP to the new one. It can be done by providing the MAC of a device that’s currently in the inventory but not assigned. The Device replaced will become unassigned.\n\n**Note:** For Gateway devices only like-for-like replacements (can only replace a SRX320 with a SRX320 and not some otehr model) are allowed.',
      operationId: 'replaceOrgDevices',
      responses: { '200': OrgInventoryChangesResponse },
      summary: 'replaceOrgDevices',
      tags: ['Orgs Inventory'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z.object({
        discard: z
          .array(z.string())
          .meta({ description: 'attributes that you don’t want to copy' })
          .exactOptional(),
        inventory_mac: z
          .string()
          .meta({
            description:
              'mac of the inventory that will be replacing the old one. It has to be claimed and unassigned.',
          }),
        mac: z.string().meta({ description: 'device mac' }),
        site_id: z.uuid().meta({ description: 'the site_id of the device to be replaced' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/invites',
    describeRoute({
      description:
        'If the request is successful, an email will also be sent to the user with a link to ```https://manage.mist.com/verify/invite?token=:token&expire=1459632743&org=OrgName```',
      operationId: 'inviteOrgAdmin',
      responses: { '200': OKResponse },
      summary: 'inviteOrgAdmin',
      tags: ['Orgs Invites'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/invites/:invite_id',
    describeRoute({
      description: 'Update Admin Invite',
      operationId: 'updateOrgAdminInvite',
      responses: { '200': OKResponse },
      summary: 'updateOrgAdminInvite',
      tags: ['Orgs Invites'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        invite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/invites/:invite_id',
    describeRoute({
      description: 'Delete Admin Invite',
      operationId: 'uninviteOrgAdmin',
      responses: { '200': OKResponse },
      summary: 'uninviteOrgAdmin',
      tags: ['Orgs Invites'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        invite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/jsi/devices',
    describeRoute({
      description: 'Get all devices that connected to JSI',
      operationId: 'getOrgJsiDevices',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      ext_ip: '73.92.124.103',
                      last_seen: 1654636867,
                      mac: 'c15353123096',
                      model: 'EX2300-C-12P',
                      serial: 'DGCOO0015',
                    },
                  ],
                },
              },
              schema: resolver(
                z.array(
                  z.object({
                    ext_ip: z.string().meta({ description: 'when available' }).exactOptional(),
                    last_seen: z.int().exactOptional(),
                    mac: z.string().exactOptional(),
                    model: z.string().exactOptional(),
                    serial: z.string().exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getOrgJsiDevices',
      tags: ['Orgs JSI'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        model: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        mac: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/jsi/devices/outbound_ssh_cmd',
    describeRoute({
      description: 'Adopt JSI devices\n',
      operationId: 'adoptOrgJsiDevice',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    cmd: 'set system services ssh...\n...\nset system services outbound-ssh client mist ...',
                  },
                },
              },
              schema: resolver(z.object({ cmd: z.string().exactOptional() })),
            },
          },
          description: 'OK',
        },
      },
      summary: 'adoptOrgJsiDevice',
      tags: ['Orgs JSI'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/jsi/devices/:device_mac/shell',
    describeRoute({
      description: 'Create Shell Session',
      operationId: 'createOrgJsiDeviceShellSession',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    session: '19e73828-937f-05e6-f709-e29efdb0a82b',
                    url: 'wss://api-ws.mist.com/ssh?jwt=xxxx',
                  },
                },
              },
              schema: resolver(
                z.object({ session: z.string().exactOptional(), url: z.string().exactOptional() }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'createOrgJsiDeviceShellSession',
      tags: ['Orgs JSI'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/jsi/devices/:device_mac/upgrade',
    describeRoute({
      description: 'Upgrade',
      operationId: 'upgradeOrgJsiDevice',
      responses: { '200': OKResponse },
      summary: 'upgradeOrgJsiDevice',
      tags: ['Orgs JSI'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    validator('json', z.object({ version: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/jsi/inventory',
    describeRoute({
      description: 'This gets all devices purchased from the accounts associated with the Org',
      operationId: 'getOrgJsiPastPurchases',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      contract_end_time: 1708214400,
                      contract_id: '68247710',
                      contract_sku: 'PAR-SDCE-EX4300T48',
                      contract_start_time: 1629331200,
                      customer_po: '4501942932',
                      distributor: 'dist1',
                      eol_time: 1671062400,
                      eos_time: 1828828800,
                      installed_address: 'Address',
                      model: 'EX4300-48T',
                      order_id: '15909647',
                      reseller: 'reseller1',
                      serial: 'PE3721050223',
                      sku: 'EX4300-48T-AFI',
                      type: 'switch',
                      warranty_end_time: 2258236800,
                      warranty_start_time: 1619395200,
                      warranty_type: 'Enhanced Hardware Warranty',
                    },
                  ],
                },
              },
              schema: resolver(
                z.array(
                  z.object({
                    contract_end_time: z.int().exactOptional(),
                    contract_id: z.string().exactOptional(),
                    contract_sku: z.string().exactOptional(),
                    contract_start_time: z.int().exactOptional(),
                    customer_po: z
                      .string()
                      .meta({ description: 'po number associated with this SKU' })
                      .exactOptional(),
                    distributor: z
                      .string()
                      .meta({ description: 'distributor name' })
                      .exactOptional(),
                    eol_time: z.int().meta({ description: 'end of life time' }).exactOptional(),
                    eos_time: z.int().meta({ description: 'end of support time' }).exactOptional(),
                    installed_address: z
                      .string()
                      .meta({
                        description:
                          'address where the device is installed. It is a combination of address , region , country , zip',
                      })
                      .exactOptional(),
                    model: z
                      .string()
                      .meta({ description: 'model of the install base inventory' })
                      .exactOptional(),
                    order_id: z
                      .string()
                      .meta({ description: 'order ID associated with this SKU' })
                      .exactOptional(),
                    reseller: z.string().meta({ description: 'reseller name' }).exactOptional(),
                    serial: z
                      .string()
                      .meta({ description: 'serial Number of the inventory' })
                      .exactOptional(),
                    sku: z
                      .string()
                      .meta({ description: 'serviceable device stock' })
                      .exactOptional(),
                    type: z.enum(['ap', 'switch', 'gateway']).exactOptional(),
                    warranty_end_time: z.int().exactOptional(),
                    warranty_start_time: z.int().exactOptional(),
                    warranty_type: z.string().exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                'No Juniper Account Linked': { value: { detail: 'no juniper account linked' } },
              },
              schema: resolver(z.object({ detail: z.string().exactOptional() })),
            },
          },
          description: 'Bad Requeno Juniper Account Linkedst',
        },
      },
      summary: 'getOrgJsiPastPurchases',
      tags: ['Orgs JSI'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        model: z.string().exactOptional(),
        serial: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/junos/register_cmd',
    describeRoute({
      deprecated: true,
      description: 'Junos devices running mist agents can be managed/adopted by Mist.',
      operationId: 'getOrgJunosDevicesRegistrationCommands',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    registration_code:
                      'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJvcmdfaWQiOiIyODE4ZTM4Ni04ZGVjLTI1NjItOWVkZS01YjhhMGZiYmRjNzEiLCJzdmMiOiJqdW5vcyIsInByb3ZpZGVyIjoiYXdzIiwiZW52IjoibG9jYWwiLCJlcHRlcm1fdXJsIjoid3NzOi8vbG9jYWwvd3MiLCJpYXQiOjE2MTM4NDc0ODQsImV4cCI6MTY0NTM4MzQ4NH0.LpZwLluMwHuuwKfobbziB3wOEsHCUdEW4GXUVMk3G_A',
                  },
                },
              },
              schema: resolver(
                z
                  .object({
                    registration_code: z
                      .string()
                      .min(1)
                      .meta({ description: 'Mist org-level registration code (JWT)' }),
                  })
                  .meta({ description: '' }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getOrgJunosDevicesRegistrationCommands',
      tags: ['Orgs Devices'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/licenses',
    describeRoute({
      description: 'Get the list of licenses',
      operationId: 'getOrgLicencesSummary',
      responses: { '200': LicenceResponse },
      summary: 'getOrgLicencesSummary',
      tags: ['Orgs Licenses'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/licenses',
    describeRoute({
      description:
        'Move, Undo Move or Delete Org License to Another Org\nIf the admin has admin privilege against the `org_id` and `dst_org_id`, he can move some of the licenses to another Org. Given that: \n1. the specified license is currently active \n2. there’s enough licenses left in the specified license (by subscription_id) \n3. there will still be enough entitled licenses for the type of license after the amendment',
      operationId: 'moveOrDeleteOrgLicenseToAnotherOrg',
      responses: { '200': OKResponse },
      summary: 'moveOrDeleteOrgLicenseToAnotherOrg',
      tags: ['Orgs Licenses'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z.object({
        amendment_id: z
          .uuid()
          .meta({ description: 'if `op`==`unamend`, the ID of the operation to cancel' })
          .exactOptional(),
        dst_org_id: z
          .uuid()
          .meta({ description: 'if `op`==`amend`, the id of the org where the licence is moved' })
          .exactOptional(),
        notes: z.string().meta({ description: 'if `op`==`annotate`' }).exactOptional(),
        op: z
          .enum(['amend', 'unamend', 'delete', 'annotate'])
          .meta({ description: 'to move a license, use the `amend` operation' }),
        quantity: z
          .int()
          .meta({ description: 'if `op`==`amend`, the number of licences to mo' })
          .exactOptional(),
        subscription_id: z
          .string()
          .meta({ description: 'if `op`==`amend`, the ID of the subscription to use' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/licenses/usages',
    describeRoute({
      description:
        'Get Licenses Usage by Sites\nThis shows license usage (i.e. needed) based on the features enabled for the site.',
      operationId: 'getOrgLicencesBySite',
      responses: { '200': LicenceUsageResponse },
      summary: 'getOrgLicencesBySite',
      tags: ['Orgs Licenses'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/logs',
    describeRoute({
      description: 'Get a list of change logs for the current Org',
      operationId: 'getOrgLogs',
      responses: { '200': LogsSearchResponse },
      summary: 'getOrgLogs',
      tags: ['Orgs Logs'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        site_id: z.string().exactOptional(),
        admin_name: z.string().exactOptional(),
        message: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/logs/count',
    describeRoute({
      description: 'Count by Distinct Attributes of Audit Logs',
      operationId: 'countOrgLogsByDistinctAttributes',
      responses: { '200': CountResponse },
      summary: 'countOrgLogsByDistinctAttributes',
      tags: ['Orgs Logs'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z.enum(['admin_id', 'admin_name', 'message', 'site_id']).default('admin_name'),
        admin_id: z.string().exactOptional(),
        admin_name: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        message: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/maps/import',
    describeRoute({
      description:
        'Import data from files is a multipart POST which has an file, an optional json, and an optional csv, to create floorplan, assign matching inventory to specific site, place ap if name or mac matches\n\n# CSV File Format\n```csv\nVendor AP name,Mist AP Mac\nUS Office AP-2 - 5c:5b:35:00:00:02,5c5b35000002\n``` ',
      operationId: 'importOrgMaps',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    aps: [
                      {
                        action: 'ignored',
                        floorplan_id: 'cbdb7f0b-3be0-4872-88f9-58790b509c23-j68kows8',
                        height: 3,
                        mac: '5c5b35000001',
                        orientation: 45,
                      },
                      {
                        action: 'placed',
                        height: 3,
                        mac: '5c5b35000001',
                        map_id: '845a23bf-bed9-e43c-4c86-6fa474be7ae5',
                        orientation: 45,
                      },
                    ],
                    floorplans: [
                      {
                        action: 'ignored',
                        id: 'cbdb7f0b-3be0-4872-88f9-58790b509c23-j68kows8',
                        map_id: '845a23bf-bed9-e43c-4c86-6fa474be7ae5',
                        name: 'map1',
                        reason: 'no aps placed',
                      },
                    ],
                    site_id: '4ac1dcf4-9d8b-7211-65c4-057819f0862b',
                    summary: { num_ap_assigned: 1, num_inv_assigned: 1, num_map_assigned: 1 },
                  },
                },
              },
              schema: resolver(
                z
                  .object({
                    aps: z
                      .array(
                        z.object({
                          action: z
                            .enum([
                              'placed',
                              'assigned-placed',
                              'named-placed',
                              'assigned-named-placed',
                              'ignored',
                            ])
                            .exactOptional(),
                          floorplan_id: z.string().min(1).exactOptional(),
                          height: z.number().exactOptional(),
                          mac: z.string().min(1),
                          map_id: z.string().min(1).exactOptional(),
                          orientation: z.number().exactOptional(),
                          reason: z.string().min(1).exactOptional(),
                        }),
                      )
                      .min(1)
                      .refine((val) => new Set(val).size === val.length),
                    floorplans: z
                      .array(
                        z.object({
                          action: z.enum(['imported', 'ignored']).exactOptional(),
                          id: z.string().min(1).exactOptional(),
                          map_id: z.string().min(1).exactOptional(),
                          name: z.string().min(1).exactOptional(),
                          reason: z.string().min(1).exactOptional(),
                        }),
                      )
                      .min(1)
                      .refine((val) => new Set(val).size === val.length)
                      .exactOptional(),
                    site_id: z.string().min(1),
                    summary: z
                      .object({
                        num_ap_assigned: z.number(),
                        num_inv_assigned: z.number().exactOptional(),
                        num_map_assigned: z.number().exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .meta({ description: '' }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'importOrgMaps',
      tags: ['Orgs Maps'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'form',
      z.object({
        auto_deviceprofile_assignment: z
          .stringbool()
          .default(false)
          .meta({ description: 'boolean, whether to auto assign device to deviceprofile by name' })
          .exactOptional(),
        csv: z
          .file()
          .meta({ description: 'csv file for ap name mapping, optional' })
          .exactOptional(),
        file: z.file().exactOptional(),
        json: z
          .object({
            import_all_floorpans: z.stringbool().default(false).exactOptional(),
            import_height: z.stringbool().default(true).exactOptional(),
            import_orientation: z.stringbool().default(true).exactOptional(),
            site_id: z.uuid(),
            vendor_name: z.enum(['ekahau', 'ibwave']),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxclusters',
    describeRoute({
      description: 'Get MxEdge Clusters',
      operationId: 'getOrgMxEdgeClusters',
      responses: { '200': MxclustersArrayResponse },
      summary: 'getOrgMxEdgeClusters',
      tags: ['Orgs MxClusters'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxclusters',
    describeRoute({
      description: 'Create MxCluster',
      operationId: 'createOrgMxEdgeCluster',
      responses: { '200': MxclusterResponse },
      summary: 'createOrgMxEdgeCluster',
      tags: ['Orgs MxClusters'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', MxclusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxclusters/:mxcluster_id',
    describeRoute({
      description: 'Get Org MxEdge Cluster Details',
      operationId: 'getOrgMxEdgeCluster',
      responses: { '200': MxclusterResponse },
      summary: 'getOrgMxEdgeCluster',
      tags: ['Orgs MxClusters'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxcluster_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/mxclusters/:mxcluster_id',
    describeRoute({
      description: 'Update Org MxEdge Cluster',
      operationId: 'updateOrgMxEdgeCluster',
      responses: { '200': MxclusterResponse },
      summary: 'updateOrgMxEdgeCluster',
      tags: ['Orgs MxClusters'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxcluster_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', MxclusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/mxclusters/:mxcluster_id',
    describeRoute({
      description: 'Delete Org MXEdge Cluster',
      operationId: 'deleteOrgMxEdgeCluster',
      responses: { '200': OKResponse },
      summary: 'deleteOrgMxEdgeCluster',
      tags: ['Orgs MxClusters'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxcluster_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges',
    describeRoute({
      description: 'Get Org MxEdges',
      operationId: 'getOrgMxEdges',
      responses: { '200': MxedgesArrayResponse },
      summary: 'getOrgMxEdges',
      tags: ['Orgs MxEdges'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        for_sites: z.enum(['any', 'true', 'false']).default('any').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges',
    describeRoute({
      description: 'Create MxEdge',
      operationId: 'createOrgMxEdge',
      responses: { '200': MxedgeResponse },
      summary: 'createOrgMxEdge',
      tags: ['Orgs MxEdges'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', MxedgeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/assign',
    describeRoute({
      description: 'Assign Org MxEdge to Site',
      operationId: 'assignOrgMxEdgeToSite',
      responses: { '200': AssignSuccessResponse },
      summary: 'assignOrgMxEdgeToSite',
      tags: ['Orgs MxEdges'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', z.object({ mxedge_ids: z.array(z.string()), site_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/claim',
    describeRoute({
      description:
        'For a Mist Edge in default state, it will show a random claim code like `135-546-673` which you can “claim” it into your Org',
      operationId: 'claimOrgMxEdge',
      responses: { '200': ClaimMxedgeResponse },
      summary: 'claimOrgMxEdge',
      tags: ['Orgs MxEdges'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', z.object({ code: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/unassign',
    describeRoute({
      description: 'Unassign Org MxEdge from Site',
      operationId: 'unassignOrgMxEdgeFromSite',
      responses: { '200': AssignSuccessResponse },
      summary: 'unassignOrgMxEdgeFromSite',
      tags: ['Orgs MxEdges'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', z.object({ mxedge_ids: z.array(z.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges/upgrade',
    describeRoute({
      description: 'Get Mist Edge Upgrades',
      operationId: 'getOrgMxEdgeUpgrades',
      responses: { '200': MxEdgeUpgradesArrayResponse },
      summary: 'getOrgMxEdgeUpgrades',
      tags: ['Orgs MxEdges'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/upgrade',
    describeRoute({
      description: 'Upgrade Mist Edges',
      operationId: 'upgradeOrgMxEdges',
      responses: { '200': OKResponse },
      summary: 'upgradeOrgMxEdges',
      tags: ['Orgs MxEdges'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z.object({
        allow_downgrades: z
          .object({
            mxagent: z.boolean().default(false).exactOptional(),
            mxdas: z.boolean().default(false).exactOptional(),
            mxocproxy: z.boolean().default(false).exactOptional(),
            radsecproxy: z.boolean().default(false).exactOptional(),
            tunterm: z.boolean().default(false).exactOptional(),
          })
          .meta({
            description:
              'whether downgrade is allowed when running version is higher than expected version for each service',
          })
          .exactOptional(),
        channel: z
          .enum(['stable', 'beta', 'alpha'])
          .default('stable')
          .meta({ description: 'upgrade channel to follow, stable (default) / beta / alpha' })
          .exactOptional(),
        distro: z
          .string()
          .meta({
            description:
              'distro upgrade, optional, to specific codename (e.g. bullseye) with highest qualified versions',
          })
          .exactOptional(),
        mxedge_ids: z
          .array(z.uuid())
          .meta({
            description:
              'list of mxedge IDs to upgrade. If not specified, it means all the org mxedges.',
          }),
        strategy: z
          .enum(['big_bang', 'serial'])
          .default('big_bang')
          .meta({ description: '* `big_bang`: upgrade all at once\n* `serial`: one at a time\n' })
          .exactOptional(),
        versions: z
          .object({
            mxagent: z.string(),
            mxdas: z.string().exactOptional(),
            mxocproxy: z.string().exactOptional(),
            radsecproxy: z.string().exactOptional(),
            tunterm: z.string(),
          })
          .meta({
            description:
              'version to upgrade for each service, optional (ignored if distro upgrade)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges/upgrade/:upgrade_id',
    describeRoute({
      description: 'Get Mist Edge Upgrade',
      operationId: 'getOrgMxEdgeUpgrade',
      responses: { '200': MxEdgeUpgradeResponse },
      summary: 'getOrgMxEdgeUpgrade',
      tags: ['Orgs MxEdges'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        upgrade_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges/version',
    describeRoute({
      description: 'Get Mist Edge Upgrade Information',
      operationId: 'getOrgMxEdgeUpgradeInfo',
      responses: { '200': MxedgeUpdateInfoResponse },
      summary: 'getOrgMxEdgeUpgradeInfo',
      tags: ['Orgs MxEdges'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({ channel: z.enum(['stable', 'beta', 'alpha']).default('stable').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id',
    describeRoute({
      description: 'Get Org MxEdge details',
      operationId: 'getOrgMxEdge',
      responses: { '200': MxedgeResponse },
      summary: 'getOrgMxEdge',
      tags: ['Orgs MxEdges'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id',
    describeRoute({
      description: 'Update Org MxEdge',
      operationId: 'updateOrgMxEdge',
      responses: { '200': MxedgeResponse },
      summary: 'updateOrgMxEdge',
      tags: ['Orgs MxEdges'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', MxedgeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id',
    describeRoute({
      description: 'Delete Org MxEdge',
      operationId: 'deleteOrgMxEdge',
      responses: { '200': OKResponse },
      summary: 'deleteOrgMxEdge',
      tags: ['Orgs MxEdges'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/restart',
    describeRoute({
      description:
        'In the case where a Mist Edge is replaced, you would need to unregister it. Which disconnects the currently the connected Mist Edge and allow another to register.',
      operationId: 'restartOrgMxEdge',
      responses: { '200': OKResponse },
      summary: 'restartOrgMxEdge',
      tags: ['Orgs MxEdges'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/services/tunterm/bounce_port',
    describeRoute({
      description: 'Bounce TunTerm Data Ports',
      operationId: 'bounceOrgMxEdgeDataPorts',
      responses: { '200': OKResponse },
      summary: 'bounceOrgMxEdgeDataPorts',
      tags: ['Orgs MxEdges'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        hold_time: z
          .int()
          .meta({ description: 'in milli seconds, hold time between multiple port bounces' })
          .exactOptional(),
        ports: z.array(z.string()).meta({ description: 'list of ports to bounce' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/services/:name/:action',
    describeRoute({
      description: 'Control Services on a Mist Edge',
      operationId: 'controlOrgMxEdgeServices',
      responses: { '200': OKResponse },
      summary: 'controlOrgMxEdgeServices',
      tags: ['Orgs MxEdges'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        name: z.enum(['tunterm', 'radsecproxy', 'mxagent', 'mxocproxy', 'mxdas']),
        action: z.enum(['restart', 'start', 'stop']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/support',
    describeRoute({
      description: 'Support / Upload Mist Edge support files',
      operationId: 'uploadOrgMxEdgeSupportFiles',
      responses: { '200': OKResponse },
      summary: 'uploadOrgMxEdgeSupportFiles',
      tags: ['Orgs MxEdges'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/unregister',
    describeRoute({
      description:
        'In the case where a Mist Edge is replaced, you would need to unregister it. Which disconnects the currently the connected Mist Edge and allow another to register.',
      operationId: 'unregisterOrgMxEdge',
      responses: { '200': OKResponse },
      summary: 'unregisterOrgMxEdge',
      tags: ['Orgs MxEdges'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/upgrade',
    describeRoute({
      description: 'Upgrade MxEdge',
      operationId: 'upgradeOrgMxEdge',
      responses: { '200': OKResponse },
      summary: 'upgradeOrgMxEdge',
      tags: ['Orgs MxEdges'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        channel: z
          .enum(['stable', 'beta', 'alpha'])
          .default('stable')
          .meta({ description: 'upgrade channel to follow, stable (default) / beta / alpha' })
          .exactOptional(),
        mxedge_ids: z
          .array(z.string())
          .meta({ description: 'list of mxedge IDs to upgrade' })
          .exactOptional(),
        versions: z
          .object({
            mxagent: z.string().default('current').exactOptional(),
            tunterm: z.string().default('current').exactOptional(),
          })
          .meta({
            description:
              'version to upgrade for each service, optional, current (assumed) / latest / default / specific version (e.g. 2.5.100)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxtunnels',
    describeRoute({
      description: 'Get Org MxTiunnels',
      operationId: 'getOrgMxTunnels',
      responses: { '200': MxtunnelsArrayResponse },
      summary: 'getOrgMxTunnels',
      tags: ['Orgs MxTunnels'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxtunnels',
    describeRoute({
      description: 'Create MxTunnel',
      operationId: 'createOrgMxTunnel',
      responses: { '200': MxtunnelResponse },
      summary: 'createOrgMxTunnel',
      tags: ['Orgs MxTunnels'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', MxtunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxtunnels/:mxtunnel_id',
    describeRoute({
      description: 'Get Org MxTunnel Details',
      operationId: 'getOrgMxTunnel',
      responses: { '200': MxtunnelResponse },
      summary: 'getOrgMxTunnel',
      tags: ['Orgs MxTunnels'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxtunnel_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/mxtunnels/:mxtunnel_id',
    describeRoute({
      description: 'Update Org MxTunnel',
      operationId: 'updateOrgMxTunnel',
      responses: { '200': MxtunnelResponse },
      summary: 'updateOrgMxTunnel',
      tags: ['Orgs MxTunnels'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxtunnel_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', MxtunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/mxtunnels/:mxtunnel_id',
    describeRoute({
      description: 'Delete Org MxTunnel',
      operationId: 'deleteOrgMxTunnel',
      responses: { '200': OKResponse },
      summary: 'deleteOrgMxTunnel',
      tags: ['Orgs MxTunnels'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxtunnel_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/nacrules',
    describeRoute({
      description: 'get Org NAC Rules',
      operationId: 'getOrgNacRules',
      responses: { '200': NacRulesArrayResponse },
      summary: 'getOrgNacRules',
      tags: ['Orgs NAC'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/nacrules',
    describeRoute({
      description: 'create Org NAC Rule',
      operationId: 'createOrgNacRule',
      responses: { '200': NacRuleResponse },
      summary: 'createOrgNacRule',
      tags: ['Orgs NAC'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', NacRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/nacrules/:nacrule_id',
    describeRoute({
      description: 'Get Org NAC Rule',
      operationId: 'getOrgNacRule',
      responses: { '200': NacRuleResponse },
      summary: 'getOrgNacRule',
      tags: ['Orgs NAC'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        nacrule_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/nacrules/:nacrule_id',
    describeRoute({
      description: 'Update Org NAC Rule',
      operationId: 'updateOrgNacRule',
      responses: { '200': NacRuleResponse },
      summary: 'updateOrgNacRule',
      tags: ['Orgs NAC'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        nacrule_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', NacRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/nacrules/:nacrule_id',
    describeRoute({
      description: 'Delete Org NAC Rule',
      operationId: 'deleteOrgNacRule',
      responses: { '200': OKResponse },
      summary: 'deleteOrgNacRule',
      tags: ['Orgs NAC'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        nacrule_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/nactags',
    describeRoute({
      description: 'Get Org NAC Tags',
      operationId: 'getOrgNacTags',
      responses: { '200': NacTagsArrayResponse },
      summary: 'getOrgNacTags',
      tags: ['Orgs NAC'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/nactags',
    describeRoute({
      description: 'Create Org NAC Tag',
      operationId: 'createOrgNacTag',
      responses: { '200': NacTagResponse },
      summary: 'createOrgNacTag',
      tags: ['Orgs NAC'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', NacTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/nactags/:nactag_id',
    describeRoute({
      description: 'Get Org NAC Tag',
      operationId: 'getOrgNacTag',
      responses: { '200': NacTagResponse },
      summary: 'getOrgNacTag',
      tags: ['Orgs NAC'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        nactag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/nactags/:nactag_id',
    describeRoute({
      description: 'Update Org NAC Tag ',
      operationId: 'updateOrgNacTag',
      responses: { '200': NacTagResponse },
      summary: 'updateOrgNacTag',
      tags: ['Orgs NAC'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        nactag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', NacTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/nactags/:nactag_id',
    describeRoute({
      description: 'Delete Org NAC Tag',
      operationId: 'DeleteOrgNacTag',
      responses: { '200': OKResponse },
      summary: 'DeleteOrgNacTag',
      tags: ['Orgs NAC'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        nactag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/networks',
    describeRoute({
      description: 'Get Organization Networks',
      operationId: 'getOrgNetworks',
      responses: { '200': NetworksArrayResponse },
      summary: 'getOrgNetworks',
      tags: ['Orgs Networks'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/networks',
    describeRoute({
      description: 'Create Organization Network',
      operationId: 'createOrgNetwork',
      responses: { '200': NetworkResponse },
      summary: 'createOrgNetwork',
      tags: ['Orgs Networks'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', NetworkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/networks/:network_id',
    describeRoute({
      description: 'Get Organization Network Details',
      operationId: 'getOrgNetwork',
      responses: { '200': NetworkResponse },
      summary: 'getOrgNetwork',
      tags: ['Orgs Gateway Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        network_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/networks/:network_id',
    describeRoute({
      description: 'Update Organization Network',
      operationId: 'updateOrgNetwork',
      responses: { '200': NetworkResponse },
      summary: 'updateOrgNetwork',
      tags: ['Orgs Networks'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        network_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', NetworkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/networks/:network_id',
    describeRoute({
      description: 'Delete Organization Network',
      operationId: 'deleteOrgNetwork',
      responses: { '200': OKResponse },
      summary: 'deleteOrgNetwork',
      tags: ['Orgs Networks'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        network_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/networktemplates',
    describeRoute({
      description: 'Get Org Network Templates',
      operationId: 'getOrgNetworkTemplates',
      responses: { '200': NetworktemplatesArrayResponse },
      summary: 'getOrgNetworkTemplates',
      tags: ['Orgs Network Templates'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/networktemplates',
    describeRoute({
      description: 'Update Org Network Templates',
      operationId: 'createOrgNetworkTemplate',
      responses: { '200': NetworktemplateResponse },
      summary: 'createOrgNetworkTemplate',
      tags: ['Orgs Network Templates'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', NetworktemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/networktemplates/:networktemplate_id',
    describeRoute({
      description: 'Get Org Network Templates Details',
      operationId: 'getOrgNetworkTemplate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NetworktemplateSchema) } },
          description: 'OK',
        },
      },
      summary: 'getOrgNetworkTemplate',
      tags: ['Orgs Network Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        networktemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/networktemplates/:networktemplate_id',
    describeRoute({
      description: 'Update Org Network Template',
      operationId: 'updateOrgNetworkTemplates',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NetworktemplateSchema) } },
          description: 'OK',
        },
      },
      summary: 'updateOrgNetworkTemplates',
      tags: ['Orgs Network Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        networktemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', NetworktemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/networktemplates/:networktemplate_id',
    describeRoute({
      description: 'Delete Org Network Template',
      operationId: 'deleteOrgNetworkTemplate',
      responses: { '200': OKResponse },
      summary: 'deleteOrgNetworkTemplate',
      tags: ['Orgs Network Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        networktemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ocdevices/outbound_ssh_cmd',
    describeRoute({
      description:
        'Get Org Juniper Devices command\n\nJuniper devices can be managed/adopted by Mist. Currently outbound-ssh + netconf is used.\nA few lines of CLI commands are generated per-Org, allowing the Juniper devices to phone home to Mist.',
      operationId: 'getOrgJuniperDevicesCommand',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    cmd: 'set system services ssh...\n...\nset system services outbound-ssh client mist ...',
                  },
                },
              },
              schema: resolver(z.object({ cmd: z.string() })),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getOrgJuniperDevicesCommand',
      tags: ['Orgs Devices'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('query', z.object({ site_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/otherdevices',
    describeRoute({
      description: 'Get Org other devices (3rd party devices)',
      operationId: 'getOrgOtherDevices',
      responses: { '200': DeviceOtherArrayResponse },
      summary: 'getOrgOtherDevices',
      tags: ['Orgs Devices Others'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        vendor: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        model: z.string().exactOptional(),
        name: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/otherdevices',
    describeRoute({
      description:
        'If the Site / Device cannot be identified, a manual association can be made. Either a site_id or a device_mac needs to be provided.',
      operationId: 'updateOrgOtherDevices',
      responses: { '200': OKResponse },
      summary: 'updateOrgOtherDevices',
      tags: ['Orgs Devices Others'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z.object({
        device_mac: z.string().exactOptional(),
        macs: z.array(z.string()).exactOptional(),
        site_id: z
          .string()
          .meta({ description: 'Either a site_id OR a device_mac must be provided' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/otherdevices/:device_mac',
    describeRoute({
      description: 'Get Org other device (3rd party device)',
      operationId: 'getOrgOtherDevice',
      responses: { '200': DeviceOtherResponse },
      summary: 'getOrgOtherDevice',
      tags: ['Orgs Devices Others'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/otherdevices/:device_mac',
    describeRoute({
      description: 'If the Site / Device cannot be identified, a manual association can be made',
      operationId: 'updateOrgOtherDevice',
      responses: { '200': { description: 'OK' } },
      summary: 'updateOrgOtherDevice',
      tags: ['Orgs Devices Others'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z.object({ device_mac: z.string().exactOptional(), site_id: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/otherdevices/:device_mac',
    describeRoute({
      description: 'Delete OtherDevice',
      operationId: 'deleteOrgOtherDevice',
      responses: { '200': OKResponse },
      summary: 'deleteOrgOtherDevice',
      tags: ['Orgs Devices Others'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/pma/dashboards',
    describeRoute({
      description: 'This all the premium analytics dashboards for this Org',
      operationId: 'getOrgPmaDashboards',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      name: 'dashboard_1',
                      url: 'https://mist.looker.com/login/embed/%2Fembed%2Fdashboards%2F1?group_ids=%5B3%5D&last_name=%22%22&models=%5B%22generic%22%5D&.....',
                    },
                  ],
                },
              },
              schema: resolver(
                z.array(
                  z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getOrgPmaDashboards',
      tags: ['Orgs Premium Analytics'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/pskportals',
    describeRoute({
      description:
        'get Org Psk Portals\n\nPSK Self-Service Portals are for \n1. **WIFI users** who want to connect to a WLAN with personal PSK, they’re told to connect to a URL\nwhere they can login (likely through company’s SSO) and get the WIFI Name / Passphrase - required input fields name, email so we can generate PSK \n2. **PSK Admins** (they don’t have access to normal Network Admin Portal)',
      operationId: 'getOrgPskPortals',
      responses: { '200': PskPortalsArrayResponse },
      summary: 'getOrgPskPortals',
      tags: ['Orgs Psk Portals'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/pskportals',
    describeRoute({
      description: 'Create Org Psk Portal',
      operationId: 'createOrgPskPortal',
      responses: { '200': PskPortalResponse },
      summary: 'createOrgPskPortal',
      tags: ['Orgs Psk Portals'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', PskPortalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/pskportals/:pskportal_id',
    describeRoute({
      description: 'get Org Psk Portal Details',
      operationId: 'getOrgPskPortal',
      responses: { '200': PskPortalResponse },
      summary: 'getOrgPskPortal',
      tags: ['Orgs Psk Portals'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        pskportal_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/pskportals/:pskportal_id',
    describeRoute({
      description: 'update Org Psk Portal',
      operationId: 'updateOrgPskPortal',
      responses: { '200': PskPortalResponse },
      summary: 'updateOrgPskPortal',
      tags: ['Orgs Psk Portals'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        pskportal_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', PskPortalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/pskportals/:pskportal_id',
    describeRoute({
      description: 'Delete Org Psk Portal',
      operationId: 'deleteOrgPskPortal',
      responses: { '200': OKResponse },
      summary: 'deleteOrgPskPortal',
      tags: ['Orgs Psk Portals'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        pskportal_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/psks',
    describeRoute({
      description: 'Get Org Psks',
      operationId: 'getOrgPsks',
      responses: { '200': PsksArrayResponse },
      summary: 'getOrgPsks',
      tags: ['Orgs Psks'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        role: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/psks',
    describeRoute({
      description: 'Update multi PSKs',
      operationId: 'updateOrgMultiPsks',
      responses: { '200': PsksArrayResponse },
      summary: 'updateOrgMultiPsks',
      tags: ['Orgs Psks'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', z.array(PskSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/psks',
    describeRoute({
      description: 'Create Org PSK',
      operationId: 'createOrgPsk',
      responses: { '200': PskResponse },
      summary: 'createOrgPsk',
      tags: ['Orgs Psks'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('query', z.object({ upsert: z.stringbool().exactOptional() })),
    validator('json', PskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/psks/import',
    describeRoute({
      description:
        'Import PSK from CSV file or JSON\n\n## CSV File Format\n```\nPSK Import CSV File Format:\nname,ssid,passphrase,usage,vlan_id,mac,max_usage,role,expire_time,notify_expiry,expiry_notification_time,notify_on_create_or_edit,email\nCommon,warehouse,foryoureyesonly,single,35,a31425f31278,0,student,1618594236\nJustin,reception,visible,multi,1002,200,teacher,1618594236\nCommon2,ssid,1245678-xx,single,35,a31425f31278,0,student,1618594236,true,7,true,admin@test.com\n```',
      operationId: 'importOrgPsks',
      responses: { '200': PsksArrayResponse },
      summary: 'importOrgPsks',
      tags: ['Orgs Psks'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z
        .array(PskSchema)
        .min(1)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: '' }),
    ),
    validator('form', z.object({ file: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/psks/:psk_id',
    describeRoute({
      description: 'Get Org PSK Details',
      operationId: 'getOrgPsk',
      responses: { '200': PskResponse },
      summary: 'getOrgPsk',
      tags: ['Orgs Psks'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        psk_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/psks/:psk_id',
    describeRoute({
      description: 'Update Org PSK ',
      operationId: 'updateOrgPsk',
      responses: { '200': PskResponse },
      summary: 'updateOrgPsk',
      tags: ['Orgs Psks'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        psk_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', PskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/psks/:psk_id',
    describeRoute({
      description: 'Delete Org PSK',
      operationId: 'deleteOrgPsk',
      responses: { '200': OKResponse },
      summary: 'deleteOrgPsk',
      tags: ['Orgs Psks'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        psk_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/psks/:psk_id/delete_old_passphrase',
    describeRoute({
      description:
        'Delete `old_passphrase` from PSK. \nIf successful, response is same as GET, returns the PSK with `old_passphrase` removed.',
      operationId: 'deleteOrgPskOldPassphrase',
      responses: { '200': PskResponse },
      summary: 'deleteOrgPskOldPassphrase',
      tags: ['Orgs Psks'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        psk_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/rftemplates',
    describeRoute({
      description: 'Get Org RF Template',
      operationId: 'getOrgRfTemplates',
      responses: { '200': RftemplatesArrayResponse },
      summary: 'getOrgRfTemplates',
      tags: ['Orgs RF Templates'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/rftemplates',
    describeRoute({
      description: 'Create Org RF Template',
      operationId: 'createOrgRfTemplate',
      responses: { '200': RftemplateResponse },
      summary: 'createOrgRfTemplate',
      tags: ['Orgs RF Templates'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', RftemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/rftemplates/:rftemplate_id',
    describeRoute({
      description: 'Get Org RF Template Details',
      operationId: 'getOrgRfTemplate',
      responses: { '200': RftemplateResponse },
      summary: 'getOrgRfTemplate',
      tags: ['Orgs RF Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rftemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/rftemplates/:rftemplate_id',
    describeRoute({
      description: 'Update Org RF Template ',
      operationId: 'updateOrgRfTemplate',
      responses: { '200': RftemplateResponse },
      summary: 'updateOrgRfTemplate',
      tags: ['Orgs RF Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rftemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', RftemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/rftemplates/:rftemplate_id',
    describeRoute({
      description: 'Delete Org RF Template',
      operationId: 'deleteOrgRfTemplate',
      responses: { '200': OKResponse },
      summary: 'deleteOrgRfTemplate',
      tags: ['Orgs RF Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rftemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/sdkclients/:sdkclient_id',
    describeRoute({
      description: 'Update SDK Client',
      operationId: 'updateSdkClient',
      responses: { '200': OKResponse },
      summary: 'updateSdkClient',
      tags: ['Orgs SDK Clients'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkclient_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdkinvites',
    describeRoute({
      description: 'Get SDK Invites',
      operationId: 'getSdkInvites',
      responses: { '200': SdkinvitesArrayResponse },
      summary: 'getSdkInvites',
      tags: ['Orgs SDK Invites'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sdkinvites',
    describeRoute({
      description: 'Create SDK Invite',
      operationId: 'createSdkInvite',
      responses: { '200': SdkinviteResponse },
      summary: 'createSdkInvite',
      tags: ['Orgs SDK Invites'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', SdkinviteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id',
    describeRoute({
      description: 'Get SDK Invite Details',
      operationId: 'getSdkInvite',
      responses: { '200': SdkinviteResponse },
      summary: 'getSdkInvite',
      tags: ['Orgs SDK Invites'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkinvite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id',
    describeRoute({
      description: 'Update SDK Invite',
      operationId: 'updateSdkInvite',
      responses: { '200': SdkinviteResponse },
      summary: 'updateSdkInvite',
      tags: ['Orgs SDK Invites'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkinvite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', SdkinviteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id',
    describeRoute({
      description: 'Revoke SDK Invite',
      operationId: 'revokeSdkInvite',
      responses: { '200': OKResponse },
      summary: 'revokeSdkInvite',
      tags: ['Orgs SDK Invites'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkinvite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id/email',
    describeRoute({
      description: 'Send SDK Invite by Email',
      operationId: 'sendSdkInviteEmail',
      responses: { '200': OKResponse },
      summary: 'sendSdkInviteEmail',
      tags: ['Orgs SDK Invites'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkinvite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', ModelObjectEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id/qrcode',
    describeRoute({
      description: 'Revoke SDK Invite',
      operationId: 'getSdkInviteQrCode',
      responses: { '200': FileResponse },
      summary: 'getSdkInviteQrCode',
      tags: ['Orgs SDK Invites'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkinvite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id/sms',
    describeRoute({
      description: 'Send SDK Invite by SMS',
      operationId: 'sendSdkInviteSms',
      responses: { '200': OKResponse },
      summary: 'sendSdkInviteSms',
      tags: ['Orgs SDK Invites'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkinvite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', z.object({ number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdktemplates',
    describeRoute({
      description: 'Get SDK Templates',
      operationId: 'getSdkTemplates',
      responses: { '200': SdktemplatesArrayResponse },
      summary: 'getSdkTemplates',
      tags: ['Orgs SDK Templates'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sdktemplates',
    describeRoute({
      description: 'Create SDK Template',
      operationId: 'createSdkTemplate',
      responses: { '200': SdktemplateResponse },
      summary: 'createSdkTemplate',
      tags: ['Orgs SDK Templates'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', SdktemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdktemplates/:sdktemplate_id',
    describeRoute({
      description: 'Get SDK Template Details',
      operationId: 'getSdkTemplate',
      responses: { '200': SdktemplateResponse },
      summary: 'getSdkTemplate',
      tags: ['Orgs SDK Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdktemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/sdktemplates/:sdktemplate_id',
    describeRoute({
      description: 'Update SDK Template',
      operationId: 'updateSdkTemplate',
      responses: { '200': SdktemplateResponse },
      summary: 'updateSdkTemplate',
      tags: ['Orgs SDK Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdktemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', SdktemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/sdktemplates/:sdktemplate_id',
    describeRoute({
      description: 'Delete SDK Template',
      operationId: 'deleteSdkTemplate',
      responses: { '200': OKResponse },
      summary: 'deleteSdkTemplate',
      tags: ['Orgs SDK Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdktemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/secpolicies',
    describeRoute({
      description: 'Get Org Security Policies',
      operationId: 'getOrgSecPolicies',
      responses: { '200': SecpoliciesArrayResponse },
      summary: 'getOrgSecPolicies',
      tags: ['Orgs SecPolicies'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/secpolicies',
    describeRoute({
      description: 'Create Org Security Policy',
      operationId: 'createOrgSecPolicies',
      responses: { '200': SecpolicyResponse },
      summary: 'createOrgSecPolicies',
      tags: ['Orgs SecPolicies'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', SecpolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/secpolicies/:secpolicy_id',
    describeRoute({
      description: 'Get Org Security Policy',
      operationId: 'getOrgSecPolicy',
      responses: { '200': SecpolicyResponse },
      summary: 'getOrgSecPolicy',
      tags: ['Orgs SecPolicies'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        secpolicy_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/secpolicies/:secpolicy_id',
    describeRoute({
      description: 'Update Org Security Policy',
      operationId: 'updateOrgSecPolicies',
      responses: { '200': SecpolicyResponse },
      summary: 'updateOrgSecPolicies',
      tags: ['Orgs SecPolicies'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        secpolicy_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', SecpolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/secpolicies/:secpolicy_id',
    describeRoute({
      description: 'Delete Org Security Policy',
      operationId: 'deleteOrgSecPolicy',
      responses: { '200': OKResponse },
      summary: 'deleteOrgSecPolicy',
      tags: ['Orgs SecPolicies'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        secpolicy_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/servicepolicies',
    describeRoute({
      description: 'Get Org Service Policies',
      operationId: 'getOrgServicePolicies',
      responses: { '200': ServicePoliciesArrayResponse },
      summary: 'getOrgServicePolicies',
      tags: ['Orgs Service Policies'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/servicepolicies',
    describeRoute({
      description: 'Create Org Serrvice Policy',
      operationId: 'createOrgServicePolicy',
      responses: { '200': ServicePolicyResponse },
      summary: 'createOrgServicePolicy',
      tags: ['Orgs Service Policies'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', ServicePolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/servicepolicies/:servicepolicy_id',
    describeRoute({
      description: 'Get Org Service Policy Details',
      operationId: 'getOrgServicePolicy',
      responses: { '200': ServicePolicyResponse },
      summary: 'getOrgServicePolicy',
      tags: ['Orgs Service Policies'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        servicepolicy_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/servicepolicies/:servicepolicy_id',
    describeRoute({
      description: 'Update Org Serrvice Policy',
      operationId: 'updateOrgServicePolicy',
      responses: { '200': ServicePolicyResponse },
      summary: 'updateOrgServicePolicy',
      tags: ['Orgs Service Policies'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        servicepolicy_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', ServicePolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/servicepolicies/:servicepolicy_id',
    describeRoute({
      description: 'Delete Org Service Policuy',
      operationId: 'deleteOrgServicePolicy',
      responses: { '200': OKResponse },
      summary: 'deleteOrgServicePolicy',
      tags: ['Orgs Service Policies'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        servicepolicy_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/services',
    describeRoute({
      description: 'Get Org Services',
      operationId: 'getOrgServices',
      responses: { '200': ServicesArrayResponse },
      summary: 'getOrgServices',
      tags: ['Orgs Services'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/services',
    describeRoute({
      description: 'Create getOrgServices Service',
      operationId: 'createOrgService',
      responses: { '200': ServiceResponse },
      summary: 'createOrgService',
      tags: ['Orgs Services'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', ServiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/services/:service_id',
    describeRoute({
      description: 'Get Org Service',
      operationId: 'getOrgService',
      responses: { '200': ServiceResponse },
      summary: 'getOrgService',
      tags: ['Orgs Services'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        service_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/services/:service_id',
    describeRoute({
      description: 'update Org Service',
      operationId: 'updateOrgService',
      responses: { '200': ServiceResponse },
      summary: 'updateOrgService',
      tags: ['Orgs Services'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        service_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', ServiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/services/:service_id',
    describeRoute({
      description: 'deleteOrgService',
      operationId: 'deleteOrgService',
      responses: { '200': OKResponse },
      summary: 'deleteOrgService',
      tags: ['Orgs Services'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        service_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/setting',
    describeRoute({
      description: 'Get Org Settings',
      operationId: 'getOrgSettings',
      responses: { '200': OrgSettingResponse },
      summary: 'getOrgSettings',
      tags: ['Orgs Setting'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/setting',
    describeRoute({
      description: 'Update Org Settings',
      operationId: 'updateOrgSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    auto_device_naming: {
                      enable: true,
                      rules: [
                        {
                          expression: 'string',
                          model: 'string',
                          prefix: 'string',
                          src: 'name',
                          subnet: 'string',
                          suffix: 'string',
                          value: 'string',
                        },
                      ],
                    },
                    auto_deviceprofile_assignment: {
                      enable: true,
                      rules: [
                        {
                          expression: 'string',
                          model: 'string',
                          prefix: 'string',
                          src: 'name',
                          subnet: 'string',
                          suffix: 'string',
                          value: 'string',
                        },
                      ],
                    },
                    auto_site_assignment: {
                      enable: true,
                      rules: [
                        {
                          expression: 'string',
                          model: 'string',
                          prefix: 'string',
                          src: 'name',
                          subnet: 'string',
                          suffix: 'string',
                          value: 'string',
                        },
                      ],
                    },
                    cacerts: ['string'],
                    cloudshark: { apitoken: 'string', url: 'string' },
                    created_time: 0,
                    device_cert: { cert: 'string', key: 'string' },
                    disable_pcap: true,
                    id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                    installer: {
                      allow_all_sites: true,
                      extra_site_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
                      grace_period: 0,
                    },
                    mgmt: {
                      mxtunnel_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
                      use_mxtunnel: true,
                      use_wxtunnel: true,
                    },
                    modified_time: 0,
                    msp_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                    name: 'string',
                    password_policy: {
                      enabled: true,
                      freshness: 0,
                      min_length: 8,
                      requires_special_char: true,
                      requires_two_factor_auth: true,
                    },
                    pcap: { bucket: 'string', max_pkt_len: 0 },
                    pcap_bucket_verified: true,
                    remote_syslog: {
                      enabled: true,
                      send_to_all_servers: true,
                      servers: [
                        {
                          facility: 'change-log',
                          host: 'string',
                          port: 0,
                          protocol: 'udp',
                          severity: 'critical',
                          tag: 'string',
                        },
                      ],
                    },
                    security: {
                      disable_local_ssh: true,
                      fips_zeroize_password: 'string',
                      limit_ssh_access: true,
                    },
                    tags: ['string'],
                    ui_idle_timeout: 0,
                  },
                },
              },
              schema: resolver(OrgSettingSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'updateOrgSettings',
      tags: ['Orgs Setting'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', OrgSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/blacklist',
    describeRoute({
      description:
        'Create Org Blacklist Client List. \n\nIf there is already a blacklist, this API will replace it with the new one. \n\nMax number of blacklist clients is 1000. \n\nRetrieve the current blacklisted clients from `blacklist_url` under Org:Setting\n',
      operationId: 'createOrgClientsBlocklist',
      responses: { '200': MacsArrayResponse },
      summary: 'createOrgClientsBlocklist',
      tags: ['Orgs Setting'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/blacklist',
    describeRoute({
      description: 'Delete Org Blacklist Station Clients',
      operationId: 'deleteOrgClientsBlocklist',
      responses: { '200': OKResponse },
      summary: 'deleteOrgClientsBlocklist',
      tags: ['Orgs Setting'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/cradlepoint/setup',
    describeRoute({
      description: 'This sets up cradlepoint webhooks to send events to Mist',
      operationId: 'setupOrgCradlepointConnectionToMist',
      responses: { '200': OKResponse },
      summary: 'setupOrgCradlepointConnectionToMist',
      tags: ['Orgs Devices Others'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z.object({
        cp_api_id: z
          .string()
          .meta({ examples: ['84446d61-2206-4ea5-855a-0043f980be54'] })
          .exactOptional(),
        cp_api_key: z
          .string()
          .meta({ examples: ['79c329da9893e34099c7d8ad5cb9c941'] })
          .exactOptional(),
        ecm_api_id: z
          .string()
          .meta({ examples: ['73446d61-2206-4ea5-855a-0043f980be62'] })
          .exactOptional(),
        ecm_api_key: z
          .string()
          .meta({ examples: ['68b329da9893e34099c7d8ad5cb9c9405'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/cradlepoint/sync',
    describeRoute({
      description:
        'This syncs cradlepoint devices with Mist. We’ll also attempt to use the LLDP data from cradlepoint to identify the linkage against Mist Site / Device',
      operationId: 'syncOrgCradlepointRouters',
      responses: { '200': OKResponse },
      summary: 'syncOrgCradlepointRouters',
      tags: ['Orgs Devices Others'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/juniper/link_accounts',
    describeRoute({
      description: 'Link Juniper Accounts',
      operationId: 'linkOrgToJuniperJuniperAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    account: { linked_by: 'John Smith (john@abccorp.com)', name: 'ABC Corp' },
                  },
                },
              },
              schema: resolver(
                z.object({
                  account: z
                    .object({
                      linked_by: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'account linked',
        },
        '400': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { detail: 'Account[ABC Corp] already linked' } } },
              schema: resolver(z.object({ detail: z.string().exactOptional() })),
            },
          },
          description: 'account already linked',
        },
      },
      summary: 'linkOrgToJuniperJuniperAccount',
      tags: ['Orgs'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z.object({ password: z.string().exactOptional(), username: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/juniper/linked_account',
    describeRoute({
      description: 'Unlink Juniper Customer ID',
      operationId: 'unlinkOrgFromJuniperCustomerId',
      responses: { '200': OKResponse },
      summary: 'unlinkOrgFromJuniperCustomerId',
      tags: ['Orgs'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z.object({
        account_name: z.string().meta({ examples: ['ABC Corp'] }),
        linked_by: z
          .string()
          .meta({
            description: 'required only if there are duplicate account_names',
            examples: ['John Smith (john@abccorp.com)'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/pcap_bucket/setup',
    describeRoute({
      description:
        'Provide Customer Bucket Name\n\nSetting up Custom PCAP Bucket Involves the following:\n* provide the bucket name\n* we’ll attempt to write a file MIST_TOKEN\n* you have to verify the ownership of the bucket by providing the content of the MIST_TOKEN',
      operationId: 'setOrgCustomBucket',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Failed: {
                  value: {
                    bucket: 'company-private-pcap',
                    detail: 'failed to write bucket - 403 AccessDenied',
                  },
                },
                Success: { value: {} },
              },
              schema: resolver(
                z.object({
                  bucket: z.string().exactOptional(),
                  detail: z.string().exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'setOrgCustomBucket',
      tags: ['Orgs Setting'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', z.object({ bucket: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/pcap_bucket/verify',
    describeRoute({
      description:
        'Verify Customer PCAP Bucket\n\n**Note**: If successful, a “VERIFIED” file will be created in the bucket',
      operationId: 'verifyOrgCustomBucket',
      responses: { '200': OKResponse },
      summary: 'verifyOrgCustomBucket',
      tags: ['Orgs Setting'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', z.object({ bucket: z.string(), verify_token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/zscaler/setup',
    describeRoute({
      description: 'To setup Zscaler credential\n',
      operationId: 'setupOrgZscalerCredential',
      responses: { '200': OKResponse },
      summary: 'setupOrgZscalerCredential',
      tags: ['Orgs Devices Zscaler'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z.object({
        cloud_name: z.string().exactOptional(),
        partner_key: z.string().exactOptional(),
        password: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/setting/:app_name/link',
    describeRoute({
      deprecated: true,
      description:
        'Kept for backward compatibility. \nUse `/api/v1/orgs/{org_id}/setting/{app_name}/link` instead.\n\nGet Org Level OAuth Application Linked Status',
      operationId: 'getOrgOauthAppLinkedStatus_deprecated',
      responses: { '200': OauthAppLinkStatusResponse },
      summary: 'getOrgOauthAppLinkedStatusAndUrl_deprecated',
      tags: ['Orgs OAuth'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        app_name: z.string(),
      }),
    ),
    validator('query', z.object({ forward: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/:app_name/link',
    describeRoute({
      deprecated: true,
      description:
        'Kept for backward compatibility. \nUse `/api/v1/orgs/{org_id}/setting/{app_name}/link` instead.\n\nDelete Org Level OAuth Application Authorization With Mist Portal',
      operationId: 'deleteOrgOauthAppAuthorization_deprecated',
      responses: { '200': { description: 'Successful' }, '400': { description: 'Unsuccessful' } },
      summary: 'deleteOrgOauthAppAuthorization',
      tags: ['Orgs OAuth'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        app_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/setting/:app_name/link_accounts',
    describeRoute({
      description: 'Get Org Level OAuth Application Linked Status',
      operationId: 'getOrgOauthAppLinkedStatus',
      responses: { '200': OauthAppLinkStatusResponse },
      summary: 'getOrgOauthAppLinkedStatusAndUrl',
      tags: ['Orgs OAuth'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        app_name: z.string(),
      }),
    ),
    validator('query', z.object({ forward: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/:app_name/link_accounts',
    describeRoute({
      description: 'Delete Org Level OAuth Application Authorization With Mist Portal',
      operationId: 'deleteOrgOauthAppAuthorization',
      responses: { '200': { description: 'Successful' }, '400': { description: 'Unsuccessful' } },
      summary: 'deleteOrgOauthAppAuthorization',
      tags: ['Orgs OAuth'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        app_name: z.string(),
      }),
    ),
    validator(
      'json',
      z.object({
        account_id: z.string().meta({ description: 'Linked app(zoom/teams) account id' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sitegroups',
    describeRoute({
      description: 'Get Org Site Groups',
      operationId: 'getOrgSiteGroups',
      responses: { '200': SitegroupsArrayResponse },
      summary: 'getOrgSiteGroups',
      tags: ['Orgs Sitegroups'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sitegroups',
    describeRoute({
      description: 'Create Org Site Group',
      operationId: 'createOrgSiteGroup',
      responses: { '200': SitegroupResponse },
      summary: 'createOrgSiteGroup',
      tags: ['Orgs Sitegroups'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', SitegroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sitegroups/:sitegroup_id',
    describeRoute({
      description: 'Get Org Site Group',
      operationId: 'getOrgSiteGroup',
      responses: { '200': SitegroupResponse },
      summary: 'getOrgSiteGroup',
      tags: ['Orgs Sitegroups'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sitegroup_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/sitegroups/:sitegroup_id',
    describeRoute({
      description: 'Update Org Site Group',
      operationId: 'updateOrgSiteGroup',
      responses: { '200': SitegroupResponse },
      summary: 'updateOrgSiteGroup',
      tags: ['Orgs Sitegroups'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sitegroup_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', z.object({ id: z.uuid(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/sitegroups/:sitegroup_id',
    describeRoute({
      description: 'Delete Org Site Group',
      operationId: 'deleteOrgSiteGroup',
      responses: { '200': OKResponse },
      summary: 'deleteOrgSiteGroup',
      tags: ['Orgs Sitegroups'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sitegroup_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sites',
    describeRoute({
      description: 'Get Org Sites',
      operationId: 'getOrgSites',
      responses: { '200': SitesArrayResponse },
      summary: 'getOrgSites',
      tags: ['Orgs Sites'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sites',
    describeRoute({
      description: 'Create Org Site',
      operationId: 'createOrgSite',
      responses: { '200': SiteResponse },
      summary: 'createOrgSite',
      tags: ['Orgs Sites'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sites/count',
    describeRoute({
      description: 'Count Sites',
      operationId: 'countOrgSites',
      responses: { '200': CountResponse },
      summary: 'countOrgSites',
      tags: ['Orgs Sites'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z
          .enum([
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
          ])
          .default('id')
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sites/search',
    describeRoute({
      description: 'Search Sites',
      operationId: 'searchOrgSites',
      responses: { '200': SitesSearchResponse },
      summary: 'searchOrgSites',
      tags: ['Orgs Sites'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        analytic_enabled: z.stringbool().exactOptional(),
        app_waking: z.stringbool().exactOptional(),
        asset_enabled: z.stringbool().exactOptional(),
        auto_upgrade_enabled: z.stringbool().exactOptional(),
        auto_upgrade_version: z.string().exactOptional(),
        country_code: z.string().exactOptional(),
        honeypot_enabled: z.stringbool().exactOptional(),
        id: z.string().exactOptional(),
        locate_unconnected: z.stringbool().exactOptional(),
        mesh_enabled: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        rogue_enabled: z.stringbool().exactOptional(),
        remote_syslog_enabled: z.stringbool().exactOptional(),
        rtsa_enabled: z.stringbool().exactOptional(),
        vna_enabled: z.stringbool().exactOptional(),
        wifi_enabled: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sites/:site_name/maps/import',
    describeRoute({
      description:
        'Import data from files is a multipart POST which has an file, an optional json, and an optional csv, to create floorplan, assign matching inventory to specific site, place ap if name or mac matches\n\n#### Request\n\n```\n"json": a JSON string describing your upload\n"file": a binary file\n```',
      operationId: 'importOrgMapToSite',
      responses: { '200': MapImportResponse },
      summary: 'importOrgMapToSite',
      tags: ['Orgs Sites'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: z.string(),
      }),
    ),
    validator('form', z.object({ csl: z.file().exactOptional(), file: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sitetemplates',
    describeRoute({
      description: 'get Org Site Templates',
      operationId: 'getOrgSiteTemplates',
      responses: { '200': SiteTemplatesArrayResponse },
      summary: 'getOrgSiteTemplates',
      tags: ['Orgs Site Templates'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sitetemplates',
    describeRoute({
      description: 'Create Org Site Template',
      operationId: 'createOrgSiteTemplates',
      responses: { '200': SiteTemplateResponse },
      summary: 'createOrgSiteTemplates',
      tags: ['Orgs Site Templates'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', SitetemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sitetemplates/:sitetemplate_id',
    describeRoute({
      description: 'Get Org Site Template',
      operationId: 'getOrgSiteTemplate',
      responses: { '200': SiteTemplateResponse },
      summary: 'getOrgSiteTemplate',
      tags: ['Orgs Site Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sitetemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/sitetemplates/:sitetemplate_id',
    describeRoute({
      description: 'Update Org Site Template',
      operationId: 'updateOrgSiteTemplate',
      responses: { '200': SiteTemplateResponse },
      summary: 'updateOrgSiteTemplate',
      tags: ['Orgs Site Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sitetemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', SitetemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/sitetemplates/:sitetemplate_id',
    describeRoute({
      description: 'Delete Org Site Template',
      operationId: 'deleteOrgSiteTemplate',
      responses: { '200': OKResponse },
      summary: 'deleteOrgSiteTemplate',
      tags: ['Orgs Site Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sitetemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssoroles',
    describeRoute({
      description: 'Get Org SSO Roles',
      operationId: 'getOrgSsoRoles',
      responses: { '200': SsorolesArrayResponse },
      summary: 'getOrgSsoRoles',
      tags: ['Orgs SSO Roles'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/ssoroles',
    describeRoute({
      description: 'Create Org SSO Role',
      operationId: 'createOrgSsoRole',
      responses: { '200': SsoroleResponse },
      summary: 'createOrgSsoRole',
      tags: ['Orgs SSO Roles'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', SsoroleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssoroles/:ssorole_id',
    describeRoute({
      description: 'Get Org SSO Role Details',
      operationId: 'getOrgSsoRole',
      responses: { '200': SsoroleResponse },
      summary: 'getOrgSsoRole',
      tags: ['Orgs SSO Roles'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ssorole_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/ssoroles/:ssorole_id',
    describeRoute({
      description: 'Update Org SSO Role',
      operationId: 'updateOrgSsoRole',
      responses: { '200': SsoroleResponse },
      summary: 'updateOrgSsoRole',
      tags: ['Orgs SSO Roles'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ssorole_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', SsoroleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/ssoroles/:ssorole_id',
    describeRoute({
      description: 'Delete Org SSO Role',
      operationId: 'deleteOrgSsoRole',
      responses: { '200': OKResponse },
      summary: 'deleteOrgSsoRole',
      tags: ['Orgs SSO Roles'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ssorole_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssos',
    describeRoute({
      description: 'Get Org SSO Configuration',
      operationId: 'getOrgSsos',
      responses: { '200': SsosArrayResponse },
      summary: 'getOrgSsos',
      tags: ['Orgs SSO'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/ssos',
    describeRoute({
      description: 'Create Org SSO Configuration',
      operationId: 'createOrgSso',
      responses: { '200': SsoResponse },
      summary: 'createOrgSso',
      tags: ['Orgs SSO'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', SsoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssos/:sso_id',
    describeRoute({
      description: 'Get Org SSO Configuration Details',
      operationId: 'getOrgSso',
      responses: { '200': SsoResponse },
      summary: 'getOrgSso',
      tags: ['Orgs SSO'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/ssos/:sso_id',
    describeRoute({
      description: 'Update Org SSO Configuration',
      operationId: 'updateOrgSso',
      responses: { '200': SsoResponse },
      summary: 'updateOrgSso',
      tags: ['Orgs SSO'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', SsoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/ssos/:sso_id',
    describeRoute({
      description: 'Delete Org SSO Configuration',
      operationId: 'deleteOrgSso',
      responses: { '200': OKResponse },
      summary: 'deleteOrgSso',
      tags: ['Orgs SSO'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssos/:sso_id/failures',
    describeRoute({
      description: 'Get Org SSO Latest Failures',
      operationId: 'getOrgSsoLatestFailures',
      responses: { '200': SsoLatestFailuresResponse },
      summary: 'getOrgSsoLatestFailures',
      tags: ['Orgs SSO'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssos/:sso_id/metadata',
    describeRoute({
      description: 'Get Org SSO SAML Metadata',
      operationId: 'getOrgSsoSamlMetadata',
      responses: { '200': SsoSamlMetadataResponse },
      summary: 'getOrgSsoSamlMetadata',
      tags: ['Orgs SSO'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssos/:sso_id/metadata.xml',
    describeRoute({
      description:
        'Download Org SSO SAML Metdata\n\nExample of metadata.xml:\n```xml\n<?xml version="1.0" encoding="UTF-8"?><md:EntityDescriptor xmlns:md="urn:oasis:names:tc:SAML:2.0:metadata" entityID="https://api.mist.com/api/v1/saml/5hdF5g/login" validUntil="2027-10-12T21:59:01Z" xmlns:ds="http://www.w3.org/2000/09/xmldsig#">\n    <md:SPSSODescriptor AuthnRequestsSigned="false" WantAssertionsSigned="true" protocolSupportEnumeration="urn:oasis:names:tc:SAML:2.0:protocol">\n        <md:SingleLogoutService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://api.mist.com/api/v1/saml/5hdF5g/logout" />\n        <md:NameIDFormat>urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified</md:NameIDFormat>\n        <md:AssertionConsumerService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://api.mist.com/api/v1/saml/5hdF5g/login" index="0" isDefault="true"/>\n        <md:AttributeConsumingService index="0">\n            <md:ServiceName xml:lang="en-US">Mist</md:ServiceName>\n            <md:RequestedAttribute Name="Role" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:basic" isRequired="true"/>\n            <md:RequestedAttribute Name="FirstName" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:basic" isRequired="false"/>\n            <md:RequestedAttribute Name="LastName" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:basic" isRequired="false"/>\n        </md:AttributeConsumingService>\n    </md:SPSSODescriptor>\n</md:EntityDescriptor>\n```',
      operationId: 'downloadOrgSsoSamlMetadata',
      responses: { '200': FileResponse },
      summary: 'downloadOrgSsoSamlMetadata',
      tags: ['Orgs SSO'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssr/upgrade',
    describeRoute({
      description: 'Get Org SSR Upgrades',
      operationId: 'getOrgSsrUpgrades',
      responses: { '200': SsrUpgradesArrayResponse },
      summary: 'getOrgSsrUpgrades',
      tags: ['Orgs Devices SSR'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/ssr/upgrade',
    describeRoute({
      description: 'Upgrade Org SSRs',
      operationId: 'upgradeOrgSsrs',
      responses: { '200': SsrUpgradeResponse },
      summary: 'upgradeOrgSsrs',
      tags: ['Orgs Devices SSR'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z
        .object({
          channel: z
            .enum(['stable', 'beta', 'alpha'])
            .default('stable')
            .meta({ description: 'upgrade channel to follow' })
            .exactOptional(),
          device_ids: z.array(z.uuid()).meta({ description: 'list of 128T device IDs to upgrade' }),
          reboot_at: z
            .int()
            .meta({
              description:
                'reboot start time in epoch seconds, default is start_time, -1 disables reboot',
            })
            .exactOptional(),
          start_time: z
            .int()
            .meta({
              description:
                '128T firmware download start time in epoch seconds, default is now, -1 disables download',
            })
            .exactOptional(),
          strategy: z
            .enum(['big_bang', 'serial'])
            .default('big_bang')
            .meta({ description: '* `big_bang`: upgrade all at once\n* `serial`: one at a time' })
            .exactOptional(),
          version: z
            .string()
            .min(1)
            .meta({ description: '128T firmware version to upgrade (e.g. 5.3.0-93)' })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/ssr/upgrade/:upgrade_id/cancel',
    describeRoute({
      description:
        'Best effort to cancel an upgrade. Devices which are already upgraded wont be touched↵\n',
      operationId: 'cancelOrgSsrUpgrade',
      responses: { '200': OKResponse },
      summary: 'cancelOrgSsrUpgrade',
      tags: ['Orgs Devices SSR'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        upgrade_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssr/versions',
    describeRoute({
      description: 'Get Org SSD Ugprade information',
      operationId: 'getOrgSsrUpgradeInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      _version: '128T-5.3.1-17.el7.x86_64',
                      default: true,
                      package: '128T',
                      version: '5.3.1-17',
                    },
                    {
                      _version: '128T-wheeljack-0.1.0-1212.x86_64',
                      package: '128T-wheeljack',
                      version: '0.1.0-1212',
                    },
                  ],
                },
              },
              schema: resolver(
                z
                  .array(
                    z.object({
                      _version: z.string().min(1),
                      default: z.boolean().exactOptional(),
                      package: z.string().min(1),
                      version: z.string().min(1),
                    }),
                  )
                  .min(1)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({ description: '' }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getOrgSsrUpgradeInfo',
      tags: ['Orgs Devices'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('query', z.object({ channel: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats',
    describeRoute({
      description: 'Get Org Stats',
      operationId: 'getOrgStats',
      responses: { '200': OrgStatsResponse },
      summary: 'getOrgStats',
      tags: ['Orgs Stats'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/assets',
    describeRoute({
      description: 'Get Org Assets Stats',
      operationId: 'getOrgAssetsStats',
      responses: { '200': AssetsArrayStatsResponse },
      summary: 'getOrgAssetsStats',
      tags: ['Orgs Stats'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/assets/count',
    describeRoute({
      description: 'Count Org Assets',
      operationId: 'countOrgAssetsByDistanceField',
      responses: { '200': CountResponse },
      summary: 'countOrgAssetsByDistanceField',
      tags: ['Orgs Assets'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z
          .enum(['site_id', 'mac', 'map_id', 'ibeacon_uuid', 'ibeacon_major', 'ibeacon_minor'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/assets/search',
    describeRoute({
      description: 'Search for Org Assets',
      operationId: 'searchOrgAssets',
      responses: { '200': AssetsArrayStatsSearchResponse },
      summary: 'searchOrgAssets',
      tags: ['Orgs Assets'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        site_id: z.uuid().exactOptional(),
        mac: z.string().exactOptional(),
        device_name: z.string().exactOptional(),
        name: z.string().exactOptional(),
        map_id: z.uuid().exactOptional(),
        ibeacon_uuid: z.uuid().exactOptional(),
        ibeacon_major: z.string().exactOptional(),
        ibeacon_minor: z.string().exactOptional(),
        eddystone_uid_namespace: z.string().exactOptional(),
        eddystone_uid_instance: z.string().exactOptional(),
        eddystone_url: z.string().exactOptional(),
        ap_mac: z.string().exactOptional(),
        beam: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rssi: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/bgp_peers/count',
    describeRoute({
      description: 'Count Org BGP Stats',
      operationId: 'countOrgBgpStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    distinct: 'mac',
                    end: 1619519007.8000295,
                    limit: 10,
                    results: [{ count: 2, mac: '02000111d2dc' }],
                    start: 1619518707.800029,
                    total: 1,
                  },
                },
              },
              schema: resolver(
                z.object({
                  distinct: z.string().exactOptional(),
                  end: z.number().exactOptional(),
                  limit: z.int().exactOptional(),
                  results: z
                    .array(
                      z.object({ count: z.int().exactOptional(), mac: z.string().exactOptional() }),
                    )
                    .exactOptional(),
                  start: z.number().exactOptional(),
                  total: z.int().exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'countOrgBgpStats',
      tags: ['Orgs Devices Utilities'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/bgp_peers/search',
    describeRoute({
      description: 'Search Org BGP Stats',
      operationId: 'searchOrgBgpStats',
      responses: { '200': BgpStatsArraySearchResponse },
      summary: 'searchOrgBgpStats',
      tags: ['Orgs Devices Utilities'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/devices',
    describeRoute({
      description:
        'Org Devices stats\nThis API renders some high-level device stats, pagination is assumed and returned in response header (as the response is an array)\n',
      operationId: 'getOrgDevicesStats',
      responses: { '200': DevicesArrayStatsResponse },
      summary: 'getOrgDevicesStats',
      tags: ['Orgs Stats'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        type: z.enum(['ap', 'switch', 'gateways', 'all']).default('ap').exactOptional(),
        status: z.enum(['all', 'connected', 'disconnected']).default('all').exactOptional(),
        site_id: z.uuid().exactOptional(),
        mac: z.string().exactOptional(),
        evpntopo_id: z.uuid().exactOptional(),
        evpn_unused: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/mxedges',
    describeRoute({
      description: 'Get Org MxEdge Stats',
      operationId: 'getOrgMxEdgesStats',
      responses: { '200': MxedgesArrayStatsResponse },
      summary: 'getOrgMxEdgesStats',
      tags: ['Orgs Stats'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        for_site: z.enum(['true', 'false', 'any']).default('false').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/mxedges/:mxedge_id',
    describeRoute({
      description: 'Get Org MxEdge Details Stats',
      operationId: 'getOrgMxEdgeStats',
      responses: { '200': MxedgeStatsResponse },
      summary: 'getOrgMxEdgeStats',
      tags: ['Orgs Stats'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/otherdevices/:device_mac',
    describeRoute({
      description: 'Get Otherdevice Stats',
      operationId: 'getOrgOtherDeviceStats',
      responses: { '200': DeviceOtherStatsResponse },
      summary: 'getOrgOtherDeviceStats',
      tags: ['Orgs Devices Others'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/ports/search',
    describeRoute({
      description: 'Search Switch / Gateway Ports',
      operationId: 'searchOrgSwOrGwPorts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    end: 1513177200,
                    limit: 10,
                    results: [
                      {
                        mac: '5c4527a96580',
                        neighbor_mac: '64d814353400',
                        neighbor_port_desc: 'GigabitEthernet1/0/21',
                        neighbor_system_name: 'CORP-D-SW-2',
                        org_id: 'c168ddee-c14c-11e5-8e81-1258369c38a9',
                        poe_disabled: true,
                        port_id: 'me0',
                        port_mac: '5c4527a96580',
                        rx_bytes: 4563443626,
                        rx_pkts: 30360265,
                        site_id: 'c1698122-c14c-11e5-8e81-1258369c38a9',
                        speed: 1000,
                        tx_bytes: 11299516780,
                        tx_pkts: 14610886,
                        up: true,
                      },
                      {
                        full_duplex: true,
                        mac: '0c8126c6ff6c',
                        neighbor_mac: '5c5b350eb361',
                        neighbor_port_desc: 'ETH0',
                        neighbor_system_name: 'kevinsap',
                        org_id: 'c168ddee-c14c-11e5-8e81-1258369c38a9',
                        poe_mode: '802.3at',
                        poe_on: true,
                        port_id: 'ge-0/0/0',
                        port_mac: '0c8126c6ff6f',
                        power_draw: 5.4,
                        rx_bps: 1176,
                        rx_bytes: 2628451,
                        rx_pkts: 11829,
                        site_id: 'c1698122-c14c-11e5-8e81-1258369c38a9',
                        speed: 1000,
                        tx_bps: 14264,
                        tx_bytes: 96810192,
                        tx_pkts: 492176,
                        up: true,
                      },
                    ],
                    start: 1511967600,
                    total: 100,
                  },
                },
              },
              schema: resolver(
                z.object({
                  end: z.int(),
                  limit: z.int(),
                  next: z.string().exactOptional(),
                  results: z.array(StatsSwitchPortSchema),
                  start: z.int(),
                  total: z.int(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'searchOrgSwOrGwPorts',
      tags: ['Sites Devices Stats'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        full_duplex: z.stringbool().exactOptional(),
        mac: z.string().exactOptional(),
        neighbor_mac: z.string().exactOptional(),
        neighbor_port_desc: z.string().exactOptional(),
        neighbor_system_name: z.string().exactOptional(),
        poe_disabled: z.stringbool().exactOptional(),
        poe_mode: z.string().exactOptional(),
        poe_on: z.stringbool().exactOptional(),
        port_id: z.string().exactOptional(),
        port_mac: z.string().exactOptional(),
        power_draw: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        tx_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_bytes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tx_bps: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_bps: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tx_errors: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_errors: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tx_mcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tx_bcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_mcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_bcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        speed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        mac_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        mac_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        up: z.stringbool().exactOptional(),
        stp_state: z
          .enum(['forwarding', 'blocking', 'learning', 'listening', 'disabled'])
          .exactOptional(),
        stp_role: z
          .enum(['designated', 'backup', 'alternate', 'root', 'root-prevented'])
          .exactOptional(),
        auth_state: z.enum(['init', 'authenticated', 'authenticating', 'held']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/switch_ports/count',
    describeRoute({
      description: 'Count by Distinct Attributes of Switch/Gateway Ports',
      operationId: 'countOrgByDisctinctAttributesOfSwitchPorts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    distinct: 'mac',
                    end: 1513177200,
                    limit: 100,
                    results: [
                      { count: 217, mac: '112233445566' },
                      { count: 35, mac: '001122334455' },
                    ],
                    start: 1511967600,
                    total: 20,
                  },
                },
              },
              schema: resolver(
                z.object({
                  distinct: z.string(),
                  end: z.int(),
                  limit: z.int(),
                  results: z
                    .array(z.object({ count: z.int(), mac: z.string() }))
                    .min(1)
                    .refine((val) => new Set(val).size === val.length),
                  start: z.int(),
                  total: z.int(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'countOrgByDisctinctAttributesOfSwitchPorts',
      tags: ['Orgs Stats'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z
          .enum([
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
          ])
          .default('mac')
          .exactOptional(),
        full_duplex: z.stringbool().exactOptional(),
        mac: z.string().exactOptional(),
        neighbor_mac: z.string().exactOptional(),
        neighbor_port_desc: z.string().exactOptional(),
        neighbor_system_name: z.string().exactOptional(),
        poe_disabled: z.stringbool().exactOptional(),
        poe_mode: z.string().exactOptional(),
        poe_on: z.stringbool().exactOptional(),
        port_id: z.string().exactOptional(),
        port_mac: z.string().exactOptional(),
        power_draw: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        tx_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_bytes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tx_bps: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_bps: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tx_mcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tx_bcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_mcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_bcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        speed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        stp_state: z
          .enum(['forwarding', 'blocking', 'learning', 'listening', 'disabled'])
          .exactOptional(),
        stp_role: z
          .enum(['designated', 'backup', 'alternate', 'root', 'root-prevented'])
          .exactOptional(),
        auth_state: z.enum(['init', 'authenticated', 'authenticating', 'held']).exactOptional(),
        up: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/tunnels/count',
    describeRoute({
      description: 'Count Mist Tunnels Stats',
      operationId: 'countOrgTunnelsStats',
      responses: { '200': CountResponse },
      summary: 'countOrgTunnelsStats',
      tags: ['Orgs Stats Tunnels'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z.literal('auth_algo').exactOptional(),
        type: z.enum(['wxtunnel', 'wan']).default('wxtunnel').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/tunnels/search',
    describeRoute({
      description: 'Search Org Tunnels Stats',
      operationId: 'searchOrgTunnelsStats',
      responses: { '200': TunnelsSearchResponse },
      summary: 'searchOrgTunnelsStats',
      tags: ['Orgs Stats Tunnels'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        mxcluster_id: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        wxtunnel_id: z.string().exactOptional(),
        ap: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        node: z.string().exactOptional(),
        peer_ip: z.string().exactOptional(),
        peer_host: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        tunnel_name: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        auth_algo: z.string().exactOptional(),
        encrypt_algo: z.string().exactOptional(),
        ike_version: z.string().exactOptional(),
        up: z.string().exactOptional(),
        type: z.enum(['wxtunnel', 'wan']).default('wxtunnel').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/vpn_peers/count',
    describeRoute({
      description: 'Count Org Peer Path Statgs',
      operationId: 'countOrgPeerPathStats',
      responses: { '200': CountResponse },
      summary: 'countOrgPeerPathStats',
      tags: ['Orgs VPNs'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/vpn_peers/search',
    describeRoute({
      description: 'Search Org Peer Path Stats',
      operationId: 'searchOrgPeerPathStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    end: 1619518989.4989712,
                    limit: 10,
                    results: [
                      {
                        auth_algo: 'hmac-sha1-96',
                        enc_algo: 'aes-cbc-128',
                        ike_version: '1',
                        is_active: true,
                        last_seen: 1619518709.222,
                        mac: '020001c04668',
                        org_id: '0c160b7f-1027-4cd1-923b-744534c4b070',
                        peer_mac: '020001367edd',
                        peer_port_id: 'DC_Internet',
                        peer_site_id: '725a8d34-a126-4f2c-b990-d1219421cb75',
                        port_id: 'Lte',
                        site_id: '725a8d34-a126-4f2c-b990-d1219421cb75',
                        type: 'svr',
                        up: true,
                        uptime: 1527128046,
                      },
                      {
                        is_active: true,
                        last_seen: 1619518709.222,
                        latency: 91,
                        mac: '020001c04668',
                        mos: 436,
                        mtu: 1500,
                        org_id: '0c160b7f-1027-4cd1-923b-744534c4b070',
                        peer_mac: '020001367edd',
                        peer_port_id: 'DC_Internet',
                        peer_router_name: 'RIDCBBP1',
                        peer_site_id: '725a8d34-a126-4f2c-b990-d1219421cb75',
                        port_id: 'Lte',
                        router_name: 'RIST01544AP1',
                        site_id: '725a8d34-a126-4f2c-b990-d1219421cb75',
                        type: 'svr',
                        up: true,
                        uptime: 1527128046,
                      },
                    ],
                    start: 1619518689.4989705,
                    total: 2,
                  },
                },
              },
              schema: resolver(
                z.object({
                  end: z.number(),
                  limit: z.int(),
                  next: z.string().exactOptional(),
                  results: z
                    .array(
                      z.object({
                        is_active: z
                          .boolean()
                          .meta({ description: 'Redundancy status of the associated interface' })
                          .exactOptional(),
                        last_seen: z.number().exactOptional(),
                        latency: z.number().exactOptional(),
                        mac: z
                          .string()
                          .min(1)
                          .meta({ description: 'router mac address' })
                          .exactOptional(),
                        mos: z.number().exactOptional(),
                        mtu: z.int().exactOptional(),
                        org_id: z.string().min(1).exactOptional(),
                        peer_mac: z
                          .string()
                          .min(1)
                          .meta({ description: 'peer router mac address' })
                          .exactOptional(),
                        peer_port_id: z
                          .string()
                          .min(1)
                          .meta({ description: 'peer router device interface' })
                          .exactOptional(),
                        peer_router_name: z.string().min(1).exactOptional(),
                        peer_site_id: z.string().min(1).exactOptional(),
                        port_id: z
                          .string()
                          .min(1)
                          .meta({ description: 'router device interface' })
                          .exactOptional(),
                        router_name: z.string().min(1).exactOptional(),
                        site_id: z.string().min(1).exactOptional(),
                        type: z
                          .string()
                          .min(1)
                          .meta({ description: '`ipsec`for SRX, `svr` for 128T' })
                          .exactOptional(),
                        up: z.boolean().exactOptional(),
                        uptime: z.int().exactOptional(),
                      }),
                    )
                    .min(1)
                    .refine((val) => new Set(val).size === val.length),
                  start: z.number(),
                  total: z.int(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'searchOrgPeerPathStats',
      tags: ['Orgs VPNs'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/subscriptions',
    describeRoute({
      description:
        'Subscribe to Org Alarms/Reports\nSubscriptions define how Org Alarms/Reports are delivered to whom',
      operationId: 'subscribeOrgAlarmsReports',
      responses: { '200': OKResponse },
      summary: 'subscribeOrgAlarmsReports',
      tags: ['Orgs Subscriptions'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/subscriptions',
    describeRoute({
      description:
        'Unsubscribe from Org Alarms/Reports\nSubscriptions define how Org Alarms/Reports are delivered to whom',
      operationId: 'unsubscribeOrgAlarmsReports',
      responses: { '200': OKResponse },
      summary: 'unsubscribeOrgAlarmsReports',
      tags: ['Orgs Subscriptions'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/templates',
    describeRoute({
      description: 'Get Org Templates',
      operationId: 'getOrgTemplates',
      responses: { '200': TemplatesArrayResponse },
      summary: 'getOrgTemplates',
      tags: ['Orgs Templates'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/templates',
    describeRoute({
      description: 'Create Org Template',
      operationId: 'createOrgTemplate',
      responses: { '200': TemplateResponse },
      summary: 'createOrgTemplate',
      tags: ['Orgs Templates'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', TemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/templates/:template_id',
    describeRoute({
      description: 'Get Org Template Details',
      operationId: 'getOrgTemplate',
      responses: { '200': TemplateResponse },
      summary: 'getOrgTemplate',
      tags: ['Orgs Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        template_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/templates/:template_id',
    describeRoute({
      description: 'Update Org Template',
      operationId: 'updateOrgTemplate',
      responses: { '200': TemplateResponse },
      summary: 'updateOrgTemplate',
      tags: ['Orgs Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        template_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', TemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/templates/:template_id',
    describeRoute({
      description: 'Delete Org Template',
      operationId: 'deleteOrgTemplate',
      responses: { '200': OKResponse },
      summary: 'deleteOrgTemplate',
      tags: ['Orgs Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        template_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/templates/:template_id/clone',
    describeRoute({
      description: 'Clone Org Template',
      operationId: 'cloneOrgTemplate',
      responses: { '200': TemplateResponse },
      summary: 'cloneOrgTemplate',
      tags: ['Orgs Templates'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        template_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/tickets',
    describeRoute({
      description: 'Get Tickets of an Org',
      operationId: 'getOrgTickets',
      responses: { '200': TicketsArrayResponse },
      summary: 'getOrgTickets',
      tags: ['Orgs Tickets'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/tickets',
    describeRoute({
      description: 'Create a support ticket',
      operationId: 'createOrgTicket',
      responses: { '200': TicketResponse },
      summary: 'createOrgTicket',
      tags: ['Orgs Tickets'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', TicketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/tickets/count',
    describeRoute({
      description: 'Count Org Tickets',
      operationId: 'countOrgTickets',
      responses: { '200': CountResponse },
      summary: 'countOrgTickets',
      tags: ['Orgs Tickets'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({ distinct: z.enum(['status', 'type']).default('status').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/tickets/:ticket_id',
    describeRoute({
      description: 'Get support ticket details',
      operationId: 'getOrgTicket',
      responses: { '200': TicketResponse },
      summary: 'getOrgTicket',
      tags: ['Orgs Tickets'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ticket_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/tickets/:ticket_id',
    describeRoute({
      description: 'Update support ticket',
      operationId: 'updateOrgTicket',
      responses: { '200': TicketResponse },
      summary: 'updateOrgTicket',
      tags: ['Orgs Tickets'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ticket_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', TicketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/tickets/:ticket_id/comments',
    describeRoute({
      description: 'Add Comment to support ticket',
      operationId: 'addOrgTicketComment',
      responses: { '200': TicketResponse },
      summary: 'addOrgTicketComment',
      tags: ['Orgs Tickets'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ticket_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z
        .object({ comment: z.string().exactOptional() })
        .meta({ examples: [{ comment: 'this is urgent' }] }),
    ),
    validator(
      'form',
      z.object({ comment: z.string().exactOptional(), file: z.file().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/troubleshoot',
    describeRoute({
      description:
        'Troubleshoot sites, devices, clients, and wired clients. See search APIs for device information:\n- [search Device](/#tag/Orgs-Devices/operation/searchOrgDevices)\n- [search Wireless Client](/#tag/Orgs-Devices/operation/searchOrgClientsWireless)\n- [search Wired Client](/#tag/Orgs-Devices/operation/searchOrgClientsWired)\n\n**NOTE**: requires Marvis subscription license',
      operationId: 'troubleshootOrgClient',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    end: 1655151856,
                    results: [
                      {
                        category: 'client',
                        reason: 'slow association',
                        recommendation:
                          'Ensure the IP helper-address is configured on the VLAN interface.',
                        text: 'Clients of the AP had slow association 8% of the time on Bhavabhi and 5 GHz. ...',
                      },
                    ],
                    start: 1655065456,
                  },
                },
              },
              schema: resolver(
                z.object({
                  end: z.int().exactOptional(),
                  results: z
                    .array(
                      z.object({
                        category: z.string().exactOptional(),
                        reason: z.string().exactOptional(),
                        recommendation: z.string().exactOptional(),
                        text: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  start: z.int().exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'troubleshootOrgClient',
      tags: ['Orgs Marvis'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        mac: z.string().exactOptional(),
        site_id: z.uuid().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        type: z.enum(['wireless', 'wired', 'wan']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/vpns',
    describeRoute({
      description: 'Get Org VPNs',
      operationId: 'getOrgsVpns',
      responses: { '200': VpnsArrayResponse },
      summary: 'getOrgsVpns',
      tags: ['Orgs VPNs'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/vpns',
    describeRoute({
      description: 'Create Org VPN',
      operationId: 'createOrgVpns',
      responses: { '200': VpnResponse },
      summary: 'createOrgVpns',
      tags: ['Orgs VPNs'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', VpnSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/vpns/:vpn_id',
    describeRoute({
      description: 'getOrgVpn',
      operationId: 'getOrgVpn',
      responses: { '200': VpnResponse },
      summary: 'getOrgVpn',
      tags: ['Orgs VPNs'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        vpn_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/vpns/:vpn_id',
    describeRoute({
      description: 'update Org Vpn',
      operationId: 'updateOrgVpn',
      responses: { '200': VpnResponse },
      summary: 'updateOrgVpn',
      tags: ['Orgs VPNs'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        vpn_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', VpnSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/vpns/:vpn_id',
    describeRoute({
      description: 'delete Org Vpn',
      operationId: 'deleteOrgVpn',
      responses: { '200': OKResponse },
      summary: 'deleteOrgVpn',
      tags: ['Orgs VPNs'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        vpn_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/webhooks',
    describeRoute({
      description: 'Get Org Webhooks',
      operationId: 'getOrgWebhooks',
      responses: { '200': WebhooksArrayResponse },
      summary: 'getOrgWebhooks',
      tags: ['Orgs Webhooks'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/webhooks',
    describeRoute({
      description:
        'Create Org Webhook\n\n**N.B**. For org webhooks, only device-events/alarms/audits/client-join/client-sessions/device-updowns/mxedge-events Infrastructure topics are supported.',
      operationId: 'createOrgWebhook',
      responses: { '200': WebhookResponse },
      summary: 'createOrgWebhook',
      tags: ['Orgs Webhooks'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/webhooks/:webhook_id',
    describeRoute({
      description: 'Get Org Webhook Details',
      operationId: 'getOrgWebhook',
      responses: { '200': WebhookResponse },
      summary: 'getOrgWebhook',
      tags: ['Orgs Webhooks'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        webhook_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/webhooks/:webhook_id',
    describeRoute({
      description: 'Update Org Webhook',
      operationId: 'updateOrgWebhook',
      responses: { '200': WebhookResponse },
      summary: 'updateOrgWebhook',
      tags: ['Orgs Webhooks'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        webhook_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/webhooks/:webhook_id',
    describeRoute({
      description: 'Delete Org Webhook',
      operationId: 'deleteOrgWebhook',
      responses: { '200': OKResponse },
      summary: 'deleteOrgWebhook',
      tags: ['Orgs Webhooks'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        webhook_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wired_clients/count',
    describeRoute({
      description:
        'Count by Distinct Attributes of Clients\n\nNote: For list of avaialable `type` values, please refer to [getClientEventsDefinitions](/#tag/Constants/operation/getClientEventsDefinitions)',
      operationId: 'countOrgClientsWired',
      responses: { '200': CountResponse },
      summary: 'countOrgClientsWired',
      tags: ['Orgs Clients'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z
          .enum(['port_id', 'vlan', 'mac', 'device_mac', 'site_id', 'type'])
          .default('mac')
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wired_clients/search',
    describeRoute({
      description:
        'Search for Wired Clients in org\n\nNote: For list of avaialable `type` values, please refer to [getClientEventsDefinitions](/#tag/Constants/operation/getClientEventsDefinitions)',
      operationId: 'searchOrgClientsWired',
      responses: { '200': WiredClientsSearchResponse },
      summary: 'searchOrgClientsWired',
      tags: ['Orgs Clients'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        site_id: z.string().exactOptional(),
        device_mac: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        port_id: z.string().exactOptional(),
        vlan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ip: z.string().exactOptional(),
        manufacture: z.string().exactOptional(),
        text: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wlans',
    describeRoute({
      description: 'Get Org Wlans',
      operationId: 'getOrgWlans',
      responses: { '200': WlansArrayResponse },
      summary: 'getOrgWlans',
      tags: ['Orgs Wlans'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wlans',
    describeRoute({
      description: 'Create Org Wlan',
      operationId: 'createOrgWlan',
      responses: { '200': WlanResponse },
      summary: 'createOrgWlan',
      tags: ['Orgs Wlans'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', WlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wlans/derived',
    describeRoute({
      description: 'Get Org WLAN Derived',
      operationId: 'getOrgWlanDerived',
      responses: { '200': WlanResponse },
      summary: 'getOrgWlanDerived',
      tags: ['Orgs Wlans'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('query', z.object({ resolve: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wlans/:wlan_id',
    describeRoute({
      description: 'Get Org Wlan Detail',
      operationId: 'getOrgWLAN',
      responses: { '200': WlansArrayResponse },
      summary: 'getOrgWLAN',
      tags: ['Orgs Wlans'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/wlans/:wlan_id',
    describeRoute({
      description: 'Update Org Wlan',
      operationId: 'updateOrgWlan',
      responses: { '200': WlanResponse },
      summary: 'updateOrgWlan',
      tags: ['Orgs Wlans'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', WlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wlans/:wlan_id',
    describeRoute({
      description: 'Delete Org WLAN',
      operationId: 'deleteOrgWlan',
      responses: { '200': OKResponse },
      summary: 'deleteOrgWlan',
      tags: ['Orgs Wlans'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wlans/:wlan_id/portal_image',
    describeRoute({
      description: 'Upload Org WLAN Portal Image',
      operationId: 'uploadOrgWlanPortalImage',
      responses: { '200': OKResponse },
      summary: 'uploadOrgWlanPortalImage',
      tags: ['Orgs Wlans'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('form', ImageUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wlans/:wlan_id/portal_image',
    describeRoute({
      description: 'Delete Org WLAN Portal Image',
      operationId: 'deleteOrgWlanPortalImage',
      responses: { '200': OKResponse },
      summary: 'deleteOrgWlanPortalImage',
      tags: ['Orgs Wlans'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/wlans/:wlan_id/portal_template',
    describeRoute({
      description: 'Update Org WLAN Portal Template',
      operationId: 'updateOrgWlanPortalTemplate',
      responses: { '200': PortaltemplateResponse },
      summary: 'updateOrgWlanPortalTemplate',
      tags: ['Orgs Wlans'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', WlanPortalTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxrules',
    describeRoute({
      description: 'Get Org WxRules',
      operationId: 'getOrgWxRules',
      responses: { '200': WxruleArrayResponse },
      summary: 'getOrgWxRules',
      tags: ['Orgs WxRules'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wxrules',
    describeRoute({
      description: 'Create Org WxRule',
      operationId: 'createOrgWxRule',
      responses: { '200': WxruleResponse },
      summary: 'createOrgWxRule',
      tags: ['Orgs WxRules'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', WxlanRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxrules/derived',
    describeRoute({
      description: 'Get Derived Org WxRule',
      operationId: 'getOrgWxRulesDerived',
      responses: { '200': WxruleArrayResponse },
      summary: 'getOrgWxRulesDerived',
      tags: ['Orgs WxRules'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxrules/:wxrules_id',
    describeRoute({
      description: 'Get Org WxRule Details',
      operationId: 'getOrgWxRule',
      responses: { '200': WxruleResponse },
      summary: 'getOrgWxRule',
      tags: ['Orgs WxRules'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxrules_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/wxrules/:wxrules_id',
    describeRoute({
      description: 'Update Org WxRule',
      operationId: 'updateOrgWxRule',
      responses: { '200': WxruleResponse },
      summary: 'updateOrgWxRule',
      tags: ['Orgs WxRules'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxrules_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', WxlanRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wxrules/:wxrules_id',
    describeRoute({
      description: 'Delete Org WxRule',
      operationId: 'deleteOrgWxRule',
      responses: { '200': OKResponse },
      summary: 'deleteOrgWxRule',
      tags: ['Orgs WxRules'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxrules_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtags',
    describeRoute({
      description: 'Get WxLAN Tags',
      operationId: 'getOrgWxTags',
      responses: { '200': WxtagArrayResponse },
      summary: 'getOrgWxTags',
      tags: ['Orgs WxTags'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wxtags',
    describeRoute({
      description: 'Create WxLAN Tag',
      operationId: 'createOrgWxTag',
      responses: { '200': WxtagResponse },
      summary: 'createOrgWxTag',
      tags: ['Orgs WxTags'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', WxlanTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtags/apps',
    describeRoute({
      description: 'Get Application List',
      operationId: 'getOrgApplicationList',
      responses: { '200': WxtagAppsResponse },
      summary: 'getOrgApplicationList',
      tags: ['Orgs WxTags'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtags/:wxtag_id',
    describeRoute({
      description: 'Get WxLAN Tag Details',
      operationId: 'getOrgWxTag',
      responses: { '200': WxtagResponse },
      summary: 'getOrgWxTag',
      tags: ['Orgs WxTags'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/wxtags/:wxtag_id',
    describeRoute({
      description: 'Update WxLAN Tag',
      operationId: 'updateOrgWxTag',
      responses: { '200': WxtagResponse },
      summary: 'updateOrgWxTag',
      tags: ['Orgs WxTags'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', WxlanTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wxtags/:wxtag_id',
    describeRoute({
      description: 'Delete WxLAN Tag',
      operationId: 'deleteOrgWxTag',
      responses: { '200': OKResponse },
      summary: 'deleteOrgWxTag',
      tags: ['Orgs WxTags'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtags/:wxtag_id/clients',
    describeRoute({
      description: 'Get Current Matching Clients of a WXLAN Tag',
      operationId: 'getOrgCurrentMatchingClientsOfAWxTag',
      responses: { '200': WxtagClientsResponse },
      summary: 'getOrgCurrentMatchingClientsOfAWxTag',
      tags: ['Orgs WxTags'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtunnels',
    describeRoute({
      description: 'Get Org WxLAN Tunnels',
      operationId: 'getOrgWxTunnels',
      responses: { '200': WxtunnelArrayResponse },
      summary: 'getOrgWxTunnels',
      tags: ['Orgs WxTunnels'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wxtunnels',
    describeRoute({
      description: 'Create Org WxAN Tunnel',
      operationId: 'createOrgWxTunnel',
      responses: { '200': WxtunnelResponse },
      summary: 'createOrgWxTunnel',
      tags: ['Orgs WxTunnels'],
    }),
    validator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', WxlanTunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtunnels/:wxtunnel_id',
    describeRoute({
      description: 'Get Org WxLAN Tunnel Details',
      operationId: 'getOrgWxTunnel',
      responses: { '200': WxtunnelResponse },
      summary: 'getOrgWxTunnel',
      tags: ['Orgs WxTunnels'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtunnel_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/wxtunnels/:wxtunnel_id',
    describeRoute({
      description: 'Update Org WxLAN Tunnel',
      operationId: 'updateOrgWxTunnel',
      responses: { '200': WxtunnelResponse },
      summary: 'updateOrgWxTunnel',
      tags: ['Orgs WxTunnels'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtunnel_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', WxlanTunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wxtunnels/:wxtunnel_id',
    describeRoute({
      description: 'Delete Org WxLAN Tunnel',
      operationId: 'deleteOrgWxTunnel',
      responses: { '200': OKResponse },
      summary: 'deleteOrgWxTunnel',
      tags: ['Orgs WxTunnels'],
    }),
    validator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtunnel_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recover',
    describeRoute({
      description:
        'Recover Password\nAn email will also be sent to the user with a link to https://manage.mist.com/verify/recover?token=:token',
      operationId: 'recoverPassword',
      responses: { '200': OKResponse },
      summary: 'recoverPassword',
      tags: ['Self'],
    }),
    validator('json', z.object({ email: z.string(), recaptcha: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recover/verify/:token',
    describeRoute({
      description:
        'Verify Recover Password\nWith correct verification, the user will be authenticated. UI can then prompt for new password',
      operationId: 'verifyRecoverPasssword',
      responses: { '200': OKResponse },
      summary: 'verifyRecoverPasssword',
      tags: ['Self'],
    }),
    validator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/register',
    describeRoute({
      description:
        'Register a new admin and his/her org\nAn email will also be sent to the user with a link to https://manage.mist.com/verify/register?token=:token',
      operationId: 'registerNewAdmin',
      responses: { '200': OKResponse },
      summary: 'registerNewAdmin',
      tags: ['Admin'],
    }),
    validator(
      'json',
      z.object({
        account_only: z
          .boolean()
          .default(false)
          .meta({ description: 'skip creating initial setup if true' })
          .exactOptional(),
        allow_mist: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to allow Mist to look at this org' })
          .exactOptional(),
        email: z.string(),
        first_name: z.string(),
        invite_code: z.string().meta({ description: 'required initially' }).exactOptional(),
        last_name: z.string(),
        org_name: z.string(),
        password: z.string(),
        recaptcha: z.string(),
        referer_invite_token: z
          .string()
          .meta({ description: 'the invite token to apply after account creation' })
          .exactOptional(),
        return_to: z
          .string()
          .meta({ description: 'the url the user should be redirected back to' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/register/verify/:token',
    describeRoute({
      description: 'Verify registration',
      operationId: 'verifyRegistration',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Response if successful': {
                  value: { return_to: 'http://mist.zendesk.com/hc/quickstart.pdf' },
                },
                'Response if successful but failed to apply the invitation automatically': {
                  value: {
                    detail: 'password policy not met',
                    invite_not_applied: true,
                    min_length: 8,
                  },
                },
              },
              schema: resolver(
                z.object({
                  detail: z.string().exactOptional(),
                  invite_not_applied: z.boolean().exactOptional(),
                  min_length: z.int().exactOptional(),
                  return_to: z.string().exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
          headers: {
            'Set-Cookie': {
              schema: {
                example:
                  'csrftoken=vwvBuq9qkqaKh7lu8tNc0gkvBfEaLAmx; expires=Tue, 15-Mar-2016 19:47:20 GMT; Max-Age=31449600; Path=/',
                type: 'string',
              },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                'already registered': { value: { detail: 'already registered' } },
                'verification expired': { value: { detail: 'expired' } },
              },
              schema: resolver(z.object({ detail: z.string() })),
            },
          },
          description: 'Response if verification expired or already registered',
        },
        '404': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { detail: 'Not found.' } } },
              schema: resolver(z.object({ detail: z.string() })),
            },
          },
          description: 'Response if secret is invalid',
        },
      },
      summary: 'verifyRegistration',
      tags: ['Admin'],
    }),
    validator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/self',
    describeRoute({
      description: 'Get Account information',
      operationId: 'getSelf',
      responses: { '200': AdminResponse },
      summary: 'getSelf',
      tags: ['Self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/self',
    describeRoute({
      description: 'update Account Information',
      operationId: 'updateSelf',
      responses: { '200': AdminResponse },
      summary: 'updateSelf',
      tags: ['Self'],
    }),
    validator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/self',
    describeRoute({
      description:
        'To delete ones account and every associated with it. The effects:\n\nthe account would be deleted\nany orphaned Org (that only has this account as admin) will be deleted\nalong with all data with Org (sites, wlans, devices) will be gone.',
      operationId: 'deleteSelf',
      responses: {
        '200': OKResponse,
        '400': {
          content: {
            'application/json': {
              examples: {
                'if any of the org to be deleted still has inventory': {
                  value: {
                    detail: 'inventory not empty',
                    org_id: '424f6eca-7276-4993-bfeb-53cbbbba6f05',
                  },
                },
              },
              schema: resolver(z.object({ detail: z.string(), org_id: z.uuid() })),
            },
          },
          description: 'Bad Request',
        },
      },
      summary: 'deleteSelf',
      tags: ['Self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/self/apitokens',
    describeRoute({
      description: 'List Current API Tokens',
      operationId: 'getApiTokens',
      responses: { '200': ApitokensArrayResponse },
      summary: 'getApiTokens',
      tags: ['API Token'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/self/apitokens',
    describeRoute({
      description: 'Create API Token\nNote that the key is only available during creation time.',
      operationId: 'createApiToken',
      responses: { '200': ApitokenResponse },
      summary: 'createApiToken',
      tags: ['API Token'],
    }),
    validator('json', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/self/apitokens/:apitoken_id',
    describeRoute({
      description: 'Delete an API Token',
      operationId: 'deleteApiToken',
      responses: { '200': OKResponse },
      summary: 'deleteApiToken',
      tags: ['API Token'],
    }),
    validator('param', z.object({ apitoken_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/self/logs',
    describeRoute({
      description:
        'Audit logs records all administrative activities done by current admin across all orgs\n\nGet a list of change logs across all Orgs for current admin',
      operationId: 'getSelfAuditLogs',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    end: 1428954000,
                    limit: 100,
                    page: 1,
                    results: [
                      {
                        admin_id: '72bfa2bd-e58a-4670-9d20-a1468f7a6f58',
                        admin_name: 'test@mistsys.com',
                        after: { auth: { type: 'open' } },
                        before: { auth: { type: 'psk' } },
                        id: 'c6f9347b-b0a4-4a23-b927-fa9249f2ffb2',
                        message: 'Update WLAN "Corporate"',
                        org_id: '423f6eca-6276-4994-bfeb-53cbbbba6f04',
                        site_id: '4ac1dcf4-9d8b-7211-65c4-057819f0862b',
                        timestamp: 1431382121,
                      },
                    ],
                    start: 1428939600,
                    total: 135,
                  },
                },
              },
              schema: resolver(
                z.object({
                  end: z.int(),
                  limit: z.int(),
                  page: z.int(),
                  results: z
                    .array(
                      z.object({
                        admin_id: z.uuid(),
                        admin_name: z.string(),
                        after: z
                          .object({ auth: z.object({ type: z.string() }) })
                          .meta({ description: 'field values after the change' })
                          .exactOptional(),
                        before: z
                          .object({ auth: z.object({ type: z.string() }) })
                          .meta({ description: 'field values prior to the change' })
                          .exactOptional(),
                        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
                        id: z.uuid(),
                        message: z.string(),
                        org_id: z.uuid(),
                        site_id: z.uuid(),
                        timestamp: z.number(),
                      }),
                    )
                    .min(1)
                    .refine((val) => new Set(val).size === val.length),
                  start: z.int(),
                  total: z.int(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSelfAuditLogs',
      tags: ['Self'],
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/self/oauth/:provider',
    describeRoute({
      description: 'Obtain Authorization URL for Linking',
      operationId: 'getOAuth2UrlForLinking',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    authorization_url: 'https://accounts.google.com/o/oauth2/v2/auth?.....',
                    linked: false,
                  },
                },
              },
              schema: resolver(z.object({ authorization_url: z.string(), linked: z.boolean() })),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getOAuth2UrlForLinking',
      tags: ['Login With OAuth2'],
    }),
    validator('param', z.object({ provider: z.string() })),
    validator(
      'query',
      z.object({
        forward: z
          .string()
          .meta({ examples: ['http://manage.mist.com/oauth/callback.html'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/self/oauth/:provider',
    describeRoute({
      description: 'Link Mist account with an OAuth2 Provider',
      operationId: 'linkOAuth2MistAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': { value: { action: 'oauth account linked', id: 'google-user-id' } },
              },
              schema: resolver(z.object({ action: z.string(), id: z.string() })),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    error: 'access_denied',
                    error_description:
                      'The resource owner or authorization server denied the request.',
                  },
                },
              },
              schema: resolver(z.object({ error: z.string(), error_description: z.string() })),
            },
          },
          description: 'Authorization Error',
        },
      },
      summary: 'linkOAuth2MistAccount',
      tags: ['Login With OAuth2'],
    }),
    validator('param', z.object({ provider: z.string() })),
    validator('json', z.object({ code: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/self/subscriptions',
    describeRoute({
      description: 'Get all the subscriptions',
      operationId: 'getAlarmSubscriptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .array(z.object({ org_id: z.uuid() }))
                  .min(1)
                  .refine((val) => new Set(val).size === val.length),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getAlarmSubscriptions',
      tags: ['Self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/self/two_factor/token',
    describeRoute({
      description: 'Generate QR code for verification',
      operationId: 'generateQrCodeForVerification',
      responses: { '200': OKResponse },
      summary: 'generateQrCodeForVerification',
      tags: ['Self'],
    }),
    validator('query', z.object({ by: z.literal('qrcode').default('qrcode').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/self/two_factor/verify',
    describeRoute({
      description:
        'Verify Two-factor (OTP)\n\nTo verify two-factor authentication by using a code generated by app (e.g. Google Authenticator, Authy) or by SMS. Upon successful verification, the otp_verified will be set to true if it hasn’t already been.',
      operationId: 'verifyTwoFactor',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: 'Response when 2FA verification is successful',
        },
      },
      summary: 'verifyTwoFactor',
      tags: ['Self'],
    }),
    validator('json', z.object({ two_factor: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/self/update',
    describeRoute({
      description:
        'Change Email\nWe require the user to verify that they actually own the email address they intend to change it to.\n\nAfter the API call, the user will receive an email to the new email address with a link like https://manage.mist.com/verify/update?expire=:exp_time&email=:admin_email&token=:token\n\nUpon clicking the link, the user is provided with a login page to authenticate using existing credentials. After successful login, the email address of the user gets updated\n\n**Note**: The request parameter email can be used by UI to validate that the current session (if any) belongs to the admin or provide a login page (by pre-populating the email on login screen). UI can also use the request parameter expire to validate token expiry.',
      operationId: 'updateSelfEmail',
      responses: {
        '200': OKResponse,
        '400': {
          content: {
            'application/json': {
              examples: {
                'invalid email address': { value: {} },
                'new email address already exists': { value: { detail: 'email already existed' } },
              },
              schema: resolver(z.object({ detail: z.string().exactOptional() })),
            },
          },
          description: 'invalid email address or new email address already exists',
        },
      },
      summary: 'updateSelfEmail',
      tags: ['Self'],
    }),
    validator('json', ModelObjectEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/self/update/verify/:token',
    describeRoute({
      description: 'Verify Email change',
      operationId: 'verifySelfEmail',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: 'With correct verification, the email address of the user will be updated',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                'invalid or expired token': { value: { detail: 'invalid token' } },
                'new email address already exists': { value: { detail: 'email already existed' } },
                'request comes from authenticated users other than admin': {
                  value: { detail: 'invalid token' },
                },
              },
              schema: resolver(z.object({ detail: z.string() })),
            },
          },
          description: 'Bad Request',
        },
      },
      summary: 'verifySelfEmail',
      tags: ['Self'],
    }),
    validator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id',
    describeRoute({
      description: 'Get Site Info',
      operationId: 'getSiteInfo',
      responses: { '200': SiteResponse },
      summary: 'getSiteInfo',
      tags: ['Sites'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id',
    describeRoute({
      description: 'Update Site Info',
      operationId: 'updateSiteInfo',
      responses: { '200': SiteResponse },
      summary: 'updateSiteInfo',
      tags: ['Sites'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id',
    describeRoute({
      description: 'Delete Site',
      operationId: 'deleteSite',
      responses: { '200': OKResponse },
      summary: 'deleteSite',
      tags: ['Sites'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/ack',
    describeRoute({
      description: 'Ack multiple Site Alarms',
      operationId: 'multiAckSiteAlarms',
      responses: { '200': OKResponse },
      summary: 'multiAckSiteAlarms',
      tags: ['Sites Alarms'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z.object({
        alarm_ids: z.array(z.uuid()),
        note: z
          .string()
          .meta({ description: 'Some text note describing the intent' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/ack_all',
    describeRoute({
      description:
        'Ack all Site Alarms\n\n**N.B.**: Batch size for multiple alarm ack and unack has to be less or or equal to 1000.',
      operationId: 'ackSiteAllAlarms',
      responses: { '200': OKResponse },
      summary: 'ackSiteAllAlarms',
      tags: ['Sites Alarms'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/alarms/count',
    describeRoute({
      description: 'Count Site Alarms',
      operationId: 'countSiteAlarms',
      responses: { '200': CountResponse },
      summary: 'countSiteAlarms',
      tags: ['Sites Alarms'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z.enum(['type', 'acked', 'severity', 'group']).default('type').exactOptional(),
        ack_admin_name: z.string().exactOptional(),
        acked: z.stringbool().exactOptional(),
        type: z.string().exactOptional(),
        severity: z.string().exactOptional(),
        group: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/alarms/search',
    describeRoute({
      description: 'Search Site Alarms',
      operationId: 'searchSiteAlarms',
      responses: { '200': AlarmsSearchResponse },
      summary: 'searchSiteAlarms',
      tags: ['Sites Alarms'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        type: z.string().exactOptional(),
        ack_admin_name: z.string().exactOptional(),
        acked: z.stringbool().exactOptional(),
        severity: z.string().exactOptional(),
        group: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/unack',
    describeRoute({
      description: 'Unack multiple Site Alarms',
      operationId: 'multiUnackSiteAlarms',
      responses: { '200': OKResponse },
      summary: 'multiUnackSiteAlarms',
      tags: ['Sites Alarms'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z.object({
        alarm_ids: z.array(z.uuid()),
        note: z
          .string()
          .meta({ description: 'Some text note describing the intent' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/unack_all',
    describeRoute({
      description:
        'Unack all Site Alarms\n\n**N.B.**: Batch size for multiple alarm ack and unack has to be less or or equal to 1000.',
      operationId: 'unackSiteAllArlarms',
      responses: { '200': OKResponse },
      summary: 'unackSiteAllArlarms',
      tags: ['Sites Alarms'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/:alarm_id/ack',
    describeRoute({
      description: 'Ack Site Alarm',
      operationId: 'ackSiteAlarm',
      responses: { '200': OKResponse },
      summary: 'ackSiteAlarm',
      tags: ['Sites Alarms'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarm_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/:alarm_id/unack',
    describeRoute({
      description: 'Unack Site Alarm',
      operationId: 'unackSiteAlarm',
      responses: { '200': OKResponse },
      summary: 'unackSiteAlarm',
      tags: ['Sites Alarms'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarm_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/anomaly/client/:client_mac/:metric',
    describeRoute({
      description: 'Get Client Anomaly Events',
      operationId: 'getSiteAnomalyEventsForClient',
      responses: { '200': AnomalyMetricsResponse },
      summary: 'getSiteAnomalyEventsForClient',
      tags: ['Sites Anomaly'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        client_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
        metric: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/anomaly/device/:device_mac/:metric',
    describeRoute({
      description: 'Get Device Anomaly Events',
      operationId: 'getSiteAnomalyEventsforDevice',
      responses: { '200': AnomalyMetricsResponse },
      summary: 'getSiteAnomalyEventsforDevice',
      tags: ['Sites Anomaly'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        metric: z.string(),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/anomaly/:metric',
    describeRoute({
      description: 'Get Site Anomaly Events',
      operationId: 'getSiteAnomalyEvents',
      responses: { '200': AnomalyMetricsResponse },
      summary: 'getSiteAnomalyEvents',
      tags: ['Sites Anomaly'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        metric: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/apps',
    describeRoute({
      description: 'Get Application List',
      operationId: 'getSiteApps',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': { value: [{ group: 'string', key: 'string', name: 'string' }] },
              },
              schema: resolver(
                z
                  .array(
                    z.object({
                      group: z.string().min(1),
                      key: z.string().min(1),
                      name: z.string().min(1),
                    }),
                  )
                  .min(1)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({ description: '' }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteApps',
      tags: ['Sites Applications'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/assetfilters',
    describeRoute({
      description: 'Get Site Asset Filters',
      operationId: 'getSiteAssetFilters',
      responses: { '200': AssetfiltersArrayResponse },
      summary: 'getSiteAssetFilters',
      tags: ['Sites Asset Filters'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/assetfilters',
    describeRoute({
      description: 'Create Site Asset Filter',
      operationId: 'createSiteAssetFilters',
      responses: { '200': AssetfilterResponse },
      summary: 'createSiteAssetFilters',
      tags: ['Sites Asset Filters'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', AssetFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/assetfilters/:assetfilter_id',
    describeRoute({
      description: 'Get Site Asset Filter Details',
      operationId: 'getSiteAssetFilter',
      responses: { '200': AssetfilterResponse },
      summary: 'getSiteAssetFilter',
      tags: ['Sites Asset Filters'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        assetfilter_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/assetfilters/:assetfilter_id',
    describeRoute({
      description: 'Updates an existing BLE asset filter for the given site.',
      operationId: 'updateSiteAssetFilter',
      responses: { '200': AssetfilterResponse },
      summary: 'updateSiteAssetFilter',
      tags: ['Sites Asset Filters'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        assetfilter_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', AssetFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/assetfilters/:assetfilter_id',
    describeRoute({
      description: 'Deletes an existing BLE asset filter for the given site.',
      operationId: 'deleteSiteAssetFilter',
      responses: { '200': OKResponse },
      summary: 'deleteSiteAssetFilter',
      tags: ['Sites Asset Filters'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        assetfilter_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/assets',
    describeRoute({
      description: 'Get Site Assets',
      operationId: 'getSiteAssets',
      responses: { '200': AssetsArrayResponse },
      summary: 'getSiteAssets',
      tags: ['Sites Assets'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/assets',
    describeRoute({
      description: 'Create Site Asset',
      operationId: 'createSiteAsset',
      responses: { '200': AssetResponse },
      summary: 'createSiteAsset',
      tags: ['Sites Assets'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/assets/import',
    describeRoute({
      description:
        'Impert Site Assets. \n\nIt can be done via a CSV file or a JSON payload.\n\n## CSV File Format\n```csv\nname,mac\n"asset_name",5c5b53010101\n``` ',
      operationId: 'importSiteAssets',
      responses: { '200': OKResponse },
      summary: 'importSiteAssets',
      tags: ['Sites Assets'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({ upsert: z.enum(['True', 'False']).default('False').exactOptional() }),
    ),
    validator(
      'json',
      z
        .array(z.object({ mac: z.string().min(1), name: z.string().min(1) }))
        .min(1)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: '' }),
    ),
    validator(
      'form',
      z.object({ file: z.file().meta({ description: 'CSV file' }).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/assets/:asset_id',
    describeRoute({
      description: 'Get Site Asset Details',
      operationId: 'getSiteAsset',
      responses: { '200': AssetResponse },
      summary: 'getSiteAsset',
      tags: ['Sites Assets'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        asset_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/assets/:asset_id',
    describeRoute({
      description: 'Update Site Asset',
      operationId: 'updateSiteAsset',
      responses: { '200': AssetResponse },
      summary: 'updateSiteAsset',
      tags: ['Sites Assets'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        asset_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/assets/:asset_id',
    describeRoute({
      description: 'Delete Site Asset',
      operationId: 'deleteSiteAsset',
      responses: { '200': OKResponse, '201': { description: 'Created' } },
      summary: 'deleteSiteAsset',
      tags: ['Sites Assets'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        asset_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/beacons',
    describeRoute({
      description: 'Get Site Beacons',
      operationId: 'getSiteBeacons',
      responses: { '200': BeaconsArrayResponse },
      summary: 'getSiteBeacons',
      tags: ['Sites Beacons'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/beacons',
    describeRoute({
      description: 'Create Site Beacon',
      operationId: 'createSiteBeacon',
      responses: { '200': BeaconResponse },
      summary: 'createSiteBeacon',
      tags: ['Sites Beacons'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', BeaconSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/beacons/:beacon_id',
    describeRoute({
      description: 'Get Site Beacon Details',
      operationId: 'getSiteBeacon',
      responses: { '200': BeaconResponse },
      summary: 'getSiteBeacon',
      tags: ['Sites Beacons'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        beacon_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/beacons/:beacon_id',
    describeRoute({
      description: 'Update Site Beacon',
      operationId: 'updateSiteBeacons',
      responses: { '200': BeaconResponse },
      summary: 'updateSiteBeacons',
      tags: ['Sites Beacons'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        beacon_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', BeaconSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/beacons/:beacon_id',
    describeRoute({
      description: 'Delete Site Beacon',
      operationId: 'deleteSiteBeacons',
      responses: { '200': OKResponse },
      summary: 'deleteSiteBeacons',
      tags: ['Sites Beacons'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        beacon_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/call/events/count',
    describeRoute({
      description: 'Count Site Call Events',
      operationId: 'countSiteCallEvents',
      responses: { '200': CountResponse },
      summary: 'countSiteCallEvents',
      tags: ['Sites Calls'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('query', z.object({ distinct: z.enum(['type', 'app']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/call/events/search',
    describeRoute({
      description: 'Search Site Call Events',
      operationId: 'searchSiteCallEvents',
      responses: { '200': CallEventsArraySearchResponse },
      summary: 'searchSiteCallEvents',
      tags: ['Sites Calls'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        type: z.string().exactOptional(),
        ap: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        app: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/count',
    describeRoute({
      description: 'Count by Distinct Attributes of Clients',
      operationId: 'countSiteByDistinctAttributesOfClients',
      responses: { '200': CountResponse },
      summary: 'countSiteByDistinctAttributesOfClients',
      tags: ['Sites Clients'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z
          .enum(['ssid', 'ap', 'ip', 'vlan', 'hostname', 'os', 'model', 'device'])
          .default('device'),
        ssid: z.string().exactOptional(),
        ap: z.string().exactOptional(),
        'ip address': z
          .ipv4()
          .meta({ examples: ['192.168.1.1'] })
          .exactOptional(),
        vlan: z.string().exactOptional(),
        hostname: z.string().exactOptional(),
        os: z.string().exactOptional(),
        model: z.string().exactOptional(),
        device: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/clients/disconnect',
    describeRoute({
      description: 'To unauthorize multiple clients',
      operationId: 'disconnectSiteMultipleClients',
      responses: { '200': OKResponse },
      summary: 'disconnectSiteMultipleClients',
      tags: ['Sites Clients'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z
        .array(z.string())
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/events/count',
    describeRoute({
      description: 'Count by Distinct Attributes of Client-Events',
      operationId: 'countSiteByDistinctAttributesOfClientsEvents',
      responses: { '200': CountResponse },
      summary: 'countSiteByDistinctAttributesOfClientsEvents',
      tags: ['Sites Clients'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z.enum(['type', 'proto', 'band', 'channel', 'wlan_id', 'ssid']).exactOptional(),
        type: z.string().exactOptional(),
        reason_code: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ssid: z.string().exactOptional(),
        ap: z.string().exactOptional(),
        proto: z.enum(['b', 'g', 'n', 'ac', 'ax', 'a']).exactOptional(),
        band: z.enum(['24', '5']).exactOptional(),
        wlan_id: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/events/search',
    describeRoute({
      description: 'Get Site Clients Events',
      operationId: 'searchSiteClientsEvents',
      responses: { '200': EventsSearchResponse },
      summary: 'searchSiteClientsEvents',
      tags: ['Sites Clients'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        type: z.string().exactOptional(),
        reason_code: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ssid: z.string().exactOptional(),
        ap: z.string().exactOptional(),
        proto: z.enum(['b', 'g', 'n', 'ac', 'ax', 'a']).exactOptional(),
        band: z.enum(['24', '5']).exactOptional(),
        wlan_id: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/search',
    describeRoute({
      description:
        'Search Wireless Clients\n\n**NOTE**: fuzzy logic can be used with ‘*’, supported filters: mac, hostname, device, os, model. E.g. /clients/search?device=Mac*&hostname=jerry',
      operationId: 'searchSiteClientsWireless',
      responses: { '200': ClientsSearchResponse },
      summary: 'searchSiteClientsWireless',
      tags: ['Sites Clients'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        mac: z.string().exactOptional(),
        'ip address': z
          .ipv4()
          .meta({ examples: ['192.168.1.1'] })
          .exactOptional(),
        hostname: z.string().exactOptional(),
        device: z.string().exactOptional(),
        os: z.string().exactOptional(),
        model: z.string().exactOptional(),
        ap: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        text: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/sessions/count',
    describeRoute({
      description: 'Count by Distinct Attributes of Client Sessions',
      operationId: 'countSiteByDistinctAttributesOfClientSessions',
      responses: { '200': CountResponse },
      summary: 'countSiteByDistinctAttributesOfClientSessions',
      tags: ['Sites Clients'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z
          .enum([
            'ssid',
            'wlan_id',
            'ap',
            'mac',
            'client_family',
            'client_manufacture',
            'client_model',
            'client_os',
          ])
          .default('mac')
          .exactOptional(),
        ap: z.string().exactOptional(),
        band: z.string().exactOptional(),
        client_family: z.string().exactOptional(),
        client_manufacture: z.string().exactOptional(),
        client_model: z.string().exactOptional(),
        client_os: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        wlan_id: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/sessions/search',
    describeRoute({
      description: 'Search Client Sessions',
      operationId: 'searchSiteClientWirelessSessions',
      responses: { '200': ClientSessionsSearchResponse },
      summary: 'searchSiteClientWirelessSessions',
      tags: ['Sites Clients'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        ap: z.string().exactOptional(),
        band: z.enum(['24', '5']).exactOptional(),
        client_family: z.string().exactOptional(),
        client_manufacture: z.string().exactOptional(),
        client_model: z.string().exactOptional(),
        client_username: z.string().exactOptional(),
        client_os: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        wlan_id: z.string().exactOptional(),
        psk_id: z
          .uuid()
          .meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] })
          .exactOptional(),
        psk_name: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/clients/unauthorize',
    describeRoute({
      description:
        'This unauthorize clients (if they are guest) and disconnect them. From the guest’s perspective, they will see the splash page again and go through the flow (e.g. Terms of Use) again.',
      operationId: 'unauthorizeSiteMultipleClients',
      responses: { '200': OKResponse },
      summary: 'unauthorizeSiteMultipleClients',
      tags: ['Sites Clients'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z
        .array(z.string())
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/clients/:client_mac/disconnect',
    describeRoute({
      description: 'This disconnect a client (and it’s likely to connect back)',
      operationId: 'disconnectSiteClient',
      responses: { '200': OKResponse },
      summary: 'disconnectSiteClient',
      tags: ['Sites Clients'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        client_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/:client_mac/events',
    describeRoute({
      description: 'Get the list of events for a specific client',
      operationId: 'getSiteEventsForClient',
      responses: { '200': ClientEventsSearchResponse },
      summary: 'getSiteEventsForClient',
      tags: ['Sites Clients'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        client_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        type: z.enum(['b', 'g', 'n']).exactOptional(),
        proto: z.enum(['a', 'b', 'g', 'n', 'ac', 'ax']).exactOptional(),
        band: z.string().exactOptional(),
        channel: z.string().exactOptional(),
        wlan_id: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/clients/:client_mac/unauthorize',
    describeRoute({
      description:
        'This unauthorize a client (if it’s a guest) and disconnect it. From the guest’s perspective, s/he will see the splash page again and go through the flow (e.g. Terms of Use) again.',
      operationId: 'unauthorizeSiteClient',
      responses: { '200': OKResponse },
      summary: 'unauthorizeSiteClient',
      tags: ['Sites Clients'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        client_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices',
    describeRoute({
      description: 'Get list of devices on the site.',
      operationId: 'getSiteDevices',
      responses: { '200': DevicesArrayResponse },
      summary: 'getSiteDevices',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        type: z.enum(['ap', 'switch', 'gateway', 'all']).default('ap').exactOptional(),
        name: z.string().default('').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices',
    describeRoute({
      description: 'Create a device',
      operationId: 'createSiteDevice',
      responses: { '200': DeviceResponse },
      summary: 'createSiteDevice',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z.xor([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema]).meta({
        examples: [
          {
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
            other_ip_configs: {
              guest: { ip: '10.3.3.1', netmask: '255.255.255.0', type: 'static' },
            },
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
        ],
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/ap_channels',
    describeRoute({
      description: 'Get a list of allowed channels (per channel width)',
      operationId: 'getSiteDeviceRadioChannels',
      responses: { '200': DeviceRadioChannelsResponse },
      summary: 'getSiteDeviceRadioChannels',
      tags: ['Sites Devices APs'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('query', z.object({ country_code: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/config_history/count',
    describeRoute({
      description:
        'Counts the number of entries in device config history for distinct field with given filters',
      operationId: 'countSiteDeviceConfigHistory',
      responses: { '200': CountResponse },
      summary: 'countSiteDeviceConfigHistory',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/config_history/search',
    describeRoute({
      description: 'Search for entries in device config history',
      operationId: 'searchSiteDeviceConfigHistory',
      responses: { '200': ConfigsHistorySearchResponse },
      summary: 'searchSiteDeviceConfigHistory',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        device_type: z.enum(['ap', 'switch', 'gateway']).default('ap').exactOptional(),
        mac: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/count',
    describeRoute({
      description:
        'Counts the number of entries in ap events history for distinct field with given filters',
      operationId: 'countSiteDevices',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    distinct: 'model',
                    end: 1604304258.674506,
                    limit: 10,
                    percentage: 100,
                    results: [
                      { count: 1, model: 'AP41' },
                      { count: 1, model: 'AP43' },
                    ],
                    start: 1604217858.6744902,
                    total: 2,
                  },
                },
              },
              schema: resolver(
                z.object({
                  distinct: z.string(),
                  end: z.number(),
                  limit: z.int(),
                  percentage: z.int(),
                  results: z
                    .array(z.object({ count: z.int(), model: z.string() }))
                    .min(1)
                    .refine((val) => new Set(val).size === val.length),
                  start: z.number(),
                  total: z.int(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'countSiteDevices',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z
          .enum([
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
          ])
          .default('model')
          .exactOptional(),
        hostname: z.string().exactOptional(),
        model: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        version: z.string().exactOptional(),
        mxtunnel_status: z.string().exactOptional(),
        mxedge_id: z.string().exactOptional(),
        lldp_system_name: z.string().exactOptional(),
        lldp_system_desc: z.string().exactOptional(),
        lldp_port_id: z.string().exactOptional(),
        lldp_mgmt_addr: z.string().exactOptional(),
        map_id: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/events/count',
    describeRoute({
      description:
        'Counts the number of entries in ap events history for distinct field with given filters',
      operationId: 'countSiteDeviceEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    distinct: 'type',
                    end: 1531862583,
                    limit: 10,
                    percentage: 100,
                    results: [
                      { count: 10, type: 'AP_CONNECT_STATUS' },
                      { count: 4, type: 'AP_CONFIGURED' },
                    ],
                    start: 1531776183,
                    total: 2,
                  },
                },
              },
              schema: resolver(
                z.object({
                  distinct: z.string(),
                  end: z.int(),
                  limit: z.int(),
                  percentage: z.int(),
                  results: z
                    .array(z.object({ count: z.int(), type: z.string() }))
                    .min(1)
                    .refine((val) => new Set(val).size === val.length),
                  start: z.int(),
                  total: z.int(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'countSiteDeviceEvents',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z.enum(['model', 'type', 'type_code', 'mac']).default('model').exactOptional(),
        model: z.string().exactOptional(),
        type: z.string().exactOptional(),
        type_code: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/events/search',
    describeRoute({
      description: 'Search Devices Events',
      operationId: 'searchSiteDevicesEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    end: 1531862583,
                    limit: 2,
                    next: '/api/v1/sites/8aaba0aa-09cc-44bd-9709-33b98040550c/devices/events/search?ap=5c5b350e0001&end=1531855849.000&limit=2&start=1531776183.0',
                    results: [
                      {
                        last_reboot_time: 1531854327,
                        text: 'Success',
                        timestamp: 1531855849.226722,
                        type: 'AP_CONNECT_STATUS',
                        type_code: 2002,
                      },
                      { timestamp: 1531854326, type: 'AP_CONFIGURED' },
                    ],
                    start: 1531776183,
                    total: 14,
                  },
                },
              },
              schema: resolver(
                z.object({
                  end: z.int(),
                  limit: z.int(),
                  next: z.string(),
                  results: z
                    .array(EventsDeviceApSchema)
                    .min(1)
                    .refine((val) => new Set(val).size === val.length),
                  start: z.int(),
                  total: z.int(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'searchSiteDevicesEvents',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        device_type: z.enum(['ap', 'switch', 'gateway']).exactOptional(),
        mac: z.string().exactOptional(),
        model: z.string().exactOptional(),
        text: z.string().exactOptional(),
        timestamp: z.string().exactOptional(),
        type: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/export',
    describeRoute({
      description: 'To download the exported device information',
      operationId: 'exportSiteDevices',
      responses: { '200': FileResponse },
      summary: 'exportSiteDevices',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/import',
    describeRoute({
      description:
        'Import Information for Multiple Devices\n\nCSV format:\n```csv\nmac,name,map_id,x,y,height,orientation,labels,band_24.power,band_24.bandwidth,band_24.channel,band_24.disabled,band_5.power,band_5.bandwidth,band_5.channel,band_5.disabled,band_6.power,band_6.bandwidth,band_6.channel,band_6.disabled\n5c5b53010101,"AP 1",845a23bf-bed9-e43c-4c86-6fa474be7ae5,30,10,2.3,45,"guest, campus, vip",1,20,0,false,0,40,0,false,17,80,0,false\n```',
      operationId: 'importSiteDevices',
      responses: { '200': DevicesArrayResponse },
      summary: 'importSiteDevices',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', z.array(DeviceApSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/last_config/count',
    describeRoute({
      description:
        'Counts the number of entries in device config history for distinct field with given filters',
      operationId: 'countSiteDeviceLastConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    distinct: 'ap',
                    end: 1604310805,
                    limit: 10,
                    percentage: 100,
                    results: [
                      { ap: '5c5b35000000', count: 1 },
                      { ap: '5c5b35000001', count: 1 },
                    ],
                    start: 1604307205,
                    total: 2,
                  },
                },
              },
              schema: resolver(
                z.object({
                  distinct: z.string(),
                  end: z.int(),
                  limit: z.int(),
                  percentage: z.int(),
                  results: z
                    .array(z.object({ ap: z.string(), count: z.int() }))
                    .min(1)
                    .refine((val) => new Set(val).size === val.length),
                  start: z.int(),
                  total: z.int(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'countSiteDeviceLastConfig',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z.enum(['version', 'name', 'site_id', 'mac']).default('mac').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/last_config/search',
    describeRoute({
      description: 'Search Device Last Configs',
      operationId: 'searchSiteDeviceLastConfigs',
      responses: { '200': ConfigsHistorySearchResponse },
      summary: 'searchSiteDeviceLastConfigs',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        device_type: z.enum(['ap', 'switch', 'gateway']).default('ap').exactOptional(),
        mac: z.string().exactOptional(),
        version: z.string().exactOptional(),
        name: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/reprovision',
    describeRoute({
      description: 'To force all APs to reprovision itself again. ',
      operationId: 'reprovisionSiteAllAps',
      responses: { '200': OKResponse },
      summary: 'reprovisionSiteAllAps',
      tags: ['Sites Devices APs'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/reset_radio_config',
    describeRoute({
      description: 'Reset all APs in the Site to use RRM',
      operationId: 'resetSiteAllApsToUseRrm',
      responses: { '200': OKResponse },
      summary: 'resetSiteAllApsToUseRrm',
      tags: ['Sites Devices APs'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z.object({
        bands: z.array(z.string()).meta({ description: 'list of bands' }),
        force: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether to reset those with radio disabled. default is false (i.e. if user intentionally disables a radio, honor it)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/restart',
    describeRoute({
      description: 'Note that only the devices that are connected will be restarted.',
      operationId: 'multiRestartSiteDevices',
      responses: { '200': OKResponse },
      summary: 'multiRestartSiteDevices',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z.object({
        device_ids: z.array(z.uuid()),
        node: z
          .string()
          .meta({
            description:
              'only for SSR: if node is not present, both nodes are restarted\nfor other devices: node should not be present',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/search',
    describeRoute({
      description: 'Search Device',
      operationId: 'searchSiteDevices',
      responses: { '200': DevicesSearchResponse },
      summary: 'searchSiteDevices',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        hostname: z.string().exactOptional(),
        type: z.enum(['ap', 'switch', 'gateway']).default('ap').exactOptional(),
        model: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        version: z.string().exactOptional(),
        power_constrained: z.stringbool().exactOptional(),
        'ip address': z
          .ipv4()
          .meta({ examples: ['192.168.1.1'] })
          .exactOptional(),
        mxtunnel_status: z.enum(['up', 'down']).exactOptional(),
        mxedge_id: z.uuid().exactOptional(),
        lldp_system_name: z.string().exactOptional(),
        lldp_system_desc: z.string().exactOptional(),
        lldp_port_id: z.string().exactOptional(),
        lldp_mgmt_addr: z.string().exactOptional(),
        band_24_channel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        band_5_channel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        band_6_channel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        eth0_port_speed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.enum(['timestamp', 'mac', 'model', 'sku']).default('timestamp').exactOptional(),
        'desc-sort': z.enum(['timestamp', 'mac', 'model', 'sku']).exactOptional(),
        stats: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/upgrade',
    describeRoute({
      description: 'Get all upgrades for site',
      operationId: 'getSiteDevicesUpgrade',
      responses: { '200': DeviceUpgradeArrayResponse },
      summary: 'getSiteDevicesUpgrade',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        status: z
          .enum([
            'downloading',
            'completed',
            'created',
            'downloaded',
            'upgrading',
            'cancelled',
            'failed',
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/upgrade',
    describeRoute({
      description:
        'Upgrade Multiple Device\n\n**Note**: this call doesn’t guarantee the devices to be upgraded right away (they may be offline)',
      operationId: 'multiUpgradeSiteDevices',
      responses: { '200': DeviceUpgradeResponse },
      summary: 'multiUpgradeSiteDevices',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', DeviceUpgradeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/upgrade/:upgrade_id',
    describeRoute({
      description: 'Get Site Device Upgrade',
      operationId: 'getSiteUpgrade',
      responses: { '200': DeviceUpgradeResponse },
      summary: 'getSiteUpgrade',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        upgrade_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/upgrade/:upgrade_id/cancel',
    describeRoute({
      description:
        'Best effort to cancel an upgrade. Devices which are already upgraded wont be touched',
      operationId: 'cancelSiteDeviceUpgrade',
      responses: { '200': OKResponse },
      summary: 'cancelSiteDeviceUpgrade',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        upgrade_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/versions',
    describeRoute({
      description: 'Get Available Device Versions',
      operationId: 'getSiteAvailableDeviceVersions',
      responses: { '200': DeviceVersionResponse },
      summary: 'getSiteAvailableDeviceVersions',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({ type: z.enum(['ap', 'switch', 'gateway']).default('ap').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/zerioze',
    describeRoute({
      description: 'Zeroize all FIPS APs in the Site',
      operationId: 'zeroizeSiteFipsAllAps',
      responses: { '200': OKResponse },
      summary: 'zeroizeSiteFipsAllAps',
      tags: ['Sites Devices APs'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z.object({ password: z.string().meta({ description: 'FIPS zeroize password' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/:device_id',
    describeRoute({
      description: 'Get Device Configuration',
      operationId: 'getSiteDevice',
      responses: { '200': DeviceResponse },
      summary: 'getSiteDevice',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id',
    describeRoute({
      description: 'Update Device Configuration',
      operationId: 'updateSiteDevice',
      responses: { '200': DeviceResponse },
      summary: 'updateSiteDevice',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z
        .xor([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema])
        .meta({ examples: [{ name: 'conference room' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id',
    describeRoute({
      description: 'Delete Site Device',
      operationId: 'deleteSiteDevice',
      responses: { '200': OKResponse },
      summary: 'deleteSiteDevice',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/arp',
    describeRoute({
      description:
        'ARP can be performed on the Device. The output will be available through websocket. As there can be multiple command issued against the same AP at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```json\n{ \n "event": "data", \n "channel": "/sites/4ac1dcf4-9d8b-7211-65c4-057819f0862b/devices/00000000-0000-0000-1000-5c5b350e0060/cmd", \n "data": { \n   "session": "session_id", \n   "raw": \n   "Output": "\\tMAC\\t\\tDEV\\tVLAN\\tRx Packets\\t\\t Rx Bytes\\t\\tTx Packets\\t\\t Tx Bytes\\tFlows\\tIdle sec\\n-----------------------------------------------------------------------------------------------------------------------"\n  } \n}\n```',
      operationId: 'arpFromDevice',
      responses: { '200': SessionResponse },
      summary: 'arpFromDevice',
      tags: ['Sites Devices Utilities'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/bounce_port',
    describeRoute({
      description:
        'Port Bounce can be performed from the Switch.The output will be available through websocket. As there can be multiple command issued against the same AP at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```json\n{\n    "event": "data",\n    "channel": "/sites/4ac1dcf4-9d8b-7211-65c4-057819f0862b/devices/00000000-0000-0000-1000-5c5b350e0060/cmd",\n    "data": {\n        "session": "session_id",\n        "raw": "Port bounce complete."\n    }\n}\n```',
      operationId: 'portsBounceFromSwitch',
      responses: { '200': OKResponse },
      summary: 'portsBounceFromSwitch',
      tags: ['Sites Devices Switches'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        port: z.string().meta({ description: 'the port to bounce' }).exactOptional(),
        ports: z.array(z.string()).meta({ description: 'list of ports to bounce' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/cable_test',
    describeRoute({
      description:
        'TDR can be performed from the Switch. The output will be available through websocket. As there can be multiple command issued against the same Switch at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```json\n{\n    "event": "data",\n    "channel": "/sites/4ac1dcf4-9d8b-7211-65c4-057819f0862b/devices/00000000-0000-0000-1000-5c5b350e0060/cmd",\n    "data": {\n        "session": "session_id",\n        "raw": "Interface TDR detail:\\nTest status : Test successfully executed  ge-0/0/0\\n"\n    }\n}\n```',
      operationId: 'cableTestFromSwitch',
      responses: { '200': SessionResponse },
      summary: 'cableTestFromSwitch',
      tags: ['Sites Devices Switches'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z.object({ port: z.string().meta({ description: 'the port to run the cable test' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/check_radius_server',
    describeRoute({
      description:
        'Ping test from the AP to confirm ‘reachability’ of the Radius server. Utilize Juniper EX switch(to which an AP is connected to) radius test capabilities to get details on the Radius Server ‘availability’.',
      operationId: 'startSiteSwitchRadiusSyntheticTest',
      responses: { '200': SessionResponse },
      summary: 'triggerSiteSwitchRadiusSyntheticTest',
      tags: ['Sites Synthetic Tests'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        password: z
          .string()
          .meta({ description: 'Specify the password associated with the username' }),
        profile: z
          .string()
          .default('dot1x')
          .meta({ description: 'Specify the access profile associated with the subscriber' })
          .exactOptional(),
        user: z.string().meta({ description: 'Specify the subscriber username to test' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/clear_arp',
    describeRoute({
      description:
        'Clear the entire ARP cache or a subset if arguments are provided.\n\n*Note*: port_id is optional if neither vlan nor ip is specified',
      operationId: 'clearSiteSsrArpCache',
      responses: {
        '200': SessionResponse,
        '400': {
          description:
            'port_id must be specified with vlan or ip\nBoth vlan and ip cannot be specified',
        },
      },
      summary: 'clearSiteSsrArpCache',
      tags: ['Sites Devices WAN Edges'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/clear_bgp',
    describeRoute({
      description: 'Clear routes associated with one or all BGP neighbors',
      operationId: 'clearSiteSsrBgpRoutes',
      responses: { '200': SessionResponse, '400': { description: 'parameter neighbor absent' } },
      summary: 'clearSiteSsrBgpRoutes',
      tags: ['Sites Devices WAN Edges'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z
        .object({
          neighbor: z.string().min(1).meta({ description: 'neighbor ip-address or `all`' }),
          type: z.enum(['in', 'out', 'hard', 'soft']).default('hard').exactOptional(),
          vrf: z.string().min(1).meta({ description: 'vrf name' }).exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/clear_bpdu_error',
    describeRoute({
      description:
        'Clear bridge protocol data unit (BPDU) error condition caused by the detection of a possible bridging loop from Spanning Tree Protocol (STP) operation that renders the port unoperational.',
      operationId: 'clearBpduErrosFromPortsOnSwitch',
      responses: { '200': OKResponse, '400': { description: 'Port not specified' } },
      summary: 'clearBpduErrosFromPortsOnSwitch',
      tags: ['Sites Devices Switches'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        port: z
          .string()
          .meta({
            description:
              'the port on which to clear the detected BPDU error, or `all` for all ports',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/clear_macs',
    describeRoute({
      description:
        'Clear all learned MAC addresses, including persistent MAC addresses, on a port.',
      operationId: 'clearAllLearnedMacsFromPortOnSwitch',
      responses: { '200': OKResponse },
      summary: 'clearAllLearnedMacsFromPortOnSwitch',
      tags: ['Sites Devices Switches'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        ports: z
          .array(z.string())
          .meta({
            description:
              'the ports on which to clear the detected BPDU error, or `["all"]` for all ports',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/:device_id/config_cmd',
    describeRoute({
      description:
        'Get Config CLI Commands\nFor a brown-field switch deployment where we adopted the switch through Adoption Command, we do not wipe out / overwrite the existing config automatically. Instead, we generate CLI commands that we would have generated. The user can inspect, modify, and incorporate this into their existing config manually.\n\nOnce they feel comfortable about the config we generate, they can enable allow_mist_config where we will take full control of their config like a claimed switch',
      operationId: 'getSiteDeviceConfigCmd',
      responses: { '200': DeviceConfigCmdResponse },
      summary: 'getSiteDeviceConfigCmd',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'query',
      z.object({ sort: z.enum(['true', 'false']).default('false').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id/ha',
    describeRoute({
      deprecated: true,
      description: 'Swap nodes on the HA Cluster',
      operationId: 'swapSiteDeviceHaClusterNode',
      responses: { '200': OKResponse },
      summary: 'swapSiteDeviceHaClusterNode',
      tags: ['Sites Devices WAN Edges HA'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z
        .object({
          mac: z
            .string()
            .meta({
              description:
                "when `op` ==`replacement_nodeX`, new node1\n's MAC, the device has to be standalone and assigned to the same site",
            })
            .exactOptional(),
          op: z.enum(['swap', 'replace_node1']).default('swap'),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/ha',
    describeRoute({
      description:
        'Create HA Cluster\nBoth nodes has to be in the same site. We expect the user to configure ha_sync / ha_data port in port_configs already\n\n### SRX cabling\n\nsee [Chassis Cluster User Guide for SRX Series Devices](https://www.juniper.net/documentation/us/en/software/junos/chassis-cluster-security-devices/topics/concept/chassis-cluster-srx-series-node-interface-understanding.html) Here’s the recommended cabling.\n\n#### SRX300\n\nFrom ZTP / default state, ge-0/0/0 and ge-0/0/7 (SFP) are default WAN ports and will get DHCP IP. However, ge-0/0/0 becomes OOB/fxp0 after cluster is enabled (i.e. using it for reach Mist is not recommended)\n\n1.  form cluster in UI\n2.  configure ge-0/0/7,ge-1/0/7 for WAN (reth0)\n3.  configure ge-0/0/2,ge-1/0/2 for ha_data\n4.  configure ge-0/0/3- for LAN or additional WAN e.g.\n    \n\n``` json\n{\n    "port_config": {\n        "ge-0/0/2,ge-1/0/2": {\n            "usage": "ha_data"\n        },\n        "ge-0/0/7,ge-1/0/7": {\n            "usage": "wan",\n            "redundant": true,\n            "reth_idx": 0,\n            "ip_config": {"type": "dhcp"}\n        },\n    }\n}\n\n```\n\n1.  connect ge-0/0/1 back to back for ha_control\n2.  connect ge-0/0/2 back to back for ha_data\n3.  connect both ge-0/0/7 to uplink switch to WAN and to reach Mist\n4.  power up both devices\n5.  it takes about 30 minutes for the cluster to form\n    \n\n#### SRX320\n\nFrom ZTP / default state, ge-0/0/0, ge-0/0/7 (SFP) and cl-1/0/0 (LTE) are default WAN ports and will get DHCP IP. However, ge-0/0/0 becomes OOB/fxp0 after cluster is enabled (i.e. using it for reach Mist is not recommended)\n\n##### ZTP via ge-0/0/7\n\nSimilar to SRX300\n\n##### ZTP via cl-1/0/0 (LTE)\n\n1.  form cluster in UI\n2.  configure cl-1/0/0, cl-3/0/0 as WAN (reth0)\n3.  configure ge-0/0/2,ge-3/0/2 for ha_data\n4.  same as above\n    \n\n#### SRX340 / SRX345 / SRX380\n\nSRX340/SRX345 has dedicated OOB/fxp0 ports\n\n1.  form cluster in UI\n2.  configure ge-0/0/0,ge-5/0/0 for WAN (reth0)\n3.  configure ge-0/0/2,ge-5/0/2 for ha_data\n4.  configure ge-0/0/3- for LAN or additional WAN\n5.  connect ge-0/0/0 to uplink switch to WAN and to reach Mist\n6.  connect ge-0/0/1 back-to-back for ha_control\n7.  connect ge-0/0/2 back-to-back for ha_data (fabric); or for SRX380, xe-0/0/16 if 10G SFP+ is used\n8.  connect ge-0/0/3- to LAN or additional WANs\n    \n\n#### SRX550\n\nge-0/0/0 becomes OOB/fxp0 after cluster is enabled, make suenable oob_ip_config as dhcp to maintain cloud connectivity\n\n1.  connect ge-0/0/0 to reach Mist (after cluster is fully up, this port becomes OOB/fxp0)\n2.  connect ge-0/0/1 back-to-back for ha_control\n3.  connect ge-0/0/2 back-to-back for ha_data (fabric)\n4.  connect ge-0/0/3 to WAN (after cluster is up, intended to be used for reth0)\n5.  connect ge-0/0/4- to LAN or additional WANs\n    \n\n#### SRX1500\n\nSRX1500 has, additionally, dedicated HA Control port\n\n1.  form cluster in UI\n2.  configure ge-0/0/0,ge-5/0/0 for WAN (reth0)\n3.  configure ge-0/0/1,ge-5/0/1 for ha_data\n4.  configure ge-0/0/2- for LAN or additional WAN\n5.  connect dedicated ha_control back-to-back\n6.  connect ge-0/0/0 to uplink switch to WAN and to reach Mist\n7.  connect ge-0/0/1 back-to-back for ha_data\n8.  connect ge-0/0/2- to LAN or additional WANs\n    \n\n#### SRX4100\n\nSRX4100 has dedicated ha_control and ha_data (fabric) ports\n\n1.  connect dedicated ha_control back-to-back\n2.  connect dedicated ha_data back-to-back\n3.  connect xe-0/0/0 to WAN to reach Mist\n4.  connect xe-0/0/1- to LAN or additional WANs\n    \n\n#### VSRX\n\nWhen standalone, VSRX has fxp0 as first Network Adapter, then ge-0/0/0-N When clustered, VSRX has fxp0, em0, then ge-0/0/0-N\n\n1.  connect net0 (fxp0) to WAN to reach Mist\n2.  connect net1 back-to-back for ha_control\n3.  connect net2 (ge-0/0/0) back-to-back for ha_data (fab0/fab1)\n4.  connect net3 (ge-0/0/1) to WAN, intended to be used for reth0\n5.  connect net4 (ge-0/0/2) to LAN\n    \n\nSRX340/SRX345 has dedicated OOB/fxp0 ports VSRX has fxp0 as first Network Adapter, then ge-0/0/0-N\n\n1.  connect ge-0/0/0 to WAN to reach Mist\n2.  connect ge-0/0/1 back-to-back for ha_control\n3.  connect ge-0/0/2 back-to-back for ha_data (fabric); or for SRX380, xe-0/0/16 if 10G SFP+ is used\n4.  connect ge-0/0/3- to LAN or additional WANs\n    \n\n#### SRX550\n\nge-0/0/0 becomes OOB/fxp0 after cluster is enabled, make suenable oob_ip_config as dhcp to maintain cloud connectivity\n\n1.  connect ge-0/0/0 to reach Mist (after cluster is fully up, this port becomes OOB/fxp0)\n2.  connect ge-0/0/1 back-to-back for ha_control\n3.  connect ge-0/0/2 back-to-back for ha_data (fabric)\n4.  connect ge-0/0/3 to WAN (after cluster is up, intended to be used for reth0)\n5.  connect ge-0/0/4- to LAN or additional WANs\n    \n\n#### SRX1500\n\nSRX1500 has, additionally, dedicated HA Control port\n\n1.  connect dedicated ha_control back-to-back\n2.  connect ge-0/0/0 to WAN to reach mist\n3.  connect ge-0/0/1 back-to-back for ha_data\n4.  connect ge-0/0/2- to LAN or additional WANs\n    \n\n#### SRX4100\n\nSRX4100 has dedicated ha_control and ha_data (fabric) ports\n\n1.  connect dedicated ha_control back-to-back\n2.  connect dedicated ha_data back-to-back\n3.  connect xe-0/0/0 to WAN to reach Mist\n4.  connect xe-0/0/1- to LAN or additional WANs',
      operationId: 'createSiteDeviceHaCluster',
      responses: { '200': OKResponse },
      summary: 'createSiteDeviceHaCluster',
      tags: ['Sites Devices WAN Edges HA'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z
        .object({
          nodes: z
            .array(z.object({ mac: z.string().min(1) }))
            .min(1)
            .refine((val) => new Set(val).size === val.length),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id/ha',
    describeRoute({
      description: 'Delete HA Cluster',
      operationId: 'deleteSiteDeviceHaCluster',
      responses: { '200': OKResponse },
      summary: 'deleteSiteDeviceHaCluster',
      tags: ['Sites Devices WAN Edges HA'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/image:image_number',
    describeRoute({
      description: 'Attach up to 3 images to a device',
      operationId: 'addSiteDeviceImage',
      responses: { '200': OKResponse },
      summary: 'addSiteDeviceImage',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        image_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('form', ImageUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id/image:image_number',
    describeRoute({
      description: 'Delete image from a device',
      operationId: 'deleteSiteDeviceImage',
      responses: { '200': OKResponse },
      summary: 'deleteSiteDeviceImage',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        image_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/:device_id/iot',
    describeRoute({
      description: 'Returns the current state of each enabled IoT pin configured as an output.',
      operationId: 'getSiteDeviceIotPort',
      responses: { '200': DeviceIotResponse },
      summary: 'getSiteDeviceIotPort',
      tags: ['Sites Devices APs'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id/iot',
    describeRoute({
      description:
        '**Note**: For each IoT pin referenced:\n * The pin must be enabled using the Device `iot_config` API\n * The pin must support the output direction',
      operationId: 'setSiteDeviceIotPort',
      responses: { '200': DeviceIotResponse },
      summary: 'setSiteDeviceIotPort',
      tags: ['Sites Devices APs'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z
        .record(z.string(), z.int())
        .meta({
          description: 'the property key is the IoT port name (e.g A0)',
          examples: [{ A1: 1, DO: 0 }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id/local_port_config',
    describeRoute({
      description: 'Sometimes HelpDesk Admin needs to change port configs',
      operationId: 'updateSiteLocalSwitchPortConfig',
      responses: { '200': OKResponse },
      summary: 'updateSiteLocalSwitchPortConfig',
      tags: ['Sites Devices Switches'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', JunosPortConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id/local_port_config',
    describeRoute({
      description: 'Sometimes HelpDesk Admin needs to change port configs',
      operationId: 'deleteSiteLocalSwitchPortConfig',
      responses: { '200': OKResponse },
      summary: 'deleteSiteLocalSwitchPortConfig',
      tags: ['Sites Devices Switches'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/locate',
    describeRoute({
      description:
        'Locate a Device by blinking it’s LED, it’s a persisted state that has to be stopped by calling Stop Locating API',
      operationId: 'startSiteLocateDevice',
      responses: { '200': OKResponse },
      summary: 'startSiteLocateDevice',
      tags: ['Sites Devices APs'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/ping',
    describeRoute({
      description:
        'Ping from AP, Switch and SSR\n\nPing can be performed from the Device. The output will be available through websocket. As there can be multiple command issued against the same AP at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```json\n{\n    "event": "data",\n    "channel": "/sites/4ac1dcf4-9d8b-7211-65c4-057819f0862b/devices/00000000-0000-0000-1000-5c5b350e0060/cmd",\n    "data": {\n        "session": "session_id",\n        "raw": "64 bytes from 23.211.0.110: seq=8 ttl=58 time=12.323 ms\\n"\n    }\n}\n```',
      operationId: 'pingFromDevice',
      responses: { '200': SessionResponse },
      summary: 'pingFromDevice',
      tags: ['Sites Devices Utilities'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        count: z.int().default(10).exactOptional(),
        egress_interface: z
          .string()
          .meta({ description: 'Interface through which packet needs to egress' })
          .exactOptional(),
        host: z.ipv4(),
        size: z.int().min(56).max(65535).default(56).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/poll_stats',
    describeRoute({
      description:
        'This API can be used to poll statistics from the Switch proactively once. After it is called, the statistics will be pushed back to the cloud within the statistics interval.',
      operationId: 'pollSiteSwitchStats',
      responses: { '200': OKResponse },
      summary: 'pollSiteSwitchStats',
      tags: ['Sites Devices Switches'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/release_dhcp',
    describeRoute({
      description: 'Releases an active DHCP lease.',
      operationId: 'releaseSiteSsrDhcpLease',
      responses: { '200': OKResponse, '400': { description: 'Parameter `port ` absent' } },
      summary: 'releaseSiteSsrDhcpLease',
      tags: ['Sites Devices WAN Edges'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z
        .object({
          port: z
            .string()
            .min(1)
            .meta({
              description: 'The nework interface on which to release the current DHCP release',
            }),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/request_ztp_password',
    describeRoute({
      description:
        'In the case where soemthing happens during/after ZTP, the root-password is modified (required for ZTP to set up outbound-ssh) but the user-defined password config has not be configured. This API can be used to retrieve the temporary password.',
      operationId: 'getSiteDeviceZtpPassword',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    root_password:
                      'ef8070ef8f924edb592e1819ed64b31172ab8de9d5cde75d3f46acd9506202ab9b1cbb97e381c5aa11037f17e5ed7b4b609461cd813d944670549d410ef82f2e',
                  },
                },
              },
              schema: resolver(
                z.object({ root_password: z.string().min(1) }).meta({ description: '' }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteDeviceZtpPassword',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/resolve_dns',
    describeRoute({
      description:
        'DNS resolutions are performed on the Device. The output will be available through websocket. As there can be multiple command issued against the same SSR at the same time and the output all goes through the same websocket stream, `session` is used for demux.\n \n #### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```\n Router      | Hostname               | Resolved | Last Resolved        | Expiration\n-------------|------------------------|----------|----------------------|---------------------\n test-device | xxx.yyy.net            | Y        | 2022-03-28T03:56:49Z | 2022-03-28T03:57:49Z\n```',
      operationId: 'testSiteSsrDnsResolution',
      responses: { '200': SessionResponse },
      summary: 'testSiteSsrDnsResolution',
      tags: ['Sites Devices WAN Edges'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/restart',
    describeRoute({
      description: 'Restart / Reboot a device',
      operationId: 'restartSiteDevice',
      responses: { '200': OKResponse },
      summary: 'restartSiteDevice',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        member: z.string().meta({ description: 'optional for VC member' }).exactOptional(),
        node: z
          .string()
          .meta({
            description:
              'only for SSR: if node is not present, both nodes are restarted\nfor other devices: node should not be present',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/service_ping',
    describeRoute({
      description:
        'Ping from SSR\n\nService Ping can be performed from the Device. The output will be available through websocket. As there can be multiple command issued against the same device at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```json\n{\n    "event": "data",\n    "channel": "/sites/4ac1dcf4-9d8b-7211-65c4-057819f0862b/devices/00000000-0000-0000-1000-5c5b350e0060/cmd",\n    "data": {\n        "session": "session_id",\n        "raw": "64 bytes from 23.211.0.110: seq=8 ttl=58 time=12.323 ms\\n"\n    }\n}\n```',
      operationId: 'servicePingFromSsr',
      responses: { '200': SessionResponse },
      summary: 'servicePingFromSsr',
      tags: ['Sites Devices WAN Edges'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        count: z.int().default(10).exactOptional(),
        host: z.ipv4(),
        service: z.string().meta({ description: 'ping packet takes the same path as the service' }),
        size: z.int().min(56).max(65535).default(56).exactOptional(),
        tenant: z
          .string()
          .meta({ description: 'tenant context in which the packet is sent' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/show_route',
    describeRoute({
      description:
        'Get routes from the Device. The output will be available through websocket. As there can be multiple command issued against the same device at the same time and the output all goes through the same websocket stream, `session` is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```\nshow service-path\n\nService    Service-route     Type              Destination  Next-Hop  Interface  Vector  Cost  Rate  Capacity        State\n\nWeb        web-route1        service-agent     4.4.4.4      1.1.1.2     lan        red     10    1    200/3000       Up*\nWeb        web-route1        service-agent     4.4.4.4      1.1.1.3     lan        red     10    1    200/3000       Up\nWeb        web-route2        service-agent     5.5.5.5      2.2.2.2     lan       blue     20    2    50/unlimited   Down\nLogin      <None>            BgpOverSVR        10.1.1.1     1.2.3.4     wan        red     10    3        -          Up\nLogin      <None>            BgpOverSVR        11.1.1.1     1.2.3.4     wan        red     10    1        -          Up\nApp1       <None>            Routed                -           -         -          -      -     -        -          -\nApp1       learned-routed    Routed                -           -         -          -      -     -        -          -\n```',
      operationId: 'getSiteSsrAndSrxRoutes',
      responses: { '200': SessionResponse },
      summary: 'getSiteSsrAndSrxRoutes',
      tags: ['Sites Devices WAN Edges'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        neighbor: z.string().exactOptional(),
        prefix: z.string().meta({ description: 'route prefix' }).exactOptional(),
        protocol: z.string().meta({ description: 'only bgp is supported' }).exactOptional(),
        route: z
          .enum(['received', 'advertised'])
          .meta({
            description:
              'if specified, dump both received and advertised\n* for SSR, show bgp neighbors 10.250.18.202 received-routes/advertised-routes\n* for SRX, show route receive-protocol/advertise-protocol bgp 192.168.255.12',
          })
          .exactOptional(),
        vrf_name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/show_session',
    describeRoute({
      description:
        'Get active sessions passing through the Device. The output will be available through websocket. As there can be multiple command issued against the same device at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```\nadmin@ssr.node# show sessions\nFri 2020-04-17 16:55:34 UTC\n\nNode: node1\n\n====================================== ===== ============= =========== ========== ====== ======= ================= ========== ================= =========== ================= ========== =================== ========= =================\n Session Id                             Dir   Service       Tenant      Dev Name   VLAN   Proto   Src IP            Src Port   Dest IP           Dest Port   NAT IP            NAT Port   Payload Encrypted   Timeout   Uptime\n====================================== ===== ============= =========== ========== ====== ======= ================= ========== ================= =========== ================= ========== =================== ========= =================\n 01187fb8-765a-45e5-ae90-37d77f15e292   fwd   Internet      lanSubnet   lan           0   udp     192.168.0.28         44674   35.166.173.18          9930   96.230.191.130       19569   false                   154   0 days  0:00:28\n 01187fb8-765a-45e5-ae90-37d77f15e292   rev   Internet      lanSubnet   wan           0   udp     35.166.173.18         9930   96.230.191.130        19569   0.0.0.0                  0   false                   154   0 days  0:00:28\n 0859a4ae-bcff-4aa6-b812-79a5236a6c13   fwd   Internet      lanSubnet   lan           0   tcp     192.168.0.41         60843   17.249.171.246          443   96.230.191.130       51941   false                     2   0 days  0:00:10\n\n```',
      operationId: 'getSiteSsrAndSrxSessions',
      responses: { '200': SessionResponse },
      summary: 'getSiteSsrAndSrxSessions',
      tags: ['Sites Devices WAN Edges'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.string(),
      }),
    ),
    validator(
      'json',
      z.object({
        service_name: z
          .string()
          .meta({ description: 'The exact service name for which to display the active sessions' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/snapshot',
    describeRoute({
      description:
        'Create recovery device snapshot (Available on Junos OS EX2300-, EX3400-, EX4400- devices)',
      operationId: 'createSiteDeviceSnapshot',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': { value: { status_id: 'string', staus: 'starting', timestamp: 0 } },
              },
              schema: resolver(
                z.object({
                  status_id: z
                    .string()
                    .meta({ description: 'the internal status id' })
                    .exactOptional(),
                  staus: z
                    .enum(['starting', 'inprogress', 'success', 'error', 'scheduled'])
                    .exactOptional(),
                  timestamp: z.number().exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                'cannot snapshot an offline device': { value: 'cannot snapshot an offline device' },
                'snapshot not supported': { value: 'snapshot not supported' },
              },
              schema: resolver(z.string()),
            },
          },
          description: 'Bad Request',
        },
      },
      summary: 'createSiteDeviceSnapshot',
      tags: ['Sites Devices Utilities'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/support',
    describeRoute({
      description:
        'Support / Upload device support files\n\n#### Info Param\n**Parameter**|**Type**|**Description** \n :-------------: |:-------------: |:-------------: \nprocess|string|Upload 1 file with output of show system processes extensive\noutbound-ssh|string|Upload 1 file that concatenates all /var/log/outbound-ssh.log* files\nmessages|string|Upload 1 to 10 /var/log/messages* files\ncore-dumps|string|Upload all core dump files, if any\nfull|string|Upload 1 file with output of request support information, 1 file that concatenates all /var/log/outbound-ssh.log files, all core dump files, and the 3 most recent /var/log/messages files',
      operationId: 'uploadSiteDeviceSupportFile',
      responses: { '200': OKResponse, '400': { description: 'Device not online' } },
      summary: 'uploadSiteDeviceSupportFile',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        info: z
          .enum(['process', 'outbound-ssh', 'full'])
          .default('full')
          .meta({ description: 'optional choice: process, outbound-ssh, and full (default)' })
          .exactOptional(),
        node: z
          .string()
          .meta({
            description:
              'optional: for SSR, if node is not present, both nodes support files are uploaded',
          })
          .exactOptional(),
        num_messages_files: z
          .int()
          .min(1)
          .max(10)
          .default(1)
          .meta({ description: 'optional: number of most recent messages files to upload.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/synthetic_test',
    describeRoute({
      description: 'Device Synthetic Test\n',
      operationId: 'StartSiteDeviceSyntheticTest',
      responses: {
        '200': { description: 'scheduled' },
        '400': { description: 'Device not online / Device not supported / Already in progress' },
      },
      summary: 'triggerSiteDeviceSyntheticTest',
      tags: ['Sites Synthetic Tests'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        hostname: z.string().meta({ description: 'if `type`==`dns`' }).exactOptional(),
        ip: z.string().meta({ description: 'if `type`==`arp`' }).exactOptional(),
        password: z.string().meta({ description: 'if `type`==`radius`' }).exactOptional(),
        type: z
          .enum(['dns', 'arp', 'dhcp', 'curl', 'radius', 'speedtest', 'dhcp6'])
          .exactOptional(),
        url: z.string().meta({ description: 'if `type`==`curl`' }).exactOptional(),
        username: z.string().meta({ description: 'if `type`==`radius`' }).exactOptional(),
        vlan_id: z.int().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/traceroute',
    describeRoute({
      description:
        'Traceroute can be performed from the Device. The output will be available through websocket. As there can be multiple command issued against the same AP at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```',
      operationId: 'tracerouteFromDevice',
      responses: { '200': SessionResponse },
      summary: 'tracerouteFromDevice',
      tags: ['Sites Devices Utilities'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        host: z.string().meta({ description: 'host name' }).exactOptional(),
        port: z
          .int()
          .default(33434)
          .meta({ description: 'when protocol=udp, the udp port to use' })
          .exactOptional(),
        protocol: z
          .enum(['udp', 'icmp'])
          .default('udp')
          .meta({ description: 'udp (default) /icmp' })
          .exactOptional(),
        timeout: z
          .int()
          .default(60)
          .meta({ description: 'maximum time in seconds to wait for the response' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/unlocate',
    describeRoute({
      description: 'Stop Locate a Device',
      operationId: 'stopSiteLocateDevice',
      responses: { '200': OKResponse },
      summary: 'stopSiteLocateDevice',
      tags: ['Sites Devices APs'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/upgrade',
    describeRoute({
      description: 'Device Upgrade',
      operationId: 'upgradeSiteDevice',
      responses: { '200': UpgradeStatusResponse },
      summary: 'upgradeSiteDevice',
      tags: ['Sites Devices'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', z.object({ version: z.string().default('stable') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/:device_id/vc',
    describeRoute({
      description:
        'Get VC Status\n\nThe API returns a combined view of the VC status which includes topology and stats_',
      operationId: 'getSiteVirtualChassis',
      responses: { '200': VcResponse },
      summary: 'getSiteVirtualChassis',
      tags: ['Sites Devices Switches Virtual Chassis'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id/vc',
    describeRoute({
      description:
        'The VC creation and adding member switch API will update the device’s virtual chassis config which is applied after VC is formed to create JUNOS pre-provisioned virtual chassis configuration.\n\n## Change to use preprovisioned VC\nTo switch the VC to use preprovisioned VC, enable preprovisioned in virtual_chassis config. Both vc_role master and backup will be matched to routing-engine role in Junos preprovisioned VC config. Member-id will be determined by the sequence of listed members.\n\nNotice: to configure preprovisioned VC, every member of the VC must be presented in members or the confg push will be failed.\n\n## Add new members\nFor models (e.g. EX4300 and up) having dedicated VC ports, it is easier to add new member switches into a VC by just connecting cables with the dedicated VC ports. Cloud will detect the new members and update the inventory.\n\nFor EX2300 VC, adding new members requires to follow the procedures below:\n1. Powering on the new member switches and ensuring cables are not connected to any VC ports.\n2. Claim or adopt all new member switches under the VC’s organization Inventory\n3. Assign all new member switches to the same Site as the VC\n4. Invoke vc command to add switches to the VC.\n5. Connect the cables to the VC ports for these switches\n6. After a while, the Org’s Inventory shows this new switches has been added into the VC.\n\n## Removing member switch\nTo remove a member switch from the VC, following the procedures below:\n\n1. Ensuring the VC is connected to the cloud first\n2. Unplug the cable from the VC port of the switch\n3. Waiting for the VC state (vc_state) of this switch is changed to not-present\n4. Invoke update_vc with remove to remove this switch from the VC\n5. The Org’s Inventory shows the switch is removed.\n\nPlease notice that member ID 0 (fpc0) cannot be removed. When a VC has two switches left, unpluging the cable may result in the situation that fpc0 becomes a line card (LC). When this situation is happened, please re-plug in the cable, wait for both switches becoming present (show virtual-chassis) and then removing the cable again.\n\n## Renumber a member switch\nWhen a member switch doesn’t work properly and needed to be replaced, the renumber API could be used. The following two types of renumber are supported:\n\n1. Replace a non-fpc0 member switch\n2. Replace fpc0. When fpc0 is relaced, PAPI device config and JUNOS config will be both updated.\n\nFor renumber to work, the following procedures are needed: \n1. Ensuring the VC is connected to the cloud and the state of the member switch to be replaced must be non present. \n2. Adding the new member switch to the VC \n3. Waiting for the VC state (vc_state) of this VC to be updated to API server \n4. Invoke vc with renumber to replace the new member switch from fpc X to',
      operationId: 'updateSiteVirtualChassisMember',
      responses: { '200': VcResponse },
      summary: 'updateSiteVirtualChassisMember',
      tags: ['Sites Devices Switches Virtual Chassis'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', DeviceSwitchVcSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/vc',
    describeRoute({
      description:
        'For models (e.g. EX3400 and up) having dedicated VC ports, it is easier to form a VC by just connecting cables with the dedicated VC ports. Cloud will detect the new VC and update the inventory.\n\nIn case that the user would like to choose the dedicated switch as a VC master. Or for EX2300-C-12P and EX2300-C-12T which doesn’t have dedicated VC ports, below are procedures to automate the VC creation:\n\n1. Power on the switch that is choosen as the VC master first. And the powering on the other member switches.\n2. Claim or adopt all these switches under the same organization’s Inventory\n3. Assign these switches into the same Site\n4. Invoke vc command on the switch choosen to be the VC master. For EX2300-C-12P, VC ports will be created automatically.\n5. Connect the cables to the VC ports for these switches\n6. Wait for the VC to be formed. The Org’s inventory will be updated for the new VC.',
      operationId: 'createSiteVirtualChassis',
      responses: { '200': VcResponse },
      summary: 'createSiteVirtualChassis',
      tags: ['Sites Devices Switches Virtual Chassis'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', DeviceSwitchVcSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id/vc',
    describeRoute({
      description:
        'When all the member switches of VC are removed and only member ID 0 is left, the cloud would detect this situation and automatically changes the single switch to non-VC role.\n\nFor some unexpected cases that the VC is gone and disconncted, the API below could be used to change the state of VC’s switches to be standalone. After it is executed, all the switches will be shown as standalone switches under Inventory.',
      operationId: 'deleteSiteVirtualChassis',
      responses: { '200': OKResponse },
      summary: 'deleteSiteVirtualChassis',
      tags: ['Sites Devices Switches Virtual Chassis'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/vc/vc_port',
    describeRoute({
      description: 'Set VC port',
      operationId: 'setSiteVcPort',
      responses: { '200': OKResponse },
      summary: 'setSiteVcPort',
      tags: ['Sites Devices Switches Virtual Chassis'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z
        .object({
          members: z
            .array(z.object({ member: z.number(), vc_ports: z.array(z.string()).exactOptional() }))
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          op: z.enum(['set', 'delete']),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/events/fast_roam',
    describeRoute({
      description: 'Roaming Events data',
      operationId: 'getSiteRoamingEvents',
      responses: { '200': EventsFastroamResponse },
      summary: 'getSiteRoamingEvents',
      tags: ['Sites Events'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        type: z.enum(['success', 'fail', 'none']).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/events/interference',
    describeRoute({
      description: 'Get Interference Events',
      operationId: 'getSiteInterferenceEvents',
      responses: { '200': EventsInterferenceResponse },
      summary: 'getSiteInterferenceEvents',
      tags: ['Sites Events'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/events/system/count',
    describeRoute({
      description: 'Count System Events',
      operationId: 'countSiteSystemEvents',
      responses: { '200': CountResponse },
      summary: 'countSiteSystemEvents',
      tags: ['Sites Events'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z.literal('type').default('type').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/events/system/search',
    describeRoute({
      description: 'Search System Events',
      operationId: 'searchSiteSystemEvents',
      responses: { '200': DevicesEventsSearchResponse },
      summary: 'searchSiteSystemEvents',
      tags: ['Sites Events'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        type: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/evpn_topologies',
    describeRoute({
      description: 'Get the existing EVPN topology',
      operationId: 'getSiteEvpnTopologies',
      responses: { '200': EvpnTopologyResponse },
      summary: 'getSiteEvpnTopologies',
      tags: ['Sites Devices Switches EVPN'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/evpn_topologies',
    describeRoute({
      description:
        'While all the `evpn_id` / `downlink_ips` can be specifidd by hand, the easiest way is to call the `build_vpn_topology` API, allowing you to examine the diff, and update it yourself. You can also simply call it with `overwrite=true` which will apply the updates for you.\n\n**Notes:**\n1. You can use `core` / `distribution` / `access` to create a CLOS topology\n2. You can also use `core` / `distribution` to form a 2-tier EVPN topology where ESI-Lag is configured distribution to connect to access switches\n3. In a small/medium campus, `collapsed-core` can be used where core switches are the inter-connected to do EVPN\n4. The API uses a few pre-defined parameters and best-practices to generate the configs. It can be customized by using `evpn_options` in Site Setting / Network Template. (e.g. a different subnet for the underlay)\n\n#### Collapsed Core\nIn a small-medium campus, EVPN can also be enabled only at the core switches (up to 4) by assigning all participating switches with `collapsed-core role`. When there are more than 2 switches, a ring-like topology will be formed.\n\n#### ESI-Lag\nIf the access switchess does not have EVPN support, you can take advantage of EVPN by setting up ESI-Lag on distribution switches\n\n#### Leaf / Access / Collapsed-Core\nFor leaf nodes in a EVPN topology, you’d have to configure the IPs for networks that would participate in EVPN. Optionally, VRFs to isolate traffic from one tenant verus another',
      operationId: 'createSiteEvpnTopology',
      responses: { '200': EvpnTopologyResponse },
      summary: 'createSiteEvpnTopology',
      tags: ['Sites Devices Switches EVPN'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', JunosEvpnTopologySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/evpn_topologies/:evpn_topology_id',
    describeRoute({
      description: 'Get One EVPN Topology Detail',
      operationId: 'getSiteEvpnTolopogy',
      responses: { '200': { description: 'OK' } },
      summary: 'getSiteEvpnTolopogy',
      tags: ['Sites Devices Switches EVPN'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        evpn_topology_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/evpn_topologies/:evpn_topology_id',
    describeRoute({
      description: 'Update the EVPN Topolgy',
      operationId: 'updateSiteEvpnTopology',
      responses: { '200': EvpnTopologyResponse },
      summary: 'updateSiteEvpnTopology',
      tags: ['Sites Devices Switches EVPN'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        evpn_topology_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', JunosEvpnTopologySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/evpn_topologies/:evpn_topology_id',
    describeRoute({
      description: 'Delete the site EVPN Topology',
      operationId: 'deleteSiteEvpnTopology',
      responses: { '200': OKResponse },
      summary: 'deleteSiteEvpnTopology',
      tags: ['Sites Devices Switches EVPN'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        evpn_topology_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/guests',
    describeRoute({
      description: 'Get Guest Authorizations',
      operationId: 'getSiteAllGuestAuthorizations',
      responses: { '200': GuestsArrayResponse },
      summary: 'getSiteAllGuestAuthorizations',
      tags: ['Sites Guests'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('query', z.object({ wlan_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/guests/count',
    describeRoute({
      description: 'Count Authorized Guest',
      operationId: 'countSiteGuestAuthorizations',
      responses: { '200': CountResponse },
      summary: 'countSiteGuestAuthorizations',
      tags: ['Sites Guests'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z.enum(['auth_method', 'ssid', 'company']).default('auth_method').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/guests/search',
    describeRoute({
      description: 'Search Authorized Guest',
      operationId: 'searchSiteGuestAuthorization',
      responses: { '200': GuestsSearchResponse },
      summary: 'searchSiteGuestAuthorization',
      tags: ['Sites Guests'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        wlan_id: z.string().exactOptional(),
        auth_method: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/guests/:guest_mac',
    describeRoute({
      description: 'Get Guest Authorization',
      operationId: 'getSiteGuestAuthorization',
      responses: { '200': GuestResponse },
      summary: 'getSiteGuestAuthorization',
      tags: ['Sites Guests'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        guest_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/guests/:guest_mac',
    describeRoute({
      description: 'Update Guest Authorization  ',
      operationId: 'updateSiteGuestAuthorization',
      responses: { '200': GuestResponse },
      summary: 'updateSiteGuestAuthorization',
      tags: ['Sites Guests'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        guest_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    validator('json', GuestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/guests/:guest_mac',
    describeRoute({
      description: 'Delete Guest Authorization',
      operationId: 'deleteSiteGuestAuthorization',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: 'OK',
        },
      },
      summary: 'deleteSiteGuestAuthorization',
      tags: ['Sites Guests'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        guest_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/insights/client/:client_mac/:metric',
    describeRoute({
      description:
        'Get Client Insight Metrics\nSee metrics possibilities at /api/v1/const/insight_metrics',
      operationId: 'getSiteInsightMetricsForClient',
      responses: { '200': InsightMetricResponse },
      summary: 'getSiteInsightMetricsForClient',
      tags: ['Sites Insights'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        client_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
        metric: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        interval: z
          .string()
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/insights/device/:device_mac/:metric',
    describeRoute({
      description:
        'Get AP Insight Metrics\nSee metrics possibilities at /api/v1/const/insight_metrics',
      operationId: 'getSiteInsightMetricsForDevice',
      responses: { '200': DeviceMetricResponse },
      summary: 'getSiteInsightMetricsForDevice',
      tags: ['Sites Insights'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        metric: z.string(),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        interval: z
          .string()
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/insights/rogues',
    describeRoute({
      description: 'Get Site Rogue/Neighbor APs',
      operationId: 'getSiteRogueAPs',
      responses: { '200': InsightRogueResponse },
      summary: 'getSiteRogueAPs',
      tags: ['Sites Insights'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        type: z.enum(['honeypot', 'lan', 'others', 'spoof']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        interval: z
          .string()
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/insights/rogues/clients',
    describeRoute({
      description: 'Get Rogue Clients',
      operationId: 'getSiteRogueClients',
      responses: { '200': InsightRogueClientsResponse },
      summary: 'getSiteRogueClients',
      tags: ['Sites Insights'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        interval: z
          .string()
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/insights/:metric',
    describeRoute({
      description:
        'Get Site Insight Metrics\nSee metrics possibilities at /api/v1/const/insight_metrics',
      operationId: 'getSiteInsightMetrics',
      responses: { '200': InsightMetricResponse },
      summary: 'getSiteInsightMetrics',
      tags: ['Sites Insights'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        metric: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        interval: z
          .string()
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/licenses/usages',
    describeRoute({
      description:
        'This shows license usage (i.e. needed) based on the features enabled for the site.',
      operationId: 'getSiteLicenseUsage',
      responses: { '200': GetLicenceUsageResponse },
      summary: 'getSiteLicenseUsage',
      tags: ['Sites Licenses'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/location/coverage',
    describeRoute({
      description: 'Get Beam Coverage Overview',
      operationId: 'getSiteBeamCoverageOverview',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    beams_means: [
                      [1, 3, 3.2],
                      [6, 10, 6.5],
                    ],
                    end: 1428954000,
                    gridsize: 1,
                    result_def: ['x', 'y', 'beams_mean', 'beacons_mean', 'max_rssi', 'avg_rssi'],
                    results: [
                      [1, 3, 3.2, 18.5, -68, -70],
                      [6, 10, 6.5, 30, 1, -72.5, -75],
                    ],
                    start: 1428939600,
                  },
                },
              },
              schema: resolver(
                z.object({
                  beams_means: z
                    .array(z.array(z.number()))
                    .meta({
                      description:
                        'list of [x, y, mean]s, x/y are in meters (UI would need to use map.ppm to calulate the pixel location from top-left).',
                    }),
                  end: z.int(),
                  gridsize: z.number().meta({ description: 'the size of grid, in meter' }),
                  result_def: z
                    .array(z.string())
                    .meta({ description: 'list of names annotating the fields in results' }),
                  results: z
                    .array(z.array(z.number()))
                    .meta({ description: 'list of results, see result_def.' }),
                  start: z.int(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteBeamCoverageOverview',
      tags: ['Sites Location'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        map_id: z.string().exactOptional(),
        type: z.enum(['sdkclient', 'client', 'asset']).default('sdkclient').exactOptional(),
        duration: z.enum(['1d', '5h', '1h', '30m']).default('1h').exactOptional(),
        resolution: z.enum(['default', 'fine']).default('default').exactOptional(),
        client_type: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/location/ml/current',
    describeRoute({
      description:
        'Get Machine Learning Current Stat\nFor each VBLE AP, it has ML model parameters (e.g. Path-loss-estimate, Intercept) as well as completion indicators (Level and PercentageComplete). For the completeness, ML takes N sample to finish its first level and use N*0.25 samples to complete each successive level. When a device is moved, the completeness will be reset as it has to re-learn.',
      operationId: 'getSiteMachineLearningCurrentStat',
      responses: { '200': MlResponse },
      summary: 'getSiteMachineLearningCurrentStat',
      tags: ['Sites Location'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('query', z.object({ map_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/location/ml/defaults',
    describeRoute({
      description: 'Get Default PLF for Models',
      operationId: 'getSiteDefaultPlfForModels',
      responses: { '200': MlResponse },
      summary: 'getSiteDefaultPlfForModels',
      tags: ['Sites Location'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/location/ml/device/:device_id',
    describeRoute({
      description: 'Overwrite ML For Device',
      operationId: 'overwriteSiteMlForDevice',
      responses: { '200': MlResponse },
      summary: 'overwriteSiteMlForDevice',
      tags: ['Sites Location'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', ModelMlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/location/ml/device/:device_id',
    describeRoute({
      description: 'Clear ML Overwrite for Device',
      operationId: 'clearSiteMlOverwriteForDevice',
      responses: { '200': OKResponse },
      summary: 'clearSiteMlOverwriteForDevice',
      tags: ['Sites Location'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/location/ml/map/:map_id',
    describeRoute({
      description: 'Overwrite ML For Map',
      operationId: 'overwriteSiteMlForMap',
      responses: { '200': MlResponse },
      summary: 'overwriteSiteMlForMap',
      tags: ['Sites Location'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', ModelMlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/location/ml/map/:map_id',
    describeRoute({
      description: 'Clear ML Overwrite for Map',
      operationId: 'clearSiteMlOverwriteForMap',
      responses: { '200': OKResponse },
      summary: 'clearSiteMlOverwriteForMap',
      tags: ['Sites Location'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/location/ml/reset/map/:map_id',
    describeRoute({
      description: 'Reset ML Stats by Map',
      operationId: 'resetSiteMlStatsByMap',
      responses: { '200': OKResponse },
      summary: 'resetSiteMlStatsByMap',
      tags: ['Sites Location'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/location/ml/updates',
    describeRoute({
      description: 'Get Machine Learning Events',
      operationId: 'getSiteMachineLearningEvents',
      responses: { '200': MlEventsResponse },
      summary: 'getSiteMachineLearningEvents',
      tags: ['Sites Location'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        device_id: z.string().exactOptional(),
        map_ip: z.string().exactOptional(),
        client_type: z.string().exactOptional(),
        duration: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        interval: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/maps',
    describeRoute({
      description: 'Get Site Maps',
      operationId: 'getSiteMaps',
      responses: { '200': MapsArrayResponse },
      summary: 'getSiteMaps',
      tags: ['Sites Maps'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps',
    describeRoute({
      description: 'Create Site Map',
      operationId: 'createSiteMap',
      responses: { '200': MapResponse },
      summary: 'createSiteMap',
      tags: ['Sites Maps'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', MapSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/import',
    describeRoute({
      description:
        'Import data from files is a multipart POST which has an file, an optional json, and an optional csv, to create floorplan, assign matching inventory to specific site, place ap if name or mac matches\n\n# CSV File Format\n```csv\nVendor AP name,Mist AP Mac\nUS Office AP-2 - 5c:5b:35:00:00:02,5c5b35000002\n``` ',
      operationId: 'importSiteMaps',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    aps: [
                      {
                        action: 'ignored',
                        floorplan_id: 'cbdb7f0b-3be0-4872-88f9-58790b509c23-j68kows8',
                        height: 3,
                        mac: '5c5b35000001',
                        orientation: 45,
                      },
                      {
                        action: 'placed',
                        height: 3,
                        mac: '5c5b35000001',
                        map_id: '845a23bf-bed9-e43c-4c86-6fa474be7ae5',
                        orientation: 45,
                      },
                    ],
                    floorplans: [
                      {
                        action: 'ignored',
                        id: 'cbdb7f0b-3be0-4872-88f9-58790b509c23-j68kows8',
                        map_id: '845a23bf-bed9-e43c-4c86-6fa474be7ae5',
                        name: 'map1',
                        reason: 'no aps placed',
                      },
                    ],
                    site_id: '4ac1dcf4-9d8b-7211-65c4-057819f0862b',
                    summary: { num_ap_assigned: 1, num_inv_assigned: 1, num_map_assigned: 1 },
                  },
                },
              },
              schema: resolver(
                z
                  .object({
                    aps: z
                      .array(
                        z.object({
                          action: z
                            .enum([
                              'placed',
                              'assigned-placed',
                              'named-placed',
                              'assigned-named-placed',
                              'ignored',
                            ])
                            .exactOptional(),
                          floorplan_id: z.string().min(1).exactOptional(),
                          height: z.number().exactOptional(),
                          mac: z.string().min(1),
                          map_id: z.string().min(1).exactOptional(),
                          orientation: z.number().exactOptional(),
                          reason: z.string().min(1).exactOptional(),
                        }),
                      )
                      .min(1)
                      .refine((val) => new Set(val).size === val.length),
                    floorplans: z
                      .array(
                        z.object({
                          action: z.enum(['imported', 'ignored']).exactOptional(),
                          id: z.string().min(1).exactOptional(),
                          map_id: z.string().min(1).exactOptional(),
                          name: z.string().min(1).exactOptional(),
                          reason: z.string().min(1).exactOptional(),
                        }),
                      )
                      .min(1)
                      .refine((val) => new Set(val).size === val.length)
                      .exactOptional(),
                    site_id: z.string().min(1),
                    summary: z
                      .object({
                        num_ap_assigned: z.number(),
                        num_inv_assigned: z.number().exactOptional(),
                        num_map_assigned: z.number().exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .meta({ description: '' }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'importSiteMaps',
      tags: ['Sites Maps'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'form',
      z.object({
        auto_deviceprofile_assignment: z
          .stringbool()
          .meta({ description: 'boolean, whether to auto assign device to deviceprofile by name' })
          .exactOptional(),
        csv: z
          .file()
          .meta({ description: 'csv file for ap name mapping, optional' })
          .exactOptional(),
        file: z.file().exactOptional(),
        json: z
          .object({
            import_all_floorpans: z.stringbool().default(false).exactOptional(),
            import_height: z.stringbool().default(true).exactOptional(),
            import_orientation: z.stringbool().default(true).exactOptional(),
            site_id: z.uuid(),
            vendor_name: z.enum(['ekahau', 'ibwave']),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/maps/:map_id',
    describeRoute({
      description: 'Get Site Map Details',
      operationId: 'getSiteMap',
      responses: { '200': MapResponse },
      summary: 'getSiteMap',
      tags: ['Sites Maps'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/maps/:map_id',
    describeRoute({
      description: 'Update Site Map',
      operationId: 'updateSiteMap',
      responses: { '200': MapResponse },
      summary: 'updateSiteMap',
      tags: ['Sites Maps'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', MapSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/maps/:map_id',
    describeRoute({
      description: 'Delete Site Map',
      operationId: 'deleteSiteMap',
      responses: { '200': OKResponse },
      summary: 'deleteSiteMap',
      tags: ['Sites Maps'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/auto_orient',
    describeRoute({
      description: 'This API is used to trigger a map for Auto orientation',
      operationId: 'startSiteApAutoOrientation',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Enqueued: { value: { state: 'Not Started', time_queued: 1675414259 } },
                'Example 1': { value: { state: 'Oriented', time_queued: 1675414259 } },
                'Not Started': { value: { state: 'Not Started', time_queued: -1 } },
              },
              schema: resolver(
                z.object({
                  state: z
                    .enum(['Not Started', 'Enqueued', 'Oriented'])
                    .meta({
                      description: 'The state of auto orient for a given map derived from an Enum',
                    })
                    .exactOptional(),
                  time_queued: z
                    .number()
                    .meta({
                      description: 'Time when auto orient process was last queued for this map',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Map queued for auto orientation',
        },
      },
      summary: 'startSiteApAutoOrientation',
      tags: ['Sites Maps'],
    }),
    validator(
      'param',
      z.object({
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/maps/:map_id/auto_orient',
    describeRoute({
      description: 'This API is called to force stop auto placement for a given map',
      operationId: 'deleteSiteApAutoOrientation',
      responses: { '200': OKResponse, '400': { description: 'Autoplacement was not triggered' } },
      summary: 'deleteSiteApAutoOrientation',
      tags: ['Sites Maps'],
    }),
    validator(
      'param',
      z.object({
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/maps/:map_id/auto_placement',
    describeRoute({
      description:
        'This API is called to view the current status of auto placement for a given map.',
      operationId: 'getSiteApAutoPlacement',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'In Progress': {
                  value: {
                    estimated_time_left: 63,
                    state: 'In Progress',
                    time_queued: 1675414259,
                    time_stopped: 0,
                  },
                },
                Localized: {
                  value: {
                    estimated_time_left: 0,
                    state: 'Localized',
                    time_queued: 1675414142,
                    time_stopped: 1675414259,
                  },
                },
                'Not Started': {
                  value: {
                    estimated_time_left: 0,
                    state: 'Not Started',
                    time_queued: -1,
                    time_stopped: -1,
                  },
                },
              },
              schema: resolver(
                z.object({
                  estimated_time_left: z
                    .number()
                    .meta({ description: 'estimate of the time to completion' })
                    .exactOptional(),
                  state: z
                    .enum(['Not Started', 'In Progress', 'Localized'])
                    .meta({ description: 'The state of autoplacement for a given map.' })
                    .exactOptional(),
                  time_queued: z
                    .number()
                    .meta({
                      description: 'Time when autoplacement process was last queued for this map',
                    })
                    .exactOptional(),
                  time_stopped: z
                    .number()
                    .meta({
                      description:
                        'time when autoplacement finished whether complete or prematurely terminated.',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteApAutoplacement',
      tags: ['Sites Maps'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/auto_placement',
    describeRoute({
      description:
        'This API is called to trigger a map for auto placement. For auto placement feature to work, RTT-FTM data need to be collected from the APs on the map. This scan is disruptive and therefore the user must be notified of service disrution during the functioning of auto placement Repeated POST to this endpoint while a map is still running will be rejected.\n\nList of devices to provide suggestions for is an optional parameter that can be given to this API. This will provide autoplacement suggestions only for the devices specified. If no list of devices is provided, all APs asociated with that map are considered by default',
      operationId: 'runSiteApAutoplacement',
      responses: {
        '200': { description: 'Autoplacement Process has begun for this map' },
        '400': {
          description:
            '* Map has less than 3 APs associated with it to perform auto placement \n* Insufficient anchors for auto placement. 3 required\n* Auto AP Placement is already in progress for this Map\n* Autoplacement data does not exist or has gone stale',
        },
      },
      summary: 'runSiteApAutoplacement',
      tags: ['Sites Maps'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        device_ids: z
          .array(z.string())
          .meta({ description: 'list of device macs' })
          .exactOptional(),
        force_collection: z
          .boolean()
          .default(false)
          .meta({
            description:
              '* If `force_collection`==`false`: the API Iattempts to start localization with existing data. \n* If `force_collection`==`true`: maintenance the API attempts to start orchestration.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/maps/:map_id/auto_placement',
    describeRoute({
      description: 'This API is called to force stop auto placement for a given map',
      operationId: 'deleteSiteApAutoplacement',
      responses: {
        '200': { description: 'Autoplacement Process has stopped for this map' },
        '400': { description: 'Autoplacement was not triggered' },
      },
      summary: 'deleteSiteApAutoplacement',
      tags: ['Sites Maps'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/clear_auto_orient',
    describeRoute({
      description:
        'This API is used to destroy the autoorientations of a map or subset of APs on a map.',
      operationId: 'clearSiteApAutoOrient',
      responses: { '200': OKResponse },
      summary: 'clearSiteApAutoOrient',
      tags: ['Sites Maps'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        device_ids: z
          .array(z.string())
          .meta({ description: 'list of device macs' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/clear_autoplacement',
    describeRoute({
      description:
        'This API is used to destroy the cached autoplacement locations of a map or subset of APs on a map.',
      operationId: 'clearSiteApAutoplacement',
      responses: { '200': OKResponse },
      summary: 'clearSiteApAutoplacement',
      tags: ['Sites Maps'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        device_ids: z
          .array(z.string())
          .meta({ description: 'list of device macs' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/image',
    describeRoute({
      description:
        'Add image map is a multipart POST which has an file (Image) and an optional json parameter',
      operationId: 'addSiteMapImage',
      responses: { '200': OKResponse },
      summary: 'addSiteMapImage',
      tags: ['Sites Maps'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('form', ImageUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/maps/:map_id/image',
    describeRoute({
      description: 'Delete Site Map Image',
      operationId: 'deleteSiteMapImage',
      responses: { '200': OKResponse },
      summary: 'deleteSiteMapImage',
      tags: ['Sites Maps'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/replace',
    describeRoute({
      description:
        'Replace Map Image\n\n\nThis works like an PUT where the image will be replaced. If transform is provided, all the locations of the objects on the map (AP, Zone, Vbeacon, Beacon) will be transformed as well (relative to the new Map)',
      operationId: 'replaceSiteMapImage',
      responses: { '200': OKResponse },
      summary: 'replaceSiteMapImage',
      tags: ['Sites Maps'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'form',
      z
        .object({
          file: z.file().min(1),
          json: z
            .object({
              transform: z
                .object({
                  rotate: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    )
                    .exactOptional(),
                  scale: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    )
                    .exactOptional(),
                  x: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    )
                    .exactOptional(),
                  y: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    )
                    .exactOptional(),
                })
                .meta({
                  description:
                    'If `transform` is provided, all the locations of the objects on the map (AP, Zone, Vbeacon, Beacon) will be transformed as well (relative to the new Map)',
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/revert_auto_orient',
    describeRoute({
      deprecated: true,
      description:
        'This API is used to revert the orientations of a map or subset of APs on a map to the state before auto orientation.',
      operationId: 'revertSiteApAutoOrient',
      responses: { '200': OKResponse },
      summary: 'revertSiteApAutoOrient',
      tags: ['Sites Maps'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        device_ids: z
          .array(z.string())
          .meta({ description: 'list of device macs' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/revert_autoplacement',
    describeRoute({
      deprecated: true,
      description:
        'This API is used to revert the locations of a map or subset of APs on a map to the state before auto placement.',
      operationId: 'revertSiteApAutoplacement',
      responses: { '200': OKResponse },
      summary: 'revertSiteApAutoplacement',
      tags: ['Sites Maps'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        device_ids: z
          .array(z.string())
          .meta({ description: 'list of device macs' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/set_map',
    describeRoute({
      description:
        'This API can be used to assign a list of AP Macs associated with site_id to the specified map_id. Note that map_id must be associated with corresponding site_id. This API obeys the following rules \n1. if AP is unassigned to any Map, it gets associated with map_id \n2. Any moved APs are returned in the response \n3. If the AP is considered a locked AP, no action will be taken',
      operationId: 'bulkAssignSiteApsToMap',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Example 1': {
                  value: {
                    locked: ['00000000-0000-0000-1000-5c5b35000001'],
                    moved: ['00000000-0000-0000-1000-5c5b35584a6f'],
                  },
                },
              },
              schema: resolver(
                z.object({
                  locked: z.array(z.string()).exactOptional(),
                  moved: z.array(z.string()).exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'bulkAssignSiteApsToMap',
      tags: ['Sites Maps'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', z.object({ device_ids: z.array(z.string()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/wayfinding/import',
    describeRoute({
      description:
        'This imports the vendor map meta data into the Map JSON. This is required by the SDK and App in order to access/render the vendor Map properly.',
      operationId: 'importSiteWayfindings',
      responses: { '200': OKResponse },
      summary: 'importSiteWayfindings',
      tags: ['Sites Maps'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({
          client_id: z.uuid().meta({ description: 'the client id' }),
          client_secret: z.string().meta({ description: 'the client secret' }),
          customer_id: z.int().meta({ description: 'the jibestream customer record id' }),
          endpoint_url: z.string().meta({ description: 'the map contents endpoint host' }),
          map_id: z.uuid().meta({ description: 'the jibestream map id' }),
          mmpp: z.int().meta({ description: 'millimeter per pixel' }),
          ppm: z.number().meta({ description: 'pixel per meter, same as the map JSON value.' }),
          vendor_name: z
            .literal('jibestream')
            .default('jibestream')
            .meta({ description: 'the vendor ‘jibestream’' }),
          venue_id: z.int().meta({ description: 'the venue or organization id' }),
        }),
        z.object({
          account_key: z
            .string()
            .meta({ description: 'the account key that has access to the map' }),
          default_level_id: z.int().meta({ description: 'micello floor/level id' }),
          map_id: z.uuid().meta({ description: 'micello map id' }),
          vendor_name: z
            .literal('micello')
            .default('micello')
            .meta({ description: 'the vendor ‘micello’' }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/mxedges',
    describeRoute({
      description: 'Get Site Mist Edges',
      operationId: 'getSiteMxEdges',
      responses: { '200': MxedgesArrayResponse },
      summary: 'getSiteMxEdges',
      tags: ['Sites MxEdges'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/mxedges',
    describeRoute({
      description: 'Create Site Mist Edge',
      operationId: 'createSiteMxEdge',
      responses: { '200': MxedgeResponse },
      summary: 'createSiteMxEdge',
      tags: ['Sites MxEdges'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', MxedgeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/mxedges/:mxedge_id',
    describeRoute({
      description: 'get Site Mist Edge',
      operationId: 'getSiteMxEdge',
      responses: { '200': { description: 'OK' } },
      summary: 'getSiteMxEdge',
      tags: ['Sites MxEdges'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/mxedges/:mxedge_id',
    describeRoute({
      description: 'Update Site Mist Edge settings',
      operationId: 'updateSiteMxEdge',
      responses: { '200': MxedgeResponse },
      summary: 'updateSiteMxEdge',
      tags: ['Sites MxEdges'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', MxedgeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/mxedges/:mxedge_id',
    describeRoute({
      description: 'Delete Site Mist Edge',
      operationId: 'deleteSiteMxEdge',
      responses: { '200': OKResponse },
      summary: 'deleteSiteMxEdge',
      tags: ['Sites MxEdges'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/mxedges/:mxedge_id/support',
    describeRoute({
      description: 'Support / Upload Mist Edge support files',
      operationId: 'uploadSiteMxEdgeSupportFiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    created_time: 1574114372,
                    for_site: true,
                    id: 'b025de9b-7bb6-43bd-8a71-bf3cu840c9ad',
                    magic: 'S2ZD-srTcoOp9GGttZpq1ISQEq4iPY3EhWpAKB9pb9JdWjeP12bjIbFYsDy5jP3a',
                    model: 'ME-100',
                    modified_time: 1574117211,
                    mxagent_registered: false,
                    mxcluster_id: 'c88aa7a2-ac27-7d87-b633-1ac3a7837929',
                    name: 'staging_edge',
                    org_id: '5a5ed2f4-632f-41f3-b8ed-d3afa4b27f96',
                    services: ['tunterm'],
                    site_id: 'c88aa7a2-ac27-7d87-b633-1ac3a7837928',
                    status: 'disconnected',
                    tunterm_ip_config: { gateway: '', ip: '', netmask: '' },
                    tunterm_port_config: {
                      downstream_ports: ['0'],
                      separate_upstream_downstream: false,
                      upstream_ports: ['0'],
                    },
                    tunterm_registered: false,
                  },
                },
              },
              schema: resolver(
                z.object({
                  created_time: z.int().exactOptional(),
                  for_site: z.boolean().exactOptional(),
                  id: z.string().exactOptional(),
                  magic: z.string().exactOptional(),
                  model: z.string().exactOptional(),
                  modified_time: z.int().exactOptional(),
                  mxagent_registered: z.boolean().exactOptional(),
                  mxcluster_id: z.uuid().exactOptional(),
                  name: z.string().exactOptional(),
                  org_id: z.string().exactOptional(),
                  services: z.array(z.string()).exactOptional(),
                  site_id: z.string().exactOptional(),
                  status: z.string().exactOptional(),
                  tunterm_ip_config: z
                    .object({
                      gateway: z.string().exactOptional(),
                      ip: z.string().exactOptional(),
                      netmask: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  tunterm_port_config: z
                    .object({
                      downstream_ports: z.array(z.string()).exactOptional(),
                      separate_upstream_downstream: z.boolean().exactOptional(),
                      upstream_ports: z.array(z.string()).exactOptional(),
                    })
                    .exactOptional(),
                  tunterm_registered: z.boolean().exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'uploadSiteMxEdgeSupportFiles',
      tags: ['Sites MxEdges'],
    }),
    validator('param', z.object({ site_id: z.string(), mxedge_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/mxtunnels/:mxtunnel_id/preempt_aps',
    describeRoute({
      description:
        'To preempt AP’s which are not connected to preferred peer to the preferred peer',
      operationId: 'preemptSitesMxTunnel',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({ preempted_aps: z.array(z.string()) }).meta({ description: '' }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'preemptSitesMxTunnel',
      tags: ['Sites MxTunnels'],
    }),
    validator('param', z.object({ site_id: z.string(), mxtunnel_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/otherdevices',
    describeRoute({
      description: 'Get Site other devices (3rd party devices)',
      operationId: 'getSiteOtherDevices',
      responses: { '200': DeviceOtherArrayResponse },
      summary: 'getSiteOtherDevices',
      tags: ['Sites Devices Others'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        vendor: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        model: z.string().exactOptional(),
        name: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/pcaps',
    describeRoute({
      description: 'Get a list of captures',
      operationId: 'getSitePacketCaptures',
      responses: { '200': PcapsSearchResponse },
      summary: 'getSitePacketCaptures',
      tags: ['Sites Pcaps'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        client_mac: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/pcaps/capture',
    describeRoute({
      description: 'Get Capturing status',
      operationId: 'getSiteCapturingStatus',
      responses: { '200': PcapStatusResponse },
      summary: 'getSiteCapturingStatus',
      tags: ['Sites Pcaps'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/pcaps/capture',
    describeRoute({
      description:
        'Initiate a Packet Capture\n\nThe output will be available through websocket. As there can be multiple command issued against the same AP at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    subscribe: "/sites/{site_id}/pcaps"\n}\n```\n#### Response (Wireless/RadioTap)\n```json\n{\n    "event": "data"\n    "channel": "/sites/:site_id/pcaps"\n    "data": {\n         "capture_id": "6b1be4fb-b239-44d9-9d3b-cb1ff3af1721",\n     "lost_messages": 0\n         "pcap_dict": {\n             "channel_frequency": 2412,\n             "channel": "1",\n             "datarate": "1.0 Mbps",\n             "rssi": -75, \n             "dst": "78:bd:bc:ca:0b:0a",\n             "src": "18:b8:1f:4c:91:c0",\n             "bssid": "18:b8:1f:4c:91:c0",\n             "frame_type": "Management", \n             "frame_subtype": "Probe Response", \n         "proto": "802.11", \n             "ap_mac": "d4:20:b0:81:99:2e", \n             "direction": "tx", \n             "timestamp": 1652246543, \n             "length": 416.0,\n             "interface": "radiotap",\n             "info": "1652246544.467733 1683216786us tsft 1.0 Mb/s 2412 MHz 11g -75dBm signal -82dBm noise antenna 0 Probe Response (ATTKmsWiVS) [1.0* 2.0* 5.5* 11.0* 18.0 24.0 36.0 54.0 Mbit] CH: 2, PRIVACY\\\\n",\n         }, \n        "pcap_raw": "1MOyoQIABAAAAAAAAAAAAP//AAABAAAAEEh7Yh5VBwCgAQAAoAEAAAAAKwBvCADAAQAAAIw7reCS2VNkAAAAABACbAmABLWuAAEAEBgAAwACAABQADoBeL28ygsKGLgfTJHAGLgfTJHAcIZ2WDlBJQAAAGQAERUACkFUVEttc1dpVlMBCIKEi5YkMEhsAwECBwZVUyABCx4gAQAjAhkAKgEEMgQMEhhgMBQBAAAPrAQBAAAPrAQBAAAPrAIMAAsFAQAbAABGBTIIAQAALRqtCR////8AAAAAAAAAAAAAAAAAAAAAAAAAAD0WAggVAAAAAAAAAAAAAAAAAAAAAAAAAH8IBAAIAAAAAEDdkwBQ8gQQSgABEBBEAAECEDsAAQMQRwAQn2481frn3KT+uGod2ERx+RAhAAtBcnJpcywgSW5jLhAjAApCR1cyMTAtNzAwECQACkJHVzIxMC03MDAQQgAKQkdXMjEwLTcwMBBUAAgABgBQ8gQAARARAA5BcnJpcyBXaXJlbGVzcxAIAAIgCBA8AAEBEEkABgA3KgABIN0JABAYAgEQHAAA3RgAUPICAQGEAAOkAAAnpAAAQkNeAGIyLwAzjakr"\n}\n```\n\n#### vResponse (Wired)\n```json\n{\n    "event": "data"\n    "channel": "/sites/67970e46-4e12-11e6-9188-0242ac110007/pcaps"\n    "data": {\n        "capture_id": "f039b1b4-a23e-48b2-906a-0da40524de73", \n        "pcap_dict": {\n             "dst_mac": "68:ec:c5:09:2e:87",\n             "src_mac": "8c:3b:ad:e0:47:40", \n             "vlan": 1, \n             "src_ip": "34.224.147.117", \n             "dst_ip": "192.168.1.55",\n             "dst_port": 51635, \n             "src_port": 443,\n             "proto": "TCP", \n             "ap_mac": "d4:20:b0:81:99:2e",\n             "direction": "tx", \n             "timestamp": 1652247615, \n             "length": 159.0, \n             "interface": "wired",\n             "info": "1652247616.007409 IP ec2-34-224-147-117.compute-1.amazonaws.com.https > ip-192-168-1-55.ec2.internal.51635: Flags [P.], seq 2192123968:2192124057, ack 4035166782, win 12, options [nop,nop,TS val 597467050 ecr 740580660], length 89\\\\n",\n             }, \n        "pcap_raw": "1MOyoQIABAAAAAAAAAAAAP//AAABAAAAQEx7YhMzAACfAAAAnwAAAGjsxQkuh4w7reBHQIEAAAEIAEUAAI1bLEAAKAZ/CiLgk3XAqAE3AbvJs4KpKEDwg8I+gBgADFf9AAABAQgKI5yfqiwkXTQXAwMAVKY5JopoKQrVEn0/3ld4YntctGEH/rTZuwtCvzSncFw71QJveJi9uxHs57KC8w9Apph3YvXJrmWg7M37+o+YV0KH/xmr626s5Bkhb3QhKOu+NoNEmA=="\n\n    }\n}\n```\n\n#### Stop Response (Wired/Wireless)\n```json\n{\n    "event": "data"\n    "channel": "/sites/67970e46-4e12-11e6-9188-0242ac110007/pcaps"\n    "data": {\n      "capture_id": "a2f7374d-6a70-41fd-8a3f-71e42573baaf", \n      "lost_messages": 0,\n      "pcap_dict": null\n    }\n}\n```',
      operationId: 'startSitePacketCapture',
      responses: { '200': PcapStartResponse },
      summary: 'startSitePacketCapture',
      tags: ['Sites Pcaps'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', CaptureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/pcaps/capture',
    describeRoute({
      description: 'Stop current capture',
      operationId: 'stopSitePacketCapture',
      responses: { '200': OKResponse },
      summary: 'stopSitePacketCapture',
      tags: ['Sites Pcaps'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/psks',
    describeRoute({
      description: 'Get Site PSKs',
      operationId: 'getSitePsks',
      responses: { '200': PsksArrayResponse },
      summary: 'getSitePsks',
      tags: ['Sites Psks'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        ssid: z.string().exactOptional(),
        role: z.string().exactOptional(),
        name: z.string().default('').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/psks',
    describeRoute({
      description: 'Update multi PSKs',
      operationId: 'updateSitePsks',
      responses: { '200': PsksArrayResponse },
      summary: 'updateSitePsks',
      tags: ['Sites Psks'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', z.array(PskSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/psks',
    describeRoute({
      description: 'Create Site PSK',
      operationId: 'createSitePsk',
      responses: { '200': PskResponse },
      summary: 'createSitePsk',
      tags: ['Sites Psks'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', PskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/psks/import',
    describeRoute({
      description:
        'Import PSK from CSV file or JSON\n\n## CSV File Format\n```csv\nPSK Import CSV File Format:\nname,ssid,passphrase,usage,vlan_id,mac\nCommon,warehouse,foryoureyesonly,single,35,a31425f31278\nJustin,reception,visible,multi,1002\n```',
      operationId: 'importSitePsks',
      responses: { '200': PsksArrayResponse },
      summary: 'importSitePsks',
      tags: ['Sites Psks'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', z.array(PskSchema)),
    validator('form', z.object({ file: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/psks/:psk_id',
    describeRoute({
      description: 'Get Site PSK Details',
      operationId: 'getSitePsk',
      responses: { '200': PskResponse },
      summary: 'getSitePsk',
      tags: ['Sites Psks'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        psk_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/psks/:psk_id',
    describeRoute({
      description: 'Update Site PSK',
      operationId: 'updateSitePsk',
      responses: { '200': PskResponse },
      summary: 'updateSitePsk',
      tags: ['Sites Psks'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        psk_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', PskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/psks/:psk_id',
    describeRoute({
      description: 'Delete Site PSK',
      operationId: 'deleteSitePsk',
      responses: { '200': OKResponse },
      summary: 'deleteSitePsk',
      tags: ['Sites Psks'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        psk_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rfdiags',
    describeRoute({
      description: 'List RF Glass Recording',
      operationId: 'getSiteSiteRfdiagRecording',
      responses: { '200': RfdiagsArrayResponse },
      summary: 'getSiteSiteRfdiagRecording',
      tags: ['Sites Rfdiags'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/rfdiags',
    describeRoute({
      description: 'Start RF Glass Recording',
      operationId: 'startSiteRecording',
      responses: { '200': RfdiagResponse },
      summary: 'startSiteRecording',
      tags: ['Sites Rfdiags'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', RfdiagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id',
    describeRoute({
      description: 'Get RF Diage Recording Details',
      operationId: 'getSiteRfdiagRecording',
      responses: { '200': RfdiagResponse },
      summary: 'getSiteRfdiagRecording',
      tags: ['Sites Rfdiags'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rfdiag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id',
    describeRoute({
      description: 'Update Recording',
      operationId: 'updateSiteRfdiagRecording',
      responses: { '200': RfdiagResponse },
      summary: 'updateSiteRfdiagRecording',
      tags: ['Sites Rfdiags'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rfdiag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', RfdiagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id',
    describeRoute({
      description: 'Delete Recording',
      operationId: 'deleteSiteRfdiagRecording',
      responses: { '200': OKResponse },
      summary: 'deleteSiteRfdiagRecording',
      tags: ['Sites Rfdiags'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rfdiag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id/download',
    describeRoute({
      description: 'Download Recording\nDownload raw_events blob',
      operationId: 'downloadSiteRfdiagRecording',
      responses: { '200': FileResponse },
      summary: 'downloadSiteRfdiagRecording',
      tags: ['Sites Rfdiags'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rfdiag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id/stop',
    describeRoute({
      description:
        'If the recording session is active for the given rfdiag_id, it will finish the recording. duration and end_time will be updated to reflect the correct values.',
      operationId: 'stopSiteRfdiagRecording',
      responses: { '200': OKResponse },
      summary: 'stopSiteRfdiagRecording',
      tags: ['Sites Rfdiags'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rfdiag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rogues/events/count',
    describeRoute({
      description: 'Count Rogue Events',
      operationId: 'countSiteRogueEvents',
      responses: { '200': CountResponse },
      summary: 'countSiteRogueEvents',
      tags: ['Sites Rogues'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z.enum(['bssid', 'ssid', 'ap', 'type']).default('bssid').exactOptional(),
        type: z.enum(['honeypot', 'lan', 'others', 'spoof']).exactOptional(),
        ssid: z.string().exactOptional(),
        bssid: z.string().exactOptional(),
        ap_mac: z.string().exactOptional(),
        channel: z.string().exactOptional(),
        seen_on_lan: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rogues/events/search',
    describeRoute({
      description: 'Search Rogue Events',
      operationId: 'searchSiteRogueEvents',
      responses: { '200': RogueEventsSearchResponse },
      summary: 'searchSiteRogueEvents',
      tags: ['Sites Rogues'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        type: z.enum(['honeypot', 'lan', 'others', 'spoof']).exactOptional(),
        ssid: z.string().exactOptional(),
        bssid: z.string().exactOptional(),
        ap_mac: z.string().exactOptional(),
        channel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        seen_on_lan: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rogues/:rogue_bssid',
    describeRoute({
      description: 'Get Rogue AP Details',
      operationId: 'getSiteRogueAP',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': { value: { manufacture: 'Intel Corporate', seen_as_client: true } },
              },
              schema: resolver(z.object({ manufacture: z.string(), seen_as_client: z.boolean() })),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteRogueAP',
      tags: ['Sites Rogues'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rogue_bssid: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/rogues/:rogue_bssid/deauth_clients',
    describeRoute({
      description: 'Send Deauth frame to clients connected to a Rogue AP',
      operationId: 'deauthSiteClientsConnectedToARogue',
      responses: { '200': OKResponse },
      summary: 'deauthSiteClientsConnectedToARogue',
      tags: ['Sites Rogues'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rogue_bssid: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rrm/current',
    describeRoute({
      description: 'Get Current Channel Planning',
      operationId: 'getSiteCurrentChannelPlanning',
      responses: { '200': RrmResponse },
      summary: 'getSiteCurrentChannelPlanning',
      tags: ['Sites RRM'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rrm/current/devices/:device_id/band/:band',
    describeRoute({
      description: 'Get Current RRM Considerations for an AP on a Specific Band',
      operationId: 'getSiteCurrentRrmConsiderationsForAnApOnASpecificBand',
      responses: { '200': RrmConsiderationResponse },
      summary: 'getSiteCurrentRrmConsiderationsForAnApOnASpecificBand',
      tags: ['Sites RRM'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        band: z.enum(['24', '5', '6']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rrm/events',
    describeRoute({
      description: 'Get Site RRM Events',
      operationId: 'getSiteRrmEvents',
      responses: { '200': RrmEventsResponse },
      summary: 'getSiteRrmEvents',
      tags: ['Sites RRM'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        band: z.enum(['24', '5', '6']),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/rrm/optimize',
    describeRoute({
      description: 'Optimize Site RRM',
      operationId: 'optimizeSiteRrm',
      responses: { '200': OKResponse },
      summary: 'optimizeSiteRrm',
      tags: ['Sites RRM'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'json',
      z.object({ bands: z.array(z.string()).meta({ description: 'list of bands' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rssizones',
    describeRoute({
      description: 'Get RSSI Zone is RSSI-based',
      operationId: 'getSiteRssiZones',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      created_time: 0,
                      devices: [{ device_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1', rssi: 0 }],
                      id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                      modified_time: 0,
                      name: 'string',
                      org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                    },
                  ],
                },
              },
              schema: resolver(z.array(RssizoneSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteRssiZones',
      tags: ['Sites Rssizones'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/rssizones',
    describeRoute({
      description: 'Create RSSI Zone',
      operationId: 'createSiteRssiZone',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    created_time: 0,
                    devices: [{ device_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1', rssi: 0 }],
                    id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                    modified_time: 0,
                    name: 'string',
                    org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                  },
                },
              },
              schema: resolver(RssizoneSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'createSiteRssiZone',
      tags: ['Sites Rssizones'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', RssizoneSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rssizones/:rssizone_id',
    describeRoute({
      description: 'Get Site RSSI Zone details',
      operationId: 'getSiteRssiZone',
      responses: { '200': RssizonesArrayResponse },
      summary: 'getSiteRssiZone',
      tags: ['Sites Rssizones'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rssizone_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/rssizones/:rssizone_id',
    describeRoute({
      description: 'Update Site RSSI Zone',
      operationId: 'updateSiteRssiZone',
      responses: { '200': RssizoneResponse },
      summary: 'updateSiteRssiZone',
      tags: ['Sites Rssizones'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rssizone_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', RssizoneSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/rssizones/:rssizone_id',
    describeRoute({
      description: 'Delete Site RSSI Zone',
      operationId: 'deleteSiteRssiZone',
      responses: { '200': OKResponse },
      summary: 'deleteSiteRssiZone',
      tags: ['Sites Rssizones'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rssizone_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/setting',
    describeRoute({
      description: 'Get Site Settings',
      operationId: 'getSiteSetting',
      responses: { '200': SiteSettingsResponse },
      summary: 'getSiteSetting',
      tags: ['Sites Setting'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/setting',
    describeRoute({
      description: 'Update Site Settings',
      operationId: 'updateSiteSettings',
      responses: { '200': SiteSettingsResponse },
      summary: 'updateSiteSettings',
      tags: ['Sites Setting'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', SiteSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/setting/blacklist',
    describeRoute({
      description:
        'This endpoint is to provide list of client macs for annotation blacklist.\n\nRetrieve the current clients list `blacklist_url` under Site:Setting',
      operationId: 'createSiteClientsBlocklist',
      responses: { '200': MacsArrayResponse },
      summary: 'createSiteClientsBlocklist',
      tags: ['Sites Setting'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/setting/blacklist',
    describeRoute({
      description: 'Delete Site Blacklist Station Clients',
      operationId: 'deleteSiteClientsBlocklist',
      responses: { '200': OKResponse },
      summary: 'deleteSiteClientsBlocklist',
      tags: ['Sites Setting'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/setting/watched_station',
    describeRoute({
      description:
        'This endpoint is to provide list of client macs for annotation as  watched station.\n\nRetrieve the current clients list from  `watched_station_url` under Site:Setting',
      operationId: 'createSiteWatchedStations',
      responses: { '200': MacsArrayResponse },
      summary: 'createSiteWatchedStations',
      tags: ['Sites Setting'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/setting/watched_station',
    describeRoute({
      description: 'Delete Site Watched Station Clients',
      operationId: 'deleteSiteWatchedStations',
      responses: { '200': OKResponse },
      summary: 'deleteSiteWatchedStations',
      tags: ['Sites Setting'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/setting/whitelist',
    describeRoute({
      description:
        'This endpoint is to provide list of client macs for annotation as whitelist.\n\nRetrieve the current clients list from `whitelist_url` under Site:Setting',
      operationId: 'createSiteClientsAllowlist',
      responses: { '200': MacsArrayResponse },
      summary: 'createSiteClientsAllowlist',
      tags: ['Sites Setting'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/setting/whitelist',
    describeRoute({
      description: 'Delete Site Whitelist Station Clients',
      operationId: 'deleteSiteClientsAllowlist',
      responses: { '200': OKResponse },
      summary: 'deleteSiteClientsAllowlist',
      tags: ['Sites Setting'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/skyatp/events/count',
    describeRoute({
      description: 'Count by Distinct Attributes of Skyatp Events (WIP)',
      operationId: 'countSiteByDistringAttributesOfSkyatpEvents',
      responses: { '200': CountResponse },
      summary: 'countSiteByDistringAttributesOfSkyatpEvents',
      tags: ['Sites Skyatp'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z
          .enum(['type', 'mac', 'device_mac', 'threat_level'])
          .default('type')
          .exactOptional(),
        type: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        device_mac: z.string().exactOptional(),
        threat_level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'ip address': z
          .ipv4()
          .meta({ examples: ['192.168.1.1'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/skyatp/events/search',
    describeRoute({
      description: 'Search Skyatp Events (WIP)',
      operationId: 'searchSiteSkyatpEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    end: 1513176951,
                    limit: 10,
                    results: [
                      {
                        device_mac: '658279bb1fa4',
                        ip: '172.16.0.11',
                        mac: 'b019c66c8348',
                        org_id: '3139f2c2-fac6-11e5-8156-0242ac110006',
                        site_id: '70e0f468-fc13-11e5-85ad-0242ac110008',
                        threat_level: 7,
                        timestamp: 1592524478,
                        type: 'cc',
                      },
                    ],
                    start: 1512572151,
                    total: 1,
                  },
                },
              },
              schema: resolver(
                z.object({
                  end: z.int(),
                  limit: z.int(),
                  next: z.string().exactOptional(),
                  results: z
                    .array(EventsSkyatpSchema)
                    .min(1)
                    .refine((val) => new Set(val).size === val.length),
                  start: z.int(),
                  total: z.int(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'searchSiteSkyatpEvents',
      tags: ['Sites Skyatp'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        type: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        device_mac: z.string().exactOptional(),
        threat_level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'ip address': z
          .ipv4()
          .meta({ examples: ['192.168.1.1'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/classifier/:classifier/summary',
    describeRoute({
      description: 'Get SLE classifier details',
      operationId: 'getSiteSleClassifierDetails',
      responses: { '200': SleClassifierSummaryResponse },
      summary: 'getSiteSleClassifierDetails',
      tags: ['Sites SLEs'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
        metric: z.string(),
        classifier: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/classifiers',
    describeRoute({
      description: 'Get the list of classifiers for a specific metric',
      operationId: 'getSiteSleMetricClassifiers',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                example: { value: ['asymmetry-uplink', 'weak-signal', 'asymmetry-downlink'] },
              },
              schema: resolver(z.array(z.string())),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteSleMetricClassifiers',
      tags: ['Sites SLEs'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
        metric: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/histogram',
    describeRoute({
      description: 'Get the histogram for the SLE metric',
      operationId: 'getSiteSleHistogram',
      responses: { '200': SleHistogramResponse },
      summary: 'getSiteSleHistogram',
      tags: ['Sites SLEs'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
        metric: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impact-summary',
    describeRoute({
      description:
        'Get impact summary counts optionally filtered by classifier and failure type\n \n* Wireless SLE Fields: `wlan`, `device_type`, `device_os` ,`band`, `ap`, `server`, `mxedge`\n* Wired SLE Fields: `switch`, `client`, `vlan`, `interface`, `chassis`\n* WAN SLE Fields: `gateway`, `client`, `interface`, `chassis`, `peer_path`, `gateway_zones`',
      operationId: 'getSiteSleImpactSummary',
      responses: { '200': SleImpactSummaryResponse },
      summary: 'getSiteSleImpactSummary',
      tags: ['Sites SLEs'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
        metric: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        fields: z
          .enum([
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
          ])
          .exactOptional(),
        classifier: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-applications',
    describeRoute({
      description:
        'For WAN SLEs. Get list of impacted interfaces optionally filtered by classifier and failure type',
      operationId: 'getSiteSleImpactedApplications',
      responses: { '200': SleImpactedApplicationsResponse },
      summary: 'getSiteSleImpactedApplications',
      tags: ['Sites SLEs'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'switch', 'gateway']),
        scope_id: z.uuid(),
        metric: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        classifier: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-aps',
    describeRoute({
      description:
        'For Wireless SLEs. Get list of impacted APs optionally filtered by classifier and failure type',
      operationId: 'getSiteSleImpactedAps',
      responses: { '200': SleImpactedApsResponse },
      summary: 'getSiteSleImpactedAps',
      tags: ['Sites SLEs'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.literal('site'),
        scope_id: z.uuid(),
        metric: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        classifier: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-chassis',
    describeRoute({
      description:
        'For Wired and WAN SLEs. Get list of impacted interfaces optionally filtered by classifier and failure type',
      operationId: 'getSiteSleImpactedChassis',
      responses: { '200': SleImpactedChassisResponse },
      summary: 'getSiteSleImpactedChassis',
      tags: ['Sites SLEs'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'switch', 'gateway']),
        scope_id: z.uuid(),
        metric: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        classifier: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-clients',
    describeRoute({
      description:
        'For Wired SLEs. Get list of impacted interfaces optionally filtered by classifier and failure type',
      operationId: 'getSiteSleImpactedWiredClients',
      responses: { '200': SleImpactedClientsResponse },
      summary: 'getSiteSleImpactedWiredClients',
      tags: ['Sites SLEs'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'switch', 'gateway']),
        scope_id: z.uuid(),
        metric: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        classifier: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-gateways',
    describeRoute({
      description:
        'For WAN SLEs. Get list of impacted interfaces optionally filtered by classifier and failure type',
      operationId: 'getSiteSleImpactedGateways',
      responses: { '200': SleImpactedGatewaysResponse },
      summary: 'getSiteSleImpactedGateways',
      tags: ['Sites SLEs'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.literal('site'),
        scope_id: z.uuid(),
        metric: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        classifier: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-interfaces',
    describeRoute({
      description:
        'For Wired and WAN SLEs. Get list of impacted interfaces optionally filtered by classifier and failure type',
      operationId: 'getSiteSleImpactedInterfaces',
      responses: { '200': SleImpactedInterfacesResponse },
      summary: 'getSiteSleImpactedInterfaces',
      tags: ['Sites SLEs'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'switch', 'gateway']),
        scope_id: z.uuid(),
        metric: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        classifier: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-switches',
    describeRoute({
      description:
        'For Wired SLEs. Get list of impacted switches optionally filtered by classifier and failure type',
      operationId: 'getSiteSleImpactedSwitches',
      responses: { '200': SleImpactedSwitchesResponse },
      summary: 'getSiteSleImpactedSwitches',
      tags: ['Sites SLEs'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.literal('site'),
        scope_id: z.uuid(),
        metric: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        classifier: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-users',
    describeRoute({
      description:
        'For Wireless SLEs. Get list of impacted wireless users optionally filtered by classifier and failure type',
      operationId: 'getSiteSleImpactedWirelessClients',
      responses: { '200': SleImpactedUsersResponse },
      summary: 'getSiteSleImpactedWirelessClients',
      tags: ['Sites SLEs'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap']),
        scope_id: z.uuid(),
        metric: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        classifier: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/summary',
    describeRoute({
      description: ' Get the summary for the SLE metric',
      operationId: 'getSiteSleSummary',
      responses: { '200': SleSummaryResponse },
      summary: 'getSiteSleSummary',
      tags: ['Sites SLEs'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
        metric: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/threshold',
    describeRoute({
      description: 'Get the SLE threshold',
      operationId: 'getSiteSleThreshold',
      responses: { '200': SleThresholdResponse },
      summary: 'getSiteSleThreshold',
      tags: ['Sites SLEs'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
        metric: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/threshold',
    describeRoute({
      description: 'Update the SLE threshold',
      operationId: 'updateSiteSleThreshold',
      responses: { '200': SleThresholdResponse },
      summary: 'updateSiteSleThreshold',
      tags: ['Sites SLEs'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
        metric: z.string(),
      }),
    ),
    validator('json', SleThresholdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/threshold',
    describeRoute({
      description: 'Replace the SLE threshold',
      operationId: 'replaceSiteSleThreshold',
      responses: { '200': SleThresholdResponse },
      summary: 'replaceSiteSleThreshold',
      tags: ['Sites SLEs'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
        metric: z.string(),
      }),
    ),
    validator('json', SleThresholdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metrics',
    describeRoute({
      description: 'Get the list of metrics for the given scope',
      operationId: 'getSiteSlesMetrics',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    enabled: [
                      'coverage',
                      'capacity',
                      'time-to-connect',
                      'failed-to-connect',
                      'roaming',
                      'roaming-v2',
                      'throughput',
                      'switch-health',
                      'switch-throughput',
                      'switch-stc',
                      'gateway-health',
                      'application-health',
                      'wan-link-health',
                      'ap-availability',
                    ],
                    supported: [
                      'coverage',
                      'capacity',
                      'time-to-connect',
                      'failed-to-connect',
                      'roaming',
                      'roaming-v2',
                      'location-jitter',
                      'location-latency',
                      'throughput',
                      'location-dropped-requests',
                      'switch-health',
                      'switch-throughput',
                      'switch-stc',
                      'gateway-health',
                      'application-health',
                      'wan-link-health',
                      'ap-availability',
                      'location-sdk-connect-time',
                      'location-ble-hung',
                    ],
                  },
                },
              },
              schema: resolver(
                z
                  .object({ enabled: z.array(z.string()), supported: z.array(z.string()) })
                  .meta({ description: '' }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteSlesMetrics',
      tags: ['Sites SLEs'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/ssr/upgrade/:upgrade_id',
    describeRoute({
      description: 'Get Specific Site SSR Upgrade',
      operationId: 'getSiteSsrUpgrade',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    channel: 'stable',
                    device_type: 'gateway',
                    id: '5cbcee0a-c620-4bb4-a25e-15000934e9d8',
                    status: 'upgrading',
                    targets: {
                      failed: [],
                      queued: [],
                      success: [],
                      upgrading: ['8e525f1d-4178-4ae1-a988-2b0176855e55'],
                    },
                    versions: {},
                  },
                },
              },
              schema: resolver(
                z
                  .object({
                    channel: z.string().min(1),
                    device_type: z.string().exactOptional(),
                    id: z.string().min(1),
                    status: z.string().min(1),
                    targets: z.object({
                      failed: z.array(z.string()),
                      queued: z.array(z.string()),
                      success: z.array(z.string()),
                      upgrading: z.array(z.string()),
                    }),
                    versions: z.object({}),
                  })
                  .meta({ description: '' }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteSsrUpgrade',
      tags: ['Sites Devices WAN Edges'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        upgrade_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/ssr/:device_id/upgrade',
    describeRoute({
      description: 'Upgrade Site SSR device',
      operationId: 'upgradeSiteSsr',
      responses: { '200': SsrUpgradeResponse },
      summary: 'upgradeSiteSsr',
      tags: ['Sites Devices WAN Edges'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'json',
      z
        .object({
          channel: z
            .enum(['stable', 'beta', 'alpha'])
            .default('stable')
            .meta({ description: 'upgrade channel to follow' })
            .exactOptional(),
          reboot_at: z
            .int()
            .meta({
              description:
                'eboot start time in epoch seconds, default is start_time, -1 disables reboot',
            })
            .exactOptional(),
          start_time: z
            .int()
            .meta({
              description:
                '128T firmware download start time in epoch seconds, default is now, -1 disables download',
            })
            .exactOptional(),
          version: z
            .string()
            .min(1)
            .default('stable')
            .meta({ description: '128T firmware version to upgrade (e.g. 5.3.0-93)' }),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats',
    describeRoute({
      description: 'Get Site Stats',
      operationId: 'getSiteStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    address: 'string',
                    alarmtemplate_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                    country_code: 'string',
                    created_time: 0,
                    id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                    lat: 0,
                    latlng: { lat: 0, lng: 0 },
                    lng: 0,
                    modified_time: 0,
                    msp_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                    name: 'string',
                    networktemplate_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                    num_ap: 0,
                    num_ap_connected: 0,
                    num_clients: 0,
                    num_devices: 0,
                    num_devices_connected: 0,
                    num_gateway: 0,
                    num_gateway_connected: 0,
                    num_switch: 0,
                    num_switch_connected: 0,
                    org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
                    rftemplate_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                    sitegroup_ids: ['6f4bf402-45f9-2a56-6c8b-7f83d3bc98e9'],
                    timezone: 'string',
                    tzoffset: 0,
                  },
                },
              },
              schema: resolver(StatsSiteSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteStats',
      tags: ['Sites Stats'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/apps/count',
    describeRoute({
      description: 'Count by Distinct Attributes of Applications',
      operationId: 'countSiteApps',
      responses: { '200': CountResponse },
      summary: 'countSiteApps',
      tags: ['Sites Applications'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z
          .enum([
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
          ])
          .exactOptional(),
        device_mac: z.string().exactOptional(),
        app: z.string().exactOptional(),
        wired: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/assets',
    describeRoute({
      description: 'Get Site Assets Stats',
      operationId: 'getSiteAssetsStats',
      responses: { '200': AssetsArrayStatsResponse },
      summary: 'getSiteAssetsStats',
      tags: ['Sites Stats'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/assets/asset_id',
    describeRoute({
      description: 'Get Site Asset Details',
      operationId: 'getSiteAssetStats',
      responses: { '200': AssetStatsResponse },
      summary: 'getSiteAssetStats',
      tags: ['Sites Stats'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/assets/count',
    describeRoute({
      description: 'Count Asset by distinct field',
      operationId: 'countSiteAssets',
      responses: { '200': CountResponse },
      summary: 'countSiteAssets',
      tags: ['Sites Assets'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z
          .enum([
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
          ])
          .default('map_id')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/assets/search',
    describeRoute({
      description: 'Assets Search',
      operationId: 'searchSiteAssets',
      responses: { '200': AssetsArrayStatsSearchResponse },
      summary: 'searchSiteAssets',
      tags: ['Sites Assets'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        mac: z.string().exactOptional(),
        map_id: z.uuid().exactOptional(),
        ibeacon_uuid: z.uuid().exactOptional(),
        ibeacon_major: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ibeacon_minor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        eddystone_uid_namespace: z.string().exactOptional(),
        eddystone_uid_instance: z.string().exactOptional(),
        eddystone_url: z.string().exactOptional(),
        device_name: z.string().exactOptional(),
        by: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ap_mac: z.string().exactOptional(),
        beam: z.string().exactOptional(),
        rssi: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/beacons',
    describeRoute({
      description: 'Get Site Beacons Stats',
      operationId: 'getSiteBeaconsStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(StatsBeaconSchema)) } },
          description: 'OK',
        },
      },
      summary: 'getSiteBeaconsStats',
      tags: ['Sites Stats'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/bgp_peers/count',
    describeRoute({
      description: 'Count BGP Stats',
      operationId: 'countSiteBgpStats',
      responses: { '200': CountResponse },
      summary: 'countSiteBgpStats',
      tags: ['Sites Devices Utilities'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({ state: z.string().exactOptional(), distinct: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/bgp_peers/search',
    describeRoute({
      description: 'Search BGP Stats',
      operationId: 'searchSiteBgpStats',
      responses: { '200': BgpStatsArraySearchResponse },
      summary: 'searchSiteBgpStats',
      tags: ['Sites Devices Utilities'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/calls/count',
    describeRoute({
      description: 'Count by Distinct Attributes of Calls',
      operationId: 'countSiteCalls',
      responses: { '200': CountResponse },
      summary: 'countSiteCalls',
      tags: ['Sites Calls'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distrinct: z.literal('mac').default('mac').exactOptional(),
        app: z.string().exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/calls/search',
    describeRoute({
      description: 'Search Calls',
      operationId: 'searchSiteCalls',
      responses: { '200': CallStatsArrayResponse },
      summary: 'searchSiteCalls',
      tags: ['Sites Calls'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        mac: z.string().exactOptional(),
        app: z
          .string()
          .meta({ examples: ['zoom'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/clients',
    describeRoute({
      description: 'Get Site All Clients Stats Details',
      operationId: 'getSiteClientsStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Wired Client': {
                  value: [
                    {
                      _id: '003ee1bec926',
                      _ttl: 277,
                      ap_id: '00000000-0000-0000-1000-d420b085fdff',
                      auth_state: 'authorizedForCompleteAccess',
                      eth_port: 'eth1',
                      last_seen: 1645060912.0751352,
                      mac: 'e45f01319a43',
                      rx_bytes: 0,
                      rx_pkts: 0,
                      site_id: '1916d52a-4a90-11e5-8b45-1258369c38a9',
                      tx_bytes: 0,
                      tx_pkts: 0,
                      uptime: 8723766,
                      vlan_id: 70,
                    },
                  ],
                },
                'Wireless Client': {
                  value: [
                    {
                      _ttl: 0,
                      accuracy: 0,
                      airespace_ifname: 'string',
                      airwatch: { authorized: true },
                      ap_id: '325b588d-147b-4fa4-bb40-83383f83c77e',
                      ap_mac: 'string',
                      band: '24',
                      channel: 0,
                      dual_band: true,
                      family: 'string',
                      guest: {
                        authorized: false,
                        authorized_expiring_time: 0,
                        authorized_time: 0,
                        company: 'string',
                        email: 'string',
                        field1: 'string',
                        name: 'string',
                      },
                      hostname: 'string',
                      idle_time: 0,
                      ip: 'string',
                      is_guest: false,
                      key_mgmt: 'string',
                      last_seen: 0,
                      mac: 'string',
                      manufacture: 'string',
                      map_id: '09d2b626-2e4e-45ef-a3c4-e6aeb6c83db1',
                      model: 'string',
                      num_locating_aps: 0,
                      os: 'string',
                      power_saving: true,
                      proto: 'a',
                      psk_id: '4cb94c10-4e99-46b0-8261-4c71d0b2cb9d',
                      rssi: 0,
                      rssizones: [{ id: '500f6eca-6276-4993-ffeb-53cbbbba6f08', since: 0 }],
                      rx_bps: 0,
                      rx_bytes: 0,
                      rx_packets: 0,
                      rx_rate: 0,
                      rx_retries: 0,
                      snr: 0,
                      ssid: 'string',
                      tx_bps: 0,
                      tx_bytes: 0,
                      tx_packets: 0,
                      tx_rate: 0,
                      tx_retries: 0,
                      type: 'string',
                      uptime: 0,
                      username: 'string',
                      vbeacons: [{ id: '496f6eca-6276-4993-bfeb-63cbbbba6f08', since: 0 }],
                      vlan_id: 0,
                      wlan_id: '5028e92b-fc59-4056-91d1-ea4b4ca1617a',
                      wxrule_id: '722ef429-6c3a-422c-83d1-2c18f12bd5d4',
                      wxrule_usage: [{ tag_id: '39c8a0b3-fbe8-4801-95bf-e8a0792edf1d', usage: 0 }],
                      x: 0,
                      y: 0,
                      zones: [{ id: '494f6eca-6276-4993-bfeb-73cbbbba6f08', since: 0 }],
                    },
                  ],
                },
              },
              schema: resolver(z.array(z.xor([StatsClientDetailSchema, StatsClientWiredSchema]))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteClientsStats',
      tags: ['Sites Stats'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('query', z.object({ wired: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/clients/:client_mac',
    describeRoute({
      description: 'Get Site Client Stats Details',
      operationId: 'getSiteClientStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Wired Client': {
                  value: {
                    _id: '003ee1bec926',
                    _ttl: 277,
                    ap_id: '00000000-0000-0000-1000-d420b085fdff',
                    auth_state: 'authorizedForCompleteAccess',
                    eth_port: 'eth1',
                    last_seen: 1645060912.0751352,
                    mac: 'e45f01319a43',
                    rx_bytes: 0,
                    rx_pkts: 0,
                    site_id: '1916d52a-4a90-11e5-8b45-1258369c38a9',
                    tx_bytes: 0,
                    tx_pkts: 0,
                    uptime: 8723766,
                    vlan_id: 70,
                  },
                },
                'Wireless Client': {
                  value: [
                    {
                      _ttl: 0,
                      accuracy: 0,
                      airespace_ifname: 'string',
                      airwatch: { authorized: true },
                      ap_id: '325b588d-147b-4fa4-bb40-83383f83c77e',
                      ap_mac: 'string',
                      band: '24',
                      channel: 0,
                      dual_band: true,
                      family: 'string',
                      guest: {
                        authorized: false,
                        authorized_expiring_time: 0,
                        authorized_time: 0,
                        company: 'string',
                        email: 'string',
                        field1: 'string',
                        name: 'string',
                      },
                      hostname: 'string',
                      idle_time: 0,
                      ip: 'string',
                      is_guest: false,
                      key_mgmt: 'string',
                      last_seen: 0,
                      mac: 'string',
                      manufacture: 'string',
                      map_id: '09d2b626-2e4e-45ef-a3c4-e6aeb6c83db1',
                      model: 'string',
                      num_locating_aps: 0,
                      os: 'string',
                      power_saving: true,
                      proto: 'a',
                      psk_id: '4cb94c10-4e99-46b0-8261-4c71d0b2cb9d',
                      rssi: 0,
                      rssizones: [{ id: '500f6eca-6276-4993-ffeb-53cbbbba6f08', since: 0 }],
                      rx_bps: 0,
                      rx_bytes: 0,
                      rx_packets: 0,
                      rx_rate: 0,
                      rx_retries: 0,
                      snr: 0,
                      ssid: 'string',
                      tx_bps: 0,
                      tx_bytes: 0,
                      tx_packets: 0,
                      tx_rate: 0,
                      tx_retries: 0,
                      type: 'string',
                      uptime: 0,
                      username: 'string',
                      vbeacons: [{ id: '496f6eca-6276-4993-bfeb-63cbbbba6f08', since: 0 }],
                      vlan_id: 0,
                      wlan_id: '5028e92b-fc59-4056-91d1-ea4b4ca1617a',
                      wxrule_id: '722ef429-6c3a-422c-83d1-2c18f12bd5d4',
                      wxrule_usage: [{ tag_id: '39c8a0b3-fbe8-4801-95bf-e8a0792edf1d', usage: 0 }],
                      x: 0,
                      y: 0,
                      zones: [{ id: '494f6eca-6276-4993-bfeb-73cbbbba6f08', since: 0 }],
                    },
                  ],
                },
              },
              schema: resolver(z.xor([StatsClientDetailSchema, StatsClientWiredSchema])),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteClientStats',
      tags: ['Sites Stats'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        client_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    validator('query', z.object({ wired: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/devices',
    describeRoute({
      description: 'Get Site Devices Stats',
      operationId: 'getSiteDevicesStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                AP: {
                  value: [
                    {
                      ble_config: {
                        beacon_rate: 3,
                        beacon_rate_model: 'custom',
                        beam_disabled: [1, 3, 6],
                        power: 10,
                        power_mode: 'custom',
                      },
                      ble_stat: {
                        beacon_rate: 3,
                        eddystone_uid_enabled: false,
                        eddystone_uid_freq_msec: 200,
                        eddystone_uid_instance: '5c5b35000001',
                        eddystone_uid_namespace: '2818e3868dec25629ede',
                        eddystone_url_enabled: true,
                        eddystone_url_freq_msec: 100,
                        eddystone_url_url: 'https://www.abc.com',
                        ibeacon_enabled: true,
                        ibeacon_major: 13,
                        ibeacon_minor: 138,
                        ibeacon_uuid: 'f3f17139-704a-f03a-2786-0400279e37c3',
                        major: 12345,
                        minors: [201, 202, 203, 204, 205, 206, 207, 208],
                        power: 10,
                        rx_bytes: 135,
                        rx_pkts: 135,
                        tx_bytes: 5231513353,
                        tx_pkts: 135135135,
                        tx_resets: 0,
                        uuid: 'ada72f8f-1643-e5c6-94db-f2a5636f1a64',
                      },
                      cert_expiry: 1534534392,
                      ext_ip: '73.92.124.103',
                      fwupdate: {
                        progress: 10,
                        status: 'inprogress',
                        status_id: 5,
                        timestamp: 1428949501,
                      },
                      iot_stat: { DI2: { value: 0 } },
                      ip: '10.2.9.159',
                      ip_config: {
                        dns: ['8.8.8.8', '4.4.4.4'],
                        dns_suffix: ['.mist.local', '.mist.com'],
                        gateway: '10.2.1.254',
                        ip: '10.2.1.1',
                        netmask: '255.255.255.0',
                        type: 'static',
                      },
                      ip_stat: {
                        dns: ['8.8.8.8', '4.4.4.4'],
                        dns_suffix: ['.mist.local', '.mist.com'],
                        gateway: '10.2.1.254',
                        gateway6: '2607:f8b0:4005:808::1',
                        ip: '10.2.1.1',
                        ip6: '2607:f8b0:4005:808::2004',
                        ips: {
                          vlan1: '10.2.1.1/24,2607:f8b0:4005:808::1/32',
                          vlan193: '10.73.1.31/16',
                          vlan3157: '10.72.11.14/24',
                        },
                        netmask: '255.255.255.0',
                        netmask6: '/32',
                      },
                      l2tp_stat: {
                        '7dae216d-7c98-a51b-e068-dd7d477b7216': {
                          sessions: [
                            {
                              local_sid: 31,
                              remote_id: 'vpn1',
                              remote_sid: 13,
                              state: 'established',
                            },
                          ],
                          state: 'established_with_sessions',
                          uptime: 135,
                          wxtunnel_id: '7dae216d-7c98-a51b-e068-dd7d477b7216',
                        },
                      },
                      last_seen: 1470417522,
                      last_trouble: { code: '03', timestamp: 1428949501 },
                      led: { brightness: 255, enabled: true },
                      lldp_stat: {
                        chassis_id: '63:68:61:73:73:69',
                        lldp_med_supported: false,
                        mgmt_addr: '10.1.5.2',
                        port_desc: '2/26',
                        power_allocated: 15500,
                        power_draw: 15000,
                        power_request_count: 3,
                        power_requested: 25500,
                        system_desc: 'HP J9729A 2920-48G-POE+ Switch',
                        system_name: 'TC2-OWL-Stack-01',
                      },
                      locating: false,
                      mac: '5c5b35000010',
                      map_id: '63eda950-c6da-11e4-a628-60f81dd250cc',
                      mesh_downlinks: {
                        '00000000-0000-0000-1000-5c5b356be59f': {
                          band: '24',
                          channel: 7,
                          idle_time: 3,
                          last_seen: 1470417522,
                          proto: 'a',
                          rssi: -65,
                          rx_bps: 12,
                          rx_bytes: 217416,
                          rx_packets: 2337,
                          rx_rate: 65,
                          rx_retries: 5,
                          snr: 31,
                          tx_bps: 6,
                          tx_bytes: 175132,
                          tx_packets: 1566,
                          tx_rate: 65,
                          tx_retries: 500,
                        },
                      },
                      mesh_uplink: {
                        band: '24',
                        channel: 7,
                        idle_time: 3,
                        last_seen: 1470417522,
                        proto: 'a',
                        rssi: -65,
                        rx_bps: 12,
                        rx_bytes: 217416,
                        rx_packets: 2337,
                        rx_rate: 65,
                        rx_retries: 5,
                        snr: 31,
                        tx_bps: 6,
                        tx_bytes: 175132,
                        tx_packets: 1566,
                        tx_rate: 65,
                        tx_retries: 500,
                        uplink_ap_id: '00000000-0000-0000-1000-5c5b35000010',
                      },
                      model: 'AP200',
                      name: 'conference room',
                      num_clients: 10,
                      port_stat: {
                        eth0: {
                          full_duplex: true,
                          rx_bytes: 2056,
                          rx_errors: 0,
                          rx_pkts: 670,
                          speed: 1000,
                          tx_bytes: 2056,
                          tx_pkts: 670,
                          up: true,
                        },
                        eth1: { up: false },
                        module: { up: false },
                      },
                      power_budget: -12000,
                      power_src: 'PoE 802.3af',
                      radio_config: {
                        band_24: {
                          bandwidth: 20,
                          channel: 0,
                          dynamic_chaining_enabled: false,
                          power: 0,
                          rx_chain: 4,
                          tx_chain: 4,
                        },
                        band_5: {
                          bandwidth: 40,
                          channel: 0,
                          dynamic_chaining_enabled: false,
                          power: 0,
                          rx_chain: 4,
                          tx_chain: 1,
                        },
                        scanning_enabled: true,
                      },
                      radio_stat: {
                        band_24: {
                          bandwidth: 20,
                          channel: 6,
                          mac: '5c5b350004a0',
                          num_clients: 6,
                          power: 19,
                          rx_bytes: 8504737800,
                          rx_pkts: 57731964,
                          tx_bytes: 211166512114,
                          tx_pkts: 812058566,
                        },
                        band_5: {
                          bandwidth: 80,
                          channel: 44,
                          mac: '5c5b350004b0',
                          num_clients: 4,
                          power: 15,
                          rx_bytes: 10366616,
                          rx_pkts: 38603,
                          tx_bytes: 50877568,
                          tx_pkts: 145496,
                        },
                      },
                      rx_bps: 60003,
                      rx_bytes: 8515104416,
                      rx_pkts: 57770567,
                      serial: 'FXLH2015170017',
                      status: 'connected',
                      tx_bps: 634301,
                      tx_bytes: 211217389682,
                      tx_pkts: 812204062,
                      type: 'ap',
                      uptime: 13500,
                      usb_stat: {
                        channel: 3,
                        connected: true,
                        last_activity: 1586873254,
                        type: 'imagotag',
                        up: true,
                      },
                      version: '1.0.0',
                      x: 53.5,
                      y: 173.1,
                    },
                  ],
                },
                Gateway: {
                  value: [
                    {
                      cluster_stat: { node0: { status: '' }, node1: {} },
                      cpu2_stat: '',
                      cpu_stat: {
                        idle: 28,
                        interrupt: 8,
                        load_avg: [0.9700000286102295, 1.0499999523162842, 1.0199999809265137],
                        system: 41,
                        user: 23,
                      },
                      hostname: 'sj1',
                      ip: '10.2.11.137',
                      ip_stat: {
                        dns: ['8.8.8.8', '4.4.4.4'],
                        dns_suffix: ['.mist.local', '.mist.com'],
                        gateway: '10.2.1.1',
                        gateway6: '2607:f8b0:4005:808::1',
                        ip: '10.2.11.137',
                        ip6: '2607:f8b0:4005:808::2004',
                        ips: {
                          vlan1: '10.2.1.1/24,2607:f8b0:4005:808::1/32',
                          vlan193: '10.73.1.31/16',
                          vlan3157: '10.72.11.14/24',
                        },
                        netmask: '255.255.192.0',
                        netmask6: '/32',
                      },
                      last_seen: 1553203563,
                      mac: 'dc38e1dbf3cd',
                      memory_stat: { usage: 35 },
                      model: 'SRX320',
                      module2_stat: '',
                      module_stat: [
                        {
                          fans: [
                            { name: 'Fan 0', status: 'absent' },
                            { airflow: 'out', name: 'Fan 1', status: 'ok' },
                          ],
                          model: 'EX4300-48P',
                          poe: { max_power: 250, power_draw: 120.3 },
                          psus: [
                            { name: 'Power Supply 0', status: 'ok' },
                            { name: 'Power Supply 1', status: 'failed' },
                          ],
                          serial: 'PX8716230021',
                          temperatures: [{ celsius: 45, name: 'CPU', status: 'ok' }],
                          vc_links: [
                            {
                              neighbor_module_idx: 1,
                              neighbor_port_id: 'vcp-255/1/0',
                              port_id: 'vcp-255/1/0',
                            },
                          ],
                          vc_role: 'master',
                        },
                      ],
                      name: 'sj1',
                      serial: 'TC3714190003',
                      spu2_stat: '',
                      spu_stat: {
                        cpu: 15,
                        memory: 32,
                        sessions: { current: 41, max: 65535, pending: 12, valid: 15 },
                      },
                      status: 'connected',
                      type: 'gateway',
                      uptime: 13500,
                      version: '18.4R1.8',
                    },
                  ],
                },
                Switch: {
                  value: [
                    {
                      ble_config: {
                        beacon_rate: 3,
                        beacon_rate_model: 'custom',
                        beam_disabled: [1, 3, 6],
                        power: 10,
                        power_mode: 'custom',
                      },
                      ble_stat: {
                        beacon_rate: 3,
                        eddystone_uid_enabled: false,
                        eddystone_uid_freq_msec: 200,
                        eddystone_uid_instance: '5c5b35000001',
                        eddystone_uid_namespace: '2818e3868dec25629ede',
                        eddystone_url_enabled: true,
                        eddystone_url_freq_msec: 100,
                        eddystone_url_url: 'https://www.abc.com',
                        ibeacon_enabled: true,
                        ibeacon_major: 13,
                        ibeacon_minor: 138,
                        ibeacon_uuid: 'f3f17139-704a-f03a-2786-0400279e37c3',
                        major: 12345,
                        minors: [201, 202, 203, 204, 205, 206, 207, 208],
                        power: 10,
                        rx_bytes: 135,
                        rx_pkts: 135,
                        tx_bytes: 5231513353,
                        tx_pkts: 135135135,
                        tx_resets: 0,
                        uuid: 'ada72f8f-1643-e5c6-94db-f2a5636f1a64',
                      },
                      cert_expiry: 1534534392,
                      ext_ip: '73.92.124.103',
                      fwupdate: {
                        progress: 10,
                        status: 'inprogress',
                        status_id: 5,
                        timestamp: 1428949501,
                      },
                      iot_stat: { DI2: { value: 0 } },
                      ip: '10.2.9.159',
                      ip_config: {
                        dns: ['8.8.8.8', '4.4.4.4'],
                        dns_suffix: ['.mist.local', '.mist.com'],
                        gateway: '10.2.1.254',
                        ip: '10.2.1.1',
                        netmask: '255.255.255.0',
                        type: 'static',
                      },
                      ip_stat: {
                        dns: ['8.8.8.8', '4.4.4.4'],
                        dns_suffix: ['.mist.local', '.mist.com'],
                        gateway: '10.2.1.254',
                        gateway6: '2607:f8b0:4005:808::1',
                        ip: '10.2.1.1',
                        ip6: '2607:f8b0:4005:808::2004',
                        ips: {
                          vlan1: '10.2.1.1/24,2607:f8b0:4005:808::1/32',
                          vlan193: '10.73.1.31/16',
                          vlan3157: '10.72.11.14/24',
                        },
                        netmask: '255.255.255.0',
                        netmask6: '/32',
                      },
                      l2tp_stat: {
                        '7dae216d-7c98-a51b-e068-dd7d477b7216': {
                          sessions: [
                            {
                              local_sid: 31,
                              remote_id: 'vpn1',
                              remote_sid: 13,
                              state: 'established',
                            },
                          ],
                          state: 'established_with_sessions',
                          uptime: 135,
                          wxtunnel_id: '7dae216d-7c98-a51b-e068-dd7d477b7216',
                        },
                      },
                      last_seen: 1470417522,
                      last_trouble: { code: '03', timestamp: 1428949501 },
                      led: { brightness: 255, enabled: true },
                      lldp_stat: {
                        chassis_id: '63:68:61:73:73:69',
                        lldp_med_supported: false,
                        mgmt_addr: '10.1.5.2',
                        port_desc: '2/26',
                        power_allocated: 15500,
                        power_draw: 15000,
                        power_request_count: 3,
                        power_requested: 25500,
                        system_desc: 'HP J9729A 2920-48G-POE+ Switch',
                        system_name: 'TC2-OWL-Stack-01',
                      },
                      locating: false,
                      mac: '5c5b35000010',
                      map_id: '63eda950-c6da-11e4-a628-60f81dd250cc',
                      mesh_downlinks: {
                        '00000000-0000-0000-1000-5c5b356be59f': {
                          band: '24',
                          channel: 7,
                          idle_time: 3,
                          last_seen: 1470417522,
                          proto: 'a',
                          rssi: -65,
                          rx_bps: 12,
                          rx_bytes: 217416,
                          rx_packets: 2337,
                          rx_rate: 65,
                          rx_retries: 5,
                          snr: 31,
                          tx_bps: 6,
                          tx_bytes: 175132,
                          tx_packets: 1566,
                          tx_rate: 65,
                          tx_retries: 500,
                        },
                      },
                      mesh_uplink: {
                        band: '24',
                        channel: 7,
                        idle_time: 3,
                        last_seen: 1470417522,
                        proto: 'a',
                        rssi: -65,
                        rx_bps: 12,
                        rx_bytes: 217416,
                        rx_packets: 2337,
                        rx_rate: 65,
                        rx_retries: 5,
                        snr: 31,
                        tx_bps: 6,
                        tx_bytes: 175132,
                        tx_packets: 1566,
                        tx_rate: 65,
                        tx_retries: 500,
                        uplink_ap_id: '00000000-0000-0000-1000-5c5b35000010',
                      },
                      model: 'AP200',
                      name: 'conference room',
                      num_clients: 10,
                      port_stat: {
                        eth0: {
                          full_duplex: true,
                          rx_bytes: 2056,
                          rx_errors: 0,
                          rx_pkts: 670,
                          speed: 1000,
                          tx_bytes: 2056,
                          tx_pkts: 670,
                          up: true,
                        },
                        eth1: { up: false },
                        module: { up: false },
                      },
                      power_budget: -12000,
                      power_src: 'PoE 802.3af',
                      radio_config: {
                        band_24: {
                          bandwidth: 20,
                          channel: 0,
                          dynamic_chaining_enabled: false,
                          power: 0,
                          rx_chain: 4,
                          tx_chain: 4,
                        },
                        band_5: {
                          bandwidth: 40,
                          channel: 0,
                          dynamic_chaining_enabled: false,
                          power: 0,
                          rx_chain: 4,
                          tx_chain: 1,
                        },
                        scanning_enabled: true,
                      },
                      radio_stat: {
                        band_24: {
                          bandwidth: 20,
                          channel: 6,
                          mac: '5c5b350004a0',
                          num_clients: 6,
                          power: 19,
                          rx_bytes: 8504737800,
                          rx_pkts: 57731964,
                          tx_bytes: 211166512114,
                          tx_pkts: 812058566,
                        },
                        band_5: {
                          bandwidth: 80,
                          channel: 44,
                          mac: '5c5b350004b0',
                          num_clients: 4,
                          power: 15,
                          rx_bytes: 10366616,
                          rx_pkts: 38603,
                          tx_bytes: 50877568,
                          tx_pkts: 145496,
                        },
                      },
                      rx_bps: 60003,
                      rx_bytes: 8515104416,
                      rx_pkts: 57770567,
                      serial: 'FXLH2015170017',
                      status: 'connected',
                      tx_bps: 634301,
                      tx_bytes: 211217389682,
                      tx_pkts: 812204062,
                      type: 'ap',
                      uptime: 13500,
                      usb_stat: {
                        channel: 3,
                        connected: true,
                        last_activity: 1586873254,
                        type: 'imagotag',
                        up: true,
                      },
                      version: '1.0.0',
                      x: 53.5,
                      y: 173.1,
                    },
                  ],
                },
              },
              schema: resolver(
                z.array(
                  z.union([StatsDeviceApSchema, StatsDeviceSwitchSchema, StatsDeviceGatewaySchema]),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteDevicesStats',
      tags: ['Sites Devices Stats'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        type: z.enum(['ap', 'switch', 'gateways', 'all']).default('ap').exactOptional(),
        status: z.enum(['all', 'connected', 'disconnected']).default('all').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/devices/:device_id',
    describeRoute({
      description: 'Get Site Device Stats Details',
      operationId: 'getSiteDeviceStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                ap_stats: {
                  value: {
                    ble_config: {
                      beacon_rate: 3,
                      beacon_rate_model: 'custom',
                      beam_disabled: [1, 3, 6],
                      power: 10,
                      power_mode: 'custom',
                    },
                    ble_stat: {
                      beacon_rate: 3,
                      eddystone_uid_enabled: false,
                      eddystone_uid_freq_msec: 200,
                      eddystone_uid_instance: '5c5b35000001',
                      eddystone_uid_namespace: '2818e3868dec25629ede',
                      eddystone_url_enabled: true,
                      eddystone_url_freq_msec: 100,
                      eddystone_url_url: 'https://www.abc.com',
                      ibeacon_enabled: true,
                      ibeacon_major: 13,
                      ibeacon_minor: 138,
                      ibeacon_uuid: 'f3f17139-704a-f03a-2786-0400279e37c3',
                      major: 12345,
                      minors: [201, 202, 203, 204, 205, 206, 207, 208],
                      power: 10,
                      rx_bytes: 135,
                      rx_pkts: 135,
                      tx_bytes: 5231513353,
                      tx_pkts: 135135135,
                      tx_resets: 0,
                      uuid: 'ada72f8f-1643-e5c6-94db-f2a5636f1a64',
                    },
                    cert_expiry: 1534534392,
                    ext_ip: '73.92.124.103',
                    fwupdate: {
                      progress: 10,
                      status: 'inprogress',
                      status_id: 5,
                      timestamp: 1428949501,
                    },
                    iot_stat: { DI2: { value: 0 } },
                    ip: '10.2.9.159',
                    ip_config: {
                      dns: ['8.8.8.8', '4.4.4.4'],
                      dns_suffix: ['.mist.local', '.mist.com'],
                      gateway: '10.2.1.254',
                      ip: '10.2.1.1',
                      netmask: '255.255.255.0',
                      type: 'static',
                    },
                    ip_stat: {
                      dns: ['8.8.8.8', '4.4.4.4'],
                      dns_suffix: ['.mist.local', '.mist.com'],
                      gateway: '10.2.1.254',
                      gateway6: '2607:f8b0:4005:808::1',
                      ip: '10.2.1.1',
                      ip6: '2607:f8b0:4005:808::2004',
                      ips: {
                        vlan1: '10.2.1.1/24,2607:f8b0:4005:808::1/32',
                        vlan193: '10.73.1.31/16',
                        vlan3157: '10.72.11.14/24',
                      },
                      netmask: '255.255.255.0',
                      netmask6: '/32',
                    },
                    l2tp_stat: {
                      '7dae216d-7c98-a51b-e068-dd7d477b7216': {
                        sessions: [
                          {
                            local_sid: 31,
                            remote_id: 'vpn1',
                            remote_sid: 13,
                            state: 'established',
                          },
                        ],
                        state: 'established_with_sessions',
                        uptime: 135,
                        wxtunnel_id: '7dae216d-7c98-a51b-e068-dd7d477b7216',
                      },
                    },
                    last_seen: 1470417522,
                    last_trouble: { code: '03', timestamp: 1428949501 },
                    led: { brightness: 255, enabled: true },
                    lldp_stat: {
                      chassis_id: '63:68:61:73:73:69',
                      lldp_med_supported: false,
                      mgmt_addr: '10.1.5.2',
                      port_desc: '2/26',
                      power_allocated: 15500,
                      power_draw: 15000,
                      power_request_count: 3,
                      power_requested: 25500,
                      system_desc: 'HP J9729A 2920-48G-POE+ Switch',
                      system_name: 'TC2-OWL-Stack-01',
                    },
                    locating: false,
                    mac: '5c5b35000010',
                    map_id: '63eda950-c6da-11e4-a628-60f81dd250cc',
                    mesh_downlinks: {
                      '00000000-0000-0000-1000-5c5b356be59f': {
                        band: '24',
                        channel: 7,
                        idle_time: 3,
                        last_seen: 1470417522,
                        proto: 'a',
                        rssi: -65,
                        rx_bps: 12,
                        rx_bytes: 217416,
                        rx_packets: 2337,
                        rx_rate: 65,
                        rx_retries: 5,
                        snr: 31,
                        tx_bps: 6,
                        tx_bytes: 175132,
                        tx_packets: 1566,
                        tx_rate: 65,
                        tx_retries: 500,
                      },
                    },
                    mesh_uplink: {
                      band: '24',
                      channel: 7,
                      idle_time: 3,
                      last_seen: 1470417522,
                      proto: 'a',
                      rssi: -65,
                      rx_bps: 12,
                      rx_bytes: 217416,
                      rx_packets: 2337,
                      rx_rate: 65,
                      rx_retries: 5,
                      snr: 31,
                      tx_bps: 6,
                      tx_bytes: 175132,
                      tx_packets: 1566,
                      tx_rate: 65,
                      tx_retries: 500,
                      uplink_ap_id: '00000000-0000-0000-1000-5c5b35000010',
                    },
                    model: 'AP200',
                    name: 'conference room',
                    num_clients: 10,
                    port_stat: {
                      eth0: {
                        full_duplex: true,
                        rx_bytes: 2056,
                        rx_errors: 0,
                        rx_pkts: 670,
                        speed: 1000,
                        tx_bytes: 2056,
                        tx_pkts: 670,
                        up: true,
                      },
                      eth1: { up: false },
                      module: { up: false },
                    },
                    power_budget: -12000,
                    power_src: 'PoE 802.3af',
                    radio_config: {
                      band_24: {
                        bandwidth: 20,
                        channel: 0,
                        dynamic_chaining_enabled: false,
                        power: 0,
                        rx_chain: 4,
                        tx_chain: 4,
                      },
                      band_5: {
                        bandwidth: 40,
                        channel: 0,
                        dynamic_chaining_enabled: false,
                        power: 0,
                        rx_chain: 4,
                        tx_chain: 1,
                      },
                      scanning_enabled: true,
                    },
                    radio_stat: {
                      band_24: {
                        bandwidth: 20,
                        channel: 6,
                        mac: '5c5b350004a0',
                        num_clients: 6,
                        power: 19,
                        rx_bytes: 8504737800,
                        rx_pkts: 57731964,
                        tx_bytes: 211166512114,
                        tx_pkts: 812058566,
                      },
                      band_5: {
                        bandwidth: 80,
                        channel: 44,
                        mac: '5c5b350004b0',
                        num_clients: 4,
                        power: 15,
                        rx_bytes: 10366616,
                        rx_pkts: 38603,
                        tx_bytes: 50877568,
                        tx_pkts: 145496,
                      },
                    },
                    rx_bps: 60003,
                    rx_bytes: 8515104416,
                    rx_pkts: 57770567,
                    serial: 'FXLH2015170017',
                    status: 'connected',
                    tx_bps: 634301,
                    tx_bytes: 211217389682,
                    tx_pkts: 812204062,
                    type: 'ap',
                    uptime: 13500,
                    usb_stat: {
                      channel: 3,
                      connected: true,
                      last_activity: 1586873254,
                      type: 'imagotag',
                      up: true,
                    },
                    version: '1.0.0',
                    x: 53.5,
                    y: 173.1,
                  },
                },
                gateway_stats: {
                  value: {
                    cluster_stat: { node0: { status: '' }, node1: { stats: '' } },
                    cpu2_stat: '',
                    cpu_stat: {
                      idle: 28,
                      interrupt: 8,
                      load_avg: [0.9700000286102295, 1.0499999523162842, 1.0199999809265137],
                      system: 41,
                      user: 23,
                    },
                    hostname: 'sj1',
                    ip: '10.2.11.137',
                    ip_stat: {
                      dns: ['8.8.8.8', '4.4.4.4'],
                      dns_suffix: ['.mist.local', '.mist.com'],
                      gateway: '10.2.1.1',
                      gateway6: '2607:f8b0:4005:808::1',
                      ip: '10.2.11.137',
                      ip6: '2607:f8b0:4005:808::2004',
                      ips: {
                        vlan1: '10.2.1.1/24,2607:f8b0:4005:808::1/32',
                        vlan193: '10.73.1.31/16',
                        vlan3157: '10.72.11.14/24',
                      },
                      netmask: '255.255.192.0',
                      netmask6: '/32',
                    },
                    last_seen: 1553203563,
                    mac: 'dc38e1dbf3cd',
                    memory_stat: { usage: 35 },
                    model: 'SRX320',
                    module2_stat: '',
                    module_stat: [
                      {
                        fans: [
                          { name: 'Fan 0', status: 'absent' },
                          { airflow: 'out', name: 'Fan 1', status: 'ok' },
                        ],
                        model: 'EX4300-48P',
                        poe: { max_power: 250, power_draw: 120.3 },
                        psus: [
                          { name: 'Power Supply 0', status: 'ok' },
                          { name: 'Power Supply 1', status: 'failed' },
                        ],
                        serial: 'PX8716230021',
                        temperatures: [{ celsius: 45, name: 'CPU', status: 'ok' }],
                        vc_links: [
                          {
                            neighbor_module_idx: 1,
                            neighbor_port_id: 'vcp-255/1/0',
                            port_id: 'vcp-255/1/0',
                          },
                        ],
                        vc_role: 'master',
                      },
                    ],
                    name: 'sj1',
                    serial: 'TC3714190003',
                    spu2_stat: '',
                    spu_stat: {
                      cpu: 15,
                      memory: 32,
                      sessions: { current: 41, max: 65535, pending: 12, valid: 15 },
                    },
                    status: 'connected',
                    type: 'gateway',
                    uptime: 13500,
                    version: '18.4R1.8',
                  },
                },
                swtich_stats: {
                  value: {
                    cpu_stat: {
                      idle: 28,
                      interrupt: 8,
                      load_avg: [0.9700000286102295, 1.0499999523162842, 1.0199999809265137],
                      system: 41,
                      user: 23,
                    },
                    hostname: 'sj-sw1',
                    ip: '10.2.11.137',
                    ip_stat: {
                      dns: ['8.8.8.8', '4.4.4.4'],
                      dns_suffix: ['.mist.local', '.mist.com'],
                      gateway: '10.2.1.1',
                      gateway6: '2607:f8b0:4005:808::1',
                      ip: '10.2.11.137',
                      ip6: '2607:f8b0:4005:808::2004',
                      ips: {
                        vlan1: '10.2.1.1/24,2607:f8b0:4005:808::1/32',
                        vlan193: '10.73.1.31/16',
                        vlan3157: '10.72.11.14/24',
                      },
                      netmask: '255.255.192.0',
                      netmask6: '/32',
                    },
                    last_seen: 1553203563,
                    mac: 'dc38e1dbf3cd',
                    memory_stat: { usage: 35 },
                    model: 'EX4600',
                    module_stat: [
                      {
                        fans: [
                          { name: 'Fan 0', status: 'absent' },
                          { airflow: 'out', name: 'Fan 1', status: 'ok' },
                        ],
                        model: 'EX4300-48P',
                        poe: { max_power: 250, power_draw: 120.3 },
                        psus: [
                          { name: 'Power Supply 0', status: 'ok' },
                          { name: 'Power Supply 1', status: 'failed' },
                        ],
                        serial: 'PX8716230021',
                        temperatures: [{ celsius: 45, name: 'CPU', status: 'ok' }],
                        vc_links: [
                          {
                            neighbor_module_idx: 1,
                            neighbor_port_id: 'vcp-255/1/0',
                            port_id: 'vcp-255/1/0',
                          },
                        ],
                        vc_role: 'master',
                      },
                    ],
                    name: 'xg50b',
                    serial: 'TC3714190003',
                    status: 'connected',
                    type: 'switch',
                    uptime: 13500,
                    version: '18.4R1.8',
                  },
                },
              },
              schema: resolver(
                z.xor([StatsDeviceApSchema, StatsDeviceSwitchSchema, StatsDeviceGatewaySchema]),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteDeviceStats',
      tags: ['Sites Devices Stats'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/devices/:device_id/clients',
    describeRoute({
      description: 'Get wireless client stat by Device',
      operationId: 'getSiteAllClientsStatsByDevice',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      _ttl: 0,
                      accuracy: 0,
                      airespace_ifname: 'string',
                      airwatch: { authorized: true },
                      ap_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                      ap_mac: 'string',
                      band: '24',
                      channel: 0,
                      dual_band: true,
                      family: 'string',
                      guest: {
                        authorized: true,
                        authorized_expiring_time: 0,
                        authorized_time: 0,
                        company: 'string',
                        email: 'string',
                        field1: 'string',
                        name: 'string',
                      },
                      hostname: 'string',
                      id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                      idle_time: 0,
                      ip: '192.168.1.2',
                      is_guest: true,
                      key_mgmt: 'string',
                      last_seen: 0,
                      mac: 'string',
                      manufacture: 'string',
                      map_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                      model: 'string',
                      name: 'string',
                      num_locating_aps: 0,
                      os: 'string',
                      power_saving: true,
                      proto: 'ac',
                      psk_id: '6f4bf402-45f9-2a56-6c8b-7f83d3bc98e9',
                      rssi: 0,
                      rx_bps: 0,
                      rx_bytes: 0,
                      rx_packets: 0,
                      rx_rate: 0,
                      rx_retries: 0,
                      snr: 0,
                      ssid: 'string',
                      tx_bps: 0,
                      tx_bytes: 0,
                      tx_packets: 0,
                      tx_rate: 0,
                      tx_retries: 0,
                      type: 'string',
                      uptime: 0,
                      username: 'string',
                      vlan_id: 1,
                      wlan_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                      x: 0,
                      y: 0,
                    },
                  ],
                },
              },
              schema: resolver(z.array(StatsClientSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteAllClientsStatsByDevice',
      tags: ['Sites Devices Stats'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_assets',
    describeRoute({
      description:
        'Get Discovered BLE Assets\n\nGet a list of Discovered Assets that doesn’t match any of the Asset / Assetfilters',
      operationId: 'getSiteDiscoveredAssets',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AssetSchema)) } },
          description: 'OK',
        },
      },
      summary: 'getSiteDiscoveredAssets',
      tags: ['Sites Stats'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_switch_metrics/search',
    describeRoute({
      description: 'Search Discovered Switch Metrics',
      operationId: 'searchSiteDiscoveredSwitchesMetrics',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    end: 1675193686.0191767,
                    limit: 1,
                    next: '/api/v1/sites/f5fcbee5-fbca-45b3-8bf1-1619ede87879/stats/discovered_switch_metrics/search?end=1675193686.0191767&limit=1&search_after=%5B1675193400000%5D&start=1675107286.0191767',
                    results: [
                      {
                        details: {},
                        org_id: '203d3d02-dbc0-4c1b-9f41-76896a3330f4',
                        scope: 'site',
                        score: 100,
                        site_id: 'f5fcbee5-fbca-45b3-8bf1-1619ede87879',
                        timestamp: 1675193400,
                        type: 'inactive_wired_vlans',
                      },
                    ],
                    start: 1675107286.0191767,
                    total: 3,
                  },
                },
              },
              schema: resolver(
                z.object({
                  end: z.number(),
                  limit: z.int(),
                  next: z.string().exactOptional(),
                  results: z.array(
                    z.object({
                      details: z.object({}).exactOptional(),
                      org_id: z.string().exactOptional(),
                      scope: z.string().exactOptional(),
                      score: z.int().exactOptional(),
                      site_id: z.string().exactOptional(),
                      timestamp: z.int().exactOptional(),
                      type: z.string().exactOptional(),
                    }),
                  ),
                  start: z.number(),
                  total: z.int(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'searchSiteDiscoveredSwitchesMetrics',
      tags: ['Sites Stats'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        scope: z.enum(['site', 'switch']).default('site').exactOptional(),
        type: z
          .enum([
            'inactive_wired_vlans',
            'switch_ap_affinity',
            'poe_compliance',
            'version_compliance',
          ])
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_switches/count',
    describeRoute({
      description: 'Count Discovered Switches',
      operationId: 'countSiteDiscoveredSwitches',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    distinct: 'system_name',
                    end: 1604496202.3555834,
                    limit: 1000,
                    percentage: 100,
                    results: [
                      { count: 1, system_name: 'test-ex' },
                      { count: 1, system_name: 'sw-jn-01' },
                    ],
                    start: 1604409802.3555677,
                    total: 2,
                  },
                },
              },
              schema: resolver(
                z.object({
                  distinct: z.string(),
                  end: z.number(),
                  limit: z.int(),
                  percentage: z.int(),
                  results: z
                    .array(z.object({ count: z.int(), system_name: z.string() }))
                    .min(1)
                    .refine((val) => new Set(val).size === val.length),
                  start: z.number(),
                  total: z.int(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'countSiteDiscoveredSwitches',
      tags: ['Sites Stats'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z
          .enum(['system_name', 'version', 'model', 'mgmt_addr'])
          .default('system_name')
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_switches/metrics',
    describeRoute({
      description:
        'Discovered switches related metrics, lists related switch system names & details if not compliant',
      operationId: 'getSiteDiscoveredSwitchesMetrics',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    inactive_wired_vlans: { details: {}, score: 100 },
                    poe_compliance: { details: { total_aps: 63, total_power: 981500 }, score: 100 },
                    switch_ap_affinity: {
                      details: { system_name: ['mist-lab-ex2300c', 'switch1'], threshold: 12 },
                      score: 33.3333,
                    },
                    version_compliance: {
                      details: {
                        major_versions: [
                          {
                            major_count: 2,
                            model: 'EX2300-C-12P',
                            system_names: ['switch1', 'mist-lab-ex2300c'],
                          },
                          { major_count: 1, model: 'EX4300-48P', system_names: [] },
                        ],
                        total_switch_count: 5,
                      },
                      score: 75,
                    },
                  },
                },
              },
              schema: resolver(
                z.object({
                  inactive_wired_vlans: z.object({ details: z.object({}), score: z.number() }),
                  poe_compliance: z.object({
                    details: z.object({ total_aps: z.int(), total_power: z.number() }),
                    score: z.number(),
                  }),
                  switch_ap_affinity: z.object({
                    details: z.object({ system_name: z.array(z.string()), threshold: z.number() }),
                    score: z.number(),
                  }),
                  version_compliance: z.object({
                    details: z.object({
                      major_versions: z
                        .array(
                          z.object({
                            major_count: z.number(),
                            model: z.string(),
                            system_names: z.array(z.string()).exactOptional(),
                          }),
                        )
                        .min(1)
                        .refine((val) => new Set(val).size === val.length),
                      total_switch_count: z.int(),
                    }),
                    score: z.number(),
                  }),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteDiscoveredSwitchesMetrics',
      tags: ['Sites Stats'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({ threshold: z.string().exactOptional(), system_name: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_switches/search',
    describeRoute({
      description: 'Search Discovered Switches',
      operationId: 'searchSiteDiscoveredSwitches',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    end: 1604496474.8978634,
                    limit: 1000,
                    results: [
                      {
                        aps: [
                          {
                            hostname: 'ap41nearlab',
                            inactive_wired_vlans: [],
                            mac: '5c5b352e2001',
                            poe_status: true,
                            when: '2019-06-13T19:53:16.870+0000',
                          },
                        ],
                        mgmt_addr: '10.1.1.1',
                        model: 'EX2300-C-12P',
                        org_id: '6748cfa6-4e12-11e6-9188-0242ac110007',
                        site_id: '67970e46-4e12-11e6-9188-0242ac110007',
                        system_desc:
                          'Juniper Networks, Inc. ex2300-c-12p Ethernet Switch, kernel JUNOS 18.2R2.6, Build date: 2018-12-07 13:19:04 UTC Copyright (c) 1996-2018 Juniper Networks, Inc.',
                        system_name: 'mist-lab-ex2300c',
                        timestamp: 1560457177.037,
                        vendor: 'Juniper Networks',
                        version: '18.2R2.6',
                      },
                    ],
                    start: 1604410074.8978484,
                    total: 1,
                  },
                },
              },
              schema: resolver(
                z.object({
                  end: z.number(),
                  limit: z.int(),
                  next: z.string().exactOptional(),
                  results: z
                    .array(
                      z.object({
                        adopted: z.boolean().exactOptional(),
                        aps: z
                          .array(
                            z.object({
                              hostname: z.string().exactOptional(),
                              mac: z.string().exactOptional(),
                              poe_status: z.boolean().exactOptional(),
                              port: z.string().exactOptional(),
                              port_id: z.string().exactOptional(),
                              power_draw: z.number().exactOptional(),
                              when: z.string().exactOptional(),
                            }),
                          )
                          .refine((val) => new Set(val).size === val.length)
                          .exactOptional(),
                        chassis_id: z.array(z.string()).exactOptional(),
                        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
                        model: z.string(),
                        org_id: z.uuid(),
                        site_id: z.uuid(),
                        system_desc: z.string(),
                        system_name: z.string(),
                        timestamp: z.number(),
                        vendor: z.string(),
                        version: z.string(),
                      }),
                    )
                    .min(1)
                    .refine((val) => new Set(val).size === val.length),
                  start: z.number(),
                  total: z.int(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'searchSiteDiscoveredSwitches',
      tags: ['Sites Stats'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        adopted: z.stringbool().exactOptional(),
        system_name: z.string().exactOptional(),
        hostname: z.string().exactOptional(),
        vendor: z.string().exactOptional(),
        model: z.string().exactOptional(),
        version: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/filtered_assets',
    describeRoute({
      description: 'Get a list of BLE beacons that matches Asset or AssetFilter',
      operationId: 'getSiteAssetsOfInterest',
      responses: { '200': AssetOfInterestArrayResponse },
      summary: 'getSiteAssetsOfInterest',
      tags: ['Sites Assets'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/gateways/metrics',
    describeRoute({
      description: 'Get Site Gateway Metrics',
      operationId: 'getSiteGatewayMetrics',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    config_success: 99.9,
                    version_compliance: {
                      major_version: { SRX320: { major_count: 0, major_version: '19.4R2-S1.2' } },
                      score: 99.9,
                      type: 'gateway',
                    },
                  },
                },
              },
              schema: resolver(
                z.object({
                  config_success: z
                    .number()
                    .meta({ description: 'config success score', examples: [99.9] })
                    .exactOptional(),
                  version_compliance: z
                    .object({
                      major_version: z
                        .record(
                          z.string(),
                          z.object({
                            major_count: z.int().exactOptional(),
                            major_version: z
                              .string()
                              .meta({ examples: ['19.4R2-S1.2'] })
                              .exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      score: z
                        .number()
                        .meta({ examples: [99.9] })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({ examples: ['gateway'] })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'version compliance score, major version for gateway, type',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteGatewayMetrics',
      tags: ['Sites Stats'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/maps/:map_id/clients',
    describeRoute({
      description: 'Get Site Clients Stats By Map',
      operationId: 'getSiteClientsStatsByMap',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      _ttl: 0,
                      accuracy: 0,
                      airespace_ifname: 'string',
                      airwatch: { authorized: true },
                      ap_id: '325b588d-147b-4fa4-bb40-83383f83c77e',
                      ap_mac: 'string',
                      band: '24',
                      channel: 0,
                      dual_band: true,
                      family: 'string',
                      guest: {
                        authorized: false,
                        authorized_expiring_time: 0,
                        authorized_time: 0,
                        company: 'string',
                        email: 'string',
                        field1: 'string',
                        name: 'string',
                      },
                      hostname: 'string',
                      idle_time: 0,
                      ip: '192.168.0.1',
                      ip6: '2001:0db8:85a3:0000:0000:8a2e:0370:7334',
                      is_guest: false,
                      key_mgmt: 'string',
                      last_seen: 0,
                      mac: 'string',
                      manufacture: 'string',
                      map_id: '09d2b626-2e4e-45ef-a3c4-e6aeb6c83db1',
                      model: 'string',
                      num_locating_aps: 0,
                      os: 'string',
                      power_saving: true,
                      proto: 'a',
                      psk_id: '4cb94c10-4e99-46b0-8261-4c71d0b2cb9d',
                      rssi: 0,
                      rx_bps: 0,
                      rx_bytes: 0,
                      rx_packets: 0,
                      rx_rate: 0,
                      rx_retries: 0,
                      snr: 0,
                      ssid: 'string',
                      tx_bps: 0,
                      tx_bytes: 0,
                      tx_packets: 0,
                      tx_rate: 0,
                      tx_retries: 0,
                      type: 'string',
                      uptime: 0,
                      username: 'string',
                      vlan_id: 0,
                      wlan_id: '5028e92b-fc59-4056-91d1-ea4b4ca1617a',
                      x: 0,
                      y: 0,
                    },
                  ],
                },
              },
              schema: resolver(z.array(StatsClientSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteClientsStatsByMap',
      tags: ['Sites Stats'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/maps/:map_id/discovered_assets',
    describeRoute({
      description:
        'Get a list of BLE beacons that we discovered (whether they’re defined as assets or not)',
      operationId: 'getSiteDiscoveredAssetByMap',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      device_name: '[TV] UN65JU670D',
                      duration: 120,
                      eddystone_uid_instance: '5c5b35000001',
                      eddystone_uid_namespace: '2818e3868dec25629ede',
                      eddystone_url_url: 'https://www.abc.com',
                      ibeacon_major: 13,
                      ibeacon_minor: 138,
                      ibeacon_uuid: 'f3f17139-704a-f03a-2786-0400279e37c3',
                      last_seen: 1428939600,
                      mac: '6fa474be7ae5',
                      manufacture: 'Apple',
                      mfg_company_id: 935,
                      mfg_data: '648520a1020000',
                      x: 60,
                      y: 80,
                    },
                  ],
                },
              },
              schema: resolver(z.array(StatsAssetSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteDiscoveredAssetByMap',
      tags: ['Sites Stats'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/maps/:map_id/sdkclients',
    describeRoute({
      description: 'Get SdkClient Stats By Map',
      operationId: 'getSiteSdkStatsByMap',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      id: 'de87bf9d-183f-e383-cc68-6ba43947d403',
                      last_seen: 1428939600,
                      map_id: '845a23bf-bed9-e43c-4c86-6fa474be7ae5',
                      name: "John's iPhone",
                      network_connection: {
                        mac: 'c3-b6-e5-af-41-15',
                        rssi: -75,
                        signal_level: 3,
                        type: 'WiFi',
                      },
                      uuid: 'ada72f8f-1643-e5c6-94db-f2a5636f1a64',
                      x: 60,
                      y: 80,
                    },
                  ],
                },
              },
              schema: resolver(z.array(StatsSdkclientSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteSdkStatsByMap',
      tags: ['Sites Stats'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/maps/:map_id/unconnected_clients',
    describeRoute({
      description: 'Unconnected Client Location',
      operationId: 'getSiteUnconnectedClientStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      ap_mac: '5c5b350e0410',
                      last_seen: 1428939600,
                      mac: '5684dae9ac8b',
                      manufacture: 'Apple',
                      map_id: 'ea77be98-ab51-4ff8-a863-ac3c8e1b1c3a',
                      rssi: -75,
                      x: 60,
                      y: 80,
                    },
                  ],
                },
              },
              schema: resolver(z.array(StatsUnconnectedClientsSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteUnconnectedClientStats',
      tags: ['Sites Stats'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/mxedges',
    describeRoute({
      description: 'Get Site MxEdges Stats',
      operationId: 'getSiteMxEdgesStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      cpu_stat: {
                        cpus: {
                          property1: { idle: 0, interrupt: 0, system: 0, usage: 0, user: 0 },
                          property2: { idle: 0, interrupt: 0, system: 0, usage: 0, user: 0 },
                        },
                        idle: 0,
                        interrupt: 0,
                        system: 0,
                        usage: 0,
                        user: 0,
                      },
                      created_time: 0,
                      for_site: true,
                      id: '493f6eca-6276-4993-bfeb-83cbbbba6f08',
                      ip_stat: { ip: 'string', ips: { property1: 'string', property2: 'string' } },
                      lag_stat: {},
                      last_seen: 0,
                      mac: 'string',
                      memory_stat: {
                        active: 0,
                        available: 0,
                        buffers: 0,
                        cached: 0,
                        free: 0,
                        inactive: 0,
                        swap_cached: 0,
                        swap_free: 0,
                        swap_total: 0,
                        total: 0,
                        usage: 0,
                      },
                      model: 'string',
                      modified_time: 0,
                      mxagent_registered: true,
                      mxcluster_id: 'de779d5f-583c-4a9c-b212-6105ad1a78b6',
                      name: 'string',
                      num_tunnels: 0,
                      org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
                      port_stat: {
                        property1: {
                          full_duplex: true,
                          mac: 'string',
                          rx_bytes: 0,
                          rx_errors: 0,
                          rx_pkts: 0,
                          speed: 0,
                          state: 'string',
                          tx_bytes: 0,
                          tx_errors: 0,
                          tx_pkts: 0,
                          up: true,
                        },
                        property2: {
                          full_duplex: true,
                          mac: 'string',
                          rx_bytes: 0,
                          rx_errors: 0,
                          rx_pkts: 0,
                          speed: 0,
                          state: 'string',
                          tx_bytes: 0,
                          tx_errors: 0,
                          tx_pkts: 0,
                          up: true,
                        },
                      },
                      sensor_stat: {},
                      service_stat: {
                        mxagent: {
                          ext_ip: 'string',
                          last_seen: 0,
                          package_state: 'string',
                          package_version: 'string',
                          running_state: 'string',
                          uptime: 0,
                        },
                        tunterm: {
                          ext_ip: 'string',
                          last_seen: 0,
                          package_state: 'string',
                          package_version: 'string',
                          running_state: 'string',
                          uptime: 0,
                        },
                      },
                      services: [{}],
                      site_id: '72771e6a-6f5e-4de4-a5b9-1266c4197811',
                      status: 'string',
                      tunterm_id: '811edbcf-b497-4977-b6d1-40d54cf871a5',
                      tunterm_ip_config: { gateway: 'string', ip: 'string', netmask: 'string' },
                      tunterm_port_config: {
                        downstream_ports: [{}],
                        separate_upstream_downstream: true,
                        upstream_ports: [{}],
                      },
                      tunterm_registered: true,
                      tunterm_stat: { monitoring_failed: true },
                      uptime: 0,
                      virtualization_type: 'string',
                    },
                  ],
                },
              },
              schema: resolver(z.array(StatsMxedgeSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteMxEdgesStats',
      tags: ['Sites Devices Stats'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/mxedges/:mxedge_id',
    describeRoute({
      description: 'Get One Site MxEdge Stats',
      operationId: 'getSiteMxEdgeStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    cpu_stat: {
                      cpus: {
                        property1: { idle: 0, interrupt: 0, system: 0, usage: 0, user: 0 },
                        property2: { idle: 0, interrupt: 0, system: 0, usage: 0, user: 0 },
                      },
                      idle: 0,
                      interrupt: 0,
                      system: 0,
                      usage: 0,
                      user: 0,
                    },
                    created_time: 0,
                    for_site: true,
                    id: '492f6eca-6276-4993-bfeb-93cbbbba6f08',
                    ip_stat: { ip: 'string', ips: { property1: 'string', property2: 'string' } },
                    lag_stat: {},
                    last_seen: 0,
                    mac: 'string',
                    memory_stat: {
                      active: 0,
                      available: 0,
                      buffers: 0,
                      cached: 0,
                      free: 0,
                      inactive: 0,
                      swap_cached: 0,
                      swap_free: 0,
                      swap_total: 0,
                      total: 0,
                      usage: 0,
                    },
                    model: 'string',
                    modified_time: 0,
                    mxagent_registered: true,
                    mxcluster_id: 'de779d5f-583c-4a9c-b212-6105ad1a78b6',
                    name: 'string',
                    num_tunnels: 0,
                    org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
                    port_stat: {
                      property1: {
                        full_duplex: true,
                        mac: 'string',
                        rx_bytes: 0,
                        rx_errors: 0,
                        rx_pkts: 0,
                        speed: 0,
                        state: 'string',
                        tx_bytes: 0,
                        tx_errors: 0,
                        tx_pkts: 0,
                        up: true,
                      },
                      property2: {
                        full_duplex: true,
                        mac: 'string',
                        rx_bytes: 0,
                        rx_errors: 0,
                        rx_pkts: 0,
                        speed: 0,
                        state: 'string',
                        tx_bytes: 0,
                        tx_errors: 0,
                        tx_pkts: 0,
                        up: true,
                      },
                    },
                    sensor_stat: {},
                    service_stat: {
                      mxagent: {
                        ext_ip: 'string',
                        last_seen: 0,
                        package_state: 'string',
                        package_version: 'string',
                        running_state: 'string',
                        uptime: 0,
                      },
                      tunterm: {
                        ext_ip: 'string',
                        last_seen: 0,
                        package_state: 'string',
                        package_version: 'string',
                        running_state: 'string',
                        uptime: 0,
                      },
                    },
                    services: [{}],
                    site_id: '72771e6a-6f5e-4de4-a5b9-1266c4197811',
                    status: 'string',
                    tunterm_id: '811edbcf-b497-4977-b6d1-40d54cf871a5',
                    tunterm_ip_config: { gateway: 'string', ip: 'string', netmask: 'string' },
                    tunterm_port_config: {
                      downstream_ports: [{}],
                      separate_upstream_downstream: true,
                      upstream_ports: [{}],
                    },
                    tunterm_registered: true,
                    tunterm_stat: { monitoring_failed: true },
                    uptime: 0,
                    virtualization_type: 'string',
                  },
                },
              },
              schema: resolver(StatsMxedgeSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteMxEdgeStats',
      tags: ['Sites Devices Stats'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/ports/count',
    describeRoute({
      description: 'Count by Distinct Attributes of Switch/Gateway Ports',
      operationId: 'countSiteByDisctinctAttributesOPorts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    distinct: 'mac',
                    end: 1513177200,
                    limit: 100,
                    results: [
                      { count: 217, mac: '112233445566' },
                      { count: 35, mac: '001122334455' },
                    ],
                    start: 1511967600,
                    total: 20,
                  },
                },
              },
              schema: resolver(
                z.object({
                  distinct: z.string(),
                  end: z.int(),
                  limit: z.int(),
                  results: z
                    .array(z.object({ count: z.int(), mac: z.string() }))
                    .min(1)
                    .refine((val) => new Set(val).size === val.length),
                  start: z.int(),
                  total: z.int(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'countSiteByDisctinctAttributesOfSwitchPorts',
      tags: ['Sites Devices Stats'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z
          .enum([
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
          ])
          .default('mac')
          .exactOptional(),
        full_duplex: z.stringbool().exactOptional(),
        mac: z.string().exactOptional(),
        neighbor_mac: z.string().exactOptional(),
        neighbor_port_desc: z.string().exactOptional(),
        neighbor_system_name: z.string().exactOptional(),
        poe_disabled: z.stringbool().exactOptional(),
        poe_mode: z.string().exactOptional(),
        poe_on: z.stringbool().exactOptional(),
        port_id: z.string().exactOptional(),
        port_mac: z.string().exactOptional(),
        power_draw: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        tx_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_bytes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tx_bps: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_bps: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tx_mcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tx_bcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_mcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_bcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        speed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        stp_state: z
          .enum(['forwarding', 'blocking', 'learning', 'listening', 'disabled'])
          .exactOptional(),
        stp_role: z
          .enum(['designated', 'backup', 'alternate', 'root', 'root-prevented'])
          .exactOptional(),
        auth_state: z.enum(['init', 'authenticated', 'authenticating', 'held']).exactOptional(),
        up: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/ports/search',
    describeRoute({
      description: 'Search Switch / Gateway Ports',
      operationId: 'searchSiteSwOrGwPorts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    end: 1513177200,
                    limit: 10,
                    results: [
                      {
                        mac: '5c4527a96580',
                        neighbor_mac: '64d814353400',
                        neighbor_port_desc: 'GigabitEthernet1/0/21',
                        neighbor_system_name: 'CORP-D-SW-2',
                        org_id: 'c168ddee-c14c-11e5-8e81-1258369c38a9',
                        poe_disabled: true,
                        port_id: 'me0',
                        port_mac: '5c4527a96580',
                        rx_bytes: 4563443626,
                        rx_pkts: 30360265,
                        site_id: 'c1698122-c14c-11e5-8e81-1258369c38a9',
                        speed: 1000,
                        tx_bytes: 11299516780,
                        tx_pkts: 14610886,
                        up: true,
                      },
                      {
                        full_duplex: true,
                        mac: '0c8126c6ff6c',
                        neighbor_mac: '5c5b350eb361',
                        neighbor_port_desc: 'ETH0',
                        neighbor_system_name: 'kevinsap',
                        org_id: 'c168ddee-c14c-11e5-8e81-1258369c38a9',
                        poe_mode: '802.3at',
                        poe_on: true,
                        port_id: 'ge-0/0/0',
                        port_mac: '0c8126c6ff6f',
                        power_draw: 5.4,
                        rx_bps: 1176,
                        rx_bytes: 2628451,
                        rx_pkts: 11829,
                        site_id: 'c1698122-c14c-11e5-8e81-1258369c38a9',
                        speed: 1000,
                        tx_bps: 14264,
                        tx_bytes: 96810192,
                        tx_pkts: 492176,
                        up: true,
                      },
                    ],
                    start: 1511967600,
                    total: 100,
                  },
                },
              },
              schema: resolver(
                z.object({
                  end: z.int(),
                  limit: z.int(),
                  results: z.array(StatsSwitchPortSchema),
                  start: z.int(),
                  total: z.int(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'searchSiteSwOrGwPorts',
      tags: ['Sites Devices Stats'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        full_duplex: z.stringbool().exactOptional(),
        mac: z.string().exactOptional(),
        neighbor_mac: z.string().exactOptional(),
        neighbor_port_desc: z.string().exactOptional(),
        neighbor_system_name: z.string().exactOptional(),
        poe_disabled: z.stringbool().exactOptional(),
        poe_mode: z.string().exactOptional(),
        poe_on: z.stringbool().exactOptional(),
        port_id: z.string().exactOptional(),
        port_mac: z.string().exactOptional(),
        power_draw: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        tx_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_bytes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tx_bps: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_bps: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tx_errors: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_errors: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tx_mcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tx_bcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_mcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_bcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        speed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        mac_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        mac_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        up: z.stringbool().exactOptional(),
        stp_state: z
          .enum(['forwarding', 'blocking', 'learning', 'listening', 'disabled'])
          .exactOptional(),
        stp_role: z
          .enum(['designated', 'backup', 'alternate', 'root', 'root-prevented'])
          .exactOptional(),
        xcvr_part_number: z.string().exactOptional(),
        auth_state: z.enum(['init', 'authenticated', 'authenticating', 'held']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/sdkclients/:sdkclient_id',
    describeRoute({
      description: 'Get Detail Stats of a SdkClient',
      operationId: 'getSiteSdkStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    id: 'de87bf9d-183f-e383-cc68-6ba43947d403',
                    last_seen: 1428939600,
                    map_id: '845a23bf-bed9-e43c-4c86-6fa474be7ae5',
                    name: "John's iPhone",
                    network_connection: {
                      mac: 'c3-b6-e5-af-41-15',
                      rssi: -75,
                      signal_level: 3,
                      type: 'WiFi',
                    },
                    uuid: 'ada72f8f-1643-e5c6-94db-f2a5636f1a64',
                    vbeacons: [{ id: 'd379d29d-24b4-96c5-5dd4-6f2a2dc5aaeb', since: 1428939300 }],
                    x: 60,
                    y: 80,
                    zones: [{ id: '8ac84899-32db-6327-334c-9b6d58544cfe', since: 1428939600 }],
                  },
                },
              },
              schema: resolver(StatsSdkclientDetailsSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteSdkStats',
      tags: ['Sites Stats'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkclient_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/switch_ports/count',
    describeRoute({
      description: 'Count by Distinct Attributes of Switch/Gateway Ports',
      operationId: 'countSiteByDisctinctAttributesOfSwitchPorts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    distinct: 'mac',
                    end: 1513177200,
                    limit: 100,
                    results: [
                      { count: 217, mac: '112233445566' },
                      { count: 35, mac: '001122334455' },
                    ],
                    start: 1511967600,
                    total: 20,
                  },
                },
              },
              schema: resolver(
                z.object({
                  distinct: z.string(),
                  end: z.int(),
                  limit: z.int(),
                  results: z
                    .array(z.object({ count: z.int(), mac: z.string() }))
                    .min(1)
                    .refine((val) => new Set(val).size === val.length),
                  start: z.int(),
                  total: z.int(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'countSiteByDisctinctAttributesOfSwitchPorts',
      tags: ['Sites Devices Stats'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z
          .enum([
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
          ])
          .default('mac')
          .exactOptional(),
        full_duplex: z.stringbool().exactOptional(),
        mac: z.string().exactOptional(),
        neighbor_mac: z.string().exactOptional(),
        neighbor_port_desc: z.string().exactOptional(),
        neighbor_system_name: z.string().exactOptional(),
        poe_disabled: z.stringbool().exactOptional(),
        poe_mode: z.string().exactOptional(),
        poe_on: z.stringbool().exactOptional(),
        port_id: z.string().exactOptional(),
        port_mac: z.string().exactOptional(),
        power_draw: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        tx_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_bytes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tx_bps: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_bps: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tx_mcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tx_bcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_mcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_bcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        speed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        stp_state: z
          .enum(['forwarding', 'blocking', 'learning', 'listening', 'disabled'])
          .exactOptional(),
        stp_role: z
          .enum(['designated', 'backup', 'alternate', 'root', 'root-prevented'])
          .exactOptional(),
        auth_state: z.enum(['init', 'authenticated', 'authenticating', 'held']).exactOptional(),
        up: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/switch_ports/search',
    describeRoute({
      description: 'Search Switch / Gateway Ports',
      operationId: 'searchSiteSwitchPorts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    end: 1513177200,
                    limit: 10,
                    results: [
                      {
                        mac: '5c4527a96580',
                        neighbor_mac: '64d814353400',
                        neighbor_port_desc: 'GigabitEthernet1/0/21',
                        neighbor_system_name: 'CORP-D-SW-2',
                        org_id: 'c168ddee-c14c-11e5-8e81-1258369c38a9',
                        poe_disabled: true,
                        port_id: 'me0',
                        port_mac: '5c4527a96580',
                        rx_bytes: 4563443626,
                        rx_pkts: 30360265,
                        site_id: 'c1698122-c14c-11e5-8e81-1258369c38a9',
                        speed: 1000,
                        tx_bytes: 11299516780,
                        tx_pkts: 14610886,
                        up: true,
                      },
                      {
                        full_duplex: true,
                        mac: '0c8126c6ff6c',
                        neighbor_mac: '5c5b350eb361',
                        neighbor_port_desc: 'ETH0',
                        neighbor_system_name: 'kevinsap',
                        org_id: 'c168ddee-c14c-11e5-8e81-1258369c38a9',
                        poe_mode: '802.3at',
                        poe_on: true,
                        port_id: 'ge-0/0/0',
                        port_mac: '0c8126c6ff6f',
                        power_draw: 5.4,
                        rx_bps: 1176,
                        rx_bytes: 2628451,
                        rx_pkts: 11829,
                        site_id: 'c1698122-c14c-11e5-8e81-1258369c38a9',
                        speed: 1000,
                        tx_bps: 14264,
                        tx_bytes: 96810192,
                        tx_pkts: 492176,
                        up: true,
                      },
                    ],
                    start: 1511967600,
                    total: 100,
                  },
                },
              },
              schema: resolver(
                z.object({
                  end: z.int(),
                  limit: z.int(),
                  results: z.array(StatsSwitchPortSchema),
                  start: z.int(),
                  total: z.int(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'searchSiteSwitchPorts',
      tags: ['Sites Devices Stats'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        full_duplex: z.stringbool().exactOptional(),
        mac: z.string().exactOptional(),
        neighbor_mac: z.string().exactOptional(),
        neighbor_port_desc: z.string().exactOptional(),
        neighbor_system_name: z.string().exactOptional(),
        poe_disabled: z.stringbool().exactOptional(),
        poe_mode: z.string().exactOptional(),
        poe_on: z.stringbool().exactOptional(),
        port_id: z.string().exactOptional(),
        port_mac: z.string().exactOptional(),
        power_draw: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        tx_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_bytes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tx_bps: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_bps: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tx_mcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tx_bcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_mcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rx_bcast_pkts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        speed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        stp_state: z
          .enum(['forwarding', 'blocking', 'learning', 'listening', 'disabled'])
          .exactOptional(),
        stp_role: z
          .enum(['designated', 'backup', 'alternate', 'root', 'root-prevented'])
          .exactOptional(),
        auth_state: z.enum(['init', 'authenticated', 'authenticating', 'held']).exactOptional(),
        up: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/switches/metrics',
    describeRoute({
      description: 'Get version compliance metrics for managed or monitored switches\n',
      operationId: 'getSiteAdoptedSwitchesComplianceMetrics',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Example 1': {
                  value: {
                    version_compliance: {
                      details: {
                        major_versions: [
                          {
                            major_count: 1,
                            major_version: '21.4R3.5',
                            model: 'EX2300-C-12P',
                            system_names: [],
                          },
                          {
                            major_count: 1,
                            major_version: '6.0.4-11',
                            model: 'SSR120',
                            system_names: [],
                          },
                        ],
                      },
                      score: 100,
                      total_switch_count: 2,
                    },
                  },
                },
              },
              schema: resolver(
                z.object({
                  version_compliance: z
                    .object({
                      details: z
                        .object({
                          major_versions: z
                            .array(
                              z.object({
                                major_count: z.int().exactOptional(),
                                major_version: z.string().exactOptional(),
                                model: z.string().exactOptional(),
                                system_names: z.array(z.object({})).exactOptional(),
                              }),
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                      score: z.int().exactOptional(),
                      total_switch_count: z.int().exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteAdoptedSwitchesComplianceMetrics',
      tags: ['Sites Devices Switches'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/wxrules',
    describeRoute({
      description: 'Get Wxlan Rule usage',
      operationId: 'getSiteWxRulesUsage',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      action: 'allow',
                      client_mac: ['3bbbf819bb6f', 'bd96cbc4910f'],
                      dst_allow_wxtags: [
                        'fff34466-eec0-3756-6765-381c728a6037',
                        'eee2c7b0-d1d0-5a30-f349-e35fa43dc3b3',
                      ],
                      dst_deny_wxtags: [
                        'aaa34466-eec0-3756-6765-381c728a6037',
                        'bbb2c7b0-d1d0-5a30-f349-e35fa43dc3b3',
                      ],
                      dst_wxtags: [
                        'd4134466-eec0-3756-6765-381c728a6037',
                        '1a42c7b0-d1d0-5a30-f349-e35fa43dc3b3',
                      ],
                      name: 'Guest',
                      order: 1,
                      src_wxtags: [
                        '8bfc2490-d726-3587-038d-cb2e71bd2330',
                        '3aa8e73f-9f46-d827-8d6a-567bb7e67fc9',
                      ],
                      usage: {
                        '00000000-0000-0000-0000-000000000000': { num_flows: 30 },
                        '1a42c7b0-d1d0-5a30-f349-e35fa43dc3b3': { num_flows: 60 },
                        'd4134466-eec0-3756-6765-381c728a6037': { num_flows: 60 },
                      },
                    },
                  ],
                },
              },
              schema: resolver(z.array(StatsWxruleSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteWxRulesUsage',
      tags: ['Sites Stats'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/zones',
    describeRoute({
      description: 'Get Zones Stats',
      operationId: 'getSiteZonesStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      assets_waits: { avg: 0, max: 0, min: 0, p95: 0 },
                      clients_waits: { avg: 1200, max: 3610, min: 600, p95: 2800 },
                      id: '8ac84899-32db-6327-334c-9b6d58544cfe',
                      map_id: '63eda950-c6da-11e4-a628-60f81dd250cc',
                      name: 'Board Room',
                      num_assets: 0,
                      num_clients: 80,
                      num_sdkclients: 10,
                      sdkclients_waits: { avg: 1200, max: 3610, min: 600, p95: 2800 },
                    },
                  ],
                },
              },
              schema: resolver(z.array(StatsZoneSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteZonesStats',
      tags: ['Sites Stats'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('query', z.object({ map_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/:zone_type/:zone_id',
    describeRoute({
      description: 'Get Detail Zone Stats',
      operationId: 'getSiteZoneStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    client_waits: { avg: 1200, max: 3610, min: 600, p95: 2800 },
                    clients: ['5684dae9ac8b'],
                    id: '8ac84899-32db-6327-334c-9b6d58544cfe',
                    map_id: '63eda950-c6da-11e4-a628-60f81dd250cc',
                    name: 'Board Room',
                    num_clients: 80,
                    num_sdkclients: 0,
                    sdkclients: ['7e2b463d-c91c-ff7d-f3c0-6eccc6949ff8'],
                  },
                },
              },
              schema: resolver(StatsZoneDetailsSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteZoneStats',
      tags: ['Sites Stats'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        zone_type: z.enum(['zones', 'rssizones']),
        zone_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/subscriptions',
    describeRoute({
      description: 'Subscribe to Site Alarms',
      operationId: 'SubscribeSite',
      responses: { '200': OKResponse },
      summary: 'SubscribeSite',
      tags: ['Sites Subscriptions'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/subscriptions',
    describeRoute({
      description: 'Unsubscribe to Site Alarms',
      operationId: 'UnsubscribeSite',
      responses: { '200': OKResponse },
      summary: 'UnsubscribeSite',
      tags: ['Sites Subscriptions'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/synthetic_test',
    describeRoute({
      description: 'Get Synthetic Testing Status',
      operationId: 'getSiteSyntheticTestStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  end_time: z.int().exactOptional(),
                  id: z.string().exactOptional(),
                  report_url: z.string().exactOptional(),
                  start_time: z.int().exactOptional(),
                  status: z.string().exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteSyntheticTestStatus',
      tags: ['Sites Synthetic Tests'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/synthetic_test',
    describeRoute({
      description: 'Trigger Synthetic Testing',
      operationId: 'triggerSiteSyntheticTest',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Example 1': {
                  value: { email: 'john@abc.com', id: '68b329da-9893-e340-99c7-d8ad5cb9c940' },
                },
              },
              schema: resolver(
                z.object({ email: z.string().exactOptional(), id: z.string().exactOptional() }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'triggerSiteSyntheticTest',
      tags: ['Sites Synthetic Tests'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', z.object({ email: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/uisettings',
    describeRoute({
      description: 'CURD site UI settings',
      operationId: 'getSiteCurdSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      created_time: 1508823803,
                      defaultScopeId: '67970e46-4e12-11e6-9188-0242ad112847',
                      defaultScopeType: 'site',
                      defaultTimeRange: {
                        end: 1508828400,
                        endDate: '10/23/2017',
                        interval: '1d',
                        name: 'This Week',
                        shortName: 'thisWeek',
                        start: 1508655600,
                        usePreset: true,
                      },
                      description: 'Description of the databoard',
                      for_site: true,
                      id: '3bdcc7e8-c04d-4512-b4fc-093da9057eb0',
                      isCustomDataboard: true,
                      isScopeLinked: true,
                      isTimeRangeLinked: true,
                      modified_time: 1508823803,
                      name: 'New Databoard',
                      org_id: '6f4bf402-45f9-2a56-6c8b-7f83d3bc98e9',
                      purpose: 'databoard',
                      site_id: '67970e46-4e12-11e6-9188-0242ad112847',
                      tiles: [
                        {
                          chartBand: '2.4 ghz',
                          chartColor: '#00B4AD',
                          chartDirection: 'tx + rx',
                          chartRankBy: '',
                          chartType: 'timeSeries',
                          colspan: 5,
                          column: 1,
                          hideEmptyRows: true,
                          id: '7a9ab38c-cfc3-483d-b51a-0aec571fadc0-j956nurl',
                          metric: { apiName: 'client-dhcp-latency' },
                          name: 'New Analysis',
                          row: 1,
                          rowspan: 2,
                          scopeId: 'e0c767834b4c',
                          scopeType: 'client',
                          timeRange: {
                            end: 1508823743,
                            endDate: '10/23/2017',
                            interval: '1d',
                            name: 'Past 7 Days',
                            shortName: '7d',
                            start: 1508223600,
                            usePreset: true,
                          },
                          trendType: 'line',
                          vizType: 'averageTimeSeriesChart',
                        },
                      ],
                    },
                  ],
                },
              },
              schema: resolver(z.array(CurdUiSettingsSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteCurdSettings',
      tags: ['Sites UI Settings'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/uisettings',
    describeRoute({
      description: 'CURD site UI settings',
      operationId: 'createSiteCurdSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    created_time: 1508823803,
                    defaultScopeId: '67970e46-4e12-11e6-9188-0242ad112847',
                    defaultScopeType: 'site',
                    defaultTimeRange: {
                      end: 1508828400,
                      endDate: '10/23/2017',
                      interval: '1d',
                      name: 'This Week',
                      shortName: 'thisWeek',
                      start: 1508655600,
                      usePreset: true,
                    },
                    description: 'Description of the databoard',
                    for_site: true,
                    id: '3bdcc7e8-c04d-4512-b4fc-093da9057eb0',
                    isCustomDataboard: true,
                    isScopeLinked: true,
                    isTimeRangeLinked: true,
                    modified_time: 1508823803,
                    name: 'New Databoard',
                    org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                    purpose: 'databoard',
                    site_id: '67970e46-4e12-11e6-9188-0242ad112847',
                    tiles: [
                      {
                        chartBand: '2.4 ghz',
                        chartColor: '#00B4AD',
                        chartDirection: 'tx + rx',
                        chartRankBy: '',
                        chartType: 'timeSeries',
                        colspan: 5,
                        column: 1,
                        hideEmptyRows: true,
                        id: '7a9ab38c-cfc3-483d-b51a-0aec571fadc0-j956nurl',
                        metric: { apiName: 'client-dhcp-latency' },
                        name: 'New Analysis',
                        row: 1,
                        rowspan: 2,
                        scopeId: 'e0c767834b4c',
                        scopeType: 'client',
                        timeRange: {
                          end: 1508823743,
                          endDate: '10/23/2017',
                          interval: '1d',
                          name: 'Past 7 Days',
                          shortName: '7d',
                          start: 1508223600,
                          usePreset: true,
                        },
                        trendType: 'line',
                        vizType: 'averageTimeSeriesChart',
                      },
                    ],
                  },
                },
              },
              schema: resolver(CurdUiSettingsSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'createSiteCurdSettings',
      tags: ['Sites UI Settings'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', CurdUiSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/uisettings/derived',
    describeRoute({
      description: 'Get both site UI settings(for_site=true) and org UI settings (for_site=false)',
      operationId: 'getSiteDerivedCurdSetting',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    created_time: 1508823803,
                    defaultScopeId: '67970e46-4e12-11e6-9188-0242ad112847',
                    defaultScopeType: 'site',
                    defaultTimeRange: {
                      end: 1508828400,
                      endDate: '10/23/2017',
                      interval: '1d',
                      name: 'This Week',
                      shortName: 'thisWeek',
                      start: 1508655600,
                      usePreset: true,
                    },
                    description: 'Description of the databoard',
                    for_site: true,
                    id: '3bdcc7e8-c04d-4512-b4fc-093da9057eb0',
                    isCustomDataboard: true,
                    isScopeLinked: true,
                    isTimeRangeLinked: true,
                    modified_time: 1508823803,
                    name: 'New Databoard',
                    org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                    purpose: 'databoard',
                    site_id: '67970e46-4e12-11e6-9188-0242ad112847',
                    tiles: [
                      {
                        chartBand: '2.4 ghz',
                        chartColor: '#00B4AD',
                        chartDirection: 'tx + rx',
                        chartRankBy: '',
                        chartType: 'timeSeries',
                        colspan: 5,
                        column: 1,
                        hideEmptyRows: true,
                        id: '7a9ab38c-cfc3-483d-b51a-0aec571fadc0-j956nurl',
                        metric: { apiName: 'client-dhcp-latency' },
                        name: 'New Analysis',
                        row: 1,
                        rowspan: 2,
                        scopeId: 'e0c767834b4c',
                        scopeType: 'client',
                        timeRange: {
                          end: 1508823743,
                          endDate: '10/23/2017',
                          interval: '1d',
                          name: 'Past 7 Days',
                          shortName: '7d',
                          start: 1508223600,
                          usePreset: true,
                        },
                        trendType: 'line',
                        vizType: 'averageTimeSeriesChart',
                      },
                    ],
                  },
                },
              },
              schema: resolver(CurdUiSettingsSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteDerivedCurdSetting',
      tags: ['Sites UI Settings'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/uisettings/:uisetting_id',
    describeRoute({
      description: 'CURD site UI settings',
      operationId: 'getSiteCurdSetting',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    created_time: 1508823803,
                    defaultScopeId: '67970e46-4e12-11e6-9188-0242ad112847',
                    defaultScopeType: 'site',
                    defaultTimeRange: {
                      end: 1508828400,
                      endDate: '10/23/2017',
                      interval: '1d',
                      name: 'This Week',
                      shortName: 'thisWeek',
                      start: 1508655600,
                      usePreset: true,
                    },
                    description: 'Description of the databoard',
                    for_site: true,
                    id: '3bdcc7e8-c04d-4512-b4fc-093da9057eb0',
                    isCustomDataboard: true,
                    isScopeLinked: true,
                    isTimeRangeLinked: true,
                    modified_time: 1508823803,
                    name: 'New Databoard',
                    org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                    purpose: 'databoard',
                    site_id: '67970e46-4e12-11e6-9188-0242ad112847',
                    tiles: [
                      {
                        chartBand: '2.4 ghz',
                        chartColor: '#00B4AD',
                        chartDirection: 'tx + rx',
                        chartRankBy: '',
                        chartType: 'timeSeries',
                        colspan: 5,
                        column: 1,
                        hideEmptyRows: true,
                        id: '7a9ab38c-cfc3-483d-b51a-0aec571fadc0-j956nurl',
                        metric: { apiName: 'client-dhcp-latency' },
                        name: 'New Analysis',
                        row: 1,
                        rowspan: 2,
                        scopeId: 'e0c767834b4c',
                        scopeType: 'client',
                        timeRange: {
                          end: 1508823743,
                          endDate: '10/23/2017',
                          interval: '1d',
                          name: 'Past 7 Days',
                          shortName: '7d',
                          start: 1508223600,
                          usePreset: true,
                        },
                        trendType: 'line',
                        vizType: 'averageTimeSeriesChart',
                      },
                    ],
                  },
                },
              },
              schema: resolver(CurdUiSettingsSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteCurdSetting',
      tags: ['Sites UI Settings'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        uisetting_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/uisettings/:uisetting_id',
    describeRoute({
      description: 'CURD site UI settings',
      operationId: 'updateSiteCurdSetting',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    created_time: 0,
                    defaultScopeId: 'string',
                    defaultScopeType: 'string',
                    defaultTimeRange: {
                      end: 0,
                      endDate: 'string',
                      interval: 'string',
                      name: 'string',
                      shortName: 'string',
                      start: 0,
                      usePreset: true,
                    },
                    description: 'string',
                    for_site: true,
                    id: '490f6eca-6276-4993-bfeb-b3cbbbba6f08',
                    isCustomDataboard: true,
                    isScopeLinked: true,
                    isTimeRangeLinked: true,
                    modified_time: 0,
                    name: 'string',
                    org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
                    purpose: 'string',
                    site_id: '72771e6a-6f5e-4de4-a5b9-1266c4197811',
                    tiles: [
                      {
                        chartBand: 'string',
                        chartColor: 'string',
                        chartDirection: 'string',
                        chartRankBy: 'string',
                        chartType: 'string',
                        colspan: 0,
                        column: 0,
                        hideEmptyRows: true,
                        id: 'string',
                        metric: { apiName: 'string' },
                        name: 'string',
                        row: 0,
                        rowspan: 0,
                        scopeId: 'string',
                        scopeType: 'string',
                        timeRange: {
                          end: 0,
                          endDate: 'string',
                          interval: 'string',
                          name: 'string',
                          shortName: 'string',
                          start: 0,
                          usePreset: true,
                        },
                        trendType: 'string',
                        vizType: 'string',
                      },
                    ],
                  },
                },
              },
              schema: resolver(CurdUiSettingsSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'updateSiteCurdSetting',
      tags: ['Sites UI Settings'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        uisetting_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', CurdUiSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/uisettings/:uisetting_id',
    describeRoute({
      description: 'CURD site UI settings',
      operationId: 'deleteSiteCurdSetting',
      responses: { '200': OKResponse },
      summary: 'deleteSiteCurdSetting',
      tags: ['Sites UI Settings'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        uisetting_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/vbeacons',
    describeRoute({
      description: 'Get Site Virtual Beacons',
      operationId: 'getSiteVBeacons',
      responses: { '200': VBeaconsArrayResponse },
      summary: 'getSiteVBeacons',
      tags: ['Sites vBeacons'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/vbeacons',
    describeRoute({
      description: 'Create Virtual Beacon',
      operationId: 'createSiteVBeacon',
      responses: { '200': VBeaconResponse },
      summary: 'createSiteVBeacon',
      tags: ['Sites vBeacons'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', VbeaconSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/vbeacons/:vbeacon_id',
    describeRoute({
      description: 'Get Site Virtual Beacon Details',
      operationId: 'getSiteVBeacon',
      responses: { '200': VBeaconResponse },
      summary: 'getSiteVBeacon',
      tags: ['Sites vBeacons'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        vbeacon_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/vbeacons/:vbeacon_id',
    describeRoute({
      description: 'Update Site Virtual Beacon',
      operationId: 'updateSiteVBeacon',
      responses: { '200': VBeaconResponse },
      summary: 'updateSiteVBeacon',
      tags: ['Sites vBeacons'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        vbeacon_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', VbeaconSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/vbeacons/:vbeacon_id',
    describeRoute({
      description: 'Delete Site Virtual Beacon',
      operationId: 'deleteSiteVBeacon',
      responses: { '200': OKResponse },
      summary: 'deleteSiteVBeacon',
      tags: ['Sites vBeacons'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        vbeacon_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/webhooks',
    describeRoute({
      description: 'Get Site Webhooks',
      operationId: 'getSiteWebhooks',
      responses: { '200': WebhooksArrayResponse },
      summary: 'getSiteWebhooks',
      tags: ['Sites Webhooks'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/webhooks',
    describeRoute({
      description:
        'Webhook defines a webhook, modeled after [github’s model](https://developer.github.com/webhooks/).\n\nThere is two types of webhooks:\n* webhooks ([examples](https://www.postman.com/juniper-mist/workspace/mist-systems-s-public-workspace/folder/224925-be01e694-7253-4195-8563-78e2a745e114))\n* raw data webhooks ([examples](https://www.postman.com/juniper-mist/workspace/mist-systems-s-public-workspace/folder/224925-e2d5d5f8-4bdb-4efc-93e4-90f4b33d0b2b))\n\n##### Webhooks\nWebhooks can be configured at the org level (subset of topics only) and at the site level. It is possible to have multiple topics in the same webhook configuration and/or to have multiple webhooks configured at the same time.\n\n##### Client Raw Data Webhooks\nRaw data webhooks are a special subset of webhooks that provide insight into raw data packets emitted by a client, identified by their advertising MAC address (assets, discovered ble, connected wifi, unconnected wifi). The data that client raw data webhooks encompasses are reporting AP information, RSSI Data, and any special packets/telemetry packets that the client may emit. Note that client raw webhooks are the raw data coming from the client and do not contain the X,Y location data of the client. In order to get the location data for a client please see our location webhooks. Clients can be identified uniquely across these client raw data topics and location webhook topic using MAC address as the Unique identifier (client identifier).\n\n###### Client Raw Data Webhooks Topics\nTopics that correspond to client raw data for different client types. \n* `asset-raw-rssi` - Raw data from packets emitted by named and filtered assets \n* `discovered-raw-rssi` - Raw data from packets emitted by passive BLE devices \n* `wifi-conn-raw` - Raw data from packets emitted by connected devices \n* `wifi-unconn-raw` - Raw data from packets emitted by unconnected devices (passive)\n\n###### Rules for configuring client raw data webhooks\n1. Only one instance of a webhook object containing a client raw data webhook topic is allowed. (a site level entry will override an org level entry for the client raw data webhook topic in question)\n2. Only one client raw data webhook topic is allowed per `http-post` message to webhooks api\n',
      operationId: 'createSiteWebhook',
      responses: {
        '200': WebhookResponse,
        '400': {
          content: {
            'application/json': {
              examples: {
                'RawDataWebhook already created': {
                  value: {
                    detail: 'Webhook already configured for special location topic',
                    webhook_id: 'f1ff49e8-9f77-420a-9854-c7de46d7cf80',
                  },
                },
                'RawDataWebhook multiple topics': {
                  value: { detail: 'Only one location topic can be configured per URL' },
                },
              },
              schema: resolver(
                z.object({
                  detail: z.string().exactOptional(),
                  webhook_id: z.string().exactOptional(),
                }),
              ),
            },
          },
          description: 'Bad request',
        },
      },
      summary: 'createSiteWebhook',
      tags: ['Sites Webhooks'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/webhooks/:webhook_id',
    describeRoute({
      description: 'Get Site Webhook Details',
      operationId: 'getSiteWebhook',
      responses: { '200': WebhookResponse },
      summary: 'getSiteWebhook',
      tags: ['Sites Webhooks'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        webhook_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/webhooks/:webhook_id',
    describeRoute({
      description: 'Update Site Webhook',
      operationId: 'updateSiteWebhook',
      responses: { '200': WebhookResponse },
      summary: 'updateSiteWebhook',
      tags: ['Sites Webhooks'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        webhook_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/webhooks/:webhook_id',
    describeRoute({
      description: 'Delete Site Webhook',
      operationId: 'deleteSiteWebhook',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: 'OK',
        },
      },
      summary: 'deleteSiteWebhook',
      tags: ['Sites Webhooks'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        webhook_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/webhooks/:webhook_id/ping',
    describeRoute({
      description: 'send a Ping event to the webhook',
      operationId: 'pingSiteWebhook',
      responses: { '200': OKResponse },
      summary: 'pingSiteWebhook',
      tags: ['Sites Webhooks'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        webhook_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wired_clients/count',
    describeRoute({
      description: 'Count by Distinct Attributes of Clients',
      operationId: 'countSiteClientsWired',
      responses: { '200': CountResponse },
      summary: 'countSiteClientsWired',
      tags: ['Sites Wired Clients'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        distinct: z.enum(['port_id', 'vlan', 'mac']).default('mac').exactOptional(),
        mac: z.string().exactOptional(),
        device_mac: z.string().exactOptional(),
        port_id: z.string().exactOptional(),
        vlan: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wired_clients/search',
    describeRoute({
      description: 'Search Wired Clients',
      operationId: 'searchSiteClientsWired',
      responses: { '200': WiredClientsSearchResponse },
      summary: 'searchSiteClientsWired',
      tags: ['Sites Wired Clients'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator(
      'query',
      z.object({
        device_mac: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        port_id: z.string().exactOptional(),
        vlan: z.string().exactOptional(),
        'ip address': z
          .ipv4()
          .meta({ examples: ['192.168.1.1'] })
          .exactOptional(),
        manufacture: z.string().exactOptional(),
        text: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wlans',
    describeRoute({
      description: 'Get Site WLANs',
      operationId: 'getSiteWlans',
      responses: { '200': WlansArrayResponse },
      summary: 'getSiteWlans',
      tags: ['Sites Wlans'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wlans',
    describeRoute({
      description: 'Create Site WLAN',
      operationId: 'createSiteWlan',
      responses: { '200': WlanResponse },
      summary: 'createSiteWlan',
      tags: ['Sites Wlans'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', WlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wlans/derived',
    describeRoute({
      description: 'Get Wlans Derived',
      operationId: 'getSiteWlanDerived',
      responses: { '200': WlansArrayResponse },
      summary: 'getSiteWlanDerived',
      tags: ['Sites Wlans'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('query', z.object({ resolve: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wlans/:wlan_id',
    describeRoute({
      description: 'Get Site WLAN',
      operationId: 'getSiteWlan',
      responses: { '200': WlanResponse },
      summary: 'getSiteWlan',
      tags: ['Sites Wlans'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/wlans/:wlan_id',
    describeRoute({
      description: 'Update Site WLAN',
      operationId: 'updateSiteWlan',
      responses: { '200': WlanResponse },
      summary: 'updateSiteWlan',
      tags: ['Sites Wlans'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', WlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/wlans/:wlan_id',
    describeRoute({
      description: 'Delete Site WLAN',
      operationId: 'deleteSiteWlan',
      responses: { '200': OKResponse },
      summary: 'deleteSiteWlan',
      tags: ['Sites Wlans'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wlans/:wlan_id/portal_image',
    describeRoute({
      description: 'Wlan Portal Image Upload',
      operationId: 'uploadSiteWlanPortalImage',
      responses: { '200': OKResponse },
      summary: 'uploadSiteWlanPortalImage',
      tags: ['Sites Wlans'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('form', ImageUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/wlans/:wlan_id/portal_template',
    describeRoute({
      description: 'Update a Portal Template',
      operationId: 'updateSiteWlanPortalTemplate',
      responses: { '200': PortaltemplateResponse },
      summary: 'updateSiteWlanPortalTemplate',
      tags: ['Sites Wlans'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', WlanPortalTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxrules',
    describeRoute({
      description: 'Get Site WxLan Rules',
      operationId: 'getSiteWxRules',
      responses: { '200': WxruleArrayResponse },
      summary: 'getSiteWxRules',
      tags: ['Sites WxRules'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wxrules',
    describeRoute({
      description: 'Create Site WxLan Rule',
      operationId: 'createSiteWxRule',
      responses: { '200': WxruleResponse },
      summary: 'createSiteWxRule',
      tags: ['Sites WxRules'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', WxlanRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxrules/derived',
    describeRoute({
      description: 'Get Site WxLan Rule Derived',
      operationId: 'getSiteWxRulesDerived',
      responses: { '200': WxruleArrayResponse },
      summary: 'getSiteWxRulesDerived',
      tags: ['Sites WxRules'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxrules/:wxrules_id',
    describeRoute({
      description: 'Get Site WxLan Rule Details',
      operationId: 'getSiteWxRule',
      responses: { '200': WxruleResponse },
      summary: 'getSiteWxRule',
      tags: ['Sites WxRules'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxrules_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/wxrules/:wxrules_id',
    describeRoute({
      description: 'Update Site WxLan Rule',
      operationId: 'updateSiteWxRule',
      responses: { '200': WxruleResponse },
      summary: 'updateSiteWxRule',
      tags: ['Sites WxRules'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxrules_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', WxlanRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/wxrules/:wxrules_id',
    describeRoute({
      description: 'Delete Site WxLan Rule',
      operationId: 'deleteSiteWxRule',
      responses: { '200': OKResponse },
      summary: 'deleteSiteWxRule',
      tags: ['Sites WxRules'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxrules_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtags',
    describeRoute({
      description: 'Get Site WxTags',
      operationId: 'getSiteWxTags',
      responses: { '200': WxtagArrayResponse },
      summary: 'getSiteWxTags',
      tags: ['Sites WxTags'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wxtags',
    describeRoute({
      description: 'Create Site WxTag',
      operationId: 'createSiteWxTag',
      responses: { '200': WxtagResponse },
      summary: 'createSiteWxTag',
      tags: ['Sites WxTags'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', WxlanTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtags/apps',
    describeRoute({
      description: 'Get Application List',
      operationId: 'getSiteApplicationList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [{ group: 'Emails', key: 'gmail', name: 'Gmail - web/app' }],
                },
              },
              schema: resolver(
                z
                  .array(z.object({ group: z.string(), key: z.string(), name: z.string() }))
                  .min(1)
                  .refine((val) => new Set(val).size === val.length),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteApplicationList',
      tags: ['Sites WxTags'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtags/:wxtag_id',
    describeRoute({
      description: 'Get Site WxTag Details',
      operationId: 'getSiteWxTag',
      responses: { '200': WxtagResponse },
      summary: 'getSiteWxTag',
      tags: ['Sites WxTags'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/wxtags/:wxtag_id',
    describeRoute({
      description: 'Update Site WxTag',
      operationId: 'updateSiteWxTag',
      responses: { '200': WxtagResponse },
      summary: 'updateSiteWxTag',
      tags: ['Sites WxTags'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', WxlanTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/wxtags/:wxtag_id',
    describeRoute({
      description: 'Delete Site WxTag',
      operationId: 'deleteSiteWxTag',
      responses: { '200': OKResponse },
      summary: 'deleteSiteWxTag',
      tags: ['Sites WxTags'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtags/:wxtag_id/clients',
    describeRoute({
      description: 'Get Current Matching Clients of a WXLAN Tag',
      operationId: 'getSiteCurrentMatchingClientsOfAWxTag',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: [{ mac: '5684dae9ac8b', since: 1428939600 }] } },
              schema: resolver(
                z
                  .array(z.object({ mac: z.string(), since: z.number() }))
                  .refine((val) => new Set(val).size === val.length),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'getSiteCurrentMatchingClientsOfAWxTag',
      tags: ['Sites WxTags'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtunnels',
    describeRoute({
      description: 'Get Site WxLan Tunnels',
      operationId: 'getSiteWxTunnels',
      responses: { '200': WxtunnelArrayResponse },
      summary: 'getSiteWxTunnels',
      tags: ['Sites WxTunnels'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wxtunnels',
    describeRoute({
      description: 'Create Site WxLan Tunnel',
      operationId: 'createSiteWxTunnel',
      responses: { '200': WxtunnelResponse },
      summary: 'createSiteWxTunnel',
      tags: ['Sites WxTunnels'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', WxlanTunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtunnels/:wxtunnel_id',
    describeRoute({
      description: 'Get Site WxLan tunnel Details',
      operationId: 'getSiteWxTunnel',
      responses: { '200': WxtunnelResponse },
      summary: 'getSiteWxTunnel',
      tags: ['Sites WxTunnels'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtunnel_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/wxtunnels/:wxtunnel_id',
    describeRoute({
      description: 'Update Site WxLan Tunnel',
      operationId: 'updateSiteWxTunnel',
      responses: { '200': WxtunnelResponse },
      summary: 'updateSiteWxTunnel',
      tags: ['Sites WxTunnels'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtunnel_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', WxlanTunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/wxtunnels/:wxtunnel_id',
    describeRoute({
      description: 'Delete Site WxLan Tunnel',
      operationId: 'deleteSiteWxTunnel',
      responses: { '200': OKResponse },
      summary: 'deleteSiteWxTunnel',
      tags: ['Sites WxTunnels'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtunnel_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/zones',
    describeRoute({
      description: 'Get Site Zones',
      operationId: 'getSiteZones',
      responses: { '200': ZonesArrayResponse },
      summary: 'getSiteZones',
      tags: ['Sites Zones'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/zones',
    describeRoute({
      description: 'Create Site Zone ',
      operationId: 'createSiteZone',
      responses: { '200': ZoneResponse },
      summary: 'createSiteZone',
      tags: ['Sites Zones'],
    }),
    validator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    validator('json', ZoneSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/zones/:zone_id',
    describeRoute({
      description: 'Get Site Zone Details',
      operationId: 'getSiteZone',
      responses: { '200': ZoneResponse },
      summary: 'getSiteZone',
      tags: ['Sites Zones'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        zone_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/zones/:zone_id',
    describeRoute({
      description: 'Update Site Zone',
      operationId: 'updateSiteZone',
      responses: { '200': ZoneResponse },
      summary: 'updateSiteZone',
      tags: ['Sites Zones'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        zone_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    validator('json', ZoneSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/zones/:zone_id',
    describeRoute({
      description: 'Delete Site Zone',
      operationId: 'deleteSiteZone',
      responses: { '200': OKResponse },
      summary: 'deleteSiteZone',
      tags: ['Sites Zones'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        zone_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/:zone_type/count',
    describeRoute({
      description: 'Count Site Zone Sessions',
      operationId: 'countSiteZoneSessions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    end: 1531862583,
                    results: [
                      { count: 18, scope_id: 'f0c38357-9370-4506-84f9-0f94a63faddd' },
                      { count: 7, scope_id: 'a002eb82-6d08-4556-b8c5-2f2547a7c7f8' },
                      { count: 5, scope_id: '85fbba9e-4e12-11e6-9188-0242ac110007' },
                    ],
                    start: 1531776183,
                    total: 3,
                  },
                },
              },
              schema: resolver(
                z.object({
                  end: z.int(),
                  results: z
                    .array(z.object({ count: z.int(), scope_id: z.uuid() }))
                    .refine((val) => new Set(val).size === val.length),
                  start: z.int(),
                  total: z.int(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'countSiteZoneSessions',
      tags: ['Sites Zones'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        zone_type: z.enum(['zones', 'rssizones']),
      }),
    ),
    validator(
      'query',
      z.object({
        distinct: z
          .enum(['user_type', 'user', 'scope_id', 'scope'])
          .default('scope_id')
          .exactOptional(),
        user_type: z.enum(['client', 'sdkclient', 'asset']).default('client').exactOptional(),
        user: z.string().exactOptional(),
        scope_id: z.string().exactOptional(),
        scope: z.enum(['site', 'map', 'zone', 'rssizone']).default('site').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/:zone_type/visits/search',
    describeRoute({
      description: 'Search Zone Sessions',
      operationId: 'searchSiteZoneSessions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    end: 1541705289.769911,
                    limit: 2,
                    next: '/api/v1/sites/67970e46-4e12-11e6-9188-0242ac110007/zones/visits/search?limit=2&end=1541705247.000&scope_id=85fbba9e-4e12-11e6-9188-0242ac110007&user_type=asset&start=1541618889.77',
                    results: [
                      {
                        enter: 1541705254,
                        scope: 'map',
                        timestamp: 1541705254,
                        user: 'c4b301c81166',
                      },
                      {
                        enter: 1541705247,
                        scope: 'map',
                        timestamp: 1541705247,
                        user: 'c57bbb6a1277',
                      },
                    ],
                    start: 1541618889.769886,
                    total: 5892,
                  },
                },
              },
              schema: resolver(
                z.object({
                  end: z.number(),
                  limit: z.int(),
                  next: z.string(),
                  results: z
                    .array(
                      z.object({
                        enter: z.int(),
                        scope: z.string(),
                        timestamp: z.number(),
                        user: z.string(),
                      }),
                    )
                    .min(1)
                    .refine((val) => new Set(val).size === val.length),
                  start: z.number(),
                  total: z.int(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'searchSiteZoneSessions',
      tags: ['Sites Zones'],
    }),
    validator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        zone_type: z.enum(['zones', 'rssizones']),
      }),
    ),
    validator(
      'query',
      z.object({
        user_type: z.enum(['client', 'sdkclient', 'asset']).default('client').exactOptional(),
        user: z.string().exactOptional(),
        scope_id: z.string().exactOptional(),
        scope: z.enum(['site', 'map', 'zone', 'rssizone']).default('site').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/utils/test_telstra',
    describeRoute({
      description:
        'Allows validation of Telstra sms gateway credentials.\n\nIn case of success, a text message confirming successful setup should be received. In case of error, telstra error message are returned.',
      operationId: 'testSiteWlanTelstraSetup',
      responses: { '200': OKResponse },
      summary: 'testSiteWlanTelstraSetup',
      tags: ['Sites Wlans'],
    }),
    validator(
      'json',
      z.object({
        telstra_client_id: z.string().meta({ description: 'Telstra client id' }),
        telstra_client_secret: z.string().meta({ description: 'Telstra client secret' }),
        to: z
          .string()
          .meta({ description: 'Phone number of the recipient of SMS with country code' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/utils/test_twilio',
    describeRoute({
      description:
        'Allows validation of twilio setup\nIn case of success, a text message confirming successful setup should be received. In case of error, twilio error code and message are returned.',
      operationId: 'testSiteWlanTwilioSetup',
      responses: { '200': OKResponse },
      summary: 'testSiteWlanTwilioSetup',
      tags: ['Sites Wlans'],
    }),
    validator(
      'json',
      z.object({
        from: z
          .string()
          .meta({ description: 'One of the numbers you have in your Twilio account' }),
        to: z.string().meta({ description: 'Phone number of the recipient of SMS' }),
        twilio_auth_token: z
          .string()
          .meta({ description: 'Auth Token associated with twilio account' }),
        twilio_sid: z.string().meta({ description: 'Twilio Account SID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
