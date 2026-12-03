import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        country_code: Type.Optional(Type.String({ pattern: '^[a-zA-Z]{2}$', examples: ['US'] })),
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
    tbValidator(
      'query',
      Type.Object({ model: Type.Optional(Type.String()), ha: Type.Optional(Type.String()) }),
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
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/deviceprofiles',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/devices',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/devices',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', ModelArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    tbValidator('json', InstallerDevicesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac/locate',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac/unlocate',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac/:image_name',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        image_name: Type.String(),
        device_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    tbValidator('form', ImageUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac/:image_name',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        image_name: Type.String(),
        device_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/rftemplates',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/secpolicies',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/sitegroups',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/sites',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/installer/orgs/:org_id/sites/:site_name',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: Type.String(),
      }),
    ),
    tbValidator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps/import',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: Type.String(),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        csv: Type.Optional(Type.String()),
        file: Type.Optional(Type.String()),
        json: Type.Optional(
          Type.Object({
            import_all_floorplans: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            import_height: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            import_orientation: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            vendor_name: Type.Union([Type.Literal('ibwave'), Type.Literal('ekahau')]),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps/:map_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: Type.String(),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', MapSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps/:map_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: Type.String(),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', MapSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps/:map_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: Type.String(),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/sites/:site_name/optimize',
    tbValidator('param', Type.Object({ site_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invite/verify/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/login',
    tbValidator(
      'json',
      Type.Object({
        email: Type.String(),
        password: Type.String(),
        two_factor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/login/lookup', tbValidator('json', ModelObjectEmailSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/login/oauth/:provider',
    tbValidator('param', Type.Object({ provider: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        forward: Type.Optional(
          Type.String({ examples: ['http://manage.mist.com/oauth/callback.html'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/login/oauth/:provider',
    tbValidator('param', Type.Object({ provider: Type.String() })),
    tbValidator('json', Type.Object({ code: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/login/oauth/:provider',
    tbValidator('param', Type.Object({ provider: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/login/two_factor',
    tbValidator('json', Type.Object({ two_factor: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/mobile/verify/:secret',
    tbValidator('param', Type.Object({ secret: Type.String() })),
    tbValidator('json', ModelObjectDeviceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/msps', tbValidator('json', MspSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/msps/:msp_id',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', MspSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/admins',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/admins/:admin_id',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/admins/:admin_id',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/admins/:admin_id',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/claim',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { code: Type.String({ minLength: 1, description: 'activation code' }) },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/insights/:metric',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        metric: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sle: Type.Optional(Type.String()),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        interval: Type.Optional(Type.String({ examples: ['10m'] })),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/inventory/:device_mac',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/invites',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/invites/:invite_id',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        invite_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/invites/:invite_id',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        invite_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/licenses',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/licenses',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        dst_org_id: Type.Optional(
          Type.String({
            minLength: 1,
            description: 'required if `op`==`amend`, destination org id',
          }),
        ),
        notes: Type.Optional(Type.String({ description: 'required if `op`== `annotate`' })),
        op: Type.Union([
          Type.Literal('amend'),
          Type.Literal('unamend'),
          Type.Literal('delete'),
          Type.Literal('annotate'),
        ]),
        quantity: Type.Optional(Type.Number({ description: 'required if `op`==`amend`' })),
        subscription_id: Type.Optional(
          Type.String({
            minLength: 1,
            description: 'required if `op`==`unamend` or `op`== `annotate`',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/logo',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', Type.Object({ logo_url: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/logo',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/logs',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        org_id: Type.Optional(Type.String()),
        admin_name: Type.Optional(Type.String()),
        message: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/logs/count',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union(
            [
              Type.Literal('admin_id'),
              Type.Literal('admin_name'),
              Type.Literal('message'),
              Type.Literal('org_id'),
            ],
            { default: 'admin_name' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/orggroups',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/orggroups',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', OrggroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/orggroups/:orggroup_id',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        orggroup_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/orggroups/:orggroup_id',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        orggroup_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', OrggroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/orggroups/:orggroup_id',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        orggroup_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/orgs',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/orgs',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        op: Type.Union([Type.Literal('assign'), Type.Literal('unassign')]),
        org_ids: Type.Array(Type.String(), { description: 'list of org_id' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/orgs',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', OrgSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/orgs/search',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String({ default: '' })),
        org_id: Type.Optional(Type.String({ format: 'uuid' })),
        sub_insufficient: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        trial_enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        usage_types: Type.Optional(Type.Array(Type.String())),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/orgs/:org_id',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/search',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Literal('orgs'),
        q: Type.Optional(Type.String({ examples: ['search'], default: '' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/ssoroles',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/ssoroles',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', SsoroleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/ssoroles/:ssorole_id',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ssorole_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', SsoroleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/ssoroles/:ssorole_id',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ssorole_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/ssos',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/ssos',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', SsoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/ssos/:sso_id',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', SsoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/ssos/:sso_id',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/ssos/:sso_id/failures',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/ssos/:sso_id/metadata',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/ssos/:sso_id/metadata.xml',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/stats/licenses',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/stats/orgs',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/tickets',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/tickets/count',
    tbValidator(
      'param',
      Type.Object({
        msp_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union([Type.Literal('status'), Type.Literal('type'), Type.Literal('org_id')], {
            default: 'status',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/orgs', tbValidator('json', OrgSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/orgs/:org_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', OrgSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/128routers/register_cmd',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/admins',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/admins/:admin_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/admins/:admin_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/ack',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        alarm_ids: Type.Array(Type.String({ format: 'uuid' })),
        note: Type.Optional(Type.String({ description: 'Some text note describing the intent' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/ack_all',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/alarms/count',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/alarms/search',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        site_id: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/unack',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        alarm_ids: Type.Array(Type.String({ format: 'uuid' })),
        note: Type.Optional(Type.String({ description: 'Some text note describing the intent' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/unack_all',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/:alarm_id/ack',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarm_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/alarmtemplates',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarmtemplates',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', AlarmtemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarmtemplates/suppress',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          applies: Type.Object(
            {
              org_id: Type.String({
                format: 'uuid',
                minLength: 1,
                description:
                  'UUID of the current org (if provided, the alarms will be suppressed at org level)',
              }),
              site_ids: Type.Array(Type.String({ format: 'uuid' }), {
                description:
                  'List of UUID of the sites within the org (if provided, the alarms will be suppressed for all the mentioned sites under the org)',
              }),
              sitegroup_ids: Type.Array(Type.String({ format: 'uuid' }), {
                description:
                  'List of UUID of the site groups within the org (if provided, the alarms will be suppressed for all the sites under those site groups)',
              }),
            },
            {
              description:
                'Object defines the scope (within the org e.g. whole org, and/or some site-groups, and/or some sites) for which the alarm service has to be suppressed for some `duration`',
            },
          ),
          duration: Type.Optional(
            Type.Number({
              minimum: 0,
              maximum: 86400,
              description: 'duration, in seconds',
              default: 60,
            }),
          ),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/alarmtemplates/:alarmtemplate_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarmtemplate_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/alarmtemplates/:alarmtemplate_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarmtemplate_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', AlarmtemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/alarmtemplates/:alarmtemplate_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarmtemplate_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/apitokens',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/apitokens',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ minLength: 1 }),
          privileges: Type.Array(
            Type.Object({
              role: Type.Union([
                Type.Literal('admin'),
                Type.Literal('write'),
                Type.Literal('read'),
              ]),
              scope: Type.Union([
                Type.Literal('site'),
                Type.Literal('org'),
                Type.Literal('sitegroup'),
              ]),
              site_id: Type.String({ format: 'uuid', description: 'if `scope`==`site`' }),
              sitegroup_id: Type.Optional(
                Type.String({ format: 'uuid', description: 'if `scope`==`sitegroup`' }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/apitokens/:apitoken_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        apitoken_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/apitokens/:apitoken_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        apitoken_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', ApitokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/apitokens/:apitoken_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        apitoken_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/aptemplates',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/aptemplates',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', AptemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/aptemplates/:aptemplate_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        aptemplate_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/aptemplates/:aptemplate_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        aptemplate_id: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', AptemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/aptemplates/:aptemplate_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        aptemplate_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/assetfilters',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/assetfilters',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', AssetFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/assetfilters/:assetfilter_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        assetfilter_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/assetfilters/:assetfilter_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        assetfilter_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', AssetFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/assetfilters/:assetfilter_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        assetfilter_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/assets',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/assets',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/assets/import',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object({ mac: Type.String({ minLength: 1 }), name: Type.String({ minLength: 1 }) }),
        { minItems: 1, uniqueItems: true, description: '' },
      ),
    ),
    tbValidator(
      'form',
      Type.Object({ file: Type.Optional(Type.String({ description: 'CSV file' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/assets/:asset_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        asset_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/assets/:asset_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        asset_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/assets/:asset_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        asset_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/call/events/count',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(Type.Union([Type.Literal('type'), Type.Literal('app')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/call/events/search',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.String()),
        ap: Type.Optional(Type.String()),
        mac: Type.Optional(Type.String()),
        app: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/cert',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/cert/regenerate',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/claim',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        code: Type.String({ description: 'activation code' }),
        type: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('license'), Type.Literal('inventory')], {
            description: 'what to claim',
            default: 'all',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/clients/count',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union(
            [
              Type.Literal('mac'),
              Type.Literal('hostname'),
              Type.Literal('device'),
              Type.Literal('os'),
              Type.Literal('model'),
              Type.Literal('ap'),
              Type.Literal('vlan'),
              Type.Literal('ssid'),
              Type.Literal('ip'),
            ],
            { default: 'device' },
          ),
        ),
        mac: Type.Optional(Type.String()),
        hostname: Type.Optional(Type.String()),
        device: Type.Optional(Type.String()),
        os: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        ap: Type.Optional(Type.String()),
        vlan: Type.Optional(Type.String()),
        ssid: Type.Optional(Type.String()),
        'ip address': Type.Optional(Type.String({ format: 'ipv4', examples: ['192.168.1.1'] })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/clients/events/search',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.String()),
        reason_code: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ssid: Type.Optional(Type.String()),
        ap: Type.Optional(Type.String()),
        proto: Type.Optional(
          Type.Union([
            Type.Literal('b'),
            Type.Literal('g'),
            Type.Literal('n'),
            Type.Literal('ac'),
            Type.Literal('ax'),
            Type.Literal('a'),
          ]),
        ),
        band: Type.Optional(Type.Union([Type.Literal('24'), Type.Literal('5')])),
        wlan_id: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/clients/search',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        site_id: Type.Optional(Type.String()),
        mac: Type.Optional(Type.String()),
        'ip address': Type.Optional(Type.String({ format: 'ipv4', examples: ['192.168.1.1'] })),
        hostname: Type.Optional(Type.String()),
        device: Type.Optional(Type.String()),
        os: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        ap: Type.Optional(Type.String()),
        psk_id: Type.Optional(
          Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ),
        psk_name: Type.Optional(Type.String()),
        vlan: Type.Optional(Type.String()),
        ssid: Type.Optional(Type.String()),
        text: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/clients/sessions/count',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union(
            [
              Type.Literal('ssid'),
              Type.Literal('ap'),
              Type.Literal('ip'),
              Type.Literal('vlan'),
              Type.Literal('hostname'),
              Type.Literal('os'),
              Type.Literal('model'),
              Type.Literal('device'),
            ],
            { default: 'device' },
          ),
        ),
        ap: Type.Optional(Type.String()),
        band: Type.Optional(Type.Union([Type.Literal('24'), Type.Literal('5')])),
        client_family: Type.Optional(Type.String()),
        client_manufacture: Type.Optional(Type.String()),
        client_model: Type.Optional(Type.String()),
        client_os: Type.Optional(Type.String()),
        ssid: Type.Optional(Type.String()),
        wlan_id: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/clients/sessions/search',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ap: Type.Optional(Type.String()),
        band: Type.Optional(Type.Union([Type.Literal('24'), Type.Literal('5')])),
        client_family: Type.Optional(Type.String()),
        client_manufacture: Type.Optional(Type.String()),
        client_model: Type.Optional(Type.String()),
        client_username: Type.Optional(Type.String()),
        client_os: Type.Optional(Type.String()),
        ssid: Type.Optional(Type.String()),
        wlan_id: Type.Optional(Type.String()),
        psk_id: Type.Optional(
          Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ),
        psk_name: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/clone',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', Type.Object({ name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/crl',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/crl/truncate',
    tbValidator('param', Type.Object({ org_id: Type.String() })),
    tbValidator('json', Type.Object({ days: Type.Optional(Type.Integer({ default: 30 })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/deviceprofiles',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([Type.Literal('ap'), Type.Literal('switch'), Type.Literal('gateway')], {
            default: 'ap',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/deviceprofiles',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', DeviceprofileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        deviceprofile_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        deviceprofile_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', DeviceprofileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        deviceprofile_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id/assign',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        deviceprofile_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id/unassign',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        deviceprofile_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/count',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union(
            [
              Type.Literal('hostname'),
              Type.Literal('site_id'),
              Type.Literal('model'),
              Type.Literal('mac'),
              Type.Literal('version'),
              Type.Literal('ip'),
              Type.Literal('mxtunnel_status'),
              Type.Literal('mxedge_id'),
              Type.Literal('lldp_system_name'),
              Type.Literal('lldp_system_desc'),
              Type.Literal('lldp_port_id'),
              Type.Literal('lldp_mgmt_addr'),
            ],
            { default: 'model' },
          ),
        ),
        hostname: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        mac: Type.Optional(Type.String()),
        version: Type.Optional(Type.String()),
        'ip address': Type.Optional(Type.String({ format: 'ipv4', examples: ['192.168.1.1'] })),
        mxtunnel_status: Type.Optional(Type.Union([Type.Literal('up'), Type.Literal('down')])),
        mxedge_id: Type.Optional(Type.String()),
        lldp_system_name: Type.Optional(Type.String()),
        lldp_system_desc: Type.Optional(Type.String()),
        lldp_port_id: Type.Optional(Type.String()),
        lldp_mgmt_addr: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/events/count',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union(
            [
              Type.Literal('org_id'),
              Type.Literal('site_id'),
              Type.Literal('ap'),
              Type.Literal('apfw'),
              Type.Literal('model'),
              Type.Literal('text'),
              Type.Literal('timestamp'),
              Type.Literal('type'),
            ],
            { default: 'model' },
          ),
        ),
        site_id: Type.Optional(Type.String()),
        ap: Type.Optional(Type.String()),
        apfw: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        text: Type.Optional(Type.String()),
        timestamp: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/events/search',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        mac: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        text: Type.Optional(Type.String()),
        timestamp: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/last_config/count',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        device_type: Type.Optional(
          Type.Union([Type.Literal('ap'), Type.Literal('switch'), Type.Literal('gateway')], {
            default: 'ap',
          }),
        ),
        distinct: Type.Optional(
          Type.Union([
            Type.Literal('mac'),
            Type.Literal('version'),
            Type.Literal('name'),
            Type.Literal('site_id'),
          ]),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/last_config/search',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        device_type: Type.Optional(
          Type.Union([Type.Literal('ap'), Type.Literal('switch'), Type.Literal('gateway')], {
            default: 'ap',
          }),
        ),
        mac: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        version: Type.Optional(Type.String()),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/radio_macs',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/search',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        hostname: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        mac: Type.Optional(Type.String()),
        version: Type.Optional(Type.String()),
        power_constrained: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'ip address': Type.Optional(Type.String({ format: 'ipv4', examples: ['192.168.1.1'] })),
        mxtunnel_status: Type.Optional(Type.Union([Type.Literal('up'), Type.Literal('down')])),
        mxedge_id: Type.Optional(Type.String()),
        lldp_system_name: Type.Optional(Type.String()),
        lldp_system_desc: Type.Optional(Type.String()),
        lldp_port_id: Type.Optional(Type.String()),
        lldp_mgmt_addr: Type.Optional(Type.String()),
        band_24_bandwith: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        band_5_bandwith: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        band_6_bandwith: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        band_24_channel: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        band_5_channel: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        band_6_channel: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        eth0_port_speed: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/upgrade',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/devices/upgrade',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', DeviceUpgradeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/upgrade/:upgrade_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        upgrade_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/evpn_topologies',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/evpn_topologies',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', JunosEvpnTopologySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/evpn_topologies/:evpn_topology_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        evpn_topology_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/evpn_topologies/:evpn_topology_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        evpn_topology_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', JunosEvpnTopologySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/evpn_topologies/:evpn_topology_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        evpn_topology_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/gatewaytemplates',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/gatewaytemplates',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', GatewaytemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/gatewaytemplates/:gatewaytemplate_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        gatewaytemplate_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/gatewaytemplates/:gatewaytemplate_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        gatewaytemplate_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', GatewaytemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/gatewaytemplates/:gatewaytemplate_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        gatewaytemplate_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/guests',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/guests/count',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union([Type.Literal('auth_method'), Type.Literal('ssid'), Type.Literal('company')], {
            default: 'auth_method',
          }),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/guests/search',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        wlan_id: Type.Optional(Type.String()),
        auth_method: Type.Optional(Type.String()),
        ssid: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/guests/:guest_mac',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        guest_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/guests/:guest_mac',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        guest_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    tbValidator('json', GuestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/guests/:guest_mac',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        guest_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/insights/sites-sle',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sle: Type.Optional(
          Type.Union([Type.Literal('wan'), Type.Literal('wired'), Type.Literal('wifi')]),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        interval: Type.Optional(Type.String({ examples: ['10m'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/insights/:metric',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        metric: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sle: Type.Optional(Type.String()),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        interval: Type.Optional(Type.String({ examples: ['10m'] })),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/inventory',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        serial: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('ap'),
              Type.Literal('switch'),
              Type.Literal('gateway'),
              Type.Literal('mxedge'),
            ],
            { default: 'ap' },
          ),
        ),
        mac: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        vc_mac: Type.Optional(Type.String()),
        vc: Type.Optional(Type.String()),
        unassigned: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/inventory',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        disable_auto_config: Type.Optional(
          Type.Boolean({
            description:
              'if `op`==`assign`, a cloud-ready switch/gateway will be managed/configured by Mist by default, this disabled the behavior',
            default: false,
          }),
        ),
        macs: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'if `op`==`assign`, `op`==`unassign`,  `op`==`manage`or `op`==`unmanage` , list of MAC, e.g. ["5c5b350e0001"]',
          }),
        ),
        managed: Type.Optional(
          Type.Boolean({
            description:
              'if `op`==`assign`, an adopted switch/gateway will not be managed/configured by Mist by default, this enables the behavior',
            default: false,
          }),
        ),
        no_reassign: Type.Optional(
          Type.Boolean({
            description:
              'if `op`==`assign`, if true, treat site assignment against an already assigned AP as error',
          }),
        ),
        op: Type.Union(
          [
            Type.Literal('assign'),
            Type.Literal('unassign'),
            Type.Literal('delete'),
            Type.Literal('manage'),
            Type.Literal('unmanage'),
          ],
          {
            description:
              '* if `op`== `manage`: Upgrade to mist-managed\n* if `op`== `unmanage`: Downgrade to basic monitoring\n* if `op`== `assign`: Assign inventory to a site\n* if `op`== `unassign`: Unassign inventory to a site\n* if `op`== `delete`: Delete multiple inventory from org\n',
          },
        ),
        serials: Type.Optional(
          Type.Array(Type.String(), {
            description: 'if `op`==`delete`, list of serial numbers, e.g. ["FXLH2015150025"]',
          }),
        ),
        site_id: Type.Optional(
          Type.String({ format: 'uuid', description: 'if `op`==`assign`, target site id' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/inventory',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(Type.String({ examples: ['6JG8E-PTFV2-A9Z2N'] }), {
        minItems: 1,
        uniqueItems: true,
        description: 'List of device Claim Codes',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/inventory/reevaluate_auto_assignment',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/inventory/replace',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        discard: Type.Optional(
          Type.Array(Type.String(), { description: 'attributes that you don’t want to copy' }),
        ),
        inventory_mac: Type.String({
          description:
            'mac of the inventory that will be replacing the old one. It has to be claimed and unassigned.',
        }),
        mac: Type.String({ description: 'device mac' }),
        site_id: Type.String({
          format: 'uuid',
          description: 'the site_id of the device to be replaced',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/invites',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/invites/:invite_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        invite_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/invites/:invite_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        invite_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/jsi/devices',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        model: Type.Optional(Type.String()),
        serial: Type.Optional(Type.String()),
        mac: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/jsi/devices/outbound_ssh_cmd',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/jsi/devices/:device_mac/shell',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/jsi/devices/:device_mac/upgrade',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    tbValidator('json', Type.Object({ version: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/jsi/inventory',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        model: Type.Optional(Type.String()),
        serial: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/junos/register_cmd',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/licenses',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/licenses',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        amendment_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'if `op`==`unamend`, the ID of the operation to cancel',
          }),
        ),
        dst_org_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'if `op`==`amend`, the id of the org where the licence is moved',
          }),
        ),
        notes: Type.Optional(Type.String({ description: 'if `op`==`annotate`' })),
        op: Type.Union(
          [
            Type.Literal('amend'),
            Type.Literal('unamend'),
            Type.Literal('delete'),
            Type.Literal('annotate'),
          ],
          { description: 'to move a license, use the `amend` operation' },
        ),
        quantity: Type.Optional(
          Type.Integer({ description: 'if `op`==`amend`, the number of licences to mo' }),
        ),
        subscription_id: Type.Optional(
          Type.String({ description: 'if `op`==`amend`, the ID of the subscription to use' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/licenses/usages',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/logs',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        site_id: Type.Optional(Type.String()),
        admin_name: Type.Optional(Type.String()),
        message: Type.Optional(Type.String()),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/logs/count',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union(
            [
              Type.Literal('admin_id'),
              Type.Literal('admin_name'),
              Type.Literal('message'),
              Type.Literal('site_id'),
            ],
            { default: 'admin_name' },
          ),
        ),
        admin_id: Type.Optional(Type.String()),
        admin_name: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        message: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/maps/import',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        auto_deviceprofile_assignment: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        csv: Type.Optional(Type.String({ description: 'csv file for ap name mapping, optional' })),
        file: Type.Optional(Type.String()),
        json: Type.Optional(
          Type.Object({
            import_all_floorpans: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            import_height: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'true',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            import_orientation: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'true',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            site_id: Type.String({ format: 'uuid' }),
            vendor_name: Type.Union([Type.Literal('ekahau'), Type.Literal('ibwave')]),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxclusters',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxclusters',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', MxclusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxclusters/:mxcluster_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxcluster_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/mxclusters/:mxcluster_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxcluster_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', MxclusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/mxclusters/:mxcluster_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxcluster_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        for_sites: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('true'), Type.Literal('false')], {
            default: 'any',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', MxedgeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/assign',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ mxedge_ids: Type.Array(Type.String()), site_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/claim',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', Type.Object({ code: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/unassign',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', Type.Object({ mxedge_ids: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges/upgrade',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/upgrade',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        allow_downgrades: Type.Optional(
          Type.Object(
            {
              mxagent: Type.Optional(Type.Boolean({ default: false })),
              mxdas: Type.Optional(Type.Boolean({ default: false })),
              mxocproxy: Type.Optional(Type.Boolean({ default: false })),
              radsecproxy: Type.Optional(Type.Boolean({ default: false })),
              tunterm: Type.Optional(Type.Boolean({ default: false })),
            },
            {
              description:
                'whether downgrade is allowed when running version is higher than expected version for each service',
            },
          ),
        ),
        channel: Type.Optional(
          Type.Union([Type.Literal('stable'), Type.Literal('beta'), Type.Literal('alpha')], {
            description: 'upgrade channel to follow, stable (default) / beta / alpha',
            default: 'stable',
          }),
        ),
        distro: Type.Optional(
          Type.String({
            description:
              'distro upgrade, optional, to specific codename (e.g. bullseye) with highest qualified versions',
          }),
        ),
        mxedge_ids: Type.Array(Type.String({ format: 'uuid' }), {
          description:
            'list of mxedge IDs to upgrade. If not specified, it means all the org mxedges.',
        }),
        strategy: Type.Optional(
          Type.Union([Type.Literal('big_bang'), Type.Literal('serial')], {
            description: '* `big_bang`: upgrade all at once\n* `serial`: one at a time\n',
            default: 'big_bang',
          }),
        ),
        versions: Type.Optional(
          Type.Object(
            {
              mxagent: Type.String(),
              mxdas: Type.Optional(Type.String()),
              mxocproxy: Type.Optional(Type.String()),
              radsecproxy: Type.Optional(Type.String()),
              tunterm: Type.String(),
            },
            {
              description:
                'version to upgrade for each service, optional (ignored if distro upgrade)',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges/upgrade/:upgrade_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        upgrade_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges/version',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        channel: Type.Optional(
          Type.Union([Type.Literal('stable'), Type.Literal('beta'), Type.Literal('alpha')], {
            default: 'stable',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', MxedgeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/restart',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/services/tunterm/bounce_port',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        hold_time: Type.Optional(
          Type.Integer({
            description: 'in milli seconds, hold time between multiple port bounces',
          }),
        ),
        ports: Type.Array(Type.String(), { description: 'list of ports to bounce' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/services/:name/:action',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        name: Type.Union([
          Type.Literal('tunterm'),
          Type.Literal('radsecproxy'),
          Type.Literal('mxagent'),
          Type.Literal('mxocproxy'),
          Type.Literal('mxdas'),
        ]),
        action: Type.Union([Type.Literal('restart'), Type.Literal('start'), Type.Literal('stop')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/support',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/unregister',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/upgrade',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        channel: Type.Optional(
          Type.Union([Type.Literal('stable'), Type.Literal('beta'), Type.Literal('alpha')], {
            description: 'upgrade channel to follow, stable (default) / beta / alpha',
            default: 'stable',
          }),
        ),
        mxedge_ids: Type.Optional(
          Type.Array(Type.String(), { description: 'list of mxedge IDs to upgrade' }),
        ),
        versions: Type.Optional(
          Type.Object(
            {
              mxagent: Type.Optional(Type.String({ default: 'current' })),
              tunterm: Type.Optional(Type.String({ default: 'current' })),
            },
            {
              description:
                'version to upgrade for each service, optional, current (assumed) / latest / default / specific version (e.g. 2.5.100)',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxtunnels',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxtunnels',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', MxtunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxtunnels/:mxtunnel_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxtunnel_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/mxtunnels/:mxtunnel_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxtunnel_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', MxtunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/mxtunnels/:mxtunnel_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxtunnel_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/nacrules',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/nacrules',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', NacRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/nacrules/:nacrule_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        nacrule_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/nacrules/:nacrule_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        nacrule_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', NacRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/nacrules/:nacrule_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        nacrule_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/nactags',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/nactags',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', NacTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/nactags/:nactag_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        nactag_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/nactags/:nactag_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        nactag_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', NacTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/nactags/:nactag_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        nactag_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/networks',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/networks',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', NetworkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/networks/:network_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        network_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/networks/:network_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        network_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', NetworkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/networks/:network_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        network_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/networktemplates',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/networktemplates',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', NetworktemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/networktemplates/:networktemplate_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        networktemplate_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/networktemplates/:networktemplate_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        networktemplate_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', NetworktemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/networktemplates/:networktemplate_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        networktemplate_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ocdevices/outbound_ssh_cmd',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('query', Type.Object({ site_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/otherdevices',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        vendor: Type.Optional(Type.String()),
        mac: Type.Optional(Type.String()),
        serial: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/otherdevices',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        device_mac: Type.Optional(Type.String()),
        macs: Type.Optional(Type.Array(Type.String())),
        site_id: Type.Optional(
          Type.String({ description: 'Either a site_id OR a device_mac must be provided' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/otherdevices/:device_mac',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/otherdevices/:device_mac',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        device_mac: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/otherdevices/:device_mac',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/pma/dashboards',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/pskportals',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/pskportals',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', PskPortalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/pskportals/:pskportal_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        pskportal_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/pskportals/:pskportal_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        pskportal_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', PskPortalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/pskportals/:pskportal_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        pskportal_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/psks',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        ssid: Type.Optional(Type.String()),
        role: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/psks',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', Type.Array(PskSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/psks',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        upsert: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', PskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/psks/import',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', Type.Array(PskSchema, { minItems: 1, uniqueItems: true, description: '' })),
    tbValidator('form', Type.Object({ file: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/psks/:psk_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        psk_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/psks/:psk_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        psk_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', PskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/psks/:psk_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        psk_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/psks/:psk_id/delete_old_passphrase',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        psk_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/rftemplates',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/rftemplates',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', RftemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/rftemplates/:rftemplate_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rftemplate_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/rftemplates/:rftemplate_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rftemplate_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', RftemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/rftemplates/:rftemplate_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rftemplate_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/sdkclients/:sdkclient_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkclient_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', Type.Object({ name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdkinvites',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sdkinvites',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', SdkinviteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkinvite_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkinvite_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', SdkinviteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkinvite_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id/email',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkinvite_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', ModelObjectEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id/qrcode',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkinvite_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id/sms',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkinvite_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', Type.Object({ number: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdktemplates',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sdktemplates',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', SdktemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdktemplates/:sdktemplate_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdktemplate_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/sdktemplates/:sdktemplate_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdktemplate_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', SdktemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/sdktemplates/:sdktemplate_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdktemplate_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/secpolicies',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/secpolicies',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', SecpolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/secpolicies/:secpolicy_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        secpolicy_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/secpolicies/:secpolicy_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        secpolicy_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', SecpolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/secpolicies/:secpolicy_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        secpolicy_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/servicepolicies',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/servicepolicies',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', ServicePolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/servicepolicies/:servicepolicy_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        servicepolicy_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/servicepolicies/:servicepolicy_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        servicepolicy_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', ServicePolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/servicepolicies/:servicepolicy_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        servicepolicy_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/services',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/services',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', ServiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/services/:service_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        service_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/services/:service_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        service_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', ServiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/services/:service_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        service_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/setting',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/setting',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', OrgSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/blacklist',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/blacklist',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/cradlepoint/setup',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        cp_api_id: Type.Optional(
          Type.String({ examples: ['84446d61-2206-4ea5-855a-0043f980be54'] }),
        ),
        cp_api_key: Type.Optional(Type.String({ examples: ['79c329da9893e34099c7d8ad5cb9c941'] })),
        ecm_api_id: Type.Optional(
          Type.String({ examples: ['73446d61-2206-4ea5-855a-0043f980be62'] }),
        ),
        ecm_api_key: Type.Optional(
          Type.String({ examples: ['68b329da9893e34099c7d8ad5cb9c9405'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/cradlepoint/sync',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/juniper/link_accounts',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        password: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/juniper/linked_account',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        account_name: Type.String({ examples: ['ABC Corp'] }),
        linked_by: Type.Optional(
          Type.String({
            description: 'required only if there are duplicate account_names',
            examples: ['John Smith (john@abccorp.com)'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/pcap_bucket/setup',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', Type.Object({ bucket: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/pcap_bucket/verify',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', Type.Object({ bucket: Type.String(), verify_token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/zscaler/setup',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        cloud_name: Type.Optional(Type.String()),
        partner_key: Type.Optional(Type.String()),
        password: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/setting/:app_name/link',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        app_name: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ forward: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/:app_name/link',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        app_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/setting/:app_name/link_accounts',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        app_name: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ forward: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/:app_name/link_accounts',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        app_name: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        account_id: Type.String({ description: 'Linked app(zoom/teams) account id' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sitegroups',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sitegroups',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', SitegroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sitegroups/:sitegroup_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sitegroup_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/sitegroups/:sitegroup_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sitegroup_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', Type.Object({ id: Type.String({ format: 'uuid' }), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/sitegroups/:sitegroup_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sitegroup_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sites',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sites',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sites/count',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union(
            [
              Type.Literal('analytic_enabled'),
              Type.Literal('app_waking'),
              Type.Literal('asset_enabled'),
              Type.Literal('auto_upgrade_enabled'),
              Type.Literal('auto_upgrade_version'),
              Type.Literal('country_code'),
              Type.Literal('honeypot_enabled'),
              Type.Literal('id'),
              Type.Literal('locate_unconnected'),
              Type.Literal('mesh_enabled'),
              Type.Literal('name'),
              Type.Literal('rogue_enabled'),
              Type.Literal('remote_syslog_enabled'),
              Type.Literal('rtsa_enabled'),
              Type.Literal('vna_enabled'),
              Type.Literal('wifi_enabled'),
            ],
            { default: 'id' },
          ),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sites/search',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        analytic_enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        app_waking: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        asset_enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        auto_upgrade_enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        auto_upgrade_version: Type.Optional(Type.String()),
        country_code: Type.Optional(Type.String()),
        honeypot_enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        id: Type.Optional(Type.String()),
        locate_unconnected: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        mesh_enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        name: Type.Optional(Type.String()),
        rogue_enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        remote_syslog_enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        rtsa_enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        vna_enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        wifi_enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sites/:site_name/maps/import',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: Type.String(),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({ csl: Type.Optional(Type.String()), file: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sitetemplates',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sitetemplates',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', SitetemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sitetemplates/:sitetemplate_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sitetemplate_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/sitetemplates/:sitetemplate_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sitetemplate_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', SitetemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/sitetemplates/:sitetemplate_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sitetemplate_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssoroles',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/ssoroles',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', SsoroleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssoroles/:ssorole_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ssorole_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/ssoroles/:ssorole_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ssorole_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', SsoroleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/ssoroles/:ssorole_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ssorole_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssos',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/ssos',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', SsoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssos/:sso_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/ssos/:sso_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', SsoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/ssos/:sso_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssos/:sso_id/failures',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssos/:sso_id/metadata',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssos/:sso_id/metadata.xml',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssr/upgrade',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/ssr/upgrade',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          channel: Type.Optional(
            Type.Union([Type.Literal('stable'), Type.Literal('beta'), Type.Literal('alpha')], {
              description: 'upgrade channel to follow',
              default: 'stable',
            }),
          ),
          device_ids: Type.Array(Type.String({ format: 'uuid' }), {
            description: 'list of 128T device IDs to upgrade',
          }),
          reboot_at: Type.Optional(
            Type.Integer({
              description:
                'reboot start time in epoch seconds, default is start_time, -1 disables reboot',
            }),
          ),
          start_time: Type.Optional(
            Type.Integer({
              description:
                '128T firmware download start time in epoch seconds, default is now, -1 disables download',
            }),
          ),
          strategy: Type.Optional(
            Type.Union([Type.Literal('big_bang'), Type.Literal('serial')], {
              description: '* `big_bang`: upgrade all at once\n* `serial`: one at a time',
              default: 'big_bang',
            }),
          ),
          version: Type.Optional(
            Type.String({
              minLength: 1,
              description: '128T firmware version to upgrade (e.g. 5.3.0-93)',
            }),
          ),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/ssr/upgrade/:upgrade_id/cancel',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        upgrade_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssr/versions',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('query', Type.Object({ channel: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/assets',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/assets/count',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union([
            Type.Literal('site_id'),
            Type.Literal('mac'),
            Type.Literal('map_id'),
            Type.Literal('ibeacon_uuid'),
            Type.Literal('ibeacon_major'),
            Type.Literal('ibeacon_minor'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/assets/search',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        site_id: Type.Optional(Type.String({ format: 'uuid' })),
        mac: Type.Optional(Type.String()),
        device_name: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        map_id: Type.Optional(Type.String({ format: 'uuid' })),
        ibeacon_uuid: Type.Optional(Type.String({ format: 'uuid' })),
        ibeacon_major: Type.Optional(Type.String()),
        ibeacon_minor: Type.Optional(Type.String()),
        eddystone_uid_namespace: Type.Optional(Type.String()),
        eddystone_uid_instance: Type.Optional(Type.String()),
        eddystone_url: Type.Optional(Type.String()),
        ap_mac: Type.Optional(Type.String()),
        beam: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rssi: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/bgp_peers/count',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/bgp_peers/search',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/devices',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('ap'),
              Type.Literal('switch'),
              Type.Literal('gateways'),
              Type.Literal('all'),
            ],
            { default: 'ap' },
          ),
        ),
        status: Type.Optional(
          Type.Union(
            [Type.Literal('all'), Type.Literal('connected'), Type.Literal('disconnected')],
            { default: 'all' },
          ),
        ),
        site_id: Type.Optional(Type.String({ format: 'uuid' })),
        mac: Type.Optional(Type.String()),
        evpntopo_id: Type.Optional(Type.String({ format: 'uuid' })),
        evpn_unused: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/mxedges',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        for_site: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false'), Type.Literal('any')], {
            default: 'false',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/mxedges/:mxedge_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/otherdevices/:device_mac',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/ports/search',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        full_duplex: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        mac: Type.Optional(Type.String()),
        neighbor_mac: Type.Optional(Type.String()),
        neighbor_port_desc: Type.Optional(Type.String()),
        neighbor_system_name: Type.Optional(Type.String()),
        poe_disabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        poe_mode: Type.Optional(Type.String()),
        poe_on: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        port_id: Type.Optional(Type.String()),
        port_mac: Type.Optional(Type.String()),
        power_draw: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_bytes: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_bps: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_bps: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_errors: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_errors: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_mcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_bcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_mcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_bcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        speed: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        mac_limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        mac_count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        up: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        stp_state: Type.Optional(
          Type.Union([
            Type.Literal('forwarding'),
            Type.Literal('blocking'),
            Type.Literal('learning'),
            Type.Literal('listening'),
            Type.Literal('disabled'),
          ]),
        ),
        stp_role: Type.Optional(
          Type.Union([
            Type.Literal('designated'),
            Type.Literal('backup'),
            Type.Literal('alternate'),
            Type.Literal('root'),
            Type.Literal('root-prevented'),
          ]),
        ),
        auth_state: Type.Optional(
          Type.Union([
            Type.Literal('init'),
            Type.Literal('authenticated'),
            Type.Literal('authenticating'),
            Type.Literal('held'),
          ]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/switch_ports/count',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union(
            [
              Type.Literal('port_id'),
              Type.Literal('port_mac'),
              Type.Literal('full_duplex'),
              Type.Literal('mac'),
              Type.Literal('neighbor_mac'),
              Type.Literal('neighbor_port_desc'),
              Type.Literal('neighbor_system_name'),
              Type.Literal('poe_disabled'),
              Type.Literal('poe_mode'),
              Type.Literal('poe_on'),
              Type.Literal('speed'),
              Type.Literal('up'),
            ],
            { default: 'mac' },
          ),
        ),
        full_duplex: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        mac: Type.Optional(Type.String()),
        neighbor_mac: Type.Optional(Type.String()),
        neighbor_port_desc: Type.Optional(Type.String()),
        neighbor_system_name: Type.Optional(Type.String()),
        poe_disabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        poe_mode: Type.Optional(Type.String()),
        poe_on: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        port_id: Type.Optional(Type.String()),
        port_mac: Type.Optional(Type.String()),
        power_draw: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_bytes: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_bps: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_bps: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_mcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_bcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_mcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_bcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        speed: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        stp_state: Type.Optional(
          Type.Union([
            Type.Literal('forwarding'),
            Type.Literal('blocking'),
            Type.Literal('learning'),
            Type.Literal('listening'),
            Type.Literal('disabled'),
          ]),
        ),
        stp_role: Type.Optional(
          Type.Union([
            Type.Literal('designated'),
            Type.Literal('backup'),
            Type.Literal('alternate'),
            Type.Literal('root'),
            Type.Literal('root-prevented'),
          ]),
        ),
        auth_state: Type.Optional(
          Type.Union([
            Type.Literal('init'),
            Type.Literal('authenticated'),
            Type.Literal('authenticating'),
            Type.Literal('held'),
          ]),
        ),
        up: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/tunnels/count',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(Type.Literal('auth_algo')),
        type: Type.Optional(
          Type.Union([Type.Literal('wxtunnel'), Type.Literal('wan')], { default: 'wxtunnel' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/tunnels/search',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        mxcluster_id: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        wxtunnel_id: Type.Optional(Type.String()),
        ap: Type.Optional(Type.String()),
        mac: Type.Optional(Type.String()),
        node: Type.Optional(Type.String()),
        peer_ip: Type.Optional(Type.String()),
        peer_host: Type.Optional(Type.String()),
        ip: Type.Optional(Type.String()),
        tunnel_name: Type.Optional(Type.String()),
        protocol: Type.Optional(Type.String()),
        auth_algo: Type.Optional(Type.String()),
        encrypt_algo: Type.Optional(Type.String()),
        ike_version: Type.Optional(Type.String()),
        up: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([Type.Literal('wxtunnel'), Type.Literal('wan')], { default: 'wxtunnel' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/vpn_peers/count',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/vpn_peers/search',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/subscriptions',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/subscriptions',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/templates',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/templates',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', TemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/templates/:template_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        template_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/templates/:template_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        template_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', TemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/templates/:template_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        template_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/templates/:template_id/clone',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        template_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', Type.Object({ name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/tickets',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/tickets',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', TicketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/tickets/count',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union([Type.Literal('status'), Type.Literal('type')], { default: 'status' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/tickets/:ticket_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ticket_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/tickets/:ticket_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ticket_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', TicketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/tickets/:ticket_id/comments',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ticket_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { comment: Type.Optional(Type.String()) },
        { examples: [{ comment: 'this is urgent' }] },
      ),
    ),
    tbValidator(
      'form',
      Type.Object({ comment: Type.Optional(Type.String()), file: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/troubleshoot',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        mac: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String({ format: 'uuid' })),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: Type.Optional(
          Type.Union([Type.Literal('wireless'), Type.Literal('wired'), Type.Literal('wan')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/vpns',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/vpns',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', VpnSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/vpns/:vpn_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        vpn_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/vpns/:vpn_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        vpn_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', VpnSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/vpns/:vpn_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        vpn_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/webhooks',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/webhooks',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/webhooks/:webhook_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        webhook_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/webhooks/:webhook_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        webhook_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/webhooks/:webhook_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        webhook_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wired_clients/count',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union(
            [
              Type.Literal('port_id'),
              Type.Literal('vlan'),
              Type.Literal('mac'),
              Type.Literal('device_mac'),
              Type.Literal('site_id'),
              Type.Literal('type'),
            ],
            { default: 'mac' },
          ),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wired_clients/search',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        site_id: Type.Optional(Type.String()),
        device_mac: Type.Optional(Type.String()),
        mac: Type.Optional(Type.String()),
        port_id: Type.Optional(Type.String()),
        vlan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ip: Type.Optional(Type.String()),
        manufacture: Type.Optional(Type.String()),
        text: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wlans',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wlans',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', WlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wlans/derived',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        resolve: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wlans/:wlan_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/wlans/:wlan_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', WlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wlans/:wlan_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wlans/:wlan_id/portal_image',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('form', ImageUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wlans/:wlan_id/portal_image',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/wlans/:wlan_id/portal_template',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', WlanPortalTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxrules',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wxrules',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', WxlanRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxrules/derived',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxrules/:wxrules_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxrules_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/wxrules/:wxrules_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxrules_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', WxlanRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wxrules/:wxrules_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxrules_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtags',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wxtags',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', WxlanTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtags/apps',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtags/:wxtag_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtag_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/wxtags/:wxtag_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtag_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', WxlanTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wxtags/:wxtag_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtag_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtags/:wxtag_id/clients',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtag_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtunnels',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wxtunnels',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', WxlanTunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtunnels/:wxtunnel_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtunnel_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/wxtunnels/:wxtunnel_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtunnel_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', WxlanTunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wxtunnels/:wxtunnel_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtunnel_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recover',
    tbValidator('json', Type.Object({ email: Type.String(), recaptcha: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recover/verify/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/register',
    tbValidator(
      'json',
      Type.Object({
        account_only: Type.Optional(
          Type.Boolean({ description: 'skip creating initial setup if true', default: false }),
        ),
        allow_mist: Type.Optional(
          Type.Boolean({
            description: 'whether to allow Mist to look at this org',
            default: false,
          }),
        ),
        email: Type.String(),
        first_name: Type.String(),
        invite_code: Type.Optional(Type.String({ description: 'required initially' })),
        last_name: Type.String(),
        org_name: Type.String(),
        password: Type.String(),
        recaptcha: Type.String(),
        referer_invite_token: Type.Optional(
          Type.String({ description: 'the invite token to apply after account creation' }),
        ),
        return_to: Type.Optional(
          Type.String({ description: 'the url the user should be redirected back to' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/register/verify/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/self', (c) => { throw new Error('Not implemented') })
  .put('/api/v1/self', tbValidator('json', AdminSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/self', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/self/apitokens', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/self/apitokens',
    tbValidator('json', Type.Object({ name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/self/apitokens/:apitoken_id',
    tbValidator('param', Type.Object({ apitoken_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/self/logs',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/self/oauth/:provider',
    tbValidator('param', Type.Object({ provider: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        forward: Type.Optional(
          Type.String({ examples: ['http://manage.mist.com/oauth/callback.html'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/self/oauth/:provider',
    tbValidator('param', Type.Object({ provider: Type.String() })),
    tbValidator('json', Type.Object({ code: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/self/subscriptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/self/two_factor/token',
    tbValidator(
      'query',
      Type.Object({ by: Type.Optional(Type.Literal('qrcode', { default: 'qrcode' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/self/two_factor/verify',
    tbValidator('json', Type.Object({ two_factor: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/self/update', tbValidator('json', ModelObjectEmailSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/self/update/verify/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/ack',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        alarm_ids: Type.Array(Type.String({ format: 'uuid' })),
        note: Type.Optional(Type.String({ description: 'Some text note describing the intent' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/ack_all',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/alarms/count',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union(
            [
              Type.Literal('type'),
              Type.Literal('acked'),
              Type.Literal('severity'),
              Type.Literal('group'),
            ],
            { default: 'type' },
          ),
        ),
        ack_admin_name: Type.Optional(Type.String()),
        acked: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        type: Type.Optional(Type.String()),
        severity: Type.Optional(Type.String()),
        group: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/alarms/search',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.String()),
        ack_admin_name: Type.Optional(Type.String()),
        acked: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        severity: Type.Optional(Type.String()),
        group: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/unack',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        alarm_ids: Type.Array(Type.String({ format: 'uuid' })),
        note: Type.Optional(Type.String({ description: 'Some text note describing the intent' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/unack_all',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/:alarm_id/ack',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        alarm_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/:alarm_id/unack',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        alarm_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/anomaly/client/:client_mac/:metric',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        client_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
        metric: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/anomaly/device/:device_mac/:metric',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        metric: Type.String(),
        device_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/anomaly/:metric',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        metric: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/apps',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/assetfilters',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/assetfilters',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', AssetFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/assetfilters/:assetfilter_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        assetfilter_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/assetfilters/:assetfilter_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        assetfilter_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', AssetFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/assetfilters/:assetfilter_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        assetfilter_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/assets',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/assets',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/assets/import',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        upsert: Type.Optional(
          Type.Union([Type.Literal('True'), Type.Literal('False')], { default: 'False' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object({ mac: Type.String({ minLength: 1 }), name: Type.String({ minLength: 1 }) }),
        { minItems: 1, uniqueItems: true, description: '' },
      ),
    ),
    tbValidator(
      'form',
      Type.Object({ file: Type.Optional(Type.String({ description: 'CSV file' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/assets/:asset_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        asset_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/assets/:asset_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        asset_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/assets/:asset_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        asset_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/beacons',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/beacons',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', BeaconSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/beacons/:beacon_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        beacon_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/beacons/:beacon_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        beacon_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', BeaconSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/beacons/:beacon_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        beacon_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/call/events/count',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(Type.Union([Type.Literal('type'), Type.Literal('app')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/call/events/search',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.String()),
        ap: Type.Optional(Type.String()),
        mac: Type.Optional(Type.String()),
        app: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/count',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union(
            [
              Type.Literal('ssid'),
              Type.Literal('ap'),
              Type.Literal('ip'),
              Type.Literal('vlan'),
              Type.Literal('hostname'),
              Type.Literal('os'),
              Type.Literal('model'),
              Type.Literal('device'),
            ],
            { default: 'device' },
          ),
        ),
        ssid: Type.Optional(Type.String()),
        ap: Type.Optional(Type.String()),
        'ip address': Type.Optional(Type.String({ format: 'ipv4', examples: ['192.168.1.1'] })),
        vlan: Type.Optional(Type.String()),
        hostname: Type.Optional(Type.String()),
        os: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        device: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/clients/disconnect',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', Type.Array(Type.String(), { minItems: 1, uniqueItems: true })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/events/count',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union([
            Type.Literal('type'),
            Type.Literal('proto'),
            Type.Literal('band'),
            Type.Literal('channel'),
            Type.Literal('wlan_id'),
            Type.Literal('ssid'),
          ]),
        ),
        type: Type.Optional(Type.String()),
        reason_code: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ssid: Type.Optional(Type.String()),
        ap: Type.Optional(Type.String()),
        proto: Type.Optional(
          Type.Union([
            Type.Literal('b'),
            Type.Literal('g'),
            Type.Literal('n'),
            Type.Literal('ac'),
            Type.Literal('ax'),
            Type.Literal('a'),
          ]),
        ),
        band: Type.Optional(Type.Union([Type.Literal('24'), Type.Literal('5')])),
        wlan_id: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/events/search',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.String()),
        reason_code: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ssid: Type.Optional(Type.String()),
        ap: Type.Optional(Type.String()),
        proto: Type.Optional(
          Type.Union([
            Type.Literal('b'),
            Type.Literal('g'),
            Type.Literal('n'),
            Type.Literal('ac'),
            Type.Literal('ax'),
            Type.Literal('a'),
          ]),
        ),
        band: Type.Optional(Type.Union([Type.Literal('24'), Type.Literal('5')])),
        wlan_id: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/search',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        mac: Type.Optional(Type.String()),
        'ip address': Type.Optional(Type.String({ format: 'ipv4', examples: ['192.168.1.1'] })),
        hostname: Type.Optional(Type.String()),
        device: Type.Optional(Type.String()),
        os: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        ap: Type.Optional(Type.String()),
        ssid: Type.Optional(Type.String()),
        text: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/sessions/count',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union(
            [
              Type.Literal('ssid'),
              Type.Literal('wlan_id'),
              Type.Literal('ap'),
              Type.Literal('mac'),
              Type.Literal('client_family'),
              Type.Literal('client_manufacture'),
              Type.Literal('client_model'),
              Type.Literal('client_os'),
            ],
            { default: 'mac' },
          ),
        ),
        ap: Type.Optional(Type.String()),
        band: Type.Optional(Type.String()),
        client_family: Type.Optional(Type.String()),
        client_manufacture: Type.Optional(Type.String()),
        client_model: Type.Optional(Type.String()),
        client_os: Type.Optional(Type.String()),
        ssid: Type.Optional(Type.String()),
        wlan_id: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/sessions/search',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ap: Type.Optional(Type.String()),
        band: Type.Optional(Type.Union([Type.Literal('24'), Type.Literal('5')])),
        client_family: Type.Optional(Type.String()),
        client_manufacture: Type.Optional(Type.String()),
        client_model: Type.Optional(Type.String()),
        client_username: Type.Optional(Type.String()),
        client_os: Type.Optional(Type.String()),
        ssid: Type.Optional(Type.String()),
        wlan_id: Type.Optional(Type.String()),
        psk_id: Type.Optional(
          Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ),
        psk_name: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/clients/unauthorize',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', Type.Array(Type.String(), { minItems: 1, uniqueItems: true })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/clients/:client_mac/disconnect',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        client_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/:client_mac/events',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        client_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.Union([Type.Literal('b'), Type.Literal('g'), Type.Literal('n')])),
        proto: Type.Optional(
          Type.Union([
            Type.Literal('a'),
            Type.Literal('b'),
            Type.Literal('g'),
            Type.Literal('n'),
            Type.Literal('ac'),
            Type.Literal('ax'),
          ]),
        ),
        band: Type.Optional(Type.String()),
        channel: Type.Optional(Type.String()),
        wlan_id: Type.Optional(Type.String()),
        ssid: Type.Optional(Type.String()),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/clients/:client_mac/unauthorize',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        client_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('ap'),
              Type.Literal('switch'),
              Type.Literal('gateway'),
              Type.Literal('all'),
            ],
            { default: 'ap' },
          ),
        ),
        name: Type.Optional(Type.String({ default: '' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema], {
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
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ country_code: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/config_history/count',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(Type.String()),
        mac: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/config_history/search',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        device_type: Type.Optional(
          Type.Union([Type.Literal('ap'), Type.Literal('switch'), Type.Literal('gateway')], {
            default: 'ap',
          }),
        ),
        mac: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/count',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union(
            [
              Type.Literal('model'),
              Type.Literal('version'),
              Type.Literal('map_id'),
              Type.Literal('hostname'),
              Type.Literal('mxtunnel_status'),
              Type.Literal('mxedge_id'),
              Type.Literal('lldp_system_name'),
              Type.Literal('lldp_system_desc'),
              Type.Literal('lldp_port_id'),
              Type.Literal('lldp_mgmt_addr'),
            ],
            { default: 'model' },
          ),
        ),
        hostname: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        mac: Type.Optional(Type.String()),
        version: Type.Optional(Type.String()),
        mxtunnel_status: Type.Optional(Type.String()),
        mxedge_id: Type.Optional(Type.String()),
        lldp_system_name: Type.Optional(Type.String()),
        lldp_system_desc: Type.Optional(Type.String()),
        lldp_port_id: Type.Optional(Type.String()),
        lldp_mgmt_addr: Type.Optional(Type.String()),
        map_id: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/events/count',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union(
            [
              Type.Literal('model'),
              Type.Literal('type'),
              Type.Literal('type_code'),
              Type.Literal('mac'),
            ],
            { default: 'model' },
          ),
        ),
        model: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        type_code: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/events/search',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        device_type: Type.Optional(
          Type.Union([Type.Literal('ap'), Type.Literal('switch'), Type.Literal('gateway')]),
        ),
        mac: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        text: Type.Optional(Type.String()),
        timestamp: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/export',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/import',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', Type.Array(DeviceApSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/last_config/count',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union(
            [
              Type.Literal('version'),
              Type.Literal('name'),
              Type.Literal('site_id'),
              Type.Literal('mac'),
            ],
            { default: 'mac' },
          ),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/last_config/search',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        device_type: Type.Optional(
          Type.Union([Type.Literal('ap'), Type.Literal('switch'), Type.Literal('gateway')], {
            default: 'ap',
          }),
        ),
        mac: Type.Optional(Type.String()),
        version: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/reprovision',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/reset_radio_config',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        bands: Type.Array(Type.String(), { description: 'list of bands' }),
        force: Type.Optional(
          Type.Boolean({
            description:
              'whether to reset those with radio disabled. default is false (i.e. if user intentionally disables a radio, honor it)',
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/restart',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        device_ids: Type.Array(Type.String({ format: 'uuid' })),
        node: Type.Optional(
          Type.String({
            description:
              'only for SSR: if node is not present, both nodes are restarted\nfor other devices: node should not be present',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/search',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        hostname: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([Type.Literal('ap'), Type.Literal('switch'), Type.Literal('gateway')], {
            default: 'ap',
          }),
        ),
        model: Type.Optional(Type.String()),
        mac: Type.Optional(Type.String()),
        version: Type.Optional(Type.String()),
        power_constrained: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'ip address': Type.Optional(Type.String({ format: 'ipv4', examples: ['192.168.1.1'] })),
        mxtunnel_status: Type.Optional(Type.Union([Type.Literal('up'), Type.Literal('down')])),
        mxedge_id: Type.Optional(Type.String({ format: 'uuid' })),
        lldp_system_name: Type.Optional(Type.String()),
        lldp_system_desc: Type.Optional(Type.String()),
        lldp_port_id: Type.Optional(Type.String()),
        lldp_mgmt_addr: Type.Optional(Type.String()),
        band_24_channel: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        band_5_channel: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        band_6_channel: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        eth0_port_speed: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('timestamp'),
              Type.Literal('mac'),
              Type.Literal('model'),
              Type.Literal('sku'),
            ],
            { default: 'timestamp' },
          ),
        ),
        'desc-sort': Type.Optional(
          Type.Union([
            Type.Literal('timestamp'),
            Type.Literal('mac'),
            Type.Literal('model'),
            Type.Literal('sku'),
          ]),
        ),
        stats: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/upgrade',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([
            Type.Literal('downloading'),
            Type.Literal('completed'),
            Type.Literal('created'),
            Type.Literal('downloaded'),
            Type.Literal('upgrading'),
            Type.Literal('cancelled'),
            Type.Literal('failed'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/upgrade',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', DeviceUpgradeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/upgrade/:upgrade_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        upgrade_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/upgrade/:upgrade_id/cancel',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        upgrade_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/versions',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([Type.Literal('ap'), Type.Literal('switch'), Type.Literal('gateway')], {
            default: 'ap',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/zerioze',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ password: Type.String({ description: 'FIPS zeroize password' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/:device_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema], {
        examples: [{ name: 'conference room' }],
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/arp',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/bounce_port',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        port: Type.Optional(Type.String({ description: 'the port to bounce' })),
        ports: Type.Optional(Type.Array(Type.String(), { description: 'list of ports to bounce' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/cable_test',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ port: Type.String({ description: 'the port to run the cable test' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/check_radius_server',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        password: Type.String({ description: 'Specify the password associated with the username' }),
        profile: Type.Optional(
          Type.String({
            description: 'Specify the access profile associated with the subscriber',
            default: 'dot1x',
          }),
        ),
        user: Type.String({ description: 'Specify the subscriber username to test' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/clear_arp',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/clear_bgp',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          neighbor: Type.String({ minLength: 1, description: 'neighbor ip-address or `all`' }),
          type: Type.Optional(
            Type.Union(
              [Type.Literal('in'), Type.Literal('out'), Type.Literal('hard'), Type.Literal('soft')],
              { default: 'hard' },
            ),
          ),
          vrf: Type.Optional(Type.String({ minLength: 1, description: 'vrf name' })),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/clear_bpdu_error',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        port: Type.Optional(
          Type.String({
            description:
              'the port on which to clear the detected BPDU error, or `all` for all ports',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/clear_macs',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ports: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'the ports on which to clear the detected BPDU error, or `["all"]` for all ports',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/:device_id/config_cmd',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'false' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id/ha',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          mac: Type.Optional(
            Type.String({
              description:
                "when `op` ==`replacement_nodeX`, new node1\n's MAC, the device has to be standalone and assigned to the same site",
            }),
          ),
          op: Type.Optional(
            Type.Union([Type.Literal('swap'), Type.Literal('replace_node1')], { default: 'swap' }),
          ),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/ha',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          nodes: Type.Array(Type.Object({ mac: Type.String({ minLength: 1 }) }), {
            minItems: 1,
            uniqueItems: true,
          }),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id/ha',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/image:image_number',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        image_number: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('form', ImageUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id/image:image_number',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        image_number: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/:device_id/iot',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id/iot',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Record(Type.String(), Type.Integer(), {
        description: 'the property key is the IoT port name (e.g A0)',
        examples: [{ A1: 1, DO: 0 }],
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id/local_port_config',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', JunosPortConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id/local_port_config',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/locate',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/ping',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        count: Type.Optional(Type.Integer({ default: 10 })),
        egress_interface: Type.Optional(
          Type.String({ description: 'Interface through which packet needs to egress' }),
        ),
        host: Type.String({ format: 'ipv4' }),
        size: Type.Optional(Type.Integer({ minimum: 56, maximum: 65535, default: 56 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/poll_stats',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/release_dhcp',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          port: Type.String({
            minLength: 1,
            description: 'The nework interface on which to release the current DHCP release',
          }),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/request_ztp_password',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/resolve_dns',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/restart',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        member: Type.Optional(Type.String({ description: 'optional for VC member' })),
        node: Type.Optional(
          Type.String({
            description:
              'only for SSR: if node is not present, both nodes are restarted\nfor other devices: node should not be present',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/service_ping',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        count: Type.Optional(Type.Integer({ default: 10 })),
        host: Type.String({ format: 'ipv4' }),
        service: Type.String({ description: 'ping packet takes the same path as the service' }),
        size: Type.Optional(Type.Integer({ minimum: 56, maximum: 65535, default: 56 })),
        tenant: Type.Optional(
          Type.String({ description: 'tenant context in which the packet is sent' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/show_route',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        neighbor: Type.Optional(Type.String()),
        prefix: Type.Optional(Type.String({ description: 'route prefix' })),
        protocol: Type.Optional(Type.String({ description: 'only bgp is supported' })),
        route: Type.Optional(
          Type.Union([Type.Literal('received'), Type.Literal('advertised')], {
            description:
              'if specified, dump both received and advertised\n* for SSR, show bgp neighbors 10.250.18.202 received-routes/advertised-routes\n* for SRX, show route receive-protocol/advertise-protocol bgp 192.168.255.12',
          }),
        ),
        vrf_name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/show_session',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        service_name: Type.Optional(
          Type.String({
            description: 'The exact service name for which to display the active sessions',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/snapshot',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/support',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        info: Type.Optional(
          Type.Union(
            [Type.Literal('process'), Type.Literal('outbound-ssh'), Type.Literal('full')],
            {
              description: 'optional choice: process, outbound-ssh, and full (default)',
              default: 'full',
            },
          ),
        ),
        node: Type.Optional(
          Type.String({
            description:
              'optional: for SSR, if node is not present, both nodes support files are uploaded',
          }),
        ),
        num_messages_files: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 10,
            description: 'optional: number of most recent messages files to upload.',
            default: 1,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/synthetic_test',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        hostname: Type.Optional(Type.String({ description: 'if `type`==`dns`' })),
        ip: Type.Optional(Type.String({ description: 'if `type`==`arp`' })),
        password: Type.Optional(Type.String({ description: 'if `type`==`radius`' })),
        type: Type.Optional(
          Type.Union([
            Type.Literal('dns'),
            Type.Literal('arp'),
            Type.Literal('dhcp'),
            Type.Literal('curl'),
            Type.Literal('radius'),
            Type.Literal('speedtest'),
            Type.Literal('dhcp6'),
          ]),
        ),
        url: Type.Optional(Type.String({ description: 'if `type`==`curl`' })),
        username: Type.Optional(Type.String({ description: 'if `type`==`radius`' })),
        vlan_id: Type.Optional(Type.Integer()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/traceroute',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        host: Type.Optional(Type.String({ description: 'host name' })),
        port: Type.Optional(
          Type.Integer({ description: 'when protocol=udp, the udp port to use', default: 33434 }),
        ),
        protocol: Type.Optional(
          Type.Union([Type.Literal('udp'), Type.Literal('icmp')], {
            description: 'udp (default) /icmp',
            default: 'udp',
          }),
        ),
        timeout: Type.Optional(
          Type.Integer({
            description: 'maximum time in seconds to wait for the response',
            default: 60,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/unlocate',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/upgrade',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ version: Type.Optional(Type.String({ default: 'stable' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/:device_id/vc',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id/vc',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', DeviceSwitchVcSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/vc',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', DeviceSwitchVcSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id/vc',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/vc/vc_port',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          members: Type.Array(
            Type.Object({
              member: Type.Number(),
              vc_ports: Type.Optional(Type.Array(Type.String())),
            }),
            { minItems: 1, uniqueItems: true },
          ),
          op: Type.Union([Type.Literal('set'), Type.Literal('delete')]),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/events/fast_roam',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([Type.Literal('success'), Type.Literal('fail'), Type.Literal('none')]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/events/interference',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/events/system/count',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(Type.Literal('type', { default: 'type' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/events/system/search',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/evpn_topologies',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/evpn_topologies',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', JunosEvpnTopologySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/evpn_topologies/:evpn_topology_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        evpn_topology_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/evpn_topologies/:evpn_topology_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        evpn_topology_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', JunosEvpnTopologySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/evpn_topologies/:evpn_topology_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        evpn_topology_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/guests',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ wlan_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/guests/count',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union([Type.Literal('auth_method'), Type.Literal('ssid'), Type.Literal('company')], {
            default: 'auth_method',
          }),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/guests/search',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        wlan_id: Type.Optional(Type.String()),
        auth_method: Type.Optional(Type.String()),
        ssid: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/guests/:guest_mac',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        guest_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/guests/:guest_mac',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        guest_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    tbValidator('json', GuestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/guests/:guest_mac',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        guest_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/insights/client/:client_mac/:metric',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        client_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
        metric: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        interval: Type.Optional(Type.String({ examples: ['10m'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/insights/device/:device_mac/:metric',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        metric: Type.String(),
        device_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        interval: Type.Optional(Type.String({ examples: ['10m'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/insights/rogues',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([
            Type.Literal('honeypot'),
            Type.Literal('lan'),
            Type.Literal('others'),
            Type.Literal('spoof'),
          ]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        interval: Type.Optional(Type.String({ examples: ['10m'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/insights/rogues/clients',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        interval: Type.Optional(Type.String({ examples: ['10m'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/insights/:metric',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        metric: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        interval: Type.Optional(Type.String({ examples: ['10m'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/licenses/usages',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/location/coverage',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        map_id: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([Type.Literal('sdkclient'), Type.Literal('client'), Type.Literal('asset')], {
            default: 'sdkclient',
          }),
        ),
        duration: Type.Optional(
          Type.Union(
            [Type.Literal('1d'), Type.Literal('5h'), Type.Literal('1h'), Type.Literal('30m')],
            { default: '1h' },
          ),
        ),
        resolution: Type.Optional(
          Type.Union([Type.Literal('default'), Type.Literal('fine')], { default: 'default' }),
        ),
        client_type: Type.Optional(Type.String()),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/location/ml/current',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ map_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/location/ml/defaults',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/location/ml/device/:device_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', ModelMlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/location/ml/device/:device_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/location/ml/map/:map_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', ModelMlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/location/ml/map/:map_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/location/ml/reset/map/:map_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/location/ml/updates',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        device_id: Type.Optional(Type.String()),
        map_ip: Type.Optional(Type.String()),
        client_type: Type.Optional(Type.String()),
        duration: Type.Optional(Type.String()),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        interval: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/maps',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', MapSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/import',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        auto_deviceprofile_assignment: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        csv: Type.Optional(Type.String({ description: 'csv file for ap name mapping, optional' })),
        file: Type.Optional(Type.String()),
        json: Type.Optional(
          Type.Object({
            import_all_floorpans: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            import_height: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'true',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            import_orientation: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'true',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            site_id: Type.String({ format: 'uuid' }),
            vendor_name: Type.Union([Type.Literal('ekahau'), Type.Literal('ibwave')]),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/maps/:map_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/maps/:map_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', MapSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/maps/:map_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/auto_orient',
    tbValidator(
      'param',
      Type.Object({
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/maps/:map_id/auto_orient',
    tbValidator(
      'param',
      Type.Object({
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/maps/:map_id/auto_placement',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/auto_placement',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        device_ids: Type.Optional(
          Type.Array(Type.String(), { description: 'list of device macs' }),
        ),
        force_collection: Type.Optional(
          Type.Boolean({
            description:
              '* If `force_collection`==`false`: the API Iattempts to start localization with existing data. \n* If `force_collection`==`true`: maintenance the API attempts to start orchestration.',
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/maps/:map_id/auto_placement',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/clear_auto_orient',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        device_ids: Type.Optional(
          Type.Array(Type.String(), { description: 'list of device macs' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/clear_autoplacement',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        device_ids: Type.Optional(
          Type.Array(Type.String(), { description: 'list of device macs' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/image',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('form', ImageUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/maps/:map_id/image',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/replace',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          file: Type.String({ minLength: 1 }),
          json: Type.Optional(
            Type.Object({
              transform: Type.Optional(
                Type.Object(
                  {
                    rotate: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    scale: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    x: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    y: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/revert_auto_orient',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        device_ids: Type.Optional(
          Type.Array(Type.String(), { description: 'list of device macs' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/revert_autoplacement',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        device_ids: Type.Optional(
          Type.Array(Type.String(), { description: 'list of device macs' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/set_map',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', Type.Object({ device_ids: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/wayfinding/import',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          client_id: Type.String({ format: 'uuid', description: 'the client id' }),
          client_secret: Type.String({ description: 'the client secret' }),
          customer_id: Type.Integer({ description: 'the jibestream customer record id' }),
          endpoint_url: Type.String({ description: 'the map contents endpoint host' }),
          map_id: Type.String({ format: 'uuid', description: 'the jibestream map id' }),
          mmpp: Type.Integer({ description: 'millimeter per pixel' }),
          ppm: Type.Number({ description: 'pixel per meter, same as the map JSON value.' }),
          vendor_name: Type.Optional(
            Type.Literal('jibestream', {
              description: 'the vendor ‘jibestream’',
              default: 'jibestream',
            }),
          ),
          venue_id: Type.Integer({ description: 'the venue or organization id' }),
        }),
        Type.Object({
          account_key: Type.String({ description: 'the account key that has access to the map' }),
          default_level_id: Type.Integer({ description: 'micello floor/level id' }),
          map_id: Type.String({ format: 'uuid', description: 'micello map id' }),
          vendor_name: Type.Optional(
            Type.Literal('micello', { description: 'the vendor ‘micello’', default: 'micello' }),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/mxedges',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/mxedges',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', MxedgeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/mxedges/:mxedge_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        mxedge_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/mxedges/:mxedge_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        mxedge_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', MxedgeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/mxedges/:mxedge_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        mxedge_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/mxedges/:mxedge_id/support',
    tbValidator('param', Type.Object({ site_id: Type.String(), mxedge_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/mxtunnels/:mxtunnel_id/preempt_aps',
    tbValidator('param', Type.Object({ site_id: Type.String(), mxtunnel_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/otherdevices',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        vendor: Type.Optional(Type.String()),
        mac: Type.Optional(Type.String()),
        serial: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/pcaps',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        client_mac: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/pcaps/capture',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/pcaps/capture',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', CaptureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/pcaps/capture',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/psks',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ssid: Type.Optional(Type.String()),
        role: Type.Optional(Type.String()),
        name: Type.Optional(Type.String({ default: '' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/psks',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', Type.Array(PskSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/psks',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', PskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/psks/import',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', Type.Array(PskSchema)),
    tbValidator('form', Type.Object({ file: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/psks/:psk_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        psk_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/psks/:psk_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        psk_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator('json', PskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/psks/:psk_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        psk_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rfdiags',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/rfdiags',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', RfdiagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        rfdiag_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        rfdiag_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', RfdiagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        rfdiag_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id/download',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        rfdiag_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id/stop',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        rfdiag_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rogues/events/count',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union(
            [Type.Literal('bssid'), Type.Literal('ssid'), Type.Literal('ap'), Type.Literal('type')],
            { default: 'bssid' },
          ),
        ),
        type: Type.Optional(
          Type.Union([
            Type.Literal('honeypot'),
            Type.Literal('lan'),
            Type.Literal('others'),
            Type.Literal('spoof'),
          ]),
        ),
        ssid: Type.Optional(Type.String()),
        bssid: Type.Optional(Type.String()),
        ap_mac: Type.Optional(Type.String()),
        channel: Type.Optional(Type.String()),
        seen_on_lan: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rogues/events/search',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([
            Type.Literal('honeypot'),
            Type.Literal('lan'),
            Type.Literal('others'),
            Type.Literal('spoof'),
          ]),
        ),
        ssid: Type.Optional(Type.String()),
        bssid: Type.Optional(Type.String()),
        ap_mac: Type.Optional(Type.String()),
        channel: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        seen_on_lan: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rogues/:rogue_bssid',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        rogue_bssid: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/rogues/:rogue_bssid/deauth_clients',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        rogue_bssid: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rrm/current',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rrm/current/devices/:device_id/band/:band',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        band: Type.Union([Type.Literal('24'), Type.Literal('5'), Type.Literal('6')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rrm/events',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        band: Type.Union([Type.Literal('24'), Type.Literal('5'), Type.Literal('6')]),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/rrm/optimize',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ bands: Type.Array(Type.String(), { description: 'list of bands' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rssizones',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/rssizones',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', RssizoneSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rssizones/:rssizone_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        rssizone_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/rssizones/:rssizone_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        rssizone_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', RssizoneSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/rssizones/:rssizone_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        rssizone_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/setting',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/setting',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', SiteSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/setting/blacklist',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/setting/blacklist',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/setting/watched_station',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/setting/watched_station',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/setting/whitelist',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', ModelObjectMacsArrayStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/setting/whitelist',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/skyatp/events/count',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union(
            [
              Type.Literal('type'),
              Type.Literal('mac'),
              Type.Literal('device_mac'),
              Type.Literal('threat_level'),
            ],
            { default: 'type' },
          ),
        ),
        type: Type.Optional(Type.String()),
        mac: Type.Optional(Type.String()),
        device_mac: Type.Optional(Type.String()),
        threat_level: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'ip address': Type.Optional(Type.String({ format: 'ipv4', examples: ['192.168.1.1'] })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/skyatp/events/search',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.String()),
        mac: Type.Optional(Type.String()),
        device_mac: Type.Optional(Type.String()),
        threat_level: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'ip address': Type.Optional(Type.String({ format: 'ipv4', examples: ['192.168.1.1'] })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/classifier/:classifier/summary',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        scope: Type.Union([
          Type.Literal('site'),
          Type.Literal('ap'),
          Type.Literal('switch'),
          Type.Literal('gateway'),
          Type.Literal('client'),
        ]),
        scope_id: Type.String(),
        metric: Type.String(),
        classifier: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/classifiers',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        scope: Type.Union([
          Type.Literal('site'),
          Type.Literal('ap'),
          Type.Literal('switch'),
          Type.Literal('gateway'),
          Type.Literal('client'),
        ]),
        scope_id: Type.String(),
        metric: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/histogram',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        scope: Type.Union([
          Type.Literal('site'),
          Type.Literal('ap'),
          Type.Literal('switch'),
          Type.Literal('gateway'),
          Type.Literal('client'),
        ]),
        scope_id: Type.String(),
        metric: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impact-summary',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        scope: Type.Union([
          Type.Literal('site'),
          Type.Literal('ap'),
          Type.Literal('switch'),
          Type.Literal('gateway'),
          Type.Literal('client'),
        ]),
        scope_id: Type.String(),
        metric: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        fields: Type.Optional(
          Type.Union([
            Type.Literal('wlan'),
            Type.Literal('device_type'),
            Type.Literal('device_os'),
            Type.Literal('band'),
            Type.Literal('ap'),
            Type.Literal('server'),
            Type.Literal('mxedge'),
            Type.Literal('switch'),
            Type.Literal('client'),
            Type.Literal('vlan'),
            Type.Literal('interface'),
            Type.Literal('chassis'),
            Type.Literal('gateway'),
            Type.Literal('peer_path'),
            Type.Literal('gateway_zones'),
          ]),
        ),
        classifier: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-applications',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        scope: Type.Union([Type.Literal('site'), Type.Literal('switch'), Type.Literal('gateway')]),
        scope_id: Type.String({ format: 'uuid' }),
        metric: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        classifier: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-aps',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        scope: Type.Literal('site'),
        scope_id: Type.String({ format: 'uuid' }),
        metric: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        classifier: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-chassis',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        scope: Type.Union([Type.Literal('site'), Type.Literal('switch'), Type.Literal('gateway')]),
        scope_id: Type.String({ format: 'uuid' }),
        metric: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        classifier: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-clients',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        scope: Type.Union([Type.Literal('site'), Type.Literal('switch'), Type.Literal('gateway')]),
        scope_id: Type.String({ format: 'uuid' }),
        metric: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        classifier: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-gateways',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        scope: Type.Literal('site'),
        scope_id: Type.String({ format: 'uuid' }),
        metric: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        classifier: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-interfaces',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        scope: Type.Union([Type.Literal('site'), Type.Literal('switch'), Type.Literal('gateway')]),
        scope_id: Type.String({ format: 'uuid' }),
        metric: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        classifier: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-switches',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        scope: Type.Literal('site'),
        scope_id: Type.String({ format: 'uuid' }),
        metric: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        classifier: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-users',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        scope: Type.Union([Type.Literal('site'), Type.Literal('ap')]),
        scope_id: Type.String({ format: 'uuid' }),
        metric: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        classifier: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/summary',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        scope: Type.Union([
          Type.Literal('site'),
          Type.Literal('ap'),
          Type.Literal('switch'),
          Type.Literal('gateway'),
          Type.Literal('client'),
        ]),
        scope_id: Type.String(),
        metric: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/threshold',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        scope: Type.Union([
          Type.Literal('site'),
          Type.Literal('ap'),
          Type.Literal('switch'),
          Type.Literal('gateway'),
          Type.Literal('client'),
        ]),
        scope_id: Type.String(),
        metric: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/threshold',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        scope: Type.Union([
          Type.Literal('site'),
          Type.Literal('ap'),
          Type.Literal('switch'),
          Type.Literal('gateway'),
          Type.Literal('client'),
        ]),
        scope_id: Type.String(),
        metric: Type.String(),
      }),
    ),
    tbValidator('json', SleThresholdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/threshold',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        scope: Type.Union([
          Type.Literal('site'),
          Type.Literal('ap'),
          Type.Literal('switch'),
          Type.Literal('gateway'),
          Type.Literal('client'),
        ]),
        scope_id: Type.String(),
        metric: Type.String(),
      }),
    ),
    tbValidator('json', SleThresholdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metrics',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        scope: Type.Union([
          Type.Literal('site'),
          Type.Literal('ap'),
          Type.Literal('switch'),
          Type.Literal('gateway'),
          Type.Literal('client'),
        ]),
        scope_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/ssr/upgrade/:upgrade_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        upgrade_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/ssr/:device_id/upgrade',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          channel: Type.Optional(
            Type.Union([Type.Literal('stable'), Type.Literal('beta'), Type.Literal('alpha')], {
              description: 'upgrade channel to follow',
              default: 'stable',
            }),
          ),
          reboot_at: Type.Optional(
            Type.Integer({
              description:
                'eboot start time in epoch seconds, default is start_time, -1 disables reboot',
            }),
          ),
          start_time: Type.Optional(
            Type.Integer({
              description:
                '128T firmware download start time in epoch seconds, default is now, -1 disables download',
            }),
          ),
          version: Type.Optional(
            Type.String({
              minLength: 1,
              description: '128T firmware version to upgrade (e.g. 5.3.0-93)',
              default: 'stable',
            }),
          ),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/apps/count',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union([
            Type.Literal('ap'),
            Type.Literal('wcid'),
            Type.Literal('ssid'),
            Type.Literal('wlan_id app'),
            Type.Literal('device_mac'),
            Type.Literal('src_ip'),
            Type.Literal('port_id'),
            Type.Literal('app'),
            Type.Literal('category'),
            Type.Literal('service'),
          ]),
        ),
        device_mac: Type.Optional(Type.String()),
        app: Type.Optional(Type.String()),
        wired: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/assets',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/assets/asset_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/assets/count',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union(
            [
              Type.Literal('mac'),
              Type.Literal('map_id'),
              Type.Literal('ibeacon_uuid'),
              Type.Literal('ibeacon_major'),
              Type.Literal('ibeacon_minor'),
              Type.Literal('eddystone_uid_namespace'),
              Type.Literal('eddystone_uid_instance'),
              Type.Literal('eddystone_url'),
              Type.Literal('by'),
              Type.Literal('name'),
              Type.Literal('device_name'),
            ],
            { default: 'map_id' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/assets/search',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        mac: Type.Optional(Type.String()),
        map_id: Type.Optional(Type.String({ format: 'uuid' })),
        ibeacon_uuid: Type.Optional(Type.String({ format: 'uuid' })),
        ibeacon_major: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ibeacon_minor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        eddystone_uid_namespace: Type.Optional(Type.String()),
        eddystone_uid_instance: Type.Optional(Type.String()),
        eddystone_url: Type.Optional(Type.String()),
        device_name: Type.Optional(Type.String()),
        by: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        ap_mac: Type.Optional(Type.String()),
        beam: Type.Optional(Type.String()),
        rssi: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/beacons',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/bgp_peers/count',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ state: Type.Optional(Type.String()), distinct: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/bgp_peers/search',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/calls/count',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distrinct: Type.Optional(Type.Literal('mac', { default: 'mac' })),
        app: Type.Optional(Type.String()),
        start: Type.Optional(Type.String()),
        end: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/calls/search',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        mac: Type.Optional(Type.String()),
        app: Type.Optional(Type.String({ examples: ['zoom'] })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/clients',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        wired: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/clients/:client_mac',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        client_mac: Type.String({ pattern: '^[0-9a-fA-F]{12}$', examples: ['0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        wired: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/devices',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('ap'),
              Type.Literal('switch'),
              Type.Literal('gateways'),
              Type.Literal('all'),
            ],
            { default: 'ap' },
          ),
        ),
        status: Type.Optional(
          Type.Union(
            [Type.Literal('all'), Type.Literal('connected'), Type.Literal('disconnected')],
            { default: 'all' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/devices/:device_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/devices/:device_id/clients',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        device_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_assets',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_switch_metrics/search',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        scope: Type.Optional(
          Type.Union([Type.Literal('site'), Type.Literal('switch')], { default: 'site' }),
        ),
        type: Type.Optional(
          Type.Union([
            Type.Literal('inactive_wired_vlans'),
            Type.Literal('switch_ap_affinity'),
            Type.Literal('poe_compliance'),
            Type.Literal('version_compliance'),
          ]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_switches/count',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union(
            [
              Type.Literal('system_name'),
              Type.Literal('version'),
              Type.Literal('model'),
              Type.Literal('mgmt_addr'),
            ],
            { default: 'system_name' },
          ),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_switches/metrics',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        threshold: Type.Optional(Type.String()),
        system_name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_switches/search',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        adopted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        system_name: Type.Optional(Type.String()),
        hostname: Type.Optional(Type.String()),
        vendor: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        version: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/filtered_assets',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/gateways/metrics',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/maps/:map_id/clients',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/maps/:map_id/discovered_assets',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/maps/:map_id/sdkclients',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/maps/:map_id/unconnected_clients',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        map_id: Type.String({ format: 'uuid', examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/mxedges',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/mxedges/:mxedge_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        mxedge_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/ports/count',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union(
            [
              Type.Literal('port_id'),
              Type.Literal('port_mac'),
              Type.Literal('full_duplex'),
              Type.Literal('mac'),
              Type.Literal('neighbor_mac'),
              Type.Literal('neighbor_port_desc'),
              Type.Literal('neighbor_system_name'),
              Type.Literal('poe_disabled'),
              Type.Literal('poe_mode'),
              Type.Literal('poe_on'),
              Type.Literal('speed'),
              Type.Literal('up'),
            ],
            { default: 'mac' },
          ),
        ),
        full_duplex: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        mac: Type.Optional(Type.String()),
        neighbor_mac: Type.Optional(Type.String()),
        neighbor_port_desc: Type.Optional(Type.String()),
        neighbor_system_name: Type.Optional(Type.String()),
        poe_disabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        poe_mode: Type.Optional(Type.String()),
        poe_on: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        port_id: Type.Optional(Type.String()),
        port_mac: Type.Optional(Type.String()),
        power_draw: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_bytes: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_bps: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_bps: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_mcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_bcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_mcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_bcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        speed: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        stp_state: Type.Optional(
          Type.Union([
            Type.Literal('forwarding'),
            Type.Literal('blocking'),
            Type.Literal('learning'),
            Type.Literal('listening'),
            Type.Literal('disabled'),
          ]),
        ),
        stp_role: Type.Optional(
          Type.Union([
            Type.Literal('designated'),
            Type.Literal('backup'),
            Type.Literal('alternate'),
            Type.Literal('root'),
            Type.Literal('root-prevented'),
          ]),
        ),
        auth_state: Type.Optional(
          Type.Union([
            Type.Literal('init'),
            Type.Literal('authenticated'),
            Type.Literal('authenticating'),
            Type.Literal('held'),
          ]),
        ),
        up: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/ports/search',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        full_duplex: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        mac: Type.Optional(Type.String()),
        neighbor_mac: Type.Optional(Type.String()),
        neighbor_port_desc: Type.Optional(Type.String()),
        neighbor_system_name: Type.Optional(Type.String()),
        poe_disabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        poe_mode: Type.Optional(Type.String()),
        poe_on: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        port_id: Type.Optional(Type.String()),
        port_mac: Type.Optional(Type.String()),
        power_draw: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_bytes: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_bps: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_bps: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_errors: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_errors: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_mcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_bcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_mcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_bcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        speed: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        mac_limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        mac_count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        up: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        stp_state: Type.Optional(
          Type.Union([
            Type.Literal('forwarding'),
            Type.Literal('blocking'),
            Type.Literal('learning'),
            Type.Literal('listening'),
            Type.Literal('disabled'),
          ]),
        ),
        stp_role: Type.Optional(
          Type.Union([
            Type.Literal('designated'),
            Type.Literal('backup'),
            Type.Literal('alternate'),
            Type.Literal('root'),
            Type.Literal('root-prevented'),
          ]),
        ),
        xcvr_part_number: Type.Optional(Type.String()),
        auth_state: Type.Optional(
          Type.Union([
            Type.Literal('init'),
            Type.Literal('authenticated'),
            Type.Literal('authenticating'),
            Type.Literal('held'),
          ]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/sdkclients/:sdkclient_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        sdkclient_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/switch_ports/count',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union(
            [
              Type.Literal('port_id'),
              Type.Literal('port_mac'),
              Type.Literal('full_duplex'),
              Type.Literal('mac'),
              Type.Literal('neighbor_mac'),
              Type.Literal('neighbor_port_desc'),
              Type.Literal('neighbor_system_name'),
              Type.Literal('poe_disabled'),
              Type.Literal('poe_mode'),
              Type.Literal('poe_on'),
              Type.Literal('speed'),
              Type.Literal('up'),
            ],
            { default: 'mac' },
          ),
        ),
        full_duplex: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        mac: Type.Optional(Type.String()),
        neighbor_mac: Type.Optional(Type.String()),
        neighbor_port_desc: Type.Optional(Type.String()),
        neighbor_system_name: Type.Optional(Type.String()),
        poe_disabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        poe_mode: Type.Optional(Type.String()),
        poe_on: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        port_id: Type.Optional(Type.String()),
        port_mac: Type.Optional(Type.String()),
        power_draw: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_bytes: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_bps: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_bps: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_mcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_bcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_mcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_bcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        speed: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        stp_state: Type.Optional(
          Type.Union([
            Type.Literal('forwarding'),
            Type.Literal('blocking'),
            Type.Literal('learning'),
            Type.Literal('listening'),
            Type.Literal('disabled'),
          ]),
        ),
        stp_role: Type.Optional(
          Type.Union([
            Type.Literal('designated'),
            Type.Literal('backup'),
            Type.Literal('alternate'),
            Type.Literal('root'),
            Type.Literal('root-prevented'),
          ]),
        ),
        auth_state: Type.Optional(
          Type.Union([
            Type.Literal('init'),
            Type.Literal('authenticated'),
            Type.Literal('authenticating'),
            Type.Literal('held'),
          ]),
        ),
        up: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/switch_ports/search',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        full_duplex: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        mac: Type.Optional(Type.String()),
        neighbor_mac: Type.Optional(Type.String()),
        neighbor_port_desc: Type.Optional(Type.String()),
        neighbor_system_name: Type.Optional(Type.String()),
        poe_disabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        poe_mode: Type.Optional(Type.String()),
        poe_on: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        port_id: Type.Optional(Type.String()),
        port_mac: Type.Optional(Type.String()),
        power_draw: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_bytes: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_bps: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_bps: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_mcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tx_bcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_mcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rx_bcast_pkts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        speed: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        stp_state: Type.Optional(
          Type.Union([
            Type.Literal('forwarding'),
            Type.Literal('blocking'),
            Type.Literal('learning'),
            Type.Literal('listening'),
            Type.Literal('disabled'),
          ]),
        ),
        stp_role: Type.Optional(
          Type.Union([
            Type.Literal('designated'),
            Type.Literal('backup'),
            Type.Literal('alternate'),
            Type.Literal('root'),
            Type.Literal('root-prevented'),
          ]),
        ),
        auth_state: Type.Optional(
          Type.Union([
            Type.Literal('init'),
            Type.Literal('authenticated'),
            Type.Literal('authenticating'),
            Type.Literal('held'),
          ]),
        ),
        up: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/switches/metrics',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/wxrules',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/zones',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ map_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/:zone_type/:zone_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        zone_type: Type.Union([Type.Literal('zones'), Type.Literal('rssizones')]),
        zone_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/subscriptions',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/subscriptions',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/synthetic_test',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/synthetic_test',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', Type.Object({ email: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/uisettings',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/uisettings',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', CurdUiSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/uisettings/derived',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/uisettings/:uisetting_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        uisetting_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/uisettings/:uisetting_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        uisetting_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', CurdUiSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/uisettings/:uisetting_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        uisetting_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/vbeacons',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/vbeacons',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', VbeaconSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/vbeacons/:vbeacon_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        vbeacon_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/vbeacons/:vbeacon_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        vbeacon_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', VbeaconSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/vbeacons/:vbeacon_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        vbeacon_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/webhooks',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/webhooks',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/webhooks/:webhook_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        webhook_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/webhooks/:webhook_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        webhook_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/webhooks/:webhook_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        webhook_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/webhooks/:webhook_id/ping',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        webhook_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wired_clients/count',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union([Type.Literal('port_id'), Type.Literal('vlan'), Type.Literal('mac')], {
            default: 'mac',
          }),
        ),
        mac: Type.Optional(Type.String()),
        device_mac: Type.Optional(Type.String()),
        port_id: Type.Optional(Type.String()),
        vlan: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wired_clients/search',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        device_mac: Type.Optional(Type.String()),
        mac: Type.Optional(Type.String()),
        port_id: Type.Optional(Type.String()),
        vlan: Type.Optional(Type.String()),
        'ip address': Type.Optional(Type.String({ format: 'ipv4', examples: ['192.168.1.1'] })),
        manufacture: Type.Optional(Type.String()),
        text: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wlans',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wlans',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', WlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wlans/derived',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        resolve: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wlans/:wlan_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        wlan_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/wlans/:wlan_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        wlan_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', WlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/wlans/:wlan_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        wlan_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wlans/:wlan_id/portal_image',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        wlan_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('form', ImageUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/wlans/:wlan_id/portal_template',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        wlan_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', WlanPortalTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxrules',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wxrules',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', WxlanRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxrules/derived',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxrules/:wxrules_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        wxrules_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/wxrules/:wxrules_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        wxrules_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', WxlanRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/wxrules/:wxrules_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        wxrules_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtags',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wxtags',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', WxlanTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtags/apps',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtags/:wxtag_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        wxtag_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/wxtags/:wxtag_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        wxtag_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', WxlanTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/wxtags/:wxtag_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        wxtag_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtags/:wxtag_id/clients',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        wxtag_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtunnels',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wxtunnels',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', WxlanTunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtunnels/:wxtunnel_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        wxtunnel_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/wxtunnels/:wxtunnel_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        wxtunnel_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', WxlanTunnelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/wxtunnels/:wxtunnel_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        wxtunnel_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/zones',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/zones',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', ZoneSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/zones/:zone_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        zone_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/zones/:zone_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        zone_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    tbValidator('json', ZoneSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/zones/:zone_id',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        zone_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/:zone_type/count',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        zone_type: Type.Union([Type.Literal('zones'), Type.Literal('rssizones')]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        distinct: Type.Optional(
          Type.Union(
            [
              Type.Literal('user_type'),
              Type.Literal('user'),
              Type.Literal('scope_id'),
              Type.Literal('scope'),
            ],
            { default: 'scope_id' },
          ),
        ),
        user_type: Type.Optional(
          Type.Union([Type.Literal('client'), Type.Literal('sdkclient'), Type.Literal('asset')], {
            default: 'client',
          }),
        ),
        user: Type.Optional(Type.String()),
        scope_id: Type.Optional(Type.String()),
        scope: Type.Optional(
          Type.Union(
            [
              Type.Literal('site'),
              Type.Literal('map'),
              Type.Literal('zone'),
              Type.Literal('rssizone'),
            ],
            { default: 'site' },
          ),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/:zone_type/visits/search',
    tbValidator(
      'param',
      Type.Object({
        site_id: Type.String({
          format: 'uuid',
          examples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
        }),
        zone_type: Type.Union([Type.Literal('zones'), Type.Literal('rssizones')]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        user_type: Type.Optional(
          Type.Union([Type.Literal('client'), Type.Literal('sdkclient'), Type.Literal('asset')], {
            default: 'client',
          }),
        ),
        user: Type.Optional(Type.String()),
        scope_id: Type.Optional(Type.String()),
        scope: Type.Optional(
          Type.Union(
            [
              Type.Literal('site'),
              Type.Literal('map'),
              Type.Literal('zone'),
              Type.Literal('rssizone'),
            ],
            { default: 'site' },
          ),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(Type.String({ examples: ['10m'], default: '1d' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/utils/test_telstra',
    tbValidator(
      'json',
      Type.Object({
        telstra_client_id: Type.String({ description: 'Telstra client id' }),
        telstra_client_secret: Type.String({ description: 'Telstra client secret' }),
        to: Type.String({ description: 'Phone number of the recipient of SMS with country code' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/utils/test_twilio',
    tbValidator(
      'json',
      Type.Object({
        from: Type.String({ description: 'One of the numbers you have in your Twilio account' }),
        to: Type.String({ description: 'Phone number of the recipient of SMS' }),
        twilio_auth_token: Type.String({
          description: 'Auth Token associated with twilio account',
        }),
        twilio_sid: Type.String({ description: 'Twilio Account SID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
