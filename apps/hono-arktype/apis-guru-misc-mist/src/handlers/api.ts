import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('query', type({ 'country_code?': type('string').and(/^[a-zA-Z]{2}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/const/ap_led_status', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/const/applications', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/const/call_events', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/const/client_events', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/const/countries', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/const/default_gateway_config',
    sValidator('query', type({ 'model?': 'string', 'ha?': 'string' })),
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
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/deviceprofiles',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/devices',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/devices',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', ModelArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac',
    sValidator(
      'param',
      type({ org_id: 'string.uuid', device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }),
    ),
    sValidator('json', InstallerDevicesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac',
    sValidator(
      'param',
      type({ org_id: 'string.uuid', device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac/locate',
    sValidator(
      'param',
      type({ org_id: 'string.uuid', device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }),
    ),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac/unlocate',
    sValidator(
      'param',
      type({ org_id: 'string.uuid', device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac/:image_name',
    sValidator(
      'param',
      type({
        org_id: 'string.uuid',
        image_name: 'string',
        device_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
      }),
    ),
    sValidator('form', ImageUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac/:image_name',
    sValidator(
      'param',
      type({
        org_id: 'string.uuid',
        image_name: 'string',
        device_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/rftemplates',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/secpolicies',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/sitegroups',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/sites',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/installer/orgs/:org_id/sites/:site_name',
    sValidator('param', type({ org_id: 'string.uuid', site_name: 'string' })),
    sValidator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps',
    sValidator('param', type({ org_id: 'string.uuid', site_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps/import',
    sValidator('param', type({ org_id: 'string.uuid', site_name: 'string' })),
    sValidator(
      'form',
      type({
        'csv?': 'File',
        'file?': 'File',
        'json?': type({
          'import_all_floorplans?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
          'import_height?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'import_orientation?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
          vendor_name: "'ibwave' | 'ekahau'",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps/:map_id',
    sValidator(
      'param',
      type({ org_id: 'string.uuid', site_name: 'string', map_id: 'string.uuid' }),
    ),
    sValidator('json', MapSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps/:map_id',
    sValidator(
      'param',
      type({ org_id: 'string.uuid', site_name: 'string', map_id: 'string.uuid' }),
    ),
    sValidator('json', MapSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps/:map_id',
    sValidator(
      'param',
      type({ org_id: 'string.uuid', site_name: 'string', map_id: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/sites/:site_name/optimize',
    sValidator('param', type({ site_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/invite/verify/:token', sValidator('param', type({ token: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/login',
    sValidator('json', type({ email: 'string', password: 'string', 'two_factor?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/login/lookup', sValidator('json', ModelObjectEmailSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/login/oauth/:provider',
    sValidator('param', type({ provider: 'string' })),
    sValidator('query', type({ 'forward?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/login/oauth/:provider',
    sValidator('param', type({ provider: 'string' })),
    sValidator('json', type({ code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/login/oauth/:provider',
    sValidator('param', type({ provider: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/login/two_factor', sValidator('json', type({ two_factor: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/mobile/verify/:secret',
    sValidator('param', type({ secret: 'string' })),
    sValidator('json', ModelObjectDeviceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/msps', sValidator('json', MspSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/msps/:msp_id', sValidator('param', type({ msp_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/msps/:msp_id',
    sValidator('param', type({ msp_id: 'string.uuid' })),
    sValidator('json', MspSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/msps/:msp_id', sValidator('param', type({ msp_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/msps/:msp_id/admins',
    sValidator('param', type({ msp_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/admins/:admin_id',
    sValidator('param', type({ msp_id: 'string.uuid', admin_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/admins/:admin_id',
    sValidator('param', type({ msp_id: 'string.uuid', admin_id: 'string.uuid' })),
    sValidator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/admins/:admin_id',
    sValidator('param', type({ msp_id: 'string.uuid', admin_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/claim',
    sValidator('param', type({ msp_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        code: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('activation code'),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/insights/:metric',
    sValidator('param', type({ msp_id: 'string.uuid', metric: 'string' })),
    sValidator(
      'query',
      type({
        'sle?': 'string',
        'duration?': 'string',
        'interval?': 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/inventory/:device_mac',
    sValidator(
      'param',
      type({ msp_id: 'string.uuid', device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/invites',
    sValidator('param', type({ msp_id: 'string.uuid' })),
    sValidator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/invites/:invite_id',
    sValidator('param', type({ msp_id: 'string.uuid', invite_id: 'string.uuid' })),
    sValidator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/invites/:invite_id',
    sValidator('param', type({ msp_id: 'string.uuid', invite_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/licenses',
    sValidator('param', type({ msp_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/licenses',
    sValidator('param', type({ msp_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/logo',
    sValidator('param', type({ msp_id: 'string.uuid' })),
    sValidator('json', type({ 'logo_url?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/logo',
    sValidator('param', type({ msp_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/logs',
    sValidator('param', type({ msp_id: 'string.uuid' })),
    sValidator(
      'query',
      type({ 'org_id?': 'string', 'admin_name?': 'string', 'message?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/logs/count',
    sValidator('param', type({ msp_id: 'string.uuid' })),
    sValidator('query', type({ 'distinct?': "'admin_id' | 'admin_name' | 'message' | 'org_id'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/orggroups',
    sValidator('param', type({ msp_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/orggroups',
    sValidator('param', type({ msp_id: 'string.uuid' })),
    sValidator('json', OrggroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/orggroups/:orggroup_id',
    sValidator('param', type({ msp_id: 'string.uuid', orggroup_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/orggroups/:orggroup_id',
    sValidator('param', type({ msp_id: 'string.uuid', orggroup_id: 'string.uuid' })),
    sValidator('json', OrggroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/orggroups/:orggroup_id',
    sValidator('param', type({ msp_id: 'string.uuid', orggroup_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/msps/:msp_id/orgs', sValidator('param', type({ msp_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/msps/:msp_id/orgs',
    sValidator('param', type({ msp_id: 'string.uuid' })),
    sValidator(
      'json',
      type({ op: "'assign' | 'unassign'", org_ids: type('string[]').describe('list of org_id') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/orgs',
    sValidator('param', type({ msp_id: 'string.uuid' })),
    sValidator('json', OrgSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/orgs/search',
    sValidator('param', type({ msp_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'name?': 'string',
        'org_id?': 'string.uuid',
        'sub_insufficient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'trial_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'usage_types?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/orgs/:org_id',
    sValidator('param', type({ msp_id: 'string.uuid', org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/search',
    sValidator('param', type({ msp_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        type: "'orgs'",
        'q?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/ssoroles',
    sValidator('param', type({ msp_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/ssoroles',
    sValidator('param', type({ msp_id: 'string.uuid' })),
    sValidator('json', SsoroleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/ssoroles/:ssorole_id',
    sValidator('param', type({ msp_id: 'string.uuid', ssorole_id: 'string.uuid' })),
    sValidator('json', SsoroleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/ssoroles/:ssorole_id',
    sValidator('param', type({ msp_id: 'string.uuid', ssorole_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/msps/:msp_id/ssos', sValidator('param', type({ msp_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/msps/:msp_id/ssos',
    sValidator('param', type({ msp_id: 'string.uuid' })),
    sValidator('json', SsoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/ssos/:sso_id',
    sValidator('param', type({ msp_id: 'string.uuid', sso_id: 'string.uuid' })),
    sValidator('json', SsoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/ssos/:sso_id',
    sValidator('param', type({ msp_id: 'string.uuid', sso_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/ssos/:sso_id/failures',
    sValidator('param', type({ msp_id: 'string.uuid', sso_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/ssos/:sso_id/metadata',
    sValidator('param', type({ msp_id: 'string.uuid', sso_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/ssos/:sso_id/metadata.xml',
    sValidator('param', type({ msp_id: 'string.uuid', sso_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/stats/licenses',
    sValidator('param', type({ msp_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/stats/orgs',
    sValidator('param', type({ msp_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/tickets',
    sValidator('param', type({ msp_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/tickets/count',
    sValidator('param', type({ msp_id: 'string.uuid' })),
    sValidator('query', type({ 'distinct?': "'status' | 'type' | 'org_id'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/orgs', sValidator('json', OrgSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/orgs/:org_id', sValidator('param', type({ org_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/orgs/:org_id',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', OrgSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/orgs/:org_id', sValidator('param', type({ org_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/orgs/:org_id/128routers/register_cmd',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/admins',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/admins/:admin_id',
    sValidator('param', type({ org_id: 'string.uuid', admin_id: 'string.uuid' })),
    sValidator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/admins/:admin_id',
    sValidator('param', type({ org_id: 'string.uuid', admin_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/ack',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        alarm_ids: 'string.uuid[]',
        'note?': type('string').describe('Some text note describing the intent'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/ack_all',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/alarms/count',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'distinct?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/alarms/search',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'site_id?': 'string',
        'type?': 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/unack',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        alarm_ids: 'string.uuid[]',
        'note?': type('string').describe('Some text note describing the intent'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/unack_all',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/:alarm_id/ack',
    sValidator('param', type({ org_id: 'string.uuid', alarm_id: 'string.uuid' })),
    sValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/alarmtemplates',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarmtemplates',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', AlarmtemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarmtemplates/suppress',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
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
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/alarmtemplates/:alarmtemplate_id',
    sValidator('param', type({ org_id: 'string.uuid', alarmtemplate_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/alarmtemplates/:alarmtemplate_id',
    sValidator('param', type({ org_id: 'string.uuid', alarmtemplate_id: 'string.uuid' })),
    sValidator('json', AlarmtemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/alarmtemplates/:alarmtemplate_id',
    sValidator('param', type({ org_id: 'string.uuid', alarmtemplate_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/apitokens',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/apitokens',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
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
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/apitokens/:apitoken_id',
    sValidator('param', type({ org_id: 'string.uuid', apitoken_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/apitokens/:apitoken_id',
    sValidator('param', type({ org_id: 'string.uuid', apitoken_id: 'string.uuid' })),
    sValidator('json', ApitokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/apitokens/:apitoken_id',
    sValidator('param', type({ org_id: 'string.uuid', apitoken_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/aptemplates',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/aptemplates',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', AptemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/aptemplates/:aptemplate_id',
    sValidator('param', type({ org_id: 'string.uuid', aptemplate_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/aptemplates/:aptemplate_id',
    sValidator('param', type({ org_id: 'string.uuid', aptemplate_id: 'string.uuid' })),
    sValidator('json', AptemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/aptemplates/:aptemplate_id',
    sValidator('param', type({ org_id: 'string.uuid', aptemplate_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/assetfilters',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/assetfilters',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', AssetFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/assetfilters/:assetfilter_id',
    sValidator('param', type({ org_id: 'string.uuid', assetfilter_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/assetfilters/:assetfilter_id',
    sValidator('param', type({ org_id: 'string.uuid', assetfilter_id: 'string.uuid' })),
    sValidator('json', AssetFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/assetfilters/:assetfilter_id',
    sValidator('param', type({ org_id: 'string.uuid', assetfilter_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/assets',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/assets',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/assets/import',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'json',
      type(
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
    ),
    sValidator('form', type({ 'file?': type('File').describe('CSV file') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/assets/:asset_id',
    sValidator('param', type({ org_id: 'string.uuid', asset_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/assets/:asset_id',
    sValidator('param', type({ org_id: 'string.uuid', asset_id: 'string.uuid' })),
    sValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/assets/:asset_id',
    sValidator('param', type({ org_id: 'string.uuid', asset_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/call/events/count',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('query', type({ 'distinct?': "'type' | 'app'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/call/events/search',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({ 'type?': 'string', 'ap?': 'string', 'mac?': 'string', 'app?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/orgs/:org_id/cert', sValidator('param', type({ org_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/orgs/:org_id/cert/regenerate',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/claim',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        code: type('string').describe('activation code'),
        type: type("'all' | 'license' | 'inventory'").describe('what to claim'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/clients/count',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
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
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/clients/events/search',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'type?': 'string',
        'reason_code?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ssid?': 'string',
        'ap?': 'string',
        'proto?': "'b' | 'g' | 'n' | 'ac' | 'ax' | 'a'",
        'band?': "'24' | '5'",
        'wlan_id?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/clients/search',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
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
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/clients/sessions/count',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        distinct: "'ssid' | 'ap' | 'ip' | 'vlan' | 'hostname' | 'os' | 'model' | 'device'",
        'ap?': 'string',
        'band?': "'24' | '5'",
        'client_family?': 'string',
        'client_manufacture?': 'string',
        'client_model?': 'string',
        'client_os?': 'string',
        'ssid?': 'string',
        'wlan_id?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/clients/sessions/search',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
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
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/clone',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', type({ 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/orgs/:org_id/crl', sValidator('param', type({ org_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/orgs/:org_id/crl/truncate',
    sValidator('param', type({ org_id: 'string' })),
    sValidator('json', type({ 'days?': 'number.integer' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/deviceprofiles',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'type?': "'ap' | 'switch' | 'gateway'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/deviceprofiles',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', DeviceprofileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id',
    sValidator('param', type({ org_id: 'string.uuid', deviceprofile_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id',
    sValidator('param', type({ org_id: 'string.uuid', deviceprofile_id: 'string.uuid' })),
    sValidator('json', DeviceprofileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id',
    sValidator('param', type({ org_id: 'string.uuid', deviceprofile_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id/assign',
    sValidator('param', type({ org_id: 'string.uuid', deviceprofile_id: 'string.uuid' })),
    sValidator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id/unassign',
    sValidator('param', type({ org_id: 'string.uuid', deviceprofile_id: 'string.uuid' })),
    sValidator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/count',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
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
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/events/count',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        distinct: "'org_id' | 'site_id' | 'ap' | 'apfw' | 'model' | 'text' | 'timestamp' | 'type'",
        'site_id?': 'string',
        'ap?': 'string',
        'apfw?': 'string',
        'model?': 'string',
        'text?': 'string',
        'timestamp?': 'string',
        'type?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/events/search',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'mac?': 'string',
        'model?': 'string',
        'text?': 'string',
        'timestamp?': 'string',
        'type?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/last_config/count',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'device_type?': "'ap' | 'switch' | 'gateway'",
        'distinct?': "'mac' | 'version' | 'name' | 'site_id'",
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/last_config/search',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'device_type?': "'ap' | 'switch' | 'gateway'",
        'mac?': 'string',
        'name?': 'string',
        'version?': 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/radio_macs',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/search',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'hostname?': 'string',
        'site_id?': 'string',
        'model?': 'string',
        'mac?': 'string',
        'version?': 'string',
        'power_constrained?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ip address?': 'string.ip.v4',
        'mxtunnel_status?': "'up' | 'down'",
        'mxedge_id?': 'string',
        'lldp_system_name?': 'string',
        'lldp_system_desc?': 'string',
        'lldp_port_id?': 'string',
        'lldp_mgmt_addr?': 'string',
        'band_24_bandwith?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'band_5_bandwith?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'band_6_bandwith?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'band_24_channel?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'band_5_channel?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'band_6_channel?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'eth0_port_speed?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/upgrade',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/devices/upgrade',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', DeviceUpgradeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/upgrade/:upgrade_id',
    sValidator('param', type({ org_id: 'string.uuid', upgrade_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/evpn_topologies',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/evpn_topologies',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', JunosEvpnTopologySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/evpn_topologies/:evpn_topology_id',
    sValidator('param', type({ org_id: 'string.uuid', evpn_topology_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/evpn_topologies/:evpn_topology_id',
    sValidator('param', type({ org_id: 'string.uuid', evpn_topology_id: 'string.uuid' })),
    sValidator('json', JunosEvpnTopologySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/evpn_topologies/:evpn_topology_id',
    sValidator('param', type({ org_id: 'string.uuid', evpn_topology_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/gatewaytemplates',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/gatewaytemplates',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', GatewaytemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/gatewaytemplates/:gatewaytemplate_id',
    sValidator('param', type({ org_id: 'string.uuid', gatewaytemplate_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/gatewaytemplates/:gatewaytemplate_id',
    sValidator('param', type({ org_id: 'string.uuid', gatewaytemplate_id: 'string.uuid' })),
    sValidator('json', GatewaytemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/gatewaytemplates/:gatewaytemplate_id',
    sValidator('param', type({ org_id: 'string.uuid', gatewaytemplate_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/guests',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/guests/count',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'distinct?': "'auth_method' | 'ssid' | 'company'",
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/guests/search',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'wlan_id?': 'string',
        'auth_method?': 'string',
        'ssid?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/guests/:guest_mac',
    sValidator(
      'param',
      type({ org_id: 'string.uuid', guest_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/guests/:guest_mac',
    sValidator(
      'param',
      type({ org_id: 'string.uuid', guest_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }),
    ),
    sValidator('json', GuestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/guests/:guest_mac',
    sValidator(
      'param',
      type({ org_id: 'string.uuid', guest_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/insights/sites-sle',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'sle?': "'wan' | 'wired' | 'wifi'",
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'duration?': 'string',
        'interval?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/insights/:metric',
    sValidator('param', type({ org_id: 'string.uuid', metric: 'string' })),
    sValidator(
      'query',
      type({
        'sle?': 'string',
        'duration?': 'string',
        'interval?': 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/inventory',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'serial?': 'string',
        'model?': 'string',
        'type?': "'ap' | 'switch' | 'gateway' | 'mxedge'",
        'mac?': 'string',
        'site_id?': 'string',
        'vc_mac?': 'string',
        'vc?': 'string',
        'unassigned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/inventory',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/inventory',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'json',
      type('string[]')
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('List of device Claim Codes'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/inventory/reevaluate_auto_assignment',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/inventory/replace',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'discard?': type('string[]').describe('attributes that you don’t want to copy'),
        inventory_mac: type('string').describe(
          'mac of the inventory that will be replacing the old one. It has to be claimed and unassigned.',
        ),
        mac: type('string').describe('device mac'),
        site_id: type('string.uuid').describe('the site_id of the device to be replaced'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/invites',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/invites/:invite_id',
    sValidator('param', type({ org_id: 'string.uuid', invite_id: 'string.uuid' })),
    sValidator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/invites/:invite_id',
    sValidator('param', type({ org_id: 'string.uuid', invite_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/jsi/devices',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'model?': 'string',
        'serial?': 'string',
        'mac?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/jsi/devices/outbound_ssh_cmd',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/jsi/devices/:device_mac/shell',
    sValidator(
      'param',
      type({ org_id: 'string.uuid', device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/jsi/devices/:device_mac/upgrade',
    sValidator(
      'param',
      type({ org_id: 'string.uuid', device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }),
    ),
    sValidator('json', type({ 'version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/jsi/inventory',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'model?': 'string',
        'serial?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/junos/register_cmd',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/licenses',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/licenses',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/licenses/usages',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/logs',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'site_id?': 'string',
        'admin_name?': 'string',
        'message?': 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/logs/count',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        distinct: "'admin_id' | 'admin_name' | 'message' | 'site_id'",
        'admin_id?': 'string',
        'admin_name?': 'string',
        'site_id?': 'string',
        'message?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/maps/import',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'form',
      type({
        'auto_deviceprofile_assignment?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('boolean, whether to auto assign device to deviceprofile by name'),
        'csv?': type('File').describe('csv file for ap name mapping, optional'),
        'file?': 'File',
        'json?': type({
          'import_all_floorpans?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
          'import_height?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'import_orientation?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
          site_id: 'string.uuid',
          vendor_name: "'ekahau' | 'ibwave'",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxclusters',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxclusters',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', MxclusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxclusters/:mxcluster_id',
    sValidator('param', type({ org_id: 'string.uuid', mxcluster_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/mxclusters/:mxcluster_id',
    sValidator('param', type({ org_id: 'string.uuid', mxcluster_id: 'string.uuid' })),
    sValidator('json', MxclusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/mxclusters/:mxcluster_id',
    sValidator('param', type({ org_id: 'string.uuid', mxcluster_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'for_sites?': "'any' | 'true' | 'false'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', MxedgeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/assign',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', type({ mxedge_ids: 'string[]', site_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/claim',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', type({ code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/unassign',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', type({ mxedge_ids: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges/upgrade',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/upgrade',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges/upgrade/:upgrade_id',
    sValidator('param', type({ org_id: 'string.uuid', upgrade_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges/version',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('query', type({ 'channel?': "'stable' | 'beta' | 'alpha'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id',
    sValidator('param', type({ org_id: 'string.uuid', mxedge_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id',
    sValidator('param', type({ org_id: 'string.uuid', mxedge_id: 'string.uuid' })),
    sValidator('json', MxedgeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id',
    sValidator('param', type({ org_id: 'string.uuid', mxedge_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/restart',
    sValidator('param', type({ org_id: 'string.uuid', mxedge_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/services/tunterm/bounce_port',
    sValidator('param', type({ org_id: 'string.uuid', mxedge_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'hold_time?': type('number.integer').describe(
          'in milli seconds, hold time between multiple port bounces',
        ),
        ports: type('string[]').describe('list of ports to bounce'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/services/:name/:action',
    sValidator(
      'param',
      type({
        org_id: 'string.uuid',
        mxedge_id: 'string.uuid',
        name: "'tunterm' | 'radsecproxy' | 'mxagent' | 'mxocproxy' | 'mxdas'",
        action: "'restart' | 'start' | 'stop'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/support',
    sValidator('param', type({ org_id: 'string.uuid', mxedge_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/unregister',
    sValidator('param', type({ org_id: 'string.uuid', mxedge_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/upgrade',
    sValidator('param', type({ org_id: 'string.uuid', mxedge_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'channel?': type("'stable' | 'beta' | 'alpha'").describe(
          'upgrade channel to follow, stable (default) / beta / alpha',
        ),
        'mxedge_ids?': type('string[]').describe('list of mxedge IDs to upgrade'),
        'versions?': type({ 'mxagent?': 'string', 'tunterm?': 'string' }).describe(
          'version to upgrade for each service, optional, current (assumed) / latest / default / specific version (e.g. 2.5.100)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxtunnels',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxtunnels',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', MxtunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxtunnels/:mxtunnel_id',
    sValidator('param', type({ org_id: 'string.uuid', mxtunnel_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/mxtunnels/:mxtunnel_id',
    sValidator('param', type({ org_id: 'string.uuid', mxtunnel_id: 'string.uuid' })),
    sValidator('json', MxtunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/mxtunnels/:mxtunnel_id',
    sValidator('param', type({ org_id: 'string.uuid', mxtunnel_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/nacrules',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/nacrules',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', NacRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/nacrules/:nacrule_id',
    sValidator('param', type({ org_id: 'string.uuid', nacrule_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/nacrules/:nacrule_id',
    sValidator('param', type({ org_id: 'string.uuid', nacrule_id: 'string.uuid' })),
    sValidator('json', NacRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/nacrules/:nacrule_id',
    sValidator('param', type({ org_id: 'string.uuid', nacrule_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/nactags',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/nactags',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', NacTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/nactags/:nactag_id',
    sValidator('param', type({ org_id: 'string.uuid', nactag_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/nactags/:nactag_id',
    sValidator('param', type({ org_id: 'string.uuid', nactag_id: 'string.uuid' })),
    sValidator('json', NacTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/nactags/:nactag_id',
    sValidator('param', type({ org_id: 'string.uuid', nactag_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/networks',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/networks',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', NetworkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/networks/:network_id',
    sValidator('param', type({ org_id: 'string.uuid', network_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/networks/:network_id',
    sValidator('param', type({ org_id: 'string.uuid', network_id: 'string.uuid' })),
    sValidator('json', NetworkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/networks/:network_id',
    sValidator('param', type({ org_id: 'string.uuid', network_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/networktemplates',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/networktemplates',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', NetworktemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/networktemplates/:networktemplate_id',
    sValidator('param', type({ org_id: 'string.uuid', networktemplate_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/networktemplates/:networktemplate_id',
    sValidator('param', type({ org_id: 'string.uuid', networktemplate_id: 'string.uuid' })),
    sValidator('json', NetworktemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/networktemplates/:networktemplate_id',
    sValidator('param', type({ org_id: 'string.uuid', networktemplate_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ocdevices/outbound_ssh_cmd',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('query', type({ 'site_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/otherdevices',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'vendor?': 'string',
        'mac?': 'string',
        'serial?': 'string',
        'model?': 'string',
        'name?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/otherdevices',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'device_mac?': 'string',
        'macs?': 'string[]',
        'site_id?': type('string').describe('Either a site_id OR a device_mac must be provided'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/otherdevices/:device_mac',
    sValidator(
      'param',
      type({ org_id: 'string.uuid', device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/otherdevices/:device_mac',
    sValidator(
      'param',
      type({ org_id: 'string.uuid', device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }),
    ),
    sValidator('json', type({ 'device_mac?': 'string', 'site_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/otherdevices/:device_mac',
    sValidator(
      'param',
      type({ org_id: 'string.uuid', device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/pma/dashboards',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/pskportals',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/pskportals',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', PskPortalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/pskportals/:pskportal_id',
    sValidator('param', type({ org_id: 'string.uuid', pskportal_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/pskportals/:pskportal_id',
    sValidator('param', type({ org_id: 'string.uuid', pskportal_id: 'string.uuid' })),
    sValidator('json', PskPortalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/pskportals/:pskportal_id',
    sValidator('param', type({ org_id: 'string.uuid', pskportal_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/psks',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'name?': 'string',
        'ssid?': 'string',
        'role?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/psks',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', type(PskSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/psks',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'upsert?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', PskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/psks/import',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'json',
      type(type(PskSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(''),
    ),
    sValidator('form', type({ 'file?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/psks/:psk_id',
    sValidator('param', type({ org_id: 'string.uuid', psk_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/psks/:psk_id',
    sValidator('param', type({ org_id: 'string.uuid', psk_id: 'string.uuid' })),
    sValidator('json', PskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/psks/:psk_id',
    sValidator('param', type({ org_id: 'string.uuid', psk_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/psks/:psk_id/delete_old_passphrase',
    sValidator('param', type({ org_id: 'string.uuid', psk_id: 'string.uuid' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/rftemplates',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/rftemplates',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', RftemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/rftemplates/:rftemplate_id',
    sValidator('param', type({ org_id: 'string.uuid', rftemplate_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/rftemplates/:rftemplate_id',
    sValidator('param', type({ org_id: 'string.uuid', rftemplate_id: 'string.uuid' })),
    sValidator('json', RftemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/rftemplates/:rftemplate_id',
    sValidator('param', type({ org_id: 'string.uuid', rftemplate_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/sdkclients/:sdkclient_id',
    sValidator('param', type({ org_id: 'string.uuid', sdkclient_id: 'string.uuid' })),
    sValidator('json', type({ 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdkinvites',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sdkinvites',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', SdkinviteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id',
    sValidator('param', type({ org_id: 'string.uuid', sdkinvite_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id',
    sValidator('param', type({ org_id: 'string.uuid', sdkinvite_id: 'string.uuid' })),
    sValidator('json', SdkinviteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id',
    sValidator('param', type({ org_id: 'string.uuid', sdkinvite_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id/email',
    sValidator('param', type({ org_id: 'string.uuid', sdkinvite_id: 'string.uuid' })),
    sValidator('json', ModelObjectEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id/qrcode',
    sValidator('param', type({ org_id: 'string.uuid', sdkinvite_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id/sms',
    sValidator('param', type({ org_id: 'string.uuid', sdkinvite_id: 'string.uuid' })),
    sValidator('json', type({ number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdktemplates',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sdktemplates',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', SdktemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdktemplates/:sdktemplate_id',
    sValidator('param', type({ org_id: 'string.uuid', sdktemplate_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/sdktemplates/:sdktemplate_id',
    sValidator('param', type({ org_id: 'string.uuid', sdktemplate_id: 'string.uuid' })),
    sValidator('json', SdktemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/sdktemplates/:sdktemplate_id',
    sValidator('param', type({ org_id: 'string.uuid', sdktemplate_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/secpolicies',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/secpolicies',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', SecpolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/secpolicies/:secpolicy_id',
    sValidator('param', type({ org_id: 'string.uuid', secpolicy_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/secpolicies/:secpolicy_id',
    sValidator('param', type({ org_id: 'string.uuid', secpolicy_id: 'string.uuid' })),
    sValidator('json', SecpolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/secpolicies/:secpolicy_id',
    sValidator('param', type({ org_id: 'string.uuid', secpolicy_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/servicepolicies',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/servicepolicies',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', ServicePolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/servicepolicies/:servicepolicy_id',
    sValidator('param', type({ org_id: 'string.uuid', servicepolicy_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/servicepolicies/:servicepolicy_id',
    sValidator('param', type({ org_id: 'string.uuid', servicepolicy_id: 'string.uuid' })),
    sValidator('json', ServicePolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/servicepolicies/:servicepolicy_id',
    sValidator('param', type({ org_id: 'string.uuid', servicepolicy_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/services',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/services',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', ServiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/services/:service_id',
    sValidator('param', type({ org_id: 'string.uuid', service_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/services/:service_id',
    sValidator('param', type({ org_id: 'string.uuid', service_id: 'string.uuid' })),
    sValidator('json', ServiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/services/:service_id',
    sValidator('param', type({ org_id: 'string.uuid', service_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/setting',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/setting',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', OrgSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/blacklist',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/blacklist',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/cradlepoint/setup',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'cp_api_id?': 'string',
        'cp_api_key?': 'string',
        'ecm_api_id?': 'string',
        'ecm_api_key?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/cradlepoint/sync',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/juniper/link_accounts',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', type({ 'password?': 'string', 'username?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/juniper/linked_account',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        account_name: 'string',
        'linked_by?': type('string').describe('required only if there are duplicate account_names'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/pcap_bucket/setup',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', type({ bucket: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/pcap_bucket/verify',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', type({ bucket: 'string', verify_token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/zscaler/setup',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'cloud_name?': 'string',
        'partner_key?': 'string',
        'password?': 'string',
        'username?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/setting/:app_name/link',
    sValidator('param', type({ org_id: 'string.uuid', app_name: 'string' })),
    sValidator('query', type({ 'forward?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/:app_name/link',
    sValidator('param', type({ org_id: 'string.uuid', app_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/setting/:app_name/link_accounts',
    sValidator('param', type({ org_id: 'string.uuid', app_name: 'string' })),
    sValidator('query', type({ 'forward?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/:app_name/link_accounts',
    sValidator('param', type({ org_id: 'string.uuid', app_name: 'string' })),
    sValidator(
      'json',
      type({ account_id: type('string').describe('Linked app(zoom/teams) account id') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sitegroups',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sitegroups',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', SitegroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sitegroups/:sitegroup_id',
    sValidator('param', type({ org_id: 'string.uuid', sitegroup_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/sitegroups/:sitegroup_id',
    sValidator('param', type({ org_id: 'string.uuid', sitegroup_id: 'string.uuid' })),
    sValidator('json', type({ id: 'string.uuid', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/sitegroups/:sitegroup_id',
    sValidator('param', type({ org_id: 'string.uuid', sitegroup_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sites',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sites',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sites/count',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'distinct?':
          "'analytic_enabled' | 'app_waking' | 'asset_enabled' | 'auto_upgrade_enabled' | 'auto_upgrade_version' | 'country_code' | 'honeypot_enabled' | 'id' | 'locate_unconnected' | 'mesh_enabled' | 'name' | 'rogue_enabled' | 'remote_syslog_enabled' | 'rtsa_enabled' | 'vna_enabled' | 'wifi_enabled'",
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sites/search',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'analytic_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'app_waking?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'asset_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'auto_upgrade_enabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'auto_upgrade_version?': 'string',
        'country_code?': 'string',
        'honeypot_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': 'string',
        'locate_unconnected?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'mesh_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': 'string',
        'rogue_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'remote_syslog_enabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'rtsa_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'vna_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'wifi_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sites/:site_name/maps/import',
    sValidator('param', type({ org_id: 'string.uuid', site_name: 'string' })),
    sValidator('form', type({ 'csl?': 'File', 'file?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sitetemplates',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sitetemplates',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', SitetemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sitetemplates/:sitetemplate_id',
    sValidator('param', type({ org_id: 'string.uuid', sitetemplate_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/sitetemplates/:sitetemplate_id',
    sValidator('param', type({ org_id: 'string.uuid', sitetemplate_id: 'string.uuid' })),
    sValidator('json', SitetemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/sitetemplates/:sitetemplate_id',
    sValidator('param', type({ org_id: 'string.uuid', sitetemplate_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssoroles',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/ssoroles',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', SsoroleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssoroles/:ssorole_id',
    sValidator('param', type({ org_id: 'string.uuid', ssorole_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/ssoroles/:ssorole_id',
    sValidator('param', type({ org_id: 'string.uuid', ssorole_id: 'string.uuid' })),
    sValidator('json', SsoroleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/ssoroles/:ssorole_id',
    sValidator('param', type({ org_id: 'string.uuid', ssorole_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/orgs/:org_id/ssos', sValidator('param', type({ org_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/orgs/:org_id/ssos',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', SsoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssos/:sso_id',
    sValidator('param', type({ org_id: 'string.uuid', sso_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/ssos/:sso_id',
    sValidator('param', type({ org_id: 'string.uuid', sso_id: 'string.uuid' })),
    sValidator('json', SsoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/ssos/:sso_id',
    sValidator('param', type({ org_id: 'string.uuid', sso_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssos/:sso_id/failures',
    sValidator('param', type({ org_id: 'string.uuid', sso_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssos/:sso_id/metadata',
    sValidator('param', type({ org_id: 'string.uuid', sso_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssos/:sso_id/metadata.xml',
    sValidator('param', type({ org_id: 'string.uuid', sso_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssr/upgrade',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/ssr/upgrade',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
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
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/ssr/upgrade/:upgrade_id/cancel',
    sValidator('param', type({ org_id: 'string.uuid', upgrade_id: 'string.uuid' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssr/versions',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('query', type({ 'channel?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/assets',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/assets/count',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'distinct?':
          "'site_id' | 'mac' | 'map_id' | 'ibeacon_uuid' | 'ibeacon_major' | 'ibeacon_minor'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/assets/search',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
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
        'beam?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rssi?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/bgp_peers/count',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/bgp_peers/search',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/devices',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
        'type?': "'ap' | 'switch' | 'gateways' | 'all'",
        'status?': "'all' | 'connected' | 'disconnected'",
        'site_id?': 'string.uuid',
        'mac?': 'string',
        'evpntopo_id?': 'string.uuid',
        'evpn_unused?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/mxedges',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
        'for_site?': "'true' | 'false' | 'any'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/mxedges/:mxedge_id',
    sValidator('param', type({ org_id: 'string.uuid', mxedge_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/otherdevices/:device_mac',
    sValidator(
      'param',
      type({ org_id: 'string.uuid', device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/ports/search',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'full_duplex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mac?': 'string',
        'neighbor_mac?': 'string',
        'neighbor_port_desc?': 'string',
        'neighbor_system_name?': 'string',
        'poe_disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'poe_mode?': 'string',
        'poe_on?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'port_id?': 'string',
        'port_mac?': 'string',
        'power_draw?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'tx_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_bytes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tx_bps?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_bps?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tx_errors?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_errors?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tx_mcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tx_bcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_mcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_bcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'speed?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mac_limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mac_count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'up?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'stp_state?': "'forwarding' | 'blocking' | 'learning' | 'listening' | 'disabled'",
        'stp_role?': "'designated' | 'backup' | 'alternate' | 'root' | 'root-prevented'",
        'auth_state?': "'init' | 'authenticated' | 'authenticating' | 'held'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/switch_ports/count',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'distinct?':
          "'port_id' | 'port_mac' | 'full_duplex' | 'mac' | 'neighbor_mac' | 'neighbor_port_desc' | 'neighbor_system_name' | 'poe_disabled' | 'poe_mode' | 'poe_on' | 'speed' | 'up'",
        'full_duplex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mac?': 'string',
        'neighbor_mac?': 'string',
        'neighbor_port_desc?': 'string',
        'neighbor_system_name?': 'string',
        'poe_disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'poe_mode?': 'string',
        'poe_on?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'port_id?': 'string',
        'port_mac?': 'string',
        'power_draw?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'tx_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_bytes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tx_bps?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_bps?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tx_mcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tx_bcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_mcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_bcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'speed?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'stp_state?': "'forwarding' | 'blocking' | 'learning' | 'listening' | 'disabled'",
        'stp_role?': "'designated' | 'backup' | 'alternate' | 'root' | 'root-prevented'",
        'auth_state?': "'init' | 'authenticated' | 'authenticating' | 'held'",
        'up?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/tunnels/count',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('query', type({ 'distinct?': "'auth_algo'", 'type?': "'wxtunnel' | 'wan'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/tunnels/search',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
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
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/vpn_peers/count',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'distinct?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/vpn_peers/search',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/subscriptions',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/subscriptions',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/templates',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/templates',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', TemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/templates/:template_id',
    sValidator('param', type({ org_id: 'string.uuid', template_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/templates/:template_id',
    sValidator('param', type({ org_id: 'string.uuid', template_id: 'string.uuid' })),
    sValidator('json', TemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/templates/:template_id',
    sValidator('param', type({ org_id: 'string.uuid', template_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/templates/:template_id/clone',
    sValidator('param', type({ org_id: 'string.uuid', template_id: 'string.uuid' })),
    sValidator('json', type({ 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/tickets',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/tickets',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', TicketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/tickets/count',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('query', type({ 'distinct?': "'status' | 'type'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/tickets/:ticket_id',
    sValidator('param', type({ org_id: 'string.uuid', ticket_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/tickets/:ticket_id',
    sValidator('param', type({ org_id: 'string.uuid', ticket_id: 'string.uuid' })),
    sValidator('json', TicketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/tickets/:ticket_id/comments',
    sValidator('param', type({ org_id: 'string.uuid', ticket_id: 'string.uuid' })),
    sValidator('json', type({ 'comment?': 'string' })),
    sValidator('form', type({ 'comment?': 'string', 'file?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/troubleshoot',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'mac?': 'string',
        'site_id?': 'string.uuid',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'type?': "'wireless' | 'wired' | 'wan'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/orgs/:org_id/vpns', sValidator('param', type({ org_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/orgs/:org_id/vpns',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', VpnSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/vpns/:vpn_id',
    sValidator('param', type({ org_id: 'string.uuid', vpn_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/vpns/:vpn_id',
    sValidator('param', type({ org_id: 'string.uuid', vpn_id: 'string.uuid' })),
    sValidator('json', VpnSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/vpns/:vpn_id',
    sValidator('param', type({ org_id: 'string.uuid', vpn_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/webhooks',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/webhooks',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/webhooks/:webhook_id',
    sValidator('param', type({ org_id: 'string.uuid', webhook_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/webhooks/:webhook_id',
    sValidator('param', type({ org_id: 'string.uuid', webhook_id: 'string.uuid' })),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/webhooks/:webhook_id',
    sValidator('param', type({ org_id: 'string.uuid', webhook_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wired_clients/count',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'distinct?': "'port_id' | 'vlan' | 'mac' | 'device_mac' | 'site_id' | 'type'",
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wired_clients/search',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'site_id?': 'string',
        'device_mac?': 'string',
        'mac?': 'string',
        'port_id?': 'string',
        'vlan?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ip?': 'string',
        'manufacture?': 'string',
        'text?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wlans',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wlans',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', WlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wlans/derived',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'resolve?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wlans/:wlan_id',
    sValidator('param', type({ org_id: 'string.uuid', wlan_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/wlans/:wlan_id',
    sValidator('param', type({ org_id: 'string.uuid', wlan_id: 'string.uuid' })),
    sValidator('json', WlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wlans/:wlan_id',
    sValidator('param', type({ org_id: 'string.uuid', wlan_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wlans/:wlan_id/portal_image',
    sValidator('param', type({ org_id: 'string.uuid', wlan_id: 'string.uuid' })),
    sValidator('form', ImageUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wlans/:wlan_id/portal_image',
    sValidator('param', type({ org_id: 'string.uuid', wlan_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/wlans/:wlan_id/portal_template',
    sValidator('param', type({ org_id: 'string.uuid', wlan_id: 'string.uuid' })),
    sValidator('json', WlanPortalTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxrules',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wxrules',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', WxlanRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxrules/derived',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxrules/:wxrules_id',
    sValidator('param', type({ org_id: 'string.uuid', wxrules_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/wxrules/:wxrules_id',
    sValidator('param', type({ org_id: 'string.uuid', wxrules_id: 'string.uuid' })),
    sValidator('json', WxlanRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wxrules/:wxrules_id',
    sValidator('param', type({ org_id: 'string.uuid', wxrules_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtags',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wxtags',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', WxlanTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtags/apps',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtags/:wxtag_id',
    sValidator('param', type({ org_id: 'string.uuid', wxtag_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/wxtags/:wxtag_id',
    sValidator('param', type({ org_id: 'string.uuid', wxtag_id: 'string.uuid' })),
    sValidator('json', WxlanTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wxtags/:wxtag_id',
    sValidator('param', type({ org_id: 'string.uuid', wxtag_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtags/:wxtag_id/clients',
    sValidator('param', type({ org_id: 'string.uuid', wxtag_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtunnels',
    sValidator('param', type({ org_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wxtunnels',
    sValidator('param', type({ org_id: 'string.uuid' })),
    sValidator('json', WxlanTunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtunnels/:wxtunnel_id',
    sValidator('param', type({ org_id: 'string.uuid', wxtunnel_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/wxtunnels/:wxtunnel_id',
    sValidator('param', type({ org_id: 'string.uuid', wxtunnel_id: 'string.uuid' })),
    sValidator('json', WxlanTunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wxtunnels/:wxtunnel_id',
    sValidator('param', type({ org_id: 'string.uuid', wxtunnel_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recover',
    sValidator('json', type({ email: 'string', recaptcha: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/recover/verify/:token', sValidator('param', type({ token: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/register',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/register/verify/:token', sValidator('param', type({ token: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/self', (c) => { throw new Error('Not implemented') })
  .put('/api/v1/self', sValidator('json', AdminSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/self', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/self/apitokens', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/self/apitokens', sValidator('json', type({ 'name?': 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v1/self/apitokens/:apitoken_id',
    sValidator('param', type({ apitoken_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/self/logs',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/self/oauth/:provider',
    sValidator('param', type({ provider: 'string' })),
    sValidator('query', type({ 'forward?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/self/oauth/:provider',
    sValidator('param', type({ provider: 'string' })),
    sValidator('json', type({ code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/self/subscriptions', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/self/two_factor/token', sValidator('query', type({ 'by?': "'qrcode'" })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/self/two_factor/verify',
    sValidator('json', type({ two_factor: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/self/update', sValidator('json', ModelObjectEmailSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/self/update/verify/:token',
    sValidator('param', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/sites/:site_id', sValidator('param', type({ site_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/sites/:site_id',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/ack',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        alarm_ids: 'string.uuid[]',
        'note?': type('string').describe('Some text note describing the intent'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/ack_all',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/alarms/count',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'distinct?': "'type' | 'acked' | 'severity' | 'group'",
        'ack_admin_name?': 'string',
        'acked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'type?': 'string',
        'severity?': 'string',
        'group?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/alarms/search',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'type?': 'string',
        'ack_admin_name?': 'string',
        'acked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'severity?': 'string',
        'group?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/unack',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        alarm_ids: 'string.uuid[]',
        'note?': type('string').describe('Some text note describing the intent'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/unack_all',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/:alarm_id/ack',
    sValidator('param', type({ site_id: 'string.uuid', alarm_id: 'string.uuid' })),
    sValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/:alarm_id/unack',
    sValidator('param', type({ site_id: 'string.uuid', alarm_id: 'string.uuid' })),
    sValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/anomaly/client/:client_mac/:metric',
    sValidator(
      'param',
      type({
        site_id: 'string.uuid',
        client_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
        metric: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/anomaly/device/:device_mac/:metric',
    sValidator(
      'param',
      type({
        site_id: 'string.uuid',
        metric: 'string',
        device_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/anomaly/:metric',
    sValidator('param', type({ site_id: 'string.uuid', metric: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/apps',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/assetfilters',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/assetfilters',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', AssetFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/assetfilters/:assetfilter_id',
    sValidator('param', type({ site_id: 'string.uuid', assetfilter_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/assetfilters/:assetfilter_id',
    sValidator('param', type({ site_id: 'string.uuid', assetfilter_id: 'string.uuid' })),
    sValidator('json', AssetFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/assetfilters/:assetfilter_id',
    sValidator('param', type({ site_id: 'string.uuid', assetfilter_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/assets',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/assets',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/assets/import',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('query', type({ 'upsert?': "'True' | 'False'" })),
    sValidator(
      'json',
      type(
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
    ),
    sValidator('form', type({ 'file?': type('File').describe('CSV file') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/assets/:asset_id',
    sValidator('param', type({ site_id: 'string.uuid', asset_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/assets/:asset_id',
    sValidator('param', type({ site_id: 'string.uuid', asset_id: 'string.uuid' })),
    sValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/assets/:asset_id',
    sValidator('param', type({ site_id: 'string.uuid', asset_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/beacons',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/beacons',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', BeaconSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/beacons/:beacon_id',
    sValidator('param', type({ site_id: 'string.uuid', beacon_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/beacons/:beacon_id',
    sValidator('param', type({ site_id: 'string.uuid', beacon_id: 'string.uuid' })),
    sValidator('json', BeaconSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/beacons/:beacon_id',
    sValidator('param', type({ site_id: 'string.uuid', beacon_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/call/events/count',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('query', type({ 'distinct?': "'type' | 'app'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/call/events/search',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({ 'type?': 'string', 'ap?': 'string', 'mac?': 'string', 'app?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/count',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        distinct: "'ssid' | 'ap' | 'ip' | 'vlan' | 'hostname' | 'os' | 'model' | 'device'",
        'ssid?': 'string',
        'ap?': 'string',
        'ip address?': 'string.ip.v4',
        'vlan?': 'string',
        'hostname?': 'string',
        'os?': 'string',
        'model?': 'string',
        'device?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/clients/disconnect',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'json',
      type('string[]')
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/events/count',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'distinct?': "'type' | 'proto' | 'band' | 'channel' | 'wlan_id' | 'ssid'",
        'type?': 'string',
        'reason_code?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ssid?': 'string',
        'ap?': 'string',
        'proto?': "'b' | 'g' | 'n' | 'ac' | 'ax' | 'a'",
        'band?': "'24' | '5'",
        'wlan_id?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/events/search',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'type?': 'string',
        'reason_code?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ssid?': 'string',
        'ap?': 'string',
        'proto?': "'b' | 'g' | 'n' | 'ac' | 'ax' | 'a'",
        'band?': "'24' | '5'",
        'wlan_id?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/search',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'mac?': 'string',
        'ip address?': 'string.ip.v4',
        'hostname?': 'string',
        'device?': 'string',
        'os?': 'string',
        'model?': 'string',
        'ap?': 'string',
        'ssid?': 'string',
        'text?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/sessions/count',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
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
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/sessions/search',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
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
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/clients/unauthorize',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'json',
      type('string[]')
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/clients/:client_mac/disconnect',
    sValidator(
      'param',
      type({ site_id: 'string.uuid', client_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/:client_mac/events',
    sValidator(
      'param',
      type({ site_id: 'string.uuid', client_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }),
    ),
    sValidator(
      'query',
      type({
        'type?': "'b' | 'g' | 'n'",
        'proto?': "'a' | 'b' | 'g' | 'n' | 'ac' | 'ax'",
        'band?': 'string',
        'channel?': 'string',
        'wlan_id?': 'string',
        'ssid?': 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/clients/:client_mac/unauthorize',
    sValidator(
      'param',
      type({ site_id: 'string.uuid', client_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'type?': "'ap' | 'switch' | 'gateway' | 'all'",
        'name?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', type(type(DeviceApSchema).or(DeviceSwitchSchema)).or(DeviceGatewaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/ap_channels',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('query', type({ 'country_code?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/config_history/count',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'distinct?': 'string',
        'mac?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/config_history/search',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'device_type?': "'ap' | 'switch' | 'gateway'",
        'mac?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/count',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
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
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/events/count',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'distinct?': "'model' | 'type' | 'type_code' | 'mac'",
        'model?': 'string',
        'type?': 'string',
        'type_code?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/events/search',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'device_type?': "'ap' | 'switch' | 'gateway'",
        'mac?': 'string',
        'model?': 'string',
        'text?': 'string',
        'timestamp?': 'string',
        'type?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/export',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/import',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', type(DeviceApSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/last_config/count',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'distinct?': "'version' | 'name' | 'site_id' | 'mac'",
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/last_config/search',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'device_type?': "'ap' | 'switch' | 'gateway'",
        'mac?': 'string',
        'version?': 'string',
        'name?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/reprovision',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/reset_radio_config',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        bands: type('string[]').describe('list of bands'),
        'force?': type('boolean').describe(
          'whether to reset those with radio disabled. default is false (i.e. if user intentionally disables a radio, honor it)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/restart',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        device_ids: 'string.uuid[]',
        'node?': type('string').describe(
          'only for SSR: if node is not present, both nodes are restarted\nfor other devices: node should not be present',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/search',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'hostname?': 'string',
        'type?': "'ap' | 'switch' | 'gateway'",
        'model?': 'string',
        'mac?': 'string',
        'version?': 'string',
        'power_constrained?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ip address?': 'string.ip.v4',
        'mxtunnel_status?': "'up' | 'down'",
        'mxedge_id?': 'string.uuid',
        'lldp_system_name?': 'string',
        'lldp_system_desc?': 'string',
        'lldp_port_id?': 'string',
        'lldp_mgmt_addr?': 'string',
        'band_24_channel?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'band_5_channel?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'band_6_channel?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'eth0_port_speed?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': "'timestamp' | 'mac' | 'model' | 'sku'",
        'desc-sort?': "'timestamp' | 'mac' | 'model' | 'sku'",
        'stats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/upgrade',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'status?':
          "'downloading' | 'completed' | 'created' | 'downloaded' | 'upgrading' | 'cancelled' | 'failed'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/upgrade',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', DeviceUpgradeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/upgrade/:upgrade_id',
    sValidator('param', type({ site_id: 'string.uuid', upgrade_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/upgrade/:upgrade_id/cancel',
    sValidator('param', type({ site_id: 'string.uuid', upgrade_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/versions',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('query', type({ 'type?': "'ap' | 'switch' | 'gateway'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/zerioze',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', type({ password: type('string').describe('FIPS zeroize password') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/:device_id',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator('json', type(type(DeviceApSchema).or(DeviceSwitchSchema)).or(DeviceGatewaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/arp',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/bounce_port',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'port?': type('string').describe('the port to bounce'),
        'ports?': type('string[]').describe('list of ports to bounce'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/cable_test',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator('json', type({ port: type('string').describe('the port to run the cable test') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/check_radius_server',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        password: type('string').describe('Specify the password associated with the username'),
        'profile?': type('string').describe(
          'Specify the access profile associated with the subscriber',
        ),
        user: type('string').describe('Specify the subscriber username to test'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/clear_arp',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/clear_bgp',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        neighbor: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('neighbor ip-address or `all`'),
        'type?': "'in' | 'out' | 'hard' | 'soft'",
        'vrf?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('vrf name'),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/clear_bpdu_error',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'port?': type('string').describe(
          'the port on which to clear the detected BPDU error, or `all` for all ports',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/clear_macs',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'ports?': type('string[]').describe(
          'the ports on which to clear the detected BPDU error, or `["all"]` for all ports',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/:device_id/config_cmd',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator('query', type({ 'sort?': "'true' | 'false'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id/ha',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'mac?': type('string').describe(
          "when `op` ==`replacement_nodeX`, new node1\n's MAC, the device has to be standalone and assigned to the same site",
        ),
        op: "'swap' | 'replace_node1'",
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/ha',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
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
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id/ha',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/image:image_number',
    sValidator(
      'param',
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        image_number: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('form', ImageUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id/image:image_number',
    sValidator(
      'param',
      type({
        site_id: 'string.uuid',
        device_id: 'string.uuid',
        image_number: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/:device_id/iot',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id/iot',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator(
      'json',
      type({ '[string]': 'number.integer' }).describe(
        'the property key is the IoT port name (e.g A0)',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id/local_port_config',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator('json', JunosPortConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id/local_port_config',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/locate',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/ping',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'count?': 'number.integer',
        'egress_interface?': type('string').describe(
          'Interface through which packet needs to egress',
        ),
        host: 'string.ip.v4',
        'size?': 'number.integer >= 56 & number.integer <= 65535',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/poll_stats',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/release_dhcp',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        port: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The nework interface on which to release the current DHCP release'),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/request_ztp_password',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/resolve_dns',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/restart',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'member?': type('string').describe('optional for VC member'),
        'node?': type('string').describe(
          'only for SSR: if node is not present, both nodes are restarted\nfor other devices: node should not be present',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/service_ping',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'count?': 'number.integer',
        host: 'string.ip.v4',
        service: type('string').describe('ping packet takes the same path as the service'),
        'size?': 'number.integer >= 56 & number.integer <= 65535',
        'tenant?': type('string').describe('tenant context in which the packet is sent'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/show_route',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'neighbor?': 'string',
        'prefix?': type('string').describe('route prefix'),
        'protocol?': type('string').describe('only bgp is supported'),
        'route?': type("'received' | 'advertised'").describe(
          'if specified, dump both received and advertised\n* for SSR, show bgp neighbors 10.250.18.202 received-routes/advertised-routes\n* for SRX, show route receive-protocol/advertise-protocol bgp 192.168.255.12',
        ),
        'vrf_name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/show_session',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string' })),
    sValidator(
      'json',
      type({
        'service_name?': type('string').describe(
          'The exact service name for which to display the active sessions',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/snapshot',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/support',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/synthetic_test',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'hostname?': type('string').describe('if `type`==`dns`'),
        'ip?': type('string').describe('if `type`==`arp`'),
        'password?': type('string').describe('if `type`==`radius`'),
        'type?': "'dns' | 'arp' | 'dhcp' | 'curl' | 'radius' | 'speedtest' | 'dhcp6'",
        'url?': type('string').describe('if `type`==`curl`'),
        'username?': type('string').describe('if `type`==`radius`'),
        'vlan_id?': 'number.integer',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/traceroute',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'host?': type('string').describe('host name'),
        'port?': type('number.integer').describe('when protocol=udp, the udp port to use'),
        'protocol?': type("'udp' | 'icmp'").describe('udp (default) /icmp'),
        'timeout?': type('number.integer').describe(
          'maximum time in seconds to wait for the response',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/unlocate',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/upgrade',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator('json', type({ version: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/:device_id/vc',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id/vc',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator('json', DeviceSwitchVcSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/vc',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator('json', DeviceSwitchVcSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id/vc',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/vc/vc_port',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        members: type(type(type({ member: 'number', 'vc_ports?': 'string[]' })).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        op: "'set' | 'delete'",
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/events/fast_roam',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'type?': "'success' | 'fail' | 'none'",
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/events/interference',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/events/system/count',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'distinct?': "'type'",
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/events/system/search',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'type?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/evpn_topologies',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/evpn_topologies',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', JunosEvpnTopologySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/evpn_topologies/:evpn_topology_id',
    sValidator('param', type({ site_id: 'string.uuid', evpn_topology_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/evpn_topologies/:evpn_topology_id',
    sValidator('param', type({ site_id: 'string.uuid', evpn_topology_id: 'string.uuid' })),
    sValidator('json', JunosEvpnTopologySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/evpn_topologies/:evpn_topology_id',
    sValidator('param', type({ site_id: 'string.uuid', evpn_topology_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/guests',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('query', type({ 'wlan_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/guests/count',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'distinct?': "'auth_method' | 'ssid' | 'company'",
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/guests/search',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'wlan_id?': 'string',
        'auth_method?': 'string',
        'ssid?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/guests/:guest_mac',
    sValidator(
      'param',
      type({ site_id: 'string.uuid', guest_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/guests/:guest_mac',
    sValidator(
      'param',
      type({ site_id: 'string.uuid', guest_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }),
    ),
    sValidator('json', GuestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/guests/:guest_mac',
    sValidator(
      'param',
      type({ site_id: 'string.uuid', guest_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/insights/client/:client_mac/:metric',
    sValidator(
      'param',
      type({
        site_id: 'string.uuid',
        client_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
        metric: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
        'interval?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/insights/device/:device_mac/:metric',
    sValidator(
      'param',
      type({
        site_id: 'string.uuid',
        metric: 'string',
        device_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
        'interval?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/insights/rogues',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'type?': "'honeypot' | 'lan' | 'others' | 'spoof'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
        'interval?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/insights/rogues/clients',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
        'interval?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/insights/:metric',
    sValidator('param', type({ site_id: 'string.uuid', metric: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
        'interval?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/licenses/usages',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/location/coverage',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'map_id?': 'string',
        'type?': "'sdkclient' | 'client' | 'asset'",
        'duration?': "'1d' | '5h' | '1h' | '30m'",
        'resolution?': "'default' | 'fine'",
        'client_type?': 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/location/ml/current',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('query', type({ 'map_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/location/ml/defaults',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/location/ml/device/:device_id',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator('json', ModelMlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/location/ml/device/:device_id',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/location/ml/map/:map_id',
    sValidator('param', type({ site_id: 'string.uuid', map_id: 'string.uuid' })),
    sValidator('json', ModelMlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/location/ml/map/:map_id',
    sValidator('param', type({ site_id: 'string.uuid', map_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/location/ml/reset/map/:map_id',
    sValidator('param', type({ site_id: 'string.uuid', map_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/location/ml/updates',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'device_id?': 'string',
        'map_ip?': 'string',
        'client_type?': 'string',
        'duration?': 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'interval?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/maps',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', MapSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/import',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'form',
      type({
        'auto_deviceprofile_assignment?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('boolean, whether to auto assign device to deviceprofile by name'),
        'csv?': type('File').describe('csv file for ap name mapping, optional'),
        'file?': 'File',
        'json?': type({
          'import_all_floorpans?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
          'import_height?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'import_orientation?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
          site_id: 'string.uuid',
          vendor_name: "'ekahau' | 'ibwave'",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/maps/:map_id',
    sValidator('param', type({ site_id: 'string.uuid', map_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/maps/:map_id',
    sValidator('param', type({ site_id: 'string.uuid', map_id: 'string.uuid' })),
    sValidator('json', MapSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/maps/:map_id',
    sValidator('param', type({ site_id: 'string.uuid', map_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/auto_orient',
    sValidator('param', type({ map_id: 'string.uuid', site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/maps/:map_id/auto_orient',
    sValidator('param', type({ map_id: 'string.uuid', site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/maps/:map_id/auto_placement',
    sValidator('param', type({ site_id: 'string.uuid', map_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/auto_placement',
    sValidator('param', type({ site_id: 'string.uuid', map_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'device_ids?': type('string[]').describe('list of device macs'),
        'force_collection?': type('boolean').describe(
          '* If `force_collection`==`false`: the API Iattempts to start localization with existing data. \n* If `force_collection`==`true`: maintenance the API attempts to start orchestration.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/maps/:map_id/auto_placement',
    sValidator('param', type({ site_id: 'string.uuid', map_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/clear_auto_orient',
    sValidator('param', type({ site_id: 'string.uuid', map_id: 'string.uuid' })),
    sValidator('json', type({ 'device_ids?': type('string[]').describe('list of device macs') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/clear_autoplacement',
    sValidator('param', type({ site_id: 'string.uuid', map_id: 'string.uuid' })),
    sValidator('json', type({ 'device_ids?': type('string[]').describe('list of device macs') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/image',
    sValidator('param', type({ site_id: 'string.uuid', map_id: 'string.uuid' })),
    sValidator('form', ImageUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/maps/:map_id/image',
    sValidator('param', type({ site_id: 'string.uuid', map_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/replace',
    sValidator('param', type({ site_id: 'string.uuid', map_id: 'string.uuid' })),
    sValidator(
      'form',
      type({
        file: type('File').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'json?': type({
          'transform?': type({
            'rotate?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
            'scale?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
            'x?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
            'y?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          }).describe(
            'If `transform` is provided, all the locations of the objects on the map (AP, Zone, Vbeacon, Beacon) will be transformed as well (relative to the new Map)',
          ),
        }),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/revert_auto_orient',
    sValidator('param', type({ site_id: 'string.uuid', map_id: 'string.uuid' })),
    sValidator('json', type({ 'device_ids?': type('string[]').describe('list of device macs') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/revert_autoplacement',
    sValidator('param', type({ site_id: 'string.uuid', map_id: 'string.uuid' })),
    sValidator('json', type({ 'device_ids?': type('string[]').describe('list of device macs') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/set_map',
    sValidator('param', type({ site_id: 'string.uuid', map_id: 'string.uuid' })),
    sValidator('json', type({ 'device_ids?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/wayfinding/import',
    sValidator('param', type({ site_id: 'string.uuid', map_id: 'string.uuid' })),
    sValidator(
      'json',
      type(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/mxedges',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/mxedges',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', MxedgeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/mxedges/:mxedge_id',
    sValidator('param', type({ site_id: 'string.uuid', mxedge_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/mxedges/:mxedge_id',
    sValidator('param', type({ site_id: 'string.uuid', mxedge_id: 'string.uuid' })),
    sValidator('json', MxedgeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/mxedges/:mxedge_id',
    sValidator('param', type({ site_id: 'string.uuid', mxedge_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/mxedges/:mxedge_id/support',
    sValidator('param', type({ site_id: 'string', mxedge_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/mxtunnels/:mxtunnel_id/preempt_aps',
    sValidator('param', type({ site_id: 'string', mxtunnel_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/otherdevices',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'vendor?': 'string',
        'mac?': 'string',
        'serial?': 'string',
        'model?': 'string',
        'name?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/pcaps',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
        'client_mac?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/pcaps/capture',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/pcaps/capture',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', CaptureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/pcaps/capture',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/psks',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'ssid?': 'string',
        'role?': 'string',
        'name?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/psks',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', type(PskSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/psks',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', PskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/psks/import',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', type(PskSchema).array()),
    sValidator('form', type({ 'file?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/psks/:psk_id',
    sValidator('param', type({ site_id: 'string.uuid', psk_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/psks/:psk_id',
    sValidator('param', type({ site_id: 'string.uuid', psk_id: 'string.uuid' })),
    sValidator('json', PskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/psks/:psk_id',
    sValidator('param', type({ site_id: 'string.uuid', psk_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rfdiags',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/rfdiags',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', RfdiagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id',
    sValidator('param', type({ site_id: 'string.uuid', rfdiag_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id',
    sValidator('param', type({ site_id: 'string.uuid', rfdiag_id: 'string.uuid' })),
    sValidator('json', RfdiagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id',
    sValidator('param', type({ site_id: 'string.uuid', rfdiag_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id/download',
    sValidator('param', type({ site_id: 'string.uuid', rfdiag_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id/stop',
    sValidator('param', type({ site_id: 'string.uuid', rfdiag_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rogues/events/count',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'distinct?': "'bssid' | 'ssid' | 'ap' | 'type'",
        'type?': "'honeypot' | 'lan' | 'others' | 'spoof'",
        'ssid?': 'string',
        'bssid?': 'string',
        'ap_mac?': 'string',
        'channel?': 'string',
        'seen_on_lan?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rogues/events/search',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'type?': "'honeypot' | 'lan' | 'others' | 'spoof'",
        'ssid?': 'string',
        'bssid?': 'string',
        'ap_mac?': 'string',
        'channel?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'seen_on_lan?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rogues/:rogue_bssid',
    sValidator(
      'param',
      type({ site_id: 'string.uuid', rogue_bssid: type('string').and(/^[0-9a-fA-F]{12}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/rogues/:rogue_bssid/deauth_clients',
    sValidator(
      'param',
      type({ site_id: 'string.uuid', rogue_bssid: type('string').and(/^[0-9a-fA-F]{12}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rrm/current',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rrm/current/devices/:device_id/band/:band',
    sValidator(
      'param',
      type({ site_id: 'string.uuid', device_id: 'string.uuid', band: "'24' | '5' | '6'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rrm/events',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        band: "'24' | '5' | '6'",
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/rrm/optimize',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', type({ bands: type('string[]').describe('list of bands') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rssizones',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/rssizones',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', RssizoneSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rssizones/:rssizone_id',
    sValidator('param', type({ site_id: 'string.uuid', rssizone_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/rssizones/:rssizone_id',
    sValidator('param', type({ site_id: 'string.uuid', rssizone_id: 'string.uuid' })),
    sValidator('json', RssizoneSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/rssizones/:rssizone_id',
    sValidator('param', type({ site_id: 'string.uuid', rssizone_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/setting',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/setting',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', SiteSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/setting/blacklist',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/setting/blacklist',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/setting/watched_station',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/setting/watched_station',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/setting/whitelist',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/setting/whitelist',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/skyatp/events/count',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'distinct?': "'type' | 'mac' | 'device_mac' | 'threat_level'",
        'type?': 'string',
        'mac?': 'string',
        'device_mac?': 'string',
        'threat_level?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ip address?': 'string.ip.v4',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/skyatp/events/search',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'type?': 'string',
        'mac?': 'string',
        'device_mac?': 'string',
        'threat_level?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ip address?': 'string.ip.v4',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/classifier/:classifier/summary',
    sValidator(
      'param',
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'ap' | 'switch' | 'gateway' | 'client'",
        scope_id: 'string',
        metric: 'string',
        classifier: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/classifiers',
    sValidator(
      'param',
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'ap' | 'switch' | 'gateway' | 'client'",
        scope_id: 'string',
        metric: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/histogram',
    sValidator(
      'param',
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'ap' | 'switch' | 'gateway' | 'client'",
        scope_id: 'string',
        metric: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impact-summary',
    sValidator(
      'param',
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'ap' | 'switch' | 'gateway' | 'client'",
        scope_id: 'string',
        metric: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
        'fields?':
          "'wlan' | 'device_type' | 'device_os' | 'band' | 'ap' | 'server' | 'mxedge' | 'switch' | 'client' | 'vlan' | 'interface' | 'chassis' | 'gateway' | 'peer_path' | 'gateway_zones'",
        'classifier?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-applications',
    sValidator(
      'param',
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'switch' | 'gateway'",
        scope_id: 'string.uuid',
        metric: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
        'classifier?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-aps',
    sValidator(
      'param',
      type({ site_id: 'string.uuid', scope: "'site'", scope_id: 'string.uuid', metric: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
        'classifier?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-chassis',
    sValidator(
      'param',
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'switch' | 'gateway'",
        scope_id: 'string.uuid',
        metric: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
        'classifier?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-clients',
    sValidator(
      'param',
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'switch' | 'gateway'",
        scope_id: 'string.uuid',
        metric: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
        'classifier?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-gateways',
    sValidator(
      'param',
      type({ site_id: 'string.uuid', scope: "'site'", scope_id: 'string.uuid', metric: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
        'classifier?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-interfaces',
    sValidator(
      'param',
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'switch' | 'gateway'",
        scope_id: 'string.uuid',
        metric: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
        'classifier?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-switches',
    sValidator(
      'param',
      type({ site_id: 'string.uuid', scope: "'site'", scope_id: 'string.uuid', metric: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
        'classifier?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-users',
    sValidator(
      'param',
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'ap'",
        scope_id: 'string.uuid',
        metric: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
        'classifier?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/summary',
    sValidator(
      'param',
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'ap' | 'switch' | 'gateway' | 'client'",
        scope_id: 'string',
        metric: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/threshold',
    sValidator(
      'param',
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'ap' | 'switch' | 'gateway' | 'client'",
        scope_id: 'string',
        metric: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/threshold',
    sValidator(
      'param',
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'ap' | 'switch' | 'gateway' | 'client'",
        scope_id: 'string',
        metric: 'string',
      }),
    ),
    sValidator('json', SleThresholdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/threshold',
    sValidator(
      'param',
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'ap' | 'switch' | 'gateway' | 'client'",
        scope_id: 'string',
        metric: 'string',
      }),
    ),
    sValidator('json', SleThresholdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metrics',
    sValidator(
      'param',
      type({
        site_id: 'string.uuid',
        scope: "'site' | 'ap' | 'switch' | 'gateway' | 'client'",
        scope_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/ssr/upgrade/:upgrade_id',
    sValidator('param', type({ site_id: 'string.uuid', upgrade_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/ssr/:device_id/upgrade',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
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
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/apps/count',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'distinct?':
          "'ap' | 'wcid' | 'ssid' | 'wlan_id app' | 'device_mac' | 'src_ip' | 'port_id' | 'app' | 'category' | 'service'",
        'device_mac?': 'string',
        'app?': 'string',
        'wired?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/assets',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/assets/asset_id',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/assets/count',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'distinct?':
          "'mac' | 'map_id' | 'ibeacon_uuid' | 'ibeacon_major' | 'ibeacon_minor' | 'eddystone_uid_namespace' | 'eddystone_uid_instance' | 'eddystone_url' | 'by' | 'name' | 'device_name'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/assets/search',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'mac?': 'string',
        'map_id?': 'string.uuid',
        'ibeacon_uuid?': 'string.uuid',
        'ibeacon_major?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ibeacon_minor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'eddystone_uid_namespace?': 'string',
        'eddystone_uid_instance?': 'string',
        'eddystone_url?': 'string',
        'device_name?': 'string',
        'by?': 'string',
        'name?': 'string',
        'ap_mac?': 'string',
        'beam?': 'string',
        'rssi?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/beacons',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/bgp_peers/count',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('query', type({ 'state?': 'string', 'distinct?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/bgp_peers/search',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/calls/count',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({ 'distrinct?': "'mac'", 'app?': 'string', 'start?': 'string', 'end?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/calls/search',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'mac?': 'string',
        'app?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/clients',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'wired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/clients/:client_mac',
    sValidator(
      'param',
      type({ site_id: 'string.uuid', client_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }),
    ),
    sValidator(
      'query',
      type({
        'wired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/devices',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
        'type?': "'ap' | 'switch' | 'gateways' | 'all'",
        'status?': "'all' | 'connected' | 'disconnected'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/devices/:device_id',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/devices/:device_id/clients',
    sValidator('param', type({ site_id: 'string.uuid', device_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_assets',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_switch_metrics/search',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'scope?': "'site' | 'switch'",
        'type?':
          "'inactive_wired_vlans' | 'switch_ap_affinity' | 'poe_compliance' | 'version_compliance'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_switches/count',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'distinct?': "'system_name' | 'version' | 'model' | 'mgmt_addr'",
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_switches/metrics',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('query', type({ 'threshold?': 'string', 'system_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_switches/search',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'adopted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'system_name?': 'string',
        'hostname?': 'string',
        'vendor?': 'string',
        'model?': 'string',
        'version?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/filtered_assets',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'duration?': 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/gateways/metrics',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/maps/:map_id/clients',
    sValidator('param', type({ site_id: 'string.uuid', map_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/maps/:map_id/discovered_assets',
    sValidator('param', type({ site_id: 'string.uuid', map_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/maps/:map_id/sdkclients',
    sValidator('param', type({ site_id: 'string.uuid', map_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/maps/:map_id/unconnected_clients',
    sValidator('param', type({ site_id: 'string.uuid', map_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/mxedges',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/mxedges/:mxedge_id',
    sValidator('param', type({ site_id: 'string.uuid', mxedge_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/ports/count',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'distinct?':
          "'port_id' | 'port_mac' | 'full_duplex' | 'mac' | 'neighbor_mac' | 'neighbor_port_desc' | 'neighbor_system_name' | 'poe_disabled' | 'poe_mode' | 'poe_on' | 'speed' | 'up'",
        'full_duplex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mac?': 'string',
        'neighbor_mac?': 'string',
        'neighbor_port_desc?': 'string',
        'neighbor_system_name?': 'string',
        'poe_disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'poe_mode?': 'string',
        'poe_on?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'port_id?': 'string',
        'port_mac?': 'string',
        'power_draw?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'tx_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_bytes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tx_bps?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_bps?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tx_mcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tx_bcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_mcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_bcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'speed?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'stp_state?': "'forwarding' | 'blocking' | 'learning' | 'listening' | 'disabled'",
        'stp_role?': "'designated' | 'backup' | 'alternate' | 'root' | 'root-prevented'",
        'auth_state?': "'init' | 'authenticated' | 'authenticating' | 'held'",
        'up?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/ports/search',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'full_duplex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mac?': 'string',
        'neighbor_mac?': 'string',
        'neighbor_port_desc?': 'string',
        'neighbor_system_name?': 'string',
        'poe_disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'poe_mode?': 'string',
        'poe_on?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'port_id?': 'string',
        'port_mac?': 'string',
        'power_draw?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'tx_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_bytes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tx_bps?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_bps?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tx_errors?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_errors?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tx_mcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tx_bcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_mcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_bcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'speed?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mac_limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mac_count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'up?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'stp_state?': "'forwarding' | 'blocking' | 'learning' | 'listening' | 'disabled'",
        'stp_role?': "'designated' | 'backup' | 'alternate' | 'root' | 'root-prevented'",
        'xcvr_part_number?': 'string',
        'auth_state?': "'init' | 'authenticated' | 'authenticating' | 'held'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/sdkclients/:sdkclient_id',
    sValidator('param', type({ site_id: 'string.uuid', sdkclient_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/switch_ports/count',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'distinct?':
          "'port_id' | 'port_mac' | 'full_duplex' | 'mac' | 'neighbor_mac' | 'neighbor_port_desc' | 'neighbor_system_name' | 'poe_disabled' | 'poe_mode' | 'poe_on' | 'speed' | 'up'",
        'full_duplex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mac?': 'string',
        'neighbor_mac?': 'string',
        'neighbor_port_desc?': 'string',
        'neighbor_system_name?': 'string',
        'poe_disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'poe_mode?': 'string',
        'poe_on?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'port_id?': 'string',
        'port_mac?': 'string',
        'power_draw?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'tx_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_bytes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tx_bps?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_bps?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tx_mcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tx_bcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_mcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_bcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'speed?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'stp_state?': "'forwarding' | 'blocking' | 'learning' | 'listening' | 'disabled'",
        'stp_role?': "'designated' | 'backup' | 'alternate' | 'root' | 'root-prevented'",
        'auth_state?': "'init' | 'authenticated' | 'authenticating' | 'held'",
        'up?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/switch_ports/search',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'full_duplex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mac?': 'string',
        'neighbor_mac?': 'string',
        'neighbor_port_desc?': 'string',
        'neighbor_system_name?': 'string',
        'poe_disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'poe_mode?': 'string',
        'poe_on?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'port_id?': 'string',
        'port_mac?': 'string',
        'power_draw?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'tx_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_bytes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tx_bps?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_bps?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tx_mcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tx_bcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_mcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rx_bcast_pkts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'speed?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'stp_state?': "'forwarding' | 'blocking' | 'learning' | 'listening' | 'disabled'",
        'stp_role?': "'designated' | 'backup' | 'alternate' | 'root' | 'root-prevented'",
        'auth_state?': "'init' | 'authenticated' | 'authenticating' | 'held'",
        'up?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/switches/metrics',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/wxrules',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/zones',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('query', type({ 'map_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/:zone_type/:zone_id',
    sValidator(
      'param',
      type({ site_id: 'string.uuid', zone_type: "'zones' | 'rssizones'", zone_id: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/subscriptions',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/subscriptions',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/synthetic_test',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/synthetic_test',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', type({ 'email?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/uisettings',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/uisettings',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', CurdUiSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/uisettings/derived',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/uisettings/:uisetting_id',
    sValidator('param', type({ site_id: 'string.uuid', uisetting_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/uisettings/:uisetting_id',
    sValidator('param', type({ site_id: 'string.uuid', uisetting_id: 'string.uuid' })),
    sValidator('json', CurdUiSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/uisettings/:uisetting_id',
    sValidator('param', type({ site_id: 'string.uuid', uisetting_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/vbeacons',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/vbeacons',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', VbeaconSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/vbeacons/:vbeacon_id',
    sValidator('param', type({ site_id: 'string.uuid', vbeacon_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/vbeacons/:vbeacon_id',
    sValidator('param', type({ site_id: 'string.uuid', vbeacon_id: 'string.uuid' })),
    sValidator('json', VbeaconSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/vbeacons/:vbeacon_id',
    sValidator('param', type({ site_id: 'string.uuid', vbeacon_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/webhooks',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/webhooks',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/webhooks/:webhook_id',
    sValidator('param', type({ site_id: 'string.uuid', webhook_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/webhooks/:webhook_id',
    sValidator('param', type({ site_id: 'string.uuid', webhook_id: 'string.uuid' })),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/webhooks/:webhook_id',
    sValidator('param', type({ site_id: 'string.uuid', webhook_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/webhooks/:webhook_id/ping',
    sValidator('param', type({ site_id: 'string.uuid', webhook_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wired_clients/count',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'distinct?': "'port_id' | 'vlan' | 'mac'",
        'mac?': 'string',
        'device_mac?': 'string',
        'port_id?': 'string',
        'vlan?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wired_clients/search',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'device_mac?': 'string',
        'mac?': 'string',
        'port_id?': 'string',
        'vlan?': 'string',
        'ip address?': 'string.ip.v4',
        'manufacture?': 'string',
        'text?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wlans',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wlans',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', WlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wlans/derived',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'resolve?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wlans/:wlan_id',
    sValidator('param', type({ site_id: 'string.uuid', wlan_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/wlans/:wlan_id',
    sValidator('param', type({ site_id: 'string.uuid', wlan_id: 'string.uuid' })),
    sValidator('json', WlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/wlans/:wlan_id',
    sValidator('param', type({ site_id: 'string.uuid', wlan_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wlans/:wlan_id/portal_image',
    sValidator('param', type({ site_id: 'string.uuid', wlan_id: 'string.uuid' })),
    sValidator('form', ImageUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/wlans/:wlan_id/portal_template',
    sValidator('param', type({ site_id: 'string.uuid', wlan_id: 'string.uuid' })),
    sValidator('json', WlanPortalTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxrules',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wxrules',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', WxlanRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxrules/derived',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxrules/:wxrules_id',
    sValidator('param', type({ site_id: 'string.uuid', wxrules_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/wxrules/:wxrules_id',
    sValidator('param', type({ site_id: 'string.uuid', wxrules_id: 'string.uuid' })),
    sValidator('json', WxlanRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/wxrules/:wxrules_id',
    sValidator('param', type({ site_id: 'string.uuid', wxrules_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtags',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wxtags',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', WxlanTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtags/apps',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtags/:wxtag_id',
    sValidator('param', type({ site_id: 'string.uuid', wxtag_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/wxtags/:wxtag_id',
    sValidator('param', type({ site_id: 'string.uuid', wxtag_id: 'string.uuid' })),
    sValidator('json', WxlanTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/wxtags/:wxtag_id',
    sValidator('param', type({ site_id: 'string.uuid', wxtag_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtags/:wxtag_id/clients',
    sValidator('param', type({ site_id: 'string.uuid', wxtag_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtunnels',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wxtunnels',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', WxlanTunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtunnels/:wxtunnel_id',
    sValidator('param', type({ site_id: 'string.uuid', wxtunnel_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/wxtunnels/:wxtunnel_id',
    sValidator('param', type({ site_id: 'string.uuid', wxtunnel_id: 'string.uuid' })),
    sValidator('json', WxlanTunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/wxtunnels/:wxtunnel_id',
    sValidator('param', type({ site_id: 'string.uuid', wxtunnel_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/zones',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/zones',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', ZoneSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/zones/:zone_id',
    sValidator('param', type({ site_id: 'string.uuid', zone_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/zones/:zone_id',
    sValidator('param', type({ site_id: 'string.uuid', zone_id: 'string.uuid' })),
    sValidator('json', ZoneSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/zones/:zone_id',
    sValidator('param', type({ site_id: 'string.uuid', zone_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/:zone_type/count',
    sValidator('param', type({ site_id: 'string.uuid', zone_type: "'zones' | 'rssizones'" })),
    sValidator(
      'query',
      type({
        'distinct?': "'user_type' | 'user' | 'scope_id' | 'scope'",
        'user_type?': "'client' | 'sdkclient' | 'asset'",
        'user?': 'string',
        'scope_id?': 'string',
        'scope?': "'site' | 'map' | 'zone' | 'rssizone'",
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/:zone_type/visits/search',
    sValidator('param', type({ site_id: 'string.uuid', zone_type: "'zones' | 'rssizones'" })),
    sValidator(
      'query',
      type({
        'user_type?': "'client' | 'sdkclient' | 'asset'",
        'user?': 'string',
        'scope_id?': 'string',
        'scope?': "'site' | 'map' | 'zone' | 'rssizone'",
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'duration?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/utils/test_telstra',
    sValidator(
      'json',
      type({
        telstra_client_id: type('string').describe('Telstra client id'),
        telstra_client_secret: type('string').describe('Telstra client secret'),
        to: type('string').describe('Phone number of the recipient of SMS with country code'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/utils/test_twilio',
    sValidator(
      'json',
      type({
        from: type('string').describe('One of the numbers you have in your Twilio account'),
        to: type('string').describe('Phone number of the recipient of SMS'),
        twilio_auth_token: type('string').describe('Auth Token associated with twilio account'),
        twilio_sid: type('string').describe('Twilio Account SID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
