import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
} from '../components'

export const apiHandler = new Hono()
  .get('/api/v1/const/alarm_defs', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/const/ap_channels',
    sValidator(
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
  .get('/api/v1/const/ap_led_status', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/const/applications', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/const/call_events', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/const/client_events', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/const/countries', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/const/default_gateway_config',
    sValidator(
      'query',
      z.object({ model: z.string().exactOptional(), ha: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/const/device_events', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/const/device_models', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/const/insight_metrics', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/const/languages', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/const/mxedge_events', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/const/mxedge_models', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/const/system_events', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/const/traffic_types', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/installer/orgs/:org_id/alarmtemplates',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/deviceprofiles',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/devices',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/devices',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', ModelArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac',
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    sValidator('json', InstallerDevicesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac/unlocate',
    sValidator(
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
    sValidator(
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
    sValidator('form', ImageUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac/:image_name',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/secpolicies',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/sitegroups',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/sites',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/installer/orgs/:org_id/sites/:site_name',
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: z.string(),
      }),
    ),
    sValidator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: z.string(),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', MapSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps/:map_id',
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: z.string(),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', MapSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps/:map_id',
    sValidator(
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
    sValidator('param', z.object({ site_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invite/verify/:token',
    sValidator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/login',
    sValidator(
      'json',
      z.object({ email: z.string(), password: z.string(), two_factor: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/login/lookup', sValidator('json', ModelObjectEmailSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/login/oauth/:provider',
    sValidator('param', z.object({ provider: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ provider: z.string() })),
    sValidator('json', z.object({ code: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/login/oauth/:provider',
    sValidator('param', z.object({ provider: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/login/two_factor',
    sValidator('json', z.object({ two_factor: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/mobile/verify/:secret',
    sValidator('param', z.object({ secret: z.string() })),
    sValidator('json', ModelObjectDeviceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/msps', sValidator('json', MspSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/msps/:msp_id',
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id',
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', MspSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id',
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/admins',
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/admins/:admin_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/admins/:admin_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
      'json',
      z
        .object({ code: z.string().min(1).meta({ description: 'activation code' }) })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/insights/:metric',
    sValidator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        metric: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/invites/:invite_id',
    sValidator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        invite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/invites/:invite_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/licenses',
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', z.object({ logo_url: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/logo',
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/logs',
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/orggroups',
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', OrggroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/orggroups/:orggroup_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        orggroup_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', OrggroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/orggroups/:orggroup_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/orgs',
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', OrgSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/orgs/search',
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/ssoroles',
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', SsoroleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/ssoroles/:ssorole_id',
    sValidator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ssorole_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', SsoroleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/ssoroles/:ssorole_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/ssos',
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', SsoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/ssos/:sso_id',
    sValidator(
      'param',
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', SsoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/ssos/:sso_id',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/stats/orgs',
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        distinct: z.enum(['status', 'type', 'org_id']).default('status').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/orgs', sValidator('json', OrgSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/orgs/:org_id',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', OrgSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/128routers/register_cmd',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/admins',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/admins/:admin_id',
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/admins/:admin_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/alarms/count',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/:alarm_id/ack',
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarm_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/alarmtemplates',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarmtemplates',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', AlarmtemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarmtemplates/suppress',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarmtemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', AlarmtemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/alarmtemplates/:alarmtemplate_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/apitokens',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        apitoken_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', ApitokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/apitokens/:apitoken_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/aptemplates',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', AptemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/aptemplates/:aptemplate_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        aptemplate_id: z.uuid(),
      }),
    ),
    sValidator('json', AptemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/aptemplates/:aptemplate_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/assetfilters',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', AssetFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/assetfilters/:assetfilter_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        assetfilter_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', AssetFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/assetfilters/:assetfilter_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/assets',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/assets/import',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
      'json',
      z
        .array(z.object({ mac: z.string().min(1), name: z.string().min(1) }))
        .min(1)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: '' }),
    ),
    sValidator(
      'form',
      z.object({ file: z.file().meta({ description: 'CSV file' }).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/assets/:asset_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        asset_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/assets/:asset_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('query', z.object({ distinct: z.enum(['type', 'app']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/call/events/search',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/cert/regenerate',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/claim',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/crl',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/crl/truncate',
    sValidator('param', z.object({ org_id: z.string() })),
    sValidator('json', z.object({ days: z.int().default(30).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/deviceprofiles',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', DeviceprofileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        deviceprofile_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', DeviceprofileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        deviceprofile_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id/unassign',
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        deviceprofile_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/count',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/search',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/devices/upgrade',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', DeviceUpgradeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/upgrade/:upgrade_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/evpn_topologies',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', JunosEvpnTopologySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/evpn_topologies/:evpn_topology_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        evpn_topology_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', JunosEvpnTopologySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/evpn_topologies/:evpn_topology_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/gatewaytemplates',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', GatewaytemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/gatewaytemplates/:gatewaytemplate_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        gatewaytemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', GatewaytemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/gatewaytemplates/:gatewaytemplate_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/guests/count',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        guest_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    sValidator('json', GuestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/guests/:guest_mac',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        metric: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/inventory/replace',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/invites/:invite_id',
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        invite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/invites/:invite_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/jsi/devices/:device_mac/shell',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    sValidator('json', z.object({ version: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/jsi/inventory',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/licenses',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/licenses',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/logs',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxclusters',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', MxclusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxclusters/:mxcluster_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxcluster_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', MxclusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/mxclusters/:mxcluster_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', MxedgeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/assign',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', z.object({ mxedge_ids: z.array(z.string()), site_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/claim',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', z.object({ code: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/unassign',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', z.object({ mxedge_ids: z.array(z.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges/upgrade',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/upgrade',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
      'query',
      z.object({ channel: z.enum(['stable', 'beta', 'alpha']).default('stable').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', MxedgeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxtunnels',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', MxtunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxtunnels/:mxtunnel_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxtunnel_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', MxtunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/mxtunnels/:mxtunnel_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/nacrules',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', NacRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/nacrules/:nacrule_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        nacrule_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', NacRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/nacrules/:nacrule_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/nactags',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', NacTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/nactags/:nactag_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        nactag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', NacTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/nactags/:nactag_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/networks',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', NetworkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/networks/:network_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        network_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', NetworkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/networks/:network_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/networktemplates',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', NetworktemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/networktemplates/:networktemplate_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        networktemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', NetworktemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/networktemplates/:networktemplate_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('query', z.object({ site_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/otherdevices',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({ device_mac: z.string().exactOptional(), site_id: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/otherdevices/:device_mac',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/pskportals',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/pskportals',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', PskPortalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/pskportals/:pskportal_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        pskportal_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', PskPortalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/pskportals/:pskportal_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', z.array(PskSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/psks',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('query', z.object({ upsert: z.stringbool().exactOptional() })),
    sValidator('json', PskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/psks/import',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
      'json',
      z
        .array(PskSchema)
        .min(1)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: '' }),
    ),
    sValidator('form', z.object({ file: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/psks/:psk_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        psk_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', PskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/psks/:psk_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        psk_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/rftemplates',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/rftemplates',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', RftemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/rftemplates/:rftemplate_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rftemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', RftemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/rftemplates/:rftemplate_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkclient_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdkinvites',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sdkinvites',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', SdkinviteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkinvite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', SdkinviteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkinvite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', ModelObjectEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id/qrcode',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkinvite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', z.object({ number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdktemplates',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sdktemplates',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', SdktemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdktemplates/:sdktemplate_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdktemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', SdktemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/sdktemplates/:sdktemplate_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/secpolicies',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', SecpolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/secpolicies/:secpolicy_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        secpolicy_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', SecpolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/secpolicies/:secpolicy_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/servicepolicies',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', ServicePolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/servicepolicies/:servicepolicy_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        servicepolicy_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', ServicePolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/servicepolicies/:servicepolicy_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/services',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', ServiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/services/:service_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        service_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', ServiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/services/:service_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/setting',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', OrgSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/blacklist',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/blacklist',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/cradlepoint/setup',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/juniper/link_accounts',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
      'json',
      z.object({ password: z.string().exactOptional(), username: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/juniper/linked_account',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', z.object({ bucket: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/pcap_bucket/verify',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', z.object({ bucket: z.string(), verify_token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/zscaler/setup',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        app_name: z.string(),
      }),
    ),
    sValidator('query', z.object({ forward: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/:app_name/link',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        app_name: z.string(),
      }),
    ),
    sValidator('query', z.object({ forward: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/:app_name/link_accounts',
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        app_name: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        account_id: z.string().meta({ description: 'Linked app(zoom/teams) account id' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sitegroups',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sitegroups',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', SitegroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sitegroups/:sitegroup_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sitegroup_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', z.object({ id: z.uuid(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/sitegroups/:sitegroup_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sites/count',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: z.string(),
      }),
    ),
    sValidator('form', z.object({ csl: z.file().exactOptional(), file: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sitetemplates',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sitetemplates',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', SitetemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sitetemplates/:sitetemplate_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sitetemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', SitetemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/sitetemplates/:sitetemplate_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/ssoroles',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', SsoroleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssoroles/:ssorole_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ssorole_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', SsoroleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/ssoroles/:ssorole_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/ssos',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', SsoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssos/:sso_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', SsoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/ssos/:sso_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/ssr/upgrade',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        upgrade_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssr/versions',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('query', z.object({ channel: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/bgp_peers/search',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/devices',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/subscriptions',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/templates',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/templates',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', TemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/templates/:template_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        template_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', TemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/templates/:template_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        template_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/tickets',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', TicketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/tickets/count',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
      'query',
      z.object({ distinct: z.enum(['status', 'type']).default('status').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/tickets/:ticket_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ticket_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', TicketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/tickets/:ticket_id/comments',
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ticket_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ comment: z.string().exactOptional() })
        .meta({ examples: [{ comment: 'this is urgent' }] }),
    ),
    sValidator(
      'form',
      z.object({ comment: z.string().exactOptional(), file: z.file().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/troubleshoot',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/vpns',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', VpnSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/vpns/:vpn_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        vpn_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', VpnSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/vpns/:vpn_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/webhooks',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/webhooks/:webhook_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        webhook_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/webhooks/:webhook_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wlans',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', WlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wlans/derived',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('query', z.object({ resolve: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wlans/:wlan_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', WlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wlans/:wlan_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('form', ImageUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wlans/:wlan_id/portal_image',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', WlanPortalTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxrules',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wxrules',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', WxlanRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxrules/derived',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxrules/:wxrules_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxrules_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', WxlanRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wxrules/:wxrules_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wxtags',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', WxlanTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtags/apps',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtags/:wxtag_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', WxlanTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wxtags/:wxtag_id',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wxtunnels',
    sValidator(
      'param',
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', WxlanTunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtunnels/:wxtunnel_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtunnel_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', WxlanTunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wxtunnels/:wxtunnel_id',
    sValidator(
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
    sValidator('json', z.object({ email: z.string(), recaptcha: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recover/verify/:token',
    sValidator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/register',
    sValidator(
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
    sValidator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/self', (c) => { throw new Error('Not implemented') })
  .put('/api/v1/self', sValidator('json', AdminSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/self', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/self/apitokens', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/self/apitokens',
    sValidator('json', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/self/apitokens/:apitoken_id',
    sValidator('param', z.object({ apitoken_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/self/logs',
    sValidator(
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
    sValidator('param', z.object({ provider: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ provider: z.string() })),
    sValidator('json', z.object({ code: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/self/subscriptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/self/two_factor/token',
    sValidator('query', z.object({ by: z.literal('qrcode').default('qrcode').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/self/two_factor/verify',
    sValidator('json', z.object({ two_factor: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/self/update', sValidator('json', ModelObjectEmailSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/self/update/verify/:token',
    sValidator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/ack',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/alarms/count',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/:alarm_id/ack',
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarm_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/:alarm_id/unack',
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarm_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/anomaly/client/:client_mac/:metric',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/assetfilters',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/assetfilters',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', AssetFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/assetfilters/:assetfilter_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        assetfilter_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', AssetFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/assetfilters/:assetfilter_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/assets',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/assets/import',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
      'query',
      z.object({ upsert: z.enum(['True', 'False']).default('False').exactOptional() }),
    ),
    sValidator(
      'json',
      z
        .array(z.object({ mac: z.string().min(1), name: z.string().min(1) }))
        .min(1)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: '' }),
    ),
    sValidator(
      'form',
      z.object({ file: z.file().meta({ description: 'CSV file' }).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/assets/:asset_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        asset_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/assets/:asset_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/beacons',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', BeaconSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/beacons/:beacon_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        beacon_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', BeaconSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/beacons/:beacon_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('query', z.object({ distinct: z.enum(['type', 'app']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/call/events/search',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        client_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('query', z.object({ country_code: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/config_history/count',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/import',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', z.array(DeviceApSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/last_config/count',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/reset_radio_config',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', DeviceUpgradeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/upgrade/:upgrade_id',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
      'query',
      z.object({ type: z.enum(['ap', 'switch', 'gateway']).default('ap').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/zerioze',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
      'json',
      z.object({ password: z.string().meta({ description: 'FIPS zeroize password' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/:device_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
      'json',
      z
        .xor([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema])
        .meta({ examples: [{ name: 'conference room' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({ port: z.string().meta({ description: 'the port to run the cable test' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/check_radius_server',
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/clear_bgp',
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({ sort: z.enum(['true', 'false']).default('false').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id/ha',
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('form', ImageUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id/image:image_number',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', JunosPortConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id/local_port_config',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', z.object({ version: z.string().default('stable') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/:device_id/vc',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', DeviceSwitchVcSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/vc',
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', DeviceSwitchVcSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id/vc',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/evpn_topologies',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', JunosEvpnTopologySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/evpn_topologies/:evpn_topology_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        evpn_topology_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', JunosEvpnTopologySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/evpn_topologies/:evpn_topology_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('query', z.object({ wlan_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/guests/count',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        guest_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    sValidator('json', GuestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/guests/:guest_mac',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        metric: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/location/coverage',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('query', z.object({ map_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/location/ml/defaults',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/location/ml/device/:device_id',
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', ModelMlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/location/ml/device/:device_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', ModelMlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/location/ml/map/:map_id',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', MapSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/import',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', MapSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/maps/:map_id',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('form', ImageUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/maps/:map_id/image',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', z.object({ device_ids: z.array(z.string()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/wayfinding/import',
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/mxedges',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', MxedgeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/mxedges/:mxedge_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', MxedgeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/mxedges/:mxedge_id',
    sValidator(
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
    sValidator('param', z.object({ site_id: z.string(), mxedge_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/mxtunnels/:mxtunnel_id/preempt_aps',
    sValidator('param', z.object({ site_id: z.string(), mxtunnel_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/otherdevices',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/pcaps/capture',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', CaptureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/pcaps/capture',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/psks',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', z.array(PskSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/psks',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', PskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/psks/import',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', z.array(PskSchema)),
    sValidator('form', z.object({ file: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/psks/:psk_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        psk_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', PskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/psks/:psk_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', RfdiagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rfdiag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', RfdiagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rrm/current/devices/:device_id/band/:band',
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
      'json',
      z.object({ bands: z.array(z.string()).meta({ description: 'list of bands' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rssizones',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/rssizones',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', RssizoneSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rssizones/:rssizone_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rssizone_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', RssizoneSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/rssizones/:rssizone_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/setting',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', SiteSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/setting/blacklist',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/setting/blacklist',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/setting/watched_station',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/setting/watched_station',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/setting/whitelist',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/setting/whitelist',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/skyatp/events/count',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
        metric: z.string(),
        classifier: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
        metric: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
        metric: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'switch', 'gateway']),
        scope_id: z.uuid(),
        metric: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.literal('site'),
        scope_id: z.uuid(),
        metric: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'switch', 'gateway']),
        scope_id: z.uuid(),
        metric: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'switch', 'gateway']),
        scope_id: z.uuid(),
        metric: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.literal('site'),
        scope_id: z.uuid(),
        metric: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'switch', 'gateway']),
        scope_id: z.uuid(),
        metric: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.literal('site'),
        scope_id: z.uuid(),
        metric: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap']),
        scope_id: z.uuid(),
        metric: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
        metric: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
        metric: z.string(),
      }),
    ),
    sValidator('json', SleThresholdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/threshold',
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
        metric: z.string(),
      }),
    ),
    sValidator('json', SleThresholdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metrics',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/apps/count',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
      'query',
      z.object({ state: z.string().exactOptional(), distinct: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/bgp_peers/search',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/calls/count',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('query', z.object({ wired: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/clients/:client_mac',
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        client_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    ),
    sValidator('query', z.object({ wired: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/devices',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
      'query',
      z.object({ threshold: z.string().exactOptional(), system_name: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_switches/search',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/maps/:map_id/clients',
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/mxedges/:mxedge_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/wxrules',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/zones',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('query', z.object({ map_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/:zone_type/:zone_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/subscriptions',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/synthetic_test',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/synthetic_test',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', z.object({ email: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/uisettings',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/uisettings',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', CurdUiSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/uisettings/derived',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/uisettings/:uisetting_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        uisetting_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', CurdUiSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/uisettings/:uisetting_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/vbeacons',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', VbeaconSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/vbeacons/:vbeacon_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        vbeacon_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', VbeaconSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/vbeacons/:vbeacon_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/webhooks',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/webhooks/:webhook_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        webhook_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/webhooks/:webhook_id',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wlans',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', WlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wlans/derived',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('query', z.object({ resolve: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wlans/:wlan_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', WlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/wlans/:wlan_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('form', ImageUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/wlans/:wlan_id/portal_template',
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', WlanPortalTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxrules',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wxrules',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', WxlanRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxrules/derived',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxrules/:wxrules_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxrules_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', WxlanRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/wxrules/:wxrules_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wxtags',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', WxlanTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtags/apps',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtags/:wxtag_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', WxlanTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/wxtags/:wxtag_id',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wxtunnels',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', WxlanTunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtunnels/:wxtunnel_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtunnel_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', WxlanTunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/wxtunnels/:wxtunnel_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/zones',
    sValidator(
      'param',
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    ),
    sValidator('json', ZoneSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/zones/:zone_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        zone_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    sValidator('json', ZoneSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/zones/:zone_id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        zone_type: z.enum(['zones', 'rssizones']),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        zone_type: z.enum(['zones', 'rssizones']),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
