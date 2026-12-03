import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country_code: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z]{2}$/)).annotate({
              jsonSchemaExamples: ['US'],
            }),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.optionalKey(Schema.String),
          ha: Schema.optionalKey(Schema.String),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/deviceprofiles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/devices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/devices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ModelArrayStringSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InstallerDevicesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac/locate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac/unlocate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac/:image_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          image_name: Schema.String,
          device_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('form', Schema.toStandardSchemaV1(ImageUploadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac/:image_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          image_name: Schema.String,
          device_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/rftemplates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/secpolicies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/sitegroups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/sites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/installer/orgs/:org_id/sites/:site_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          site_name: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SiteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          site_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps/import',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          site_name: Schema.String,
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          csv: Schema.optionalKey(Schema.instanceOf(File)),
          file: Schema.optionalKey(Schema.instanceOf(File)),
          json: Schema.Struct({
            import_all_floorplans: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
            import_height: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
            import_orientation: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
            vendor_name: Schema.Literals(['ibwave', 'ekahau']),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps/:map_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          site_name: Schema.String,
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MapSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps/:map_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          site_name: Schema.String,
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MapSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps/:map_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          site_name: Schema.String,
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/installer/sites/:site_name/optimize',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invite/verify/:token',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/login',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String,
          password: Schema.String,
          two_factor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/login/lookup',
    sValidator('json', Schema.toStandardSchemaV1(ModelObjectEmailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/login/oauth/:provider',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forward: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['http://manage.mist.com/oauth/callback.html'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/login/oauth/:provider',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/login/oauth/:provider',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/login/two_factor',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ two_factor: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/mobile/verify/:secret',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ secret: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ModelObjectDeviceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/msps', sValidator('json', Schema.toStandardSchemaV1(MspSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/msps/:msp_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MspSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/admins',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/admins/:admin_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          admin_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/admins/:admin_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          admin_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdminSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/admins/:admin_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          admin_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/claim',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'activation code' }),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/insights/:metric',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          metric: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sle: Schema.optionalKey(Schema.String),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          interval: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10m'] })),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/inventory/:device_mac',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/invites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdminSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/invites/:invite_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          invite_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdminSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/invites/:invite_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          invite_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/licenses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/licenses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dst_org_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'required if `op`==`amend`, destination org id' }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({ description: 'required if `op`== `annotate`' }),
          ),
          op: Schema.Literals(['amend', 'unamend', 'delete', 'annotate']),
          quantity: Schema.optionalKey(
            Schema.Number.annotate({ description: 'required if `op`==`amend`' }),
          ),
          subscription_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'required if `op`==`unamend` or `op`== `annotate`' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/logo',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ logo_url: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/logo',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/logs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.optionalKey(Schema.String),
          admin_name: Schema.optionalKey(Schema.String),
          message: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/logs/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals(['admin_id', 'admin_name', 'message', 'org_id']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('admin_name')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/orggroups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/orggroups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrggroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/orggroups/:orggroup_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          orggroup_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/orggroups/:orggroup_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          orggroup_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrggroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/orggroups/:orggroup_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          orggroup_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/orgs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/orgs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          op: Schema.Literals(['assign', 'unassign']),
          org_ids: Schema.Array(Schema.String).annotate({ description: 'list of org_id' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/orgs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrgSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/orgs/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          sub_insufficient: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          trial_enabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          usage_types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/orgs/:org_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literal('orgs'),
          q: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))).annotate({
            jsonSchemaExamples: ['search'],
          }),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/ssoroles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/ssoroles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SsoroleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/ssoroles/:ssorole_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          ssorole_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SsoroleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/ssoroles/:ssorole_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          ssorole_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/ssos',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/msps/:msp_id/ssos',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SsoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/msps/:msp_id/ssos/:sso_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sso_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SsoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/msps/:msp_id/ssos/:sso_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sso_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/ssos/:sso_id/failures',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sso_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/ssos/:sso_id/metadata',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sso_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/ssos/:sso_id/metadata.xml',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sso_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/stats/licenses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/stats/orgs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/tickets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/msps/:msp_id/tickets/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msp_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals(['status', 'type', 'org_id']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('status')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/orgs', sValidator('json', Schema.toStandardSchemaV1(OrgSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/orgs/:org_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrgSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/128routers/register_cmd',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/admins',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/admins/:admin_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          admin_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdminSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/admins/:admin_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          admin_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/ack',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alarm_ids: Schema.Array(Schema.String.check(Schema.isUUID())),
          note: Schema.optionalKey(
            Schema.String.annotate({ description: 'Some text note describing the intent' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/ack_all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/alarms/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/alarms/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/unack',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alarm_ids: Schema.Array(Schema.String.check(Schema.isUUID())),
          note: Schema.optionalKey(
            Schema.String.annotate({ description: 'Some text note describing the intent' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/unack_all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/:alarm_id/ack',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          alarm_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/alarmtemplates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarmtemplates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AlarmtemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/alarmtemplates/suppress',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applies: Schema.Struct({
            org_id: Schema.String.check(
              Schema.isUUID(),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'UUID of the current org (if provided, the alarms will be suppressed at org level)',
            }),
            site_ids: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'List of UUID of the sites within the org (if provided, the alarms will be suppressed for all the mentioned sites under the org)',
            }),
            sitegroup_ids: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'List of UUID of the site groups within the org (if provided, the alarms will be suppressed for all the sites under those site groups)',
            }),
          }).annotate({
            description:
              'Object defines the scope (within the org e.g. whole org, and/or some site-groups, and/or some sites) for which the alarm service has to be suppressed for some `duration`',
          }),
          duration: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(86400),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(60)))
            .annotate({ description: 'duration, in seconds' }),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/alarmtemplates/:alarmtemplate_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          alarmtemplate_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/alarmtemplates/:alarmtemplate_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          alarmtemplate_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AlarmtemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/alarmtemplates/:alarmtemplate_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          alarmtemplate_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/apitokens',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/apitokens',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          privileges: Schema.Array(
            Schema.Struct({
              role: Schema.Literals(['admin', 'write', 'read']),
              scope: Schema.Literals(['site', 'org', 'sitegroup']),
              site_id: Schema.String.check(Schema.isUUID()).annotate({
                description: 'if `scope`==`site`',
              }),
              sitegroup_id: Schema.optionalKey(
                Schema.String.check(Schema.isUUID()).annotate({
                  description: 'if `scope`==`sitegroup`',
                }),
              ),
            }),
          )
            .check(Schema.isMinLength(1), Schema.isUnique())
            .annotate({ description: 'list of privileges the token has on the orgs/sites' }),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/apitokens/:apitoken_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          apitoken_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/apitokens/:apitoken_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          apitoken_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApitokenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/apitokens/:apitoken_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          apitoken_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/aptemplates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/aptemplates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AptemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/aptemplates/:aptemplate_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          aptemplate_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/aptemplates/:aptemplate_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          aptemplate_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AptemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/aptemplates/:aptemplate_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          aptemplate_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/assetfilters',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/assetfilters',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssetFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/assetfilters/:assetfilter_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          assetfilter_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/assetfilters/:assetfilter_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          assetfilter_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssetFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/assetfilters/:assetfilter_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          assetfilter_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/assets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/assets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/assets/import',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            mac: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          }),
        )
          .check(Schema.isMinLength(1), Schema.isUnique())
          .annotate({ description: '' }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(Schema.instanceOf(File).annotate({ description: 'CSV file' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/assets/:asset_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          asset_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/assets/:asset_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          asset_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/assets/:asset_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          asset_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/call/events/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ distinct: Schema.optionalKey(Schema.Literals(['type', 'app'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/call/events/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          ap: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
          app: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/cert',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/cert/regenerate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/claim',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ description: 'activation code' }),
          type: Schema.Literals(['all', 'license', 'inventory'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
            .annotate({ description: 'what to claim' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/clients/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals([
            'mac',
            'hostname',
            'device',
            'os',
            'model',
            'ap',
            'vlan',
            'ssid',
            'ip',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('device'))),
          mac: Schema.optionalKey(Schema.String),
          hostname: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          os: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          ap: Schema.optionalKey(Schema.String),
          vlan: Schema.optionalKey(Schema.String),
          ssid: Schema.optionalKey(Schema.String),
          'ip address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ).annotate({ jsonSchemaExamples: ['192.168.1.1'] }),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/clients/events/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          reason_code: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          ssid: Schema.optionalKey(Schema.String),
          ap: Schema.optionalKey(Schema.String),
          proto: Schema.optionalKey(Schema.Literals(['b', 'g', 'n', 'ac', 'ax', 'a'])),
          band: Schema.optionalKey(Schema.Literals(['24', '5'])),
          wlan_id: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/clients/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
          'ip address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ).annotate({ jsonSchemaExamples: ['192.168.1.1'] }),
          ),
          hostname: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          os: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          ap: Schema.optionalKey(Schema.String),
          psk_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
            }),
          ),
          psk_name: Schema.optionalKey(Schema.String),
          vlan: Schema.optionalKey(Schema.String),
          ssid: Schema.optionalKey(Schema.String),
          text: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/clients/sessions/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals([
            'ssid',
            'ap',
            'ip',
            'vlan',
            'hostname',
            'os',
            'model',
            'device',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('device'))),
          ap: Schema.optionalKey(Schema.String),
          band: Schema.optionalKey(Schema.Literals(['24', '5'])),
          client_family: Schema.optionalKey(Schema.String),
          client_manufacture: Schema.optionalKey(Schema.String),
          client_model: Schema.optionalKey(Schema.String),
          client_os: Schema.optionalKey(Schema.String),
          ssid: Schema.optionalKey(Schema.String),
          wlan_id: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/clients/sessions/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ap: Schema.optionalKey(Schema.String),
          band: Schema.optionalKey(Schema.Literals(['24', '5'])),
          client_family: Schema.optionalKey(Schema.String),
          client_manufacture: Schema.optionalKey(Schema.String),
          client_model: Schema.optionalKey(Schema.String),
          client_username: Schema.optionalKey(Schema.String),
          client_os: Schema.optionalKey(Schema.String),
          ssid: Schema.optionalKey(Schema.String),
          wlan_id: Schema.optionalKey(Schema.String),
          psk_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
            }),
          ),
          psk_name: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/clone',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/crl',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/crl/truncate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          days: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/deviceprofiles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['ap', 'switch', 'gateway']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ap')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/deviceprofiles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeviceprofileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          deviceprofile_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          deviceprofile_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeviceprofileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          deviceprofile_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id/assign',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          deviceprofile_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ModelObjectMacsArrayStringSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id/unassign',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          deviceprofile_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ModelObjectMacsArrayStringSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('model'))),
          hostname: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.String),
          'ip address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ).annotate({ jsonSchemaExamples: ['192.168.1.1'] }),
          ),
          mxtunnel_status: Schema.optionalKey(Schema.Literals(['up', 'down'])),
          mxedge_id: Schema.optionalKey(Schema.String),
          lldp_system_name: Schema.optionalKey(Schema.String),
          lldp_system_desc: Schema.optionalKey(Schema.String),
          lldp_port_id: Schema.optionalKey(Schema.String),
          lldp_mgmt_addr: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/events/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals([
            'org_id',
            'site_id',
            'ap',
            'apfw',
            'model',
            'text',
            'timestamp',
            'type',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('model'))),
          site_id: Schema.optionalKey(Schema.String),
          ap: Schema.optionalKey(Schema.String),
          apfw: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          text: Schema.optionalKey(Schema.String),
          timestamp: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/events/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mac: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          text: Schema.optionalKey(Schema.String),
          timestamp: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/last_config/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_type: Schema.Literals(['ap', 'switch', 'gateway']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ap')),
          ),
          distinct: Schema.optionalKey(Schema.Literals(['mac', 'version', 'name', 'site_id'])),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/last_config/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_type: Schema.Literals(['ap', 'switch', 'gateway']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ap')),
          ),
          mac: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.String),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/radio_macs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hostname: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.String),
          power_constrained: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'ip address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ).annotate({ jsonSchemaExamples: ['192.168.1.1'] }),
          ),
          mxtunnel_status: Schema.optionalKey(Schema.Literals(['up', 'down'])),
          mxedge_id: Schema.optionalKey(Schema.String),
          lldp_system_name: Schema.optionalKey(Schema.String),
          lldp_system_desc: Schema.optionalKey(Schema.String),
          lldp_port_id: Schema.optionalKey(Schema.String),
          lldp_mgmt_addr: Schema.optionalKey(Schema.String),
          band_24_bandwith: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          band_5_bandwith: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          band_6_bandwith: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          band_24_channel: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          band_5_channel: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          band_6_channel: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          eth0_port_speed: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/upgrade',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/devices/upgrade',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeviceUpgradeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/devices/upgrade/:upgrade_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          upgrade_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/evpn_topologies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/evpn_topologies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JunosEvpnTopologySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/evpn_topologies/:evpn_topology_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          evpn_topology_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/evpn_topologies/:evpn_topology_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          evpn_topology_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JunosEvpnTopologySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/evpn_topologies/:evpn_topology_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          evpn_topology_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/gatewaytemplates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/gatewaytemplates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GatewaytemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/gatewaytemplates/:gatewaytemplate_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          gatewaytemplate_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/gatewaytemplates/:gatewaytemplate_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          gatewaytemplate_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GatewaytemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/gatewaytemplates/:gatewaytemplate_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          gatewaytemplate_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/guests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/guests/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals(['auth_method', 'ssid', 'company']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('auth_method')),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/guests/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wlan_id: Schema.optionalKey(Schema.String),
          auth_method: Schema.optionalKey(Schema.String),
          ssid: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/guests/:guest_mac',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          guest_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/guests/:guest_mac',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          guest_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GuestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/guests/:guest_mac',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          guest_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/insights/sites-sle',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sle: Schema.optionalKey(Schema.Literals(['wan', 'wired', 'wifi'])),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          interval: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10m'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/insights/:metric',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          metric: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sle: Schema.optionalKey(Schema.String),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          interval: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10m'] })),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/inventory',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          type: Schema.Literals(['ap', 'switch', 'gateway', 'mxedge']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ap')),
          ),
          mac: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          vc_mac: Schema.optionalKey(Schema.String),
          vc: Schema.optionalKey(Schema.String),
          unassigned: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/inventory',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disable_auto_config: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'if `op`==`assign`, a cloud-ready switch/gateway will be managed/configured by Mist by default, this disabled the behavior',
          }),
          macs: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'if `op`==`assign`, `op`==`unassign`,  `op`==`manage`or `op`==`unmanage` , list of MAC, e.g. ["5c5b350e0001"]',
            }),
          ),
          managed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'if `op`==`assign`, an adopted switch/gateway will not be managed/configured by Mist by default, this enables the behavior',
          }),
          no_reassign: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'if `op`==`assign`, if true, treat site assignment against an already assigned AP as error',
            }),
          ),
          op: Schema.Literals(['assign', 'unassign', 'delete', 'manage', 'unmanage']).annotate({
            description:
              '* if `op`== `manage`: Upgrade to mist-managed\n* if `op`== `unmanage`: Downgrade to basic monitoring\n* if `op`== `assign`: Assign inventory to a site\n* if `op`== `unassign`: Unassign inventory to a site\n* if `op`== `delete`: Delete multiple inventory from org\n',
          }),
          serials: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'if `op`==`delete`, list of serial numbers, e.g. ["FXLH2015150025"]',
            }),
          ),
          site_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'if `op`==`assign`, target site id',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/inventory',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['6JG8E-PTFV2-A9Z2N'] }))
          .check(Schema.isMinLength(1), Schema.isUnique())
          .annotate({ description: 'List of device Claim Codes' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/inventory/reevaluate_auto_assignment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/inventory/replace',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          discard: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'attributes that you don’t want to copy',
            }),
          ),
          inventory_mac: Schema.String.annotate({
            description:
              'mac of the inventory that will be replacing the old one. It has to be claimed and unassigned.',
          }),
          mac: Schema.String.annotate({ description: 'device mac' }),
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'the site_id of the device to be replaced',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/invites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdminSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/invites/:invite_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          invite_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdminSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/invites/:invite_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          invite_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/jsi/devices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          model: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/jsi/devices/outbound_ssh_cmd',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/jsi/devices/:device_mac/shell',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/jsi/devices/:device_mac/upgrade',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/jsi/inventory',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          model: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/junos/register_cmd',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/licenses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/licenses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amendment_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'if `op`==`unamend`, the ID of the operation to cancel',
            }),
          ),
          dst_org_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'if `op`==`amend`, the id of the org where the licence is moved',
            }),
          ),
          notes: Schema.optionalKey(Schema.String.annotate({ description: 'if `op`==`annotate`' })),
          op: Schema.Literals(['amend', 'unamend', 'delete', 'annotate']).annotate({
            description: 'to move a license, use the `amend` operation',
          }),
          quantity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'if `op`==`amend`, the number of licences to mo',
            }),
          ),
          subscription_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'if `op`==`amend`, the ID of the subscription to use',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/licenses/usages',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/logs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.optionalKey(Schema.String),
          admin_name: Schema.optionalKey(Schema.String),
          message: Schema.optionalKey(Schema.String),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/logs/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals(['admin_id', 'admin_name', 'message', 'site_id']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('admin_name')),
          ),
          admin_id: Schema.optionalKey(Schema.String),
          admin_name: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          message: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/maps/import',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auto_deviceprofile_assignment: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description: 'boolean, whether to auto assign device to deviceprofile by name',
            }),
          csv: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description: 'csv file for ap name mapping, optional',
            }),
          ),
          file: Schema.optionalKey(Schema.instanceOf(File)),
          json: Schema.Struct({
            import_all_floorpans: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
            import_height: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
            import_orientation: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
            site_id: Schema.String.check(Schema.isUUID()),
            vendor_name: Schema.Literals(['ekahau', 'ibwave']),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxclusters',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxclusters',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MxclusterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxclusters/:mxcluster_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          mxcluster_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/mxclusters/:mxcluster_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          mxcluster_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MxclusterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/mxclusters/:mxcluster_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          mxcluster_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          for_sites: Schema.Literals(['any', 'true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('any')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MxedgeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/assign',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mxedge_ids: Schema.Array(Schema.String), site_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/claim',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/unassign',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ mxedge_ids: Schema.Array(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges/upgrade',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/upgrade',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_downgrades: Schema.Struct({
            mxagent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
            mxdas: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
            mxocproxy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
            radsecproxy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
            tunterm: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          }).annotate({
            description:
              'whether downgrade is allowed when running version is higher than expected version for each service',
          }),
          channel: Schema.Literals(['stable', 'beta', 'alpha'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('stable')))
            .annotate({
              description: 'upgrade channel to follow, stable (default) / beta / alpha',
            }),
          distro: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'distro upgrade, optional, to specific codename (e.g. bullseye) with highest qualified versions',
            }),
          ),
          mxedge_ids: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
            description:
              'list of mxedge IDs to upgrade. If not specified, it means all the org mxedges.',
          }),
          strategy: Schema.Literals(['big_bang', 'serial'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('big_bang')))
            .annotate({
              description: '* `big_bang`: upgrade all at once\n* `serial`: one at a time\n',
            }),
          versions: Schema.optionalKey(
            Schema.Struct({
              mxagent: Schema.String,
              mxdas: Schema.optionalKey(Schema.String),
              mxocproxy: Schema.optionalKey(Schema.String),
              radsecproxy: Schema.optionalKey(Schema.String),
              tunterm: Schema.String,
            }).annotate({
              description:
                'version to upgrade for each service, optional (ignored if distro upgrade)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges/upgrade/:upgrade_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          upgrade_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges/version',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.Literals(['stable', 'beta', 'alpha']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('stable')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          mxedge_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          mxedge_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MxedgeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          mxedge_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/restart',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          mxedge_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/services/tunterm/bounce_port',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          mxedge_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hold_time: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'in milli seconds, hold time between multiple port bounces',
            }),
          ),
          ports: Schema.Array(Schema.String).annotate({ description: 'list of ports to bounce' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/services/:name/:action',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          mxedge_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          name: Schema.Literals(['tunterm', 'radsecproxy', 'mxagent', 'mxocproxy', 'mxdas']),
          action: Schema.Literals(['restart', 'start', 'stop']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/support',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          mxedge_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/unregister',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          mxedge_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/upgrade',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          mxedge_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.Literals(['stable', 'beta', 'alpha'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('stable')))
            .annotate({
              description: 'upgrade channel to follow, stable (default) / beta / alpha',
            }),
          mxedge_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'list of mxedge IDs to upgrade' }),
          ),
          versions: Schema.Struct({
            mxagent: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('current'))),
            tunterm: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('current'))),
          }).annotate({
            description:
              'version to upgrade for each service, optional, current (assumed) / latest / default / specific version (e.g. 2.5.100)',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxtunnels',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/mxtunnels',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MxtunnelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/mxtunnels/:mxtunnel_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          mxtunnel_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/mxtunnels/:mxtunnel_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          mxtunnel_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MxtunnelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/mxtunnels/:mxtunnel_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          mxtunnel_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/nacrules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/nacrules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NacRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/nacrules/:nacrule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          nacrule_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/nacrules/:nacrule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          nacrule_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NacRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/nacrules/:nacrule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          nacrule_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/nactags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/nactags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NacTagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/nactags/:nactag_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          nactag_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/nactags/:nactag_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          nactag_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NacTagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/nactags/:nactag_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          nactag_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/networks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/networks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NetworkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/networks/:network_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          network_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/networks/:network_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          network_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NetworkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/networks/:network_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          network_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/networktemplates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/networktemplates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NetworktemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/networktemplates/:networktemplate_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          networktemplate_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/networktemplates/:networktemplate_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          networktemplate_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NetworktemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/networktemplates/:networktemplate_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          networktemplate_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ocdevices/outbound_ssh_cmd',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/otherdevices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vendor: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/otherdevices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_mac: Schema.optionalKey(Schema.String),
          macs: Schema.optionalKey(Schema.Array(Schema.String)),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Either a site_id OR a device_mac must be provided',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/otherdevices/:device_mac',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/otherdevices/:device_mac',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_mac: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/otherdevices/:device_mac',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/pma/dashboards',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/pskportals',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/pskportals',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PskPortalSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/pskportals/:pskportal_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          pskportal_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/pskportals/:pskportal_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          pskportal_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PskPortalSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/pskportals/:pskportal_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          pskportal_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/psks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ssid: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/psks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(PskSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/psks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upsert: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PskSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/psks/import',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(PskSchema)
          .check(Schema.isMinLength(1), Schema.isUnique())
          .annotate({ description: '' }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/psks/:psk_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          psk_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/psks/:psk_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          psk_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PskSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/psks/:psk_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          psk_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/psks/:psk_id/delete_old_passphrase',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          psk_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/rftemplates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/rftemplates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RftemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/rftemplates/:rftemplate_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          rftemplate_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/rftemplates/:rftemplate_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          rftemplate_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RftemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/rftemplates/:rftemplate_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          rftemplate_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/sdkclients/:sdkclient_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sdkclient_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdkinvites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sdkinvites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SdkinviteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sdkinvite_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sdkinvite_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SdkinviteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sdkinvite_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id/email',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sdkinvite_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ModelObjectEmailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id/qrcode',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sdkinvite_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id/sms',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sdkinvite_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ number: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdktemplates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sdktemplates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SdktemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sdktemplates/:sdktemplate_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sdktemplate_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/sdktemplates/:sdktemplate_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sdktemplate_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SdktemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/sdktemplates/:sdktemplate_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sdktemplate_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/secpolicies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/secpolicies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SecpolicySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/secpolicies/:secpolicy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          secpolicy_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/secpolicies/:secpolicy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          secpolicy_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SecpolicySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/secpolicies/:secpolicy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          secpolicy_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/servicepolicies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/servicepolicies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServicePolicySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/servicepolicies/:servicepolicy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          servicepolicy_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/servicepolicies/:servicepolicy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          servicepolicy_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServicePolicySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/servicepolicies/:servicepolicy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          servicepolicy_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/services',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/services',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/services/:service_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          service_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/services/:service_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          service_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/services/:service_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          service_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/setting',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/setting',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrgSettingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/blacklist',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ModelObjectMacsArrayStringSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/blacklist',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/cradlepoint/setup',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cp_api_id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['84446d61-2206-4ea5-855a-0043f980be54'],
            }),
          ),
          cp_api_key: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['79c329da9893e34099c7d8ad5cb9c941'] }),
          ),
          ecm_api_id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['73446d61-2206-4ea5-855a-0043f980be62'],
            }),
          ),
          ecm_api_key: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['68b329da9893e34099c7d8ad5cb9c9405'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/cradlepoint/sync',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/juniper/link_accounts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/juniper/linked_account',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_name: Schema.String.annotate({ jsonSchemaExamples: ['ABC Corp'] }),
          linked_by: Schema.optionalKey(
            Schema.String.annotate({
              description: 'required only if there are duplicate account_names',
              jsonSchemaExamples: ['John Smith (john@abccorp.com)'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/pcap_bucket/setup',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/pcap_bucket/verify',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ bucket: Schema.String, verify_token: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/setting/zscaler/setup',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_name: Schema.optionalKey(Schema.String),
          partner_key: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/setting/:app_name/link',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          app_name: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ forward: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/:app_name/link',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          app_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/setting/:app_name/link_accounts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          app_name: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ forward: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/:app_name/link_accounts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          app_name: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.annotate({ description: 'Linked app(zoom/teams) account id' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sitegroups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sitegroups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SitegroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sitegroups/:sitegroup_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sitegroup_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/sitegroups/:sitegroup_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sitegroup_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isUUID()), name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/sitegroups/:sitegroup_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sitegroup_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SiteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sites/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('id'))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sites/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analytic_enabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          app_waking: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          asset_enabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          auto_upgrade_enabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          auto_upgrade_version: Schema.optionalKey(Schema.String),
          country_code: Schema.optionalKey(Schema.String),
          honeypot_enabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          id: Schema.optionalKey(Schema.String),
          locate_unconnected: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          mesh_enabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          rogue_enabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          remote_syslog_enabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          rtsa_enabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          vna_enabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          wifi_enabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sites/:site_name/maps/import',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          site_name: Schema.String,
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          csl: Schema.optionalKey(Schema.instanceOf(File)),
          file: Schema.optionalKey(Schema.instanceOf(File)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sitetemplates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/sitetemplates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SitetemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/sitetemplates/:sitetemplate_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sitetemplate_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/sitetemplates/:sitetemplate_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sitetemplate_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SitetemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/sitetemplates/:sitetemplate_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sitetemplate_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssoroles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/ssoroles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SsoroleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssoroles/:ssorole_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          ssorole_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/ssoroles/:ssorole_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          ssorole_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SsoroleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/ssoroles/:ssorole_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          ssorole_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssos',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/ssos',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SsoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssos/:sso_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sso_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/ssos/:sso_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sso_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SsoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/ssos/:sso_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sso_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssos/:sso_id/failures',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sso_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssos/:sso_id/metadata',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sso_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssos/:sso_id/metadata.xml',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sso_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssr/upgrade',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/ssr/upgrade',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.Literals(['stable', 'beta', 'alpha'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('stable')))
            .annotate({ description: 'upgrade channel to follow' }),
          device_ids: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
            description: 'list of 128T device IDs to upgrade',
          }),
          reboot_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'reboot start time in epoch seconds, default is start_time, -1 disables reboot',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                '128T firmware download start time in epoch seconds, default is now, -1 disables download',
            }),
          ),
          strategy: Schema.Literals(['big_bang', 'serial'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('big_bang')))
            .annotate({
              description: '* `big_bang`: upgrade all at once\n* `serial`: one at a time',
            }),
          version: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: '128T firmware version to upgrade (e.g. 5.3.0-93)' }),
          ),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/ssr/upgrade/:upgrade_id/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          upgrade_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/ssr/versions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ channel: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/assets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/assets/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.optionalKey(
            Schema.Literals([
              'site_id',
              'mac',
              'map_id',
              'ibeacon_uuid',
              'ibeacon_major',
              'ibeacon_minor',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/assets/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          mac: Schema.optionalKey(Schema.String),
          device_name: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          map_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ibeacon_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ibeacon_major: Schema.optionalKey(Schema.String),
          ibeacon_minor: Schema.optionalKey(Schema.String),
          eddystone_uid_namespace: Schema.optionalKey(Schema.String),
          eddystone_uid_instance: Schema.optionalKey(Schema.String),
          eddystone_url: Schema.optionalKey(Schema.String),
          ap_mac: Schema.optionalKey(Schema.String),
          beam: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rssi: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/bgp_peers/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/bgp_peers/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/devices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          type: Schema.Literals(['ap', 'switch', 'gateways', 'all']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ap')),
          ),
          status: Schema.Literals(['all', 'connected', 'disconnected']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          mac: Schema.optionalKey(Schema.String),
          evpntopo_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          evpn_unused: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/mxedges',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          for_site: Schema.Literals(['true', 'false', 'any']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/mxedges/:mxedge_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          mxedge_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/otherdevices/:device_mac',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/ports/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full_duplex: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          mac: Schema.optionalKey(Schema.String),
          neighbor_mac: Schema.optionalKey(Schema.String),
          neighbor_port_desc: Schema.optionalKey(Schema.String),
          neighbor_system_name: Schema.optionalKey(Schema.String),
          poe_disabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          poe_mode: Schema.optionalKey(Schema.String),
          poe_on: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          port_id: Schema.optionalKey(Schema.String),
          port_mac: Schema.optionalKey(Schema.String),
          power_draw: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          tx_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_bytes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tx_bps: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_bps: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tx_errors: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_errors: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tx_mcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tx_bcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_mcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_bcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          speed: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          mac_limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          mac_count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          up: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          stp_state: Schema.optionalKey(
            Schema.Literals(['forwarding', 'blocking', 'learning', 'listening', 'disabled']),
          ),
          stp_role: Schema.optionalKey(
            Schema.Literals(['designated', 'backup', 'alternate', 'root', 'root-prevented']),
          ),
          auth_state: Schema.optionalKey(
            Schema.Literals(['init', 'authenticated', 'authenticating', 'held']),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/switch_ports/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('mac'))),
          full_duplex: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          mac: Schema.optionalKey(Schema.String),
          neighbor_mac: Schema.optionalKey(Schema.String),
          neighbor_port_desc: Schema.optionalKey(Schema.String),
          neighbor_system_name: Schema.optionalKey(Schema.String),
          poe_disabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          poe_mode: Schema.optionalKey(Schema.String),
          poe_on: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          port_id: Schema.optionalKey(Schema.String),
          port_mac: Schema.optionalKey(Schema.String),
          power_draw: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          tx_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_bytes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tx_bps: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_bps: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tx_mcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tx_bcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_mcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_bcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          speed: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          stp_state: Schema.optionalKey(
            Schema.Literals(['forwarding', 'blocking', 'learning', 'listening', 'disabled']),
          ),
          stp_role: Schema.optionalKey(
            Schema.Literals(['designated', 'backup', 'alternate', 'root', 'root-prevented']),
          ),
          auth_state: Schema.optionalKey(
            Schema.Literals(['init', 'authenticated', 'authenticating', 'held']),
          ),
          up: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/tunnels/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.optionalKey(Schema.Literal('auth_algo')),
          type: Schema.Literals(['wxtunnel', 'wan']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('wxtunnel')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/tunnels/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mxcluster_id: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          wxtunnel_id: Schema.optionalKey(Schema.String),
          ap: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
          node: Schema.optionalKey(Schema.String),
          peer_ip: Schema.optionalKey(Schema.String),
          peer_host: Schema.optionalKey(Schema.String),
          ip: Schema.optionalKey(Schema.String),
          tunnel_name: Schema.optionalKey(Schema.String),
          protocol: Schema.optionalKey(Schema.String),
          auth_algo: Schema.optionalKey(Schema.String),
          encrypt_algo: Schema.optionalKey(Schema.String),
          ike_version: Schema.optionalKey(Schema.String),
          up: Schema.optionalKey(Schema.String),
          type: Schema.Literals(['wxtunnel', 'wan']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('wxtunnel')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/vpn_peers/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/stats/vpn_peers/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/subscriptions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/subscriptions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/templates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/templates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/templates/:template_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          template_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/templates/:template_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          template_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/templates/:template_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          template_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/templates/:template_id/clone',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          template_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/tickets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/tickets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TicketSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/tickets/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals(['status', 'type']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('status')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/tickets/:ticket_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          ticket_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/tickets/:ticket_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          ticket_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TicketSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/tickets/:ticket_id/comments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          ticket_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ comment: Schema.optionalKey(Schema.String) }).annotate({
          jsonSchemaExamples: [{ comment: 'this is urgent' }],
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment: Schema.optionalKey(Schema.String),
          file: Schema.optionalKey(Schema.instanceOf(File)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/troubleshoot',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mac: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          type: Schema.optionalKey(Schema.Literals(['wireless', 'wired', 'wan'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/vpns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/vpns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VpnSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/vpns/:vpn_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          vpn_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/vpns/:vpn_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          vpn_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VpnSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/vpns/:vpn_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          vpn_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/webhooks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/webhooks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/webhooks/:webhook_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          webhook_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/webhooks/:webhook_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          webhook_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/webhooks/:webhook_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          webhook_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wired_clients/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals([
            'port_id',
            'vlan',
            'mac',
            'device_mac',
            'site_id',
            'type',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('mac'))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wired_clients/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.optionalKey(Schema.String),
          device_mac: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
          port_id: Schema.optionalKey(Schema.String),
          vlan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          ip: Schema.optionalKey(Schema.String),
          manufacture: Schema.optionalKey(Schema.String),
          text: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wlans',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wlans',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WlanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wlans/derived',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resolve: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wlans/:wlan_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wlan_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/wlans/:wlan_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wlan_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WlanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wlans/:wlan_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wlan_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wlans/:wlan_id/portal_image',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wlan_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('form', Schema.toStandardSchemaV1(ImageUploadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wlans/:wlan_id/portal_image',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wlan_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/wlans/:wlan_id/portal_template',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wlan_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WlanPortalTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxrules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wxrules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WxlanRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxrules/derived',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxrules/:wxrules_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wxrules_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/wxrules/:wxrules_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wxrules_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WxlanRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wxrules/:wxrules_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wxrules_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wxtags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WxlanTagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtags/apps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtags/:wxtag_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wxtag_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/wxtags/:wxtag_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wxtag_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WxlanTagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wxtags/:wxtag_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wxtag_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtags/:wxtag_id/clients',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wxtag_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtunnels',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/orgs/:org_id/wxtunnels',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WxlanTunnelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/orgs/:org_id/wxtunnels/:wxtunnel_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wxtunnel_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/orgs/:org_id/wxtunnels/:wxtunnel_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wxtunnel_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WxlanTunnelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/orgs/:org_id/wxtunnels/:wxtunnel_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wxtunnel_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recover',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String, recaptcha: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recover/verify/:token',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/register',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_only: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'skip creating initial setup if true' }),
          allow_mist: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'whether to allow Mist to look at this org' }),
          email: Schema.String,
          first_name: Schema.String,
          invite_code: Schema.optionalKey(
            Schema.String.annotate({ description: 'required initially' }),
          ),
          last_name: Schema.String,
          org_name: Schema.String,
          password: Schema.String,
          recaptcha: Schema.String,
          referer_invite_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'the invite token to apply after account creation',
            }),
          ),
          return_to: Schema.optionalKey(
            Schema.String.annotate({
              description: 'the url the user should be redirected back to',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/register/verify/:token',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/self', (c) => { throw new Error('Not implemented') })
  .put('/api/v1/self', sValidator('json', Schema.toStandardSchemaV1(AdminSchema)), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/self', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/self/apitokens', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/self/apitokens',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/self/apitokens/:apitoken_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apitoken_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/self/logs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/self/oauth/:provider',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forward: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['http://manage.mist.com/oauth/callback.html'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/self/oauth/:provider',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/self/subscriptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/self/two_factor/token',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          by: Schema.Literal('qrcode').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('qrcode')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/self/two_factor/verify',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ two_factor: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/self/update',
    sValidator('json', Schema.toStandardSchemaV1(ModelObjectEmailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/self/update/verify/:token',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SiteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/ack',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alarm_ids: Schema.Array(Schema.String.check(Schema.isUUID())),
          note: Schema.optionalKey(
            Schema.String.annotate({ description: 'Some text note describing the intent' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/ack_all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/alarms/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals(['type', 'acked', 'severity', 'group']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('type')),
          ),
          ack_admin_name: Schema.optionalKey(Schema.String),
          acked: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          type: Schema.optionalKey(Schema.String),
          severity: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/alarms/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          ack_admin_name: Schema.optionalKey(Schema.String),
          acked: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          severity: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/unack',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alarm_ids: Schema.Array(Schema.String.check(Schema.isUUID())),
          note: Schema.optionalKey(
            Schema.String.annotate({ description: 'Some text note describing the intent' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/unack_all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/:alarm_id/ack',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          alarm_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/alarms/:alarm_id/unack',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          alarm_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/anomaly/client/:client_mac/:metric',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          client_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
          metric: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/anomaly/device/:device_mac/:metric',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          metric: Schema.String,
          device_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/anomaly/:metric',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          metric: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/apps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/assetfilters',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/assetfilters',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssetFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/assetfilters/:assetfilter_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          assetfilter_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/assetfilters/:assetfilter_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          assetfilter_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssetFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/assetfilters/:assetfilter_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          assetfilter_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/assets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/assets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/assets/import',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upsert: Schema.Literals(['True', 'False']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('False')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            mac: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          }),
        )
          .check(Schema.isMinLength(1), Schema.isUnique())
          .annotate({ description: '' }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(Schema.instanceOf(File).annotate({ description: 'CSV file' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/assets/:asset_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          asset_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/assets/:asset_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          asset_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/assets/:asset_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          asset_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/beacons',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/beacons',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BeaconSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/beacons/:beacon_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          beacon_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/beacons/:beacon_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          beacon_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BeaconSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/beacons/:beacon_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          beacon_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/call/events/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ distinct: Schema.optionalKey(Schema.Literals(['type', 'app'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/call/events/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          ap: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
          app: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals([
            'ssid',
            'ap',
            'ip',
            'vlan',
            'hostname',
            'os',
            'model',
            'device',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('device'))),
          ssid: Schema.optionalKey(Schema.String),
          ap: Schema.optionalKey(Schema.String),
          'ip address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ).annotate({ jsonSchemaExamples: ['192.168.1.1'] }),
          ),
          vlan: Schema.optionalKey(Schema.String),
          hostname: Schema.optionalKey(Schema.String),
          os: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/clients/disconnect',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isUnique()),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/events/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.optionalKey(
            Schema.Literals(['type', 'proto', 'band', 'channel', 'wlan_id', 'ssid']),
          ),
          type: Schema.optionalKey(Schema.String),
          reason_code: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          ssid: Schema.optionalKey(Schema.String),
          ap: Schema.optionalKey(Schema.String),
          proto: Schema.optionalKey(Schema.Literals(['b', 'g', 'n', 'ac', 'ax', 'a'])),
          band: Schema.optionalKey(Schema.Literals(['24', '5'])),
          wlan_id: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/events/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          reason_code: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          ssid: Schema.optionalKey(Schema.String),
          ap: Schema.optionalKey(Schema.String),
          proto: Schema.optionalKey(Schema.Literals(['b', 'g', 'n', 'ac', 'ax', 'a'])),
          band: Schema.optionalKey(Schema.Literals(['24', '5'])),
          wlan_id: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mac: Schema.optionalKey(Schema.String),
          'ip address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ).annotate({ jsonSchemaExamples: ['192.168.1.1'] }),
          ),
          hostname: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          os: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          ap: Schema.optionalKey(Schema.String),
          ssid: Schema.optionalKey(Schema.String),
          text: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/sessions/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals([
            'ssid',
            'wlan_id',
            'ap',
            'mac',
            'client_family',
            'client_manufacture',
            'client_model',
            'client_os',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('mac'))),
          ap: Schema.optionalKey(Schema.String),
          band: Schema.optionalKey(Schema.String),
          client_family: Schema.optionalKey(Schema.String),
          client_manufacture: Schema.optionalKey(Schema.String),
          client_model: Schema.optionalKey(Schema.String),
          client_os: Schema.optionalKey(Schema.String),
          ssid: Schema.optionalKey(Schema.String),
          wlan_id: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/sessions/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ap: Schema.optionalKey(Schema.String),
          band: Schema.optionalKey(Schema.Literals(['24', '5'])),
          client_family: Schema.optionalKey(Schema.String),
          client_manufacture: Schema.optionalKey(Schema.String),
          client_model: Schema.optionalKey(Schema.String),
          client_username: Schema.optionalKey(Schema.String),
          client_os: Schema.optionalKey(Schema.String),
          ssid: Schema.optionalKey(Schema.String),
          wlan_id: Schema.optionalKey(Schema.String),
          psk_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
            }),
          ),
          psk_name: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/clients/unauthorize',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isUnique()),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/clients/:client_mac/disconnect',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          client_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/clients/:client_mac/events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          client_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Literals(['b', 'g', 'n'])),
          proto: Schema.optionalKey(Schema.Literals(['a', 'b', 'g', 'n', 'ac', 'ax'])),
          band: Schema.optionalKey(Schema.String),
          channel: Schema.optionalKey(Schema.String),
          wlan_id: Schema.optionalKey(Schema.String),
          ssid: Schema.optionalKey(Schema.String),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/clients/:client_mac/unauthorize',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          client_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['ap', 'switch', 'gateway', 'all']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ap')),
          ),
          name: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema]).annotate({
          jsonSchemaExamples: [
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/ap_channels',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ country_code: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/config_history/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/config_history/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_type: Schema.Literals(['ap', 'switch', 'gateway']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ap')),
          ),
          mac: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('model'))),
          hostname: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.String),
          mxtunnel_status: Schema.optionalKey(Schema.String),
          mxedge_id: Schema.optionalKey(Schema.String),
          lldp_system_name: Schema.optionalKey(Schema.String),
          lldp_system_desc: Schema.optionalKey(Schema.String),
          lldp_port_id: Schema.optionalKey(Schema.String),
          lldp_mgmt_addr: Schema.optionalKey(Schema.String),
          map_id: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/events/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals(['model', 'type', 'type_code', 'mac']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('model')),
          ),
          model: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          type_code: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/events/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_type: Schema.optionalKey(Schema.Literals(['ap', 'switch', 'gateway'])),
          mac: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          text: Schema.optionalKey(Schema.String),
          timestamp: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/export',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/import',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(DeviceApSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/last_config/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals(['version', 'name', 'site_id', 'mac']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('mac')),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/last_config/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_type: Schema.Literals(['ap', 'switch', 'gateway']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ap')),
          ),
          mac: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/reprovision',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/reset_radio_config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bands: Schema.Array(Schema.String).annotate({ description: 'list of bands' }),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'whether to reset those with radio disabled. default is false (i.e. if user intentionally disables a radio, honor it)',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/restart',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_ids: Schema.Array(Schema.String.check(Schema.isUUID())),
          node: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'only for SSR: if node is not present, both nodes are restarted\nfor other devices: node should not be present',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hostname: Schema.optionalKey(Schema.String),
          type: Schema.Literals(['ap', 'switch', 'gateway']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ap')),
          ),
          model: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.String),
          power_constrained: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'ip address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ).annotate({ jsonSchemaExamples: ['192.168.1.1'] }),
          ),
          mxtunnel_status: Schema.optionalKey(Schema.Literals(['up', 'down'])),
          mxedge_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          lldp_system_name: Schema.optionalKey(Schema.String),
          lldp_system_desc: Schema.optionalKey(Schema.String),
          lldp_port_id: Schema.optionalKey(Schema.String),
          lldp_mgmt_addr: Schema.optionalKey(Schema.String),
          band_24_channel: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          band_5_channel: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          band_6_channel: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          eth0_port_speed: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.Literals(['timestamp', 'mac', 'model', 'sku']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('timestamp')),
          ),
          'desc-sort': Schema.optionalKey(Schema.Literals(['timestamp', 'mac', 'model', 'sku'])),
          stats: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/upgrade',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Literals([
              'downloading',
              'completed',
              'created',
              'downloaded',
              'upgrading',
              'cancelled',
              'failed',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/upgrade',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeviceUpgradeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/upgrade/:upgrade_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          upgrade_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/upgrade/:upgrade_id/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          upgrade_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/versions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['ap', 'switch', 'gateway']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ap')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/zerioze',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.String.annotate({ description: 'FIPS zeroize password' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/:device_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema]).annotate({
          jsonSchemaExamples: [{ name: 'conference room' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/arp',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/bounce_port',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          port: Schema.optionalKey(Schema.String.annotate({ description: 'the port to bounce' })),
          ports: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'list of ports to bounce' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/cable_test',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          port: Schema.String.annotate({ description: 'the port to run the cable test' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/check_radius_server',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.String.annotate({
            description: 'Specify the password associated with the username',
          }),
          profile: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dot1x'))).annotate(
            { description: 'Specify the access profile associated with the subscriber' },
          ),
          user: Schema.String.annotate({ description: 'Specify the subscriber username to test' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/clear_arp',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/clear_bgp',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          neighbor: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'neighbor ip-address or `all`' }),
          type: Schema.Literals(['in', 'out', 'hard', 'soft']).pipe(
            Schema.withDecodingDefault(Effect.succeed('hard')),
          ),
          vrf: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'vrf name' }),
          ),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/clear_bpdu_error',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          port: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'the port on which to clear the detected BPDU error, or `all` for all ports',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/clear_macs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ports: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'the ports on which to clear the detected BPDU error, or `["all"]` for all ports',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/:device_id/config_cmd',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id/ha',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mac: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "when `op` ==`replacement_nodeX`, new node1\n's MAC, the device has to be standalone and assigned to the same site",
            }),
          ),
          op: Schema.Literals(['swap', 'replace_node1']).pipe(
            Schema.withDecodingDefault(Effect.succeed('swap')),
          ),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/ha',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodes: Schema.Array(
            Schema.Struct({
              mac: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(1), Schema.isUnique()),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id/ha',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/image:image_number',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          image_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator('form', Schema.toStandardSchemaV1(ImageUploadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id/image:image_number',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          image_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/:device_id/iot',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id/iot',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())).annotate({
          description: 'the property key is the IoT port name (e.g A0)',
          jsonSchemaExamples: [{ A1: 1, DO: 0 }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id/local_port_config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JunosPortConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id/local_port_config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/locate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/ping',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          egress_interface: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Interface through which packet needs to egress',
            }),
          ),
          host: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
            ),
          ),
          size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(56),
            Schema.isLessThanOrEqualTo(65535),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(56))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/poll_stats',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/release_dhcp',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          port: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description: 'The nework interface on which to release the current DHCP release',
          }),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/request_ztp_password',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/resolve_dns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/restart',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          member: Schema.optionalKey(
            Schema.String.annotate({ description: 'optional for VC member' }),
          ),
          node: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'only for SSR: if node is not present, both nodes are restarted\nfor other devices: node should not be present',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/service_ping',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          host: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
            ),
          ),
          service: Schema.String.annotate({
            description: 'ping packet takes the same path as the service',
          }),
          size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(56),
            Schema.isLessThanOrEqualTo(65535),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(56))),
          tenant: Schema.optionalKey(
            Schema.String.annotate({ description: 'tenant context in which the packet is sent' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/show_route',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          neighbor: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String.annotate({ description: 'route prefix' })),
          protocol: Schema.optionalKey(
            Schema.String.annotate({ description: 'only bgp is supported' }),
          ),
          route: Schema.optionalKey(
            Schema.Literals(['received', 'advertised']).annotate({
              description:
                'if specified, dump both received and advertised\n* for SSR, show bgp neighbors 10.250.18.202 received-routes/advertised-routes\n* for SRX, show route receive-protocol/advertise-protocol bgp 192.168.255.12',
            }),
          ),
          vrf_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/show_session',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The exact service name for which to display the active sessions',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/snapshot',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/support',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          info: Schema.Literals(['process', 'outbound-ssh', 'full'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('full')))
            .annotate({
              description: 'optional choice: process, outbound-ssh, and full (default)',
            }),
          node: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'optional: for SSR, if node is not present, both nodes support files are uploaded',
            }),
          ),
          num_messages_files: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'optional: number of most recent messages files to upload.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/synthetic_test',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hostname: Schema.optionalKey(Schema.String.annotate({ description: 'if `type`==`dns`' })),
          ip: Schema.optionalKey(Schema.String.annotate({ description: 'if `type`==`arp`' })),
          password: Schema.optionalKey(
            Schema.String.annotate({ description: 'if `type`==`radius`' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['dns', 'arp', 'dhcp', 'curl', 'radius', 'speedtest', 'dhcp6']),
          ),
          url: Schema.optionalKey(Schema.String.annotate({ description: 'if `type`==`curl`' })),
          username: Schema.optionalKey(
            Schema.String.annotate({ description: 'if `type`==`radius`' }),
          ),
          vlan_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/traceroute',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          host: Schema.optionalKey(Schema.String.annotate({ description: 'host name' })),
          port: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(33434)))
            .annotate({ description: 'when protocol=udp, the udp port to use' }),
          protocol: Schema.Literals(['udp', 'icmp'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('udp')))
            .annotate({ description: 'udp (default) /icmp' }),
          timeout: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(60)))
            .annotate({ description: 'maximum time in seconds to wait for the response' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/unlocate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/upgrade',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('stable'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/devices/:device_id/vc',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id/vc',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeviceSwitchVcSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/vc',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeviceSwitchVcSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id/vc',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/vc/vc_port',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          members: Schema.Array(
            Schema.Struct({
              member: Schema.Number,
              vc_ports: Schema.optionalKey(Schema.Array(Schema.String)),
            }),
          ).check(Schema.isMinLength(1), Schema.isUnique()),
          op: Schema.Literals(['set', 'delete']),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/events/fast_roam',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Literals(['success', 'fail', 'none'])),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/events/interference',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/events/system/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literal('type').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('type')),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/events/system/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/evpn_topologies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/evpn_topologies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JunosEvpnTopologySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/evpn_topologies/:evpn_topology_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          evpn_topology_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/evpn_topologies/:evpn_topology_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          evpn_topology_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JunosEvpnTopologySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/evpn_topologies/:evpn_topology_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          evpn_topology_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/guests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ wlan_id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/guests/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals(['auth_method', 'ssid', 'company']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('auth_method')),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/guests/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wlan_id: Schema.optionalKey(Schema.String),
          auth_method: Schema.optionalKey(Schema.String),
          ssid: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/guests/:guest_mac',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          guest_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/guests/:guest_mac',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          guest_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GuestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/guests/:guest_mac',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          guest_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/insights/client/:client_mac/:metric',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          client_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
          metric: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          interval: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10m'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/insights/device/:device_mac/:metric',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          metric: Schema.String,
          device_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          interval: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10m'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/insights/rogues',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Literals(['honeypot', 'lan', 'others', 'spoof'])),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          interval: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10m'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/insights/rogues/clients',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          interval: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10m'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/insights/:metric',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          metric: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          interval: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10m'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/licenses/usages',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/location/coverage',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          map_id: Schema.optionalKey(Schema.String),
          type: Schema.Literals(['sdkclient', 'client', 'asset']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('sdkclient')),
          ),
          duration: Schema.Literals(['1d', '5h', '1h', '30m']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1h')),
          ),
          resolution: Schema.Literals(['default', 'fine']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
          client_type: Schema.optionalKey(Schema.String),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/location/ml/current',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ map_id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/location/ml/defaults',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/location/ml/device/:device_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ModelMlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/location/ml/device/:device_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/location/ml/map/:map_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ModelMlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/location/ml/map/:map_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/location/ml/reset/map/:map_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/location/ml/updates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_id: Schema.optionalKey(Schema.String),
          map_ip: Schema.optionalKey(Schema.String),
          client_type: Schema.optionalKey(Schema.String),
          duration: Schema.optionalKey(Schema.String),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          interval: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/maps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MapSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/import',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auto_deviceprofile_assignment: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'boolean, whether to auto assign device to deviceprofile by name',
              }),
          ),
          csv: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description: 'csv file for ap name mapping, optional',
            }),
          ),
          file: Schema.optionalKey(Schema.instanceOf(File)),
          json: Schema.Struct({
            import_all_floorpans: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
            import_height: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
            import_orientation: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
            site_id: Schema.String.check(Schema.isUUID()),
            vendor_name: Schema.Literals(['ekahau', 'ibwave']),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/maps/:map_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/maps/:map_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MapSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/maps/:map_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/auto_orient',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/maps/:map_id/auto_orient',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/maps/:map_id/auto_placement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/auto_placement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'list of device macs' }),
          ),
          force_collection: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              '* If `force_collection`==`false`: the API Iattempts to start localization with existing data. \n* If `force_collection`==`true`: maintenance the API attempts to start orchestration.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/maps/:map_id/auto_placement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/clear_auto_orient',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'list of device macs' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/clear_autoplacement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'list of device macs' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/image',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('form', Schema.toStandardSchemaV1(ImageUploadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/maps/:map_id/image',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/replace',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File),
          json: Schema.optionalKey(
            Schema.Struct({
              transform: Schema.optionalKey(
                Schema.Struct({
                  rotate: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    ),
                  ),
                  scale: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    ),
                  ),
                  x: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    ),
                  ),
                  y: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    ),
                  ),
                }).annotate({
                  description:
                    'If `transform` is provided, all the locations of the objects on the map (AP, Zone, Vbeacon, Beacon) will be transformed as well (relative to the new Map)',
                }),
              ),
            }),
          ),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/revert_auto_orient',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'list of device macs' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/revert_autoplacement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'list of device macs' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/set_map',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ device_ids: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/wayfinding/import',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            client_id: Schema.String.check(Schema.isUUID()).annotate({
              description: 'the client id',
            }),
            client_secret: Schema.String.annotate({ description: 'the client secret' }),
            customer_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'the jibestream customer record id',
            }),
            endpoint_url: Schema.String.annotate({ description: 'the map contents endpoint host' }),
            map_id: Schema.String.check(Schema.isUUID()).annotate({
              description: 'the jibestream map id',
            }),
            mmpp: Schema.Number.check(Schema.isInt()).annotate({
              description: 'millimeter per pixel',
            }),
            ppm: Schema.Number.annotate({
              description: 'pixel per meter, same as the map JSON value.',
            }),
            vendor_name: Schema.Literal('jibestream')
              .pipe(Schema.withDecodingDefault(Effect.succeed('jibestream')))
              .annotate({ description: 'the vendor ‘jibestream’' }),
            venue_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'the venue or organization id',
            }),
          }),
          Schema.Struct({
            account_key: Schema.String.annotate({
              description: 'the account key that has access to the map',
            }),
            default_level_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'micello floor/level id',
            }),
            map_id: Schema.String.check(Schema.isUUID()).annotate({
              description: 'micello map id',
            }),
            vendor_name: Schema.Literal('micello')
              .pipe(Schema.withDecodingDefault(Effect.succeed('micello')))
              .annotate({ description: 'the vendor ‘micello’' }),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/mxedges',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/mxedges',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MxedgeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/mxedges/:mxedge_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          mxedge_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/mxedges/:mxedge_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          mxedge_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MxedgeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/mxedges/:mxedge_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          mxedge_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/mxedges/:mxedge_id/support',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, mxedge_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/mxtunnels/:mxtunnel_id/preempt_aps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, mxtunnel_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/otherdevices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vendor: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/pcaps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          client_mac: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/pcaps/capture',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/pcaps/capture',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CaptureSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/pcaps/capture',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/psks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ssid: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          name: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/psks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(PskSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/psks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PskSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/psks/import',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(PskSchema))),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/psks/:psk_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          psk_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/psks/:psk_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          psk_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PskSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/psks/:psk_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          psk_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rfdiags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/rfdiags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RfdiagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          rfdiag_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          rfdiag_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RfdiagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          rfdiag_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id/download',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          rfdiag_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id/stop',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          rfdiag_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rogues/events/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals(['bssid', 'ssid', 'ap', 'type']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('bssid')),
          ),
          type: Schema.optionalKey(Schema.Literals(['honeypot', 'lan', 'others', 'spoof'])),
          ssid: Schema.optionalKey(Schema.String),
          bssid: Schema.optionalKey(Schema.String),
          ap_mac: Schema.optionalKey(Schema.String),
          channel: Schema.optionalKey(Schema.String),
          seen_on_lan: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rogues/events/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Literals(['honeypot', 'lan', 'others', 'spoof'])),
          ssid: Schema.optionalKey(Schema.String),
          bssid: Schema.optionalKey(Schema.String),
          ap_mac: Schema.optionalKey(Schema.String),
          channel: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          seen_on_lan: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rogues/:rogue_bssid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          rogue_bssid: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/rogues/:rogue_bssid/deauth_clients',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          rogue_bssid: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rrm/current',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rrm/current/devices/:device_id/band/:band',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          band: Schema.Literals(['24', '5', '6']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rrm/events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          band: Schema.Literals(['24', '5', '6']),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/rrm/optimize',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bands: Schema.Array(Schema.String).annotate({ description: 'list of bands' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rssizones',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/rssizones',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RssizoneSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/rssizones/:rssizone_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          rssizone_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/rssizones/:rssizone_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          rssizone_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RssizoneSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/rssizones/:rssizone_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          rssizone_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/setting',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/setting',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SiteSettingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/setting/blacklist',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ModelObjectMacsArrayStringSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/setting/blacklist',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/setting/watched_station',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ModelObjectMacsArrayStringSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/setting/watched_station',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/setting/whitelist',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ModelObjectMacsArrayStringSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/setting/whitelist',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/skyatp/events/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals(['type', 'mac', 'device_mac', 'threat_level']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('type')),
          ),
          type: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
          device_mac: Schema.optionalKey(Schema.String),
          threat_level: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'ip address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ).annotate({ jsonSchemaExamples: ['192.168.1.1'] }),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/skyatp/events/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
          device_mac: Schema.optionalKey(Schema.String),
          threat_level: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'ip address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ).annotate({ jsonSchemaExamples: ['192.168.1.1'] }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/classifier/:classifier/summary',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          scope: Schema.Literals(['site', 'ap', 'switch', 'gateway', 'client']),
          scope_id: Schema.String,
          metric: Schema.String,
          classifier: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/classifiers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          scope: Schema.Literals(['site', 'ap', 'switch', 'gateway', 'client']),
          scope_id: Schema.String,
          metric: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/histogram',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          scope: Schema.Literals(['site', 'ap', 'switch', 'gateway', 'client']),
          scope_id: Schema.String,
          metric: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impact-summary',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          scope: Schema.Literals(['site', 'ap', 'switch', 'gateway', 'client']),
          scope_id: Schema.String,
          metric: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          fields: Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          classifier: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-applications',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          scope: Schema.Literals(['site', 'switch', 'gateway']),
          scope_id: Schema.String.check(Schema.isUUID()),
          metric: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          classifier: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-aps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          scope: Schema.Literal('site'),
          scope_id: Schema.String.check(Schema.isUUID()),
          metric: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          classifier: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-chassis',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          scope: Schema.Literals(['site', 'switch', 'gateway']),
          scope_id: Schema.String.check(Schema.isUUID()),
          metric: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          classifier: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-clients',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          scope: Schema.Literals(['site', 'switch', 'gateway']),
          scope_id: Schema.String.check(Schema.isUUID()),
          metric: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          classifier: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-gateways',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          scope: Schema.Literal('site'),
          scope_id: Schema.String.check(Schema.isUUID()),
          metric: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          classifier: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-interfaces',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          scope: Schema.Literals(['site', 'switch', 'gateway']),
          scope_id: Schema.String.check(Schema.isUUID()),
          metric: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          classifier: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-switches',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          scope: Schema.Literal('site'),
          scope_id: Schema.String.check(Schema.isUUID()),
          metric: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          classifier: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          scope: Schema.Literals(['site', 'ap']),
          scope_id: Schema.String.check(Schema.isUUID()),
          metric: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          classifier: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/summary',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          scope: Schema.Literals(['site', 'ap', 'switch', 'gateway', 'client']),
          scope_id: Schema.String,
          metric: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/threshold',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          scope: Schema.Literals(['site', 'ap', 'switch', 'gateway', 'client']),
          scope_id: Schema.String,
          metric: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/threshold',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          scope: Schema.Literals(['site', 'ap', 'switch', 'gateway', 'client']),
          scope_id: Schema.String,
          metric: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SleThresholdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/threshold',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          scope: Schema.Literals(['site', 'ap', 'switch', 'gateway', 'client']),
          scope_id: Schema.String,
          metric: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SleThresholdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metrics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          scope: Schema.Literals(['site', 'ap', 'switch', 'gateway', 'client']),
          scope_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/ssr/upgrade/:upgrade_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          upgrade_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/ssr/:device_id/upgrade',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.Literals(['stable', 'beta', 'alpha'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('stable')))
            .annotate({ description: 'upgrade channel to follow' }),
          reboot_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'eboot start time in epoch seconds, default is start_time, -1 disables reboot',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                '128T firmware download start time in epoch seconds, default is now, -1 disables download',
            }),
          ),
          version: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed('stable')))
            .annotate({ description: '128T firmware version to upgrade (e.g. 5.3.0-93)' }),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/apps/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          device_mac: Schema.optionalKey(Schema.String),
          app: Schema.optionalKey(Schema.String),
          wired: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/assets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/assets/asset_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/assets/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('map_id'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/assets/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mac: Schema.optionalKey(Schema.String),
          map_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ibeacon_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ibeacon_major: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          ibeacon_minor: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          eddystone_uid_namespace: Schema.optionalKey(Schema.String),
          eddystone_uid_instance: Schema.optionalKey(Schema.String),
          eddystone_url: Schema.optionalKey(Schema.String),
          device_name: Schema.optionalKey(Schema.String),
          by: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ap_mac: Schema.optionalKey(Schema.String),
          beam: Schema.optionalKey(Schema.String),
          rssi: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/beacons',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/bgp_peers/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(Schema.String),
          distinct: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/bgp_peers/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/calls/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distrinct: Schema.Literal('mac').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('mac')),
          ),
          app: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/calls/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mac: Schema.optionalKey(Schema.String),
          app: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['zoom'] })),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/clients',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wired: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/clients/:client_mac',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          client_mac: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{12}$/)).annotate({
            jsonSchemaExamples: ['0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wired: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/devices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          type: Schema.Literals(['ap', 'switch', 'gateways', 'all']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ap')),
          ),
          status: Schema.Literals(['all', 'connected', 'disconnected']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/devices/:device_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/devices/:device_id/clients',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          device_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_assets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_switch_metrics/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.Literals(['site', 'switch']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('site')),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'inactive_wired_vlans',
              'switch_ap_affinity',
              'poe_compliance',
              'version_compliance',
            ]),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_switches/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals(['system_name', 'version', 'model', 'mgmt_addr']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('system_name')),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_switches/metrics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.optionalKey(Schema.String),
          system_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_switches/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adopted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          system_name: Schema.optionalKey(Schema.String),
          hostname: Schema.optionalKey(Schema.String),
          vendor: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/filtered_assets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/gateways/metrics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/maps/:map_id/clients',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/maps/:map_id/discovered_assets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/maps/:map_id/sdkclients',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/maps/:map_id/unconnected_clients',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          map_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/mxedges',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/mxedges/:mxedge_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          mxedge_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/ports/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('mac'))),
          full_duplex: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          mac: Schema.optionalKey(Schema.String),
          neighbor_mac: Schema.optionalKey(Schema.String),
          neighbor_port_desc: Schema.optionalKey(Schema.String),
          neighbor_system_name: Schema.optionalKey(Schema.String),
          poe_disabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          poe_mode: Schema.optionalKey(Schema.String),
          poe_on: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          port_id: Schema.optionalKey(Schema.String),
          port_mac: Schema.optionalKey(Schema.String),
          power_draw: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          tx_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_bytes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tx_bps: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_bps: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tx_mcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tx_bcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_mcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_bcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          speed: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          stp_state: Schema.optionalKey(
            Schema.Literals(['forwarding', 'blocking', 'learning', 'listening', 'disabled']),
          ),
          stp_role: Schema.optionalKey(
            Schema.Literals(['designated', 'backup', 'alternate', 'root', 'root-prevented']),
          ),
          auth_state: Schema.optionalKey(
            Schema.Literals(['init', 'authenticated', 'authenticating', 'held']),
          ),
          up: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/ports/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full_duplex: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          mac: Schema.optionalKey(Schema.String),
          neighbor_mac: Schema.optionalKey(Schema.String),
          neighbor_port_desc: Schema.optionalKey(Schema.String),
          neighbor_system_name: Schema.optionalKey(Schema.String),
          poe_disabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          poe_mode: Schema.optionalKey(Schema.String),
          poe_on: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          port_id: Schema.optionalKey(Schema.String),
          port_mac: Schema.optionalKey(Schema.String),
          power_draw: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          tx_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_bytes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tx_bps: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_bps: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tx_errors: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_errors: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tx_mcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tx_bcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_mcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_bcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          speed: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          mac_limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          mac_count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          up: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          stp_state: Schema.optionalKey(
            Schema.Literals(['forwarding', 'blocking', 'learning', 'listening', 'disabled']),
          ),
          stp_role: Schema.optionalKey(
            Schema.Literals(['designated', 'backup', 'alternate', 'root', 'root-prevented']),
          ),
          xcvr_part_number: Schema.optionalKey(Schema.String),
          auth_state: Schema.optionalKey(
            Schema.Literals(['init', 'authenticated', 'authenticating', 'held']),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/sdkclients/:sdkclient_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          sdkclient_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/switch_ports/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('mac'))),
          full_duplex: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          mac: Schema.optionalKey(Schema.String),
          neighbor_mac: Schema.optionalKey(Schema.String),
          neighbor_port_desc: Schema.optionalKey(Schema.String),
          neighbor_system_name: Schema.optionalKey(Schema.String),
          poe_disabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          poe_mode: Schema.optionalKey(Schema.String),
          poe_on: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          port_id: Schema.optionalKey(Schema.String),
          port_mac: Schema.optionalKey(Schema.String),
          power_draw: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          tx_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_bytes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tx_bps: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_bps: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tx_mcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tx_bcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_mcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_bcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          speed: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          stp_state: Schema.optionalKey(
            Schema.Literals(['forwarding', 'blocking', 'learning', 'listening', 'disabled']),
          ),
          stp_role: Schema.optionalKey(
            Schema.Literals(['designated', 'backup', 'alternate', 'root', 'root-prevented']),
          ),
          auth_state: Schema.optionalKey(
            Schema.Literals(['init', 'authenticated', 'authenticating', 'held']),
          ),
          up: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/switch_ports/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full_duplex: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          mac: Schema.optionalKey(Schema.String),
          neighbor_mac: Schema.optionalKey(Schema.String),
          neighbor_port_desc: Schema.optionalKey(Schema.String),
          neighbor_system_name: Schema.optionalKey(Schema.String),
          poe_disabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          poe_mode: Schema.optionalKey(Schema.String),
          poe_on: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          port_id: Schema.optionalKey(Schema.String),
          port_mac: Schema.optionalKey(Schema.String),
          power_draw: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          tx_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_bytes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tx_bps: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_bps: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tx_mcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tx_bcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_mcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rx_bcast_pkts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          speed: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          stp_state: Schema.optionalKey(
            Schema.Literals(['forwarding', 'blocking', 'learning', 'listening', 'disabled']),
          ),
          stp_role: Schema.optionalKey(
            Schema.Literals(['designated', 'backup', 'alternate', 'root', 'root-prevented']),
          ),
          auth_state: Schema.optionalKey(
            Schema.Literals(['init', 'authenticated', 'authenticating', 'held']),
          ),
          up: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/switches/metrics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/wxrules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/zones',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ map_id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/stats/:zone_type/:zone_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          zone_type: Schema.Literals(['zones', 'rssizones']),
          zone_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/subscriptions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/subscriptions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/synthetic_test',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/synthetic_test',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/uisettings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/uisettings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CurdUiSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/uisettings/derived',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/uisettings/:uisetting_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          uisetting_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/uisettings/:uisetting_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          uisetting_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CurdUiSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/uisettings/:uisetting_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          uisetting_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/vbeacons',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/vbeacons',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VbeaconSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/vbeacons/:vbeacon_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          vbeacon_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/vbeacons/:vbeacon_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          vbeacon_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VbeaconSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/vbeacons/:vbeacon_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          vbeacon_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/webhooks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/webhooks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/webhooks/:webhook_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          webhook_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/webhooks/:webhook_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          webhook_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/webhooks/:webhook_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          webhook_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/webhooks/:webhook_id/ping',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          webhook_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wired_clients/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals(['port_id', 'vlan', 'mac']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('mac')),
          ),
          mac: Schema.optionalKey(Schema.String),
          device_mac: Schema.optionalKey(Schema.String),
          port_id: Schema.optionalKey(Schema.String),
          vlan: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wired_clients/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_mac: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
          port_id: Schema.optionalKey(Schema.String),
          vlan: Schema.optionalKey(Schema.String),
          'ip address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ).annotate({ jsonSchemaExamples: ['192.168.1.1'] }),
          ),
          manufacture: Schema.optionalKey(Schema.String),
          text: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wlans',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wlans',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WlanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wlans/derived',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resolve: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wlans/:wlan_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wlan_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/wlans/:wlan_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wlan_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WlanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/wlans/:wlan_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wlan_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wlans/:wlan_id/portal_image',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wlan_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('form', Schema.toStandardSchemaV1(ImageUploadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/wlans/:wlan_id/portal_template',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wlan_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WlanPortalTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxrules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wxrules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WxlanRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxrules/derived',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxrules/:wxrules_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wxrules_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/wxrules/:wxrules_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wxrules_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WxlanRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/wxrules/:wxrules_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wxrules_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wxtags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WxlanTagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtags/apps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtags/:wxtag_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wxtag_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/wxtags/:wxtag_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wxtag_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WxlanTagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/wxtags/:wxtag_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wxtag_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtags/:wxtag_id/clients',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wxtag_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtunnels',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/wxtunnels',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WxlanTunnelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/wxtunnels/:wxtunnel_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wxtunnel_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/wxtunnels/:wxtunnel_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wxtunnel_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WxlanTunnelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/wxtunnels/:wxtunnel_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          wxtunnel_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/zones',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sites/:site_id/zones',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ZoneSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/zones/:zone_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          zone_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/sites/:site_id/zones/:zone_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          zone_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ZoneSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/sites/:site_id/zones/:zone_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          zone_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/:zone_type/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          zone_type: Schema.Literals(['zones', 'rssizones']),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distinct: Schema.Literals(['user_type', 'user', 'scope_id', 'scope']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('scope_id')),
          ),
          user_type: Schema.Literals(['client', 'sdkclient', 'asset']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('client')),
          ),
          user: Schema.optionalKey(Schema.String),
          scope_id: Schema.optionalKey(Schema.String),
          scope: Schema.Literals(['site', 'map', 'zone', 'rssizone']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('site')),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sites/:site_id/:zone_type/visits/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['000000ab-00ab-00ab-00ab-0000000000ab'],
          }),
          zone_type: Schema.Literals(['zones', 'rssizones']),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_type: Schema.Literals(['client', 'sdkclient', 'asset']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('client')),
          ),
          user: Schema.optionalKey(Schema.String),
          scope_id: Schema.optionalKey(Schema.String),
          scope: Schema.Literals(['site', 'map', 'zone', 'rssizone']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('site')),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          duration: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1d')),
          ).annotate({ jsonSchemaExamples: ['10m'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/utils/test_telstra',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          telstra_client_id: Schema.String.annotate({ description: 'Telstra client id' }),
          telstra_client_secret: Schema.String.annotate({ description: 'Telstra client secret' }),
          to: Schema.String.annotate({
            description: 'Phone number of the recipient of SMS with country code',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/utils/test_twilio',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.annotate({
            description: 'One of the numbers you have in your Twilio account',
          }),
          to: Schema.String.annotate({ description: 'Phone number of the recipient of SMS' }),
          twilio_auth_token: Schema.String.annotate({
            description: 'Auth Token associated with twilio account',
          }),
          twilio_sid: Schema.String.annotate({ description: 'Twilio Account SID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
