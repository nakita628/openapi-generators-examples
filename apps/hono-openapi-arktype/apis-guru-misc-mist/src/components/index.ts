import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AssetOfInterestSchema = type({
  '_checkpoint_prep?': 'number',
  '_checkpoint_preparer?': 'number',
  '_checkpoint_scan?': 'number',
  '_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '_timestamp?': 'number',
  '_ttl?': 'number',
  'ap_mac?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'beam?': 'number',
  'by?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'curr_site?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'device_name?': 'string',
  'id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'last_seen?': 'number',
  'mac?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'manufacture?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'map_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'rssi?': 'number',
})
  .describe('')
  .configure({ ref: 'AssetOfInterest' })

export type AssetOfInterest = typeof AssetOfInterestSchema.infer

export const InstallerDevicesSchema = type({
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
}).configure({ ref: 'Installer_devices' })

export type InstallerDevices = typeof InstallerDevicesSchema.infer

export const ModelArrayStringSchema = type('string[]')
  .describe('Claim Code')
  .configure({ ref: 'Model_array_string' })

export type ModelArrayString = typeof ModelArrayStringSchema.infer

export const ModelMlSchema = type({
  '[string]': type({ 'int?': 'number.integer', 'ple?': 'number.integer' }),
}).configure({ ref: 'Model_ml' })

export type ModelMl = typeof ModelMlSchema.infer

export const ModelObjectDeviceIdSchema = type({ device_id: 'string.uuid' }).configure({
  ref: 'Model_object_device_id',
})

export type ModelObjectDeviceId = typeof ModelObjectDeviceIdSchema.infer

export const ModelObjectEmailSchema = type({ email: 'string.email' }).configure({
  ref: 'Model_object_email',
})

export type ModelObjectEmail = typeof ModelObjectEmailSchema.infer

export const ModelObjectMacsArrayStringSchema = type({ macs: 'string[]' }).configure({
  ref: 'Model_object_macs_array_string',
})

export type ModelObjectMacsArrayString = typeof ModelObjectMacsArrayStringSchema.infer

export const MspSchema = type({
  'allow_mist?': 'boolean',
  'created_time?': 'number.integer',
  'id?': 'string.uuid',
  'logo_url?': type('string').describe('For advanced tier (uMSPs) only'),
  'name?': 'string',
  'tier?': "'base' | 'advanced'",
  'url?': type('string').describe('For advanced tier (uMSPs) only'),
}).configure({ ref: 'Msp' })

export type Msp = typeof MspSchema.infer

export const OrgSiteSleWanResponseSchema = type({
  end: 'number',
  interval: 'number.integer',
  limit: 'number.integer',
  page: 'number.integer',
  results: type(
    type(
      type({
        'application-health?': 'number',
        'gateway-health?': 'number',
        'num_clients?': 'number',
        'num_gateways?': 'number',
        site_id: type('string.uuid').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'wan-link-health?': 'number',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  start: 'number',
  total: 'number.integer',
})
  .describe('')
  .configure({ ref: 'OrgSiteSleWanResponse' })

export type OrgSiteSleWanResponse = typeof OrgSiteSleWanResponseSchema.infer

export const OrgSiteSleWifiResponseSchema = type({
  end: 'number',
  interval: 'number.integer',
  limit: 'number.integer',
  page: 'number.integer',
  results: type(
    type(
      type({
        'ap-availability?': 'number',
        'ap-health?': 'number',
        'capacity?': 'number',
        'coverage?': 'number',
        'num_aps?': 'number',
        'num_clients?': 'number',
        'roaming?': 'number',
        site_id: type('string.uuid').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'successful-connect?': 'number',
        'throughput?': 'number',
        'time-to-connect?': 'number',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  start: 'number',
  total: 'number.integer',
})
  .describe('')
  .configure({ ref: 'OrgSiteSleWifiResponse' })

export type OrgSiteSleWifiResponse = typeof OrgSiteSleWifiResponseSchema.infer

export const OrgSiteSleWiredResponseSchema = type({
  end: 'number',
  interval: 'number.integer',
  limit: 'number.integer',
  page: 'number.integer',
  results: type(
    type(
      type({
        'num_clients?': 'number',
        'num_switches?': 'number',
        site_id: type('string.uuid').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'switch-health?': 'number',
        'switch-stc?': 'number',
        'switch-throughput?': 'number',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  start: 'number',
  total: 'number.integer',
})
  .describe('')
  .configure({ ref: 'OrgSiteSleWiredResponse' })

export type OrgSiteSleWiredResponse = typeof OrgSiteSleWiredResponseSchema.infer

export const AcctServerSchema = type({
  host: type('string').describe('ip / hostname of RADIUS server'),
  'keywrap_enabled?': 'boolean',
  'keywrap_format?': 'string',
  'keywrap_kek?': 'string',
  'keywrap_mack?': 'string',
  port: type('number.integer').describe('Acct port of RADIUS server'),
  secret: type('string').describe('secret of RADIUS server'),
})
  .describe('')
  .configure({ ref: 'acct_server' })

export type AcctServer = typeof AcctServerSchema.infer

export const PrivilegesSchema = type({
  'for_site?': 'boolean',
  'msp_id?': type('string.uuid | null').describe('id of the MSP (if the org belongs to an MSP)'),
  'msp_logo_url?': type('string').describe(
    'logo of the MSP (if the MSP belongs to an Advanced tier)',
  ),
  'msp_name?': type('string | null').describe('name of the MSP (if the org belongs to an MSP)'),
  'msp_url?': type('string').describe(
    'custom url of the MSP (if the MSP belongs to an Advanced tier)',
  ),
  'name?': type('string').describe('name of the org/site/MSP depending on object scope'),
  'org_id?': type('string.uuid | null').describe('id of the org'),
  'org_name?': type('string').describe('name of the org (for a site belonging to org)'),
  'orggroup_ids?': type('string.uuid[]').describe(
    'list of orggroup ids (if the org belongs to an MSP)',
  ),
  role: type("'admin' | 'write' | 'read' | 'helpdesk' | 'installer'").describe(
    'access permissions',
  ),
  scope: type("'org' | 'site' | 'msp' | 'orggroup'").describe(
    'list of privileges the admin has on the MSP / OrgGroups / Orgs / Sites',
  ),
  'site_id?': type('string.uuid | null').describe('id of the site'),
  'sitegroup_ids?': type('string.uuid[]').describe('list of sitegroup ids'),
  'views?': type('string[]').describe(
    'Custom roles restrict Org users to specific UI views. This is useful for limiting UI access of Org users.\n\nYou can invite a new user or update existing users in your Org to this custom role. For this, specify view along with role when assigning privileges.\n\nBelow are the list of supported UI views. Note that this is UI only feature\nCustom roles restrict Org users to specific UI views. This is useful for limiting UI access of Org users.\n\nYou can invite a new user or update existing users in your Org to this custom role. For this, specify `view` along with `role` when assigning privileges.\n\nBelow are the list of supported UI views. Note that this is UI only feature\n\n| UI View | Description |\n| --- | --- |\n| `reporting` | full access to all analytics tools |\n| `marketing` | can view analytics and location maps |\n| `location` | can view and manage location maps |\n| `security` | can view and manage WLAN, rogues and authentication |\n| `switch_admin` | can view and manage Switch ports |\n| `mxedge_admin` | can view and manage Mist edges and Mist tunnels |\n| `lobby_admin` | full access to Org and Site Pre-shared keys |',
  ),
})
  .describe('Privilieges settings')
  .configure({ ref: 'privileges' })

export type Privileges = typeof PrivilegesSchema.infer

export const AdminSchema = type({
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
})
  .describe('Admin')
  .configure({ ref: 'admin' })

export type Admin = typeof AdminSchema.infer

export const AlarmSchema = type({
  'ack_admin_id?': type('string.uuid').describe('UUID of the admin who acked the alarm'),
  'ack_admin_name?': type('string').describe('Name & Email ID of the admin who acked the alarm'),
  'acked?': type('boolean').describe('Whether the alarm is acked or not'),
  'acked_time?': type('number.integer').describe('Epoch (seconds) when the alarm was acked'),
  'aps?': type('string[]').describe(
    'additional information: List of MACs of the APs e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
  ),
  'bssids?': type('string[]').describe('List of BSSIDs'),
  count: type('number.integer').describe('Number of incident within an alarm window'),
  'gateways?': type('string[]').describe(
    'additional information: List of MACs of the gateways e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
  ),
  group: type('string').describe('Group of the alarm'),
  'hostnames?': type('string[]').describe(
    'additional information: List of Hostnames of the devices (AP/Switch/Gateway)',
  ),
  id: type('string.uuid').describe('UUID of the alarm'),
  last_seen: type('number.integer').describe(
    'Epoch (seconds) of the last incident/alarm within an alarm window',
  ),
  'note?': type('string').describe('Text describing the alarm'),
  'org_id?': type('string.uuid').describe('UUID of the org'),
  severity: type('string').describe('Severity of the alarm'),
  'site_id?': type('string.uuid').describe('UUID of the site'),
  'ssids?': type('string[]').describe('List of SSIDs'),
  'switches?': type('string[]').describe(
    'additional information: List of MACs of the switches e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
  ),
  timestamp: type('number.integer').describe('Epoch (seconds) of the first incident/alarm'),
  type: type('string').describe('Key-name of the alarm type'),
})
  .describe('additional information per alarm type    ')
  .configure({ ref: 'alarm' })

export type Alarm = typeof AlarmSchema.infer

export const DeliverySchema = type({
  'additional_emails?': type('string[]').describe(
    'List of additional email string to deliver the alarms via emails',
  ),
  enabled: type('boolean').describe('Whether to enable the alarm delivery via emails or not'),
  'to_org_admins?': type('boolean').describe(
    'Whether to deliver the alarms via emails to Org admins or not',
  ),
  'to_site_admins?': type('boolean').describe(
    'Whether to deliver the alarms via emails to Site admins or not',
  ),
})
  .describe('Delivery object to configure the alarm delivery')
  .configure({ ref: 'delivery' })

export type Delivery = typeof DeliverySchema.infer

export const AlarmtemplateSchema = type({
  'created_time?': 'number',
  delivery: DeliverySchema,
  'id?': 'string.uuid',
  'modified_time?': 'number',
  'name?': type('string').describe('Some string to name the alarm template'),
  'org_id?': 'string.uuid',
  rules: type({
    '[string]': type({ 'delivery?': DeliverySchema, 'enabled?': 'boolean' }),
  }).describe(
    'Alarm Rules object to configure the individual alarm keys/types. Property key is the alarm name.',
  ),
})
  .describe('Alarm Template')
  .configure({ ref: 'alarmtemplate' })

export type Alarmtemplate = typeof AlarmtemplateSchema.infer

export const AnomalySchema = type({
  events: type(type({})).array(),
  'since?': 'number',
  sle_baseline: 'number',
  sle_deviation: 'number',
  timestamp: 'number',
})
  .describe('Anomaly')
  .configure({ ref: 'anomaly' })

export type Anomaly = typeof AnomalySchema.infer

export const ApAeroscoutSchema = type({
  'enabled?': type('boolean').describe('whether to enable aeroscout config'),
  'host?': type('string | null').describe('required if enabled, aeroscout server host'),
  'locate_connected?': type('boolean').describe(
    'whether to enable the feature to allow wireless clients data received and sent to AES server for location calculation',
  ),
})
  .describe('Aeroscout AP settings')
  .configure({ ref: 'ap_aeroscout' })

export type ApAeroscout = typeof ApAeroscoutSchema.infer

export const ApBleSchema = type({
  'beacon_enabled?': type('boolean').describe('whether Mist beacons is enabled'),
  'beacon_rate?': type('number.integer').describe(
    'required if `beacon_rate_mode`==`custom`, 1-10, in number-beacons-per-second',
  ),
  'beacon_rate_mode?': "'default' | 'custom'",
  'beam_disabled?': type('number.integer[]').describe(
    'list of AP BLE location beam numbers (1-8) which should be disabled at the AP and not transmit location information (where beam 1 is oriented at the top the AP, growing counter-clock-wise, with 9 being the omni BLE beam)',
  ),
  'eddystone_uid_adv_power?': type('number.integer >= -100 & number.integer <= 20').describe(
    'advertised TX Power, -100 to 20 (dBm), omit this attribute to use default',
  ),
  'eddystone_uid_beams?': 'string',
  'eddystone_uid_enabled?': type('boolean').describe(
    'only if `beacon_enabled`==`false`, Whether Eddystone-UID beacon is enabled',
  ),
  'eddystone_uid_freq_msec?': type('number.integer').describe(
    'Frequency (msec) of data emmit by Eddystone-UID beacon',
  ),
  'eddystone_uid_instance?': type('string').describe('Eddystone-UID instance for the device'),
  'eddystone_uid_namespace?': type('string').describe('Eddystone-UID namespace'),
  'eddystone_url_adv_power?': type('number.integer').describe(
    'advertised TX Power, -100 to 20 (dBm), omit this attribute to use default',
  ),
  'eddystone_url_beams?': 'string',
  'eddystone_url_enabled?': type('boolean').describe(
    'only if `beacon_enabled`==`false`, Whether Eddystone-URL beacon is enabled',
  ),
  'eddystone_url_freq_msec?': type('number.integer').describe(
    'Frequency (msec) of data emmit by Eddystone-UID beacon',
  ),
  'eddystone_url_url?': type('string').describe('URL pointed by Eddystone-URL beacon'),
  'ibeacon_adv_power?': type('number.integer >= -100 & number.integer <= 20').describe(
    'advertised TX Power, -100 to 20 (dBm), omit this attribute to use default',
  ),
  'ibeacon_beams?': 'string',
  'ibeacon_enabled?': type('boolean').describe(
    'can be enabled if `beacon_enabled`==`true`, whether to send iBeacon',
  ),
  'ibeacon_freq_msec?': type('number.integer').describe(
    'Frequency (msec) of data emmit for iBeacon',
  ),
  'ibeacon_major?': type('number.integer').describe('Major number for iBeacon'),
  'ibeacon_minor?': type('number.integer').describe('Minor number for iBeacon'),
  'ibeacon_uuid?': type('string.uuid').describe(
    'optional, if not specified, the same UUID as the beacon will be used',
  ),
  'power?': type('number.integer >= 1 & number.integer <= 10').describe(
    'required if `power_mode`==`custom`',
  ),
  'power_mode?': type('string').describe('default / custom'),
})
  .describe('BLE AP settings')
  .configure({ ref: 'ap_ble' })

export type ApBle = typeof ApBleSchema.infer

export const ApClientBridgeSchema = type({
  'auth?': type({
    'psk?': type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
    'type?': type("'open' | 'psk'").describe('wpa2-AES/CCMPp is assumed when `type`==`psk`'),
  }),
  'enabled?': type('boolean').describe(
    'when acted as client bridge:\n* only 5G radio can be used\n* will not serve as AP on any radios',
  ),
  'ssid?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('')
  .configure({ ref: 'ap_client_bridge' })

export type ApClientBridge = typeof ApClientBridgeSchema.infer

export const ApIotOutputSchema = type({
  'enabled?': type('boolean').describe('whether to enable a pin'),
  'name?': type('string').describe('optional; descriptive pin name'),
  'output?': type('boolean').describe(
    'whether the pin is configured as an output. DO and A1-A4 can be repurposed by changing',
  ),
  'pullup?': type("'internal' | 'external' | 'none'").describe(
    'the type of pull-up the pin uses (internal, external, none), default none',
  ),
  'value?': type('number.integer').describe('output pin signal level, default 0'),
})
  .describe('IoT output AP settings')
  .configure({ ref: 'ap_iot_output' })

export type ApIotOutput = typeof ApIotOutputSchema.infer

export const ApIotInputSchema = type({
  'enabled?': type('boolean').describe('whether to enable a pin'),
  'name?': type('string').describe('optional; descriptive pin name'),
  'pullup?': type("'internal' | 'external' | 'none'").describe(
    'the type of pull-up the pin uses (internal, external, none), default none',
  ),
})
  .describe('IoT Input AP settings')
  .configure({ ref: 'ap_iot_input' })

export type ApIotInput = typeof ApIotInputSchema.infer

export const ApIotSchema = type({
  'A1?': ApIotOutputSchema,
  'A2?': ApIotOutputSchema,
  'A3?': ApIotOutputSchema,
  'A4?': ApIotOutputSchema,
  'DI1?': ApIotInputSchema,
  'DI2?': ApIotInputSchema,
  'DO?': ApIotOutputSchema,
})
  .describe('IoT AP settings')
  .configure({ ref: 'ap_iot' })

export type ApIot = typeof ApIotSchema.infer

export const ApIpSchema = type({
  'dns?': type('string[]').describe('if `type`==`static`'),
  'dns_suffix?': type('string[]').describe('required if `type`==`static`'),
  'gateway?': type('string.ip.v4').describe('required if `type`==`static`'),
  'gateway6?': 'string.ip.v6',
  'ip?': type('string.ip.v4').describe('required if `type`==`static`'),
  'ip6?': 'string.ip.v6',
  'mtu?': 'number.integer',
  'netmask?': type('string.ip.v4').describe('required if `type`==`static`'),
  'netmask6?': 'string.ip.v6',
  'type?': type("'static' | 'dhcp'").describe('static / dhcp (default)'),
  'type6?': "'static' | 'dhcp'",
  'vlan_id?': type('number.integer').describe('management vlan id, default is 1 (untagged)'),
})
  .describe('IP AP settings')
  .configure({ ref: 'ap_ip' })

export type ApIp = typeof ApIpSchema.infer

export const ApLedSchema = type({ 'brightness?': 'number.integer', 'enabled?': 'boolean' })
  .describe('LED AP settings')
  .configure({ ref: 'ap_led' })

export type ApLed = typeof ApLedSchema.infer

export const ApMeshSchema = type({
  'enabled?': type('boolean').describe('whether mesh is enabled on this AP'),
  'group?': type('number.integer | null').describe(
    'mesh group, base AP(s) will only allow remote AP(s) in the same mesh group to join, 1-9, optional',
  ),
  'role?': type("'base' | 'remote'").describe('base / remote'),
})
  .describe('Mesh AP settings')
  .configure({ ref: 'ap_mesh' })

export type ApMesh = typeof ApMeshSchema.infer

export const AuthServerSchema = type({
  host: type('string').describe('ip / hostname of RADIUS server'),
  'keywrap_enabled?': 'boolean',
  'keywrap_format?': 'string',
  'keywrap_kek?': 'string',
  'keywrap_mack?': 'string',
  port: type('number.integer').describe('Auth port of RADIUS server'),
  secret: type('string').describe('secret of RADIUS server'),
})
  .describe('Authentication Server')
  .configure({ ref: 'auth_server' })

export type AuthServer = typeof AuthServerSchema.infer

export const JunosRadiusConfigSchema = type({
  'acct_interim_interval?': type('number.integer >= 0 & number.integer <= 65535').describe(
    'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
  ),
  'acct_servers?': type(type(AcctServerSchema).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'auth_servers?': type(type(AuthServerSchema).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'auth_servers_retries?': type('number.integer').describe('radius auth session retries'),
  'auth_servers_timeout?': type('number.integer').describe('radius auth session timeout'),
  'coa_enabled?': 'boolean',
  'coa_port?': 'number.integer',
  'network?': type('string').describe(
    "use `network`or `source_ip`\nwhich network the RADIUS server resides, if there's static IP for this network, we'd use it as source-ip",
  ),
  'source_ip?': type('string').describe('use `network`or `source_ip`'),
})
  .describe('Junos Radius config')
  .configure({ ref: 'junos_radius_config' })

export type JunosRadiusConfig = typeof JunosRadiusConfigSchema.infer

export const RadsecSchema = type({
  'enabled?': 'boolean',
  'idle_timeout?': 'number.integer',
  'mxcluster_ids?': type('string.uuid[]').describe(
    'To use Org mxedges when this WLAN does not use mxtunnel, specify their mxcluster_ids.\nOrg mxedge(s) identified by mxcluster_ids',
  ),
  'server_name?': type('string').describe(
    'name of the server to verify (against the cacerts in Org Setting). Only if not Mist Edge.',
  ),
  'servers?': type(type({ 'host?': 'string', 'port?': 'number.integer' }))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of Radsec Servers. Only if not Mist Edge.'),
  'use_mxedge?': type('boolean').describe('use mxedge(s) as radsecproxy'),
  'use_site_mxedge?': type('boolean').describe(
    'To use Site mxedges when this WLAN does not use mxtunnel',
  ),
})
  .describe('Radsec settings')
  .configure({ ref: 'radsec' })

export type Radsec = typeof RadsecSchema.infer

export const ApPortConfigSchema = type({
  'additional_vlan_ids?': type('number.integer[]').describe(
    'additional VLAN IDs, only valid in mesh base mode',
  ),
  'disabled?': 'boolean',
  'dynamic_vlan?': type({
    'default_vlan_id?': 'number.integer',
    'enabled?': 'boolean',
    'type?': 'string',
    'vlans?': type({ '[string]': 'string' }),
  }).describe('optional dynamic vlan'),
  'enable_mac_auth?': type('boolean').describe(''),
  'forwarding?': "'all' | 'limited' | 'wxtunnel' | 'mxtunnel' | 'site_mxedge'",
  'mx_tunnel_id?': type('string.uuid').describe(
    'if `forwarding`==`mxtunnel`, vlan_ids comes from mxtunnel',
  ),
  'mxtunnel_name?': type('string').describe(
    'if `forwarding`==`site_mxedge`, vlan_ids comes from site_mxedge (`mxtunnels` under site setting)',
  ),
  'port_auth?': type("'none' | 'dot1x'").describe('When doing port auth'),
  'port_vlan_id?': type('number.integer').describe('if `forwrding`==`limited`'),
  'radius_config?': JunosRadiusConfigSchema,
  'radsec?': RadsecSchema,
  'vlan_id?': type('number.integer').describe(
    'optional to specify the vlan id for a tunnel if forwarding is for `wxtunnel`, `mxtunnel` or `site_mxedge`.\n* if vlan_id is not specified then it will use first one in vlan_ids[] of the mxtunnel.\n* if forwarding == site_mxedge, vlan_ids comes from site_mxedge (`mxtunnels` under site setting)',
  ),
  'vland_ids?': type('number.integer[]').describe('if `forwrding`==`limited`'),
  'wxtunnel_id?': type('string').describe(
    'if `forwarding`==`wxtunnel`, the port is bridged to the vlan of the session',
  ),
  'wxtunnel_remote_id?': type('string').describe(
    'if `forwarding`==`wxtunnel`, the port is bridged to the vlan of the session',
  ),
})
  .describe('')
  .configure({ ref: 'ap_port_config' })

export type ApPortConfig = typeof ApPortConfigSchema.infer

export const ApRadioBandSchema = type({
  'allow_rrm_disable?': 'boolean',
  'ant_gain?': 'number.integer | null',
  'antenna_mode?': "'default' | '1x1' | '2x2' | '3x3' | '4x4'",
  'bandwidth?': type('20 | 40 | 80').describe(
    'channel width for the band, 20 / 40 / 80 / 160, 80 is only applicable for band_5 and 160 is only for band_6, ignored if channel is 0',
  ),
  'channel?': type('number.integer | null').describe(
    'For Device. (primary) channel for the band, 0 means using the Site Setting',
  ),
  'channels?': type('number.integer[] | null').describe(
    'For RFTemplates. List of channels, null or empty array means auto',
  ),
  'disabled?': type('boolean').describe('whether to disable the radio'),
  'power?': type('number.integer | null').describe(
    'TX power of the radio. For Devices, 0 mean using the Site Setting',
  ),
  'power_max?': type('number.integer | null').describe(
    'when power=0, max tx power to use, HW-specific values will be used if not set',
  ),
  'power_min?': type('number.integer | null').describe(
    'when power=0, min tx power to use, HW-specific values will be used if not set',
  ),
  'preamble?': "'short' | 'long' | 'auto'",
  'usage?': type("'24' | '5' | 'rrm'").describe('for band_24 radio'),
})
  .describe('Radio Band AP settings')
  .configure({ ref: 'ap_radio_band' })

export type ApRadioBand = typeof ApRadioBandSchema.infer

export const ApRadioSchema = type({
  'allow_rrm_disable?': 'boolean',
  'ant_gain_24?': type('number.integer').describe(
    'antenna gain for 2.4G - for models with external antenna only',
  ),
  'ant_gain_5?': type('number.integer').describe(
    'antenna gain for 5G - for models with external antenna only',
  ),
  'ant_gain_6?': type('number.integer').describe(
    'antenna gain for 6G - for models with external antenna only',
  ),
  'antenna_mode?': "'default' | '1x1' | '2x2' | '3x3' | '4x4'",
  'band_24?': ApRadioBandSchema,
  'band_24_usage?': type("'24' | '5' | 'auto'").describe(
    'if `band_24_usage`==`5`, by default, band_5 properties is used, if specific channel/bandwidth/power/... is desired, use the "band_5_on_24_radio"',
  ),
  'band_5?': ApRadioBandSchema,
  'band_5_on_24_radio?': ApRadioBandSchema,
  'band_6?': ApRadioBandSchema,
  'scanning_enabled?': type('boolean').describe('whether scanning radio is enabled'),
})
  .describe('Radio AP settings')
  .configure({ ref: 'ap_radio' })

export type ApRadio = typeof ApRadioSchema.infer

export const ApSwitchSettingSchema = type({
  'additional_vlan_ids?': type('number.integer[]').describe(
    'additional VLAN IDs, only valid in mesh base mode',
  ),
  'enable_vlan?': 'boolean',
  'port_vlan_id?': type('number.integer | string').describe('native VLAN id, optional'),
  'vlan_ids?': type('number.integer[]').describe('list of VLAN ids this'),
}).configure({ ref: 'ap_switch_setting' })

export type ApSwitchSetting = typeof ApSwitchSettingSchema.infer

export const ApSwitchSchema = type({
  'enabled?': 'boolean',
  'eth0?': ApSwitchSettingSchema,
  'eth1?': ApSwitchSettingSchema,
  'eth2?': ApSwitchSettingSchema,
  'eth3?': ApSwitchSettingSchema,
  'module?': ApSwitchSettingSchema,
  'wds?': ApSwitchSettingSchema,
})
  .describe('for people who want to fully control the vlans (advanced)')
  .configure({ ref: 'ap_switch' })

export type ApSwitch = typeof ApSwitchSchema.infer

export const ApUsbSchema = type({
  'cacert?': type('string | null').describe('only if `type`==`imagotag`'),
  'channel?': type('number.integer').describe(
    'only if `type`==`imagotag`\nchannel selection, not needed by default, required for manual channel override only',
  ),
  'enabled?': type('boolean').describe('whether to enable any usb config'),
  'host?': type('string').describe('only if `type`==`imagotag`'),
  'port?': type('number.integer').describe('only if `type`==`imagotag`'),
  'type?': type("'imagotag' | 'solum' | 'hanshow'").describe('usb config type'),
  'verify_cert?': type('boolean').describe(
    'only if `type`==`imagotag`, whether to turn on SSL verification',
  ),
  'vlan_id?': type('number.integer').describe('only if `type`==`solum` or `type`==`hanshow`'),
})
  .describe('USB AP settings')
  .configure({ ref: 'ap_usb' })

export type ApUsb = typeof ApUsbSchema.infer

export const ApitokenSchema = type({
  'created_by?': type('string | null').describe(
    'for Org token only. email of the token creator / null if creator is deleted',
  ),
  'created_time?': 'number.integer',
  'id?': 'string.uuid',
  'key?': 'string',
  'last_used?': 'number.integer | null',
  'name?': type('string').describe('name of the token'),
  'org_id?': 'string.uuid',
  'privileges?': type(type(PrivilegesSchema).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('list of privileges the token has on the orgs/sites'),
})
  .describe('API Token')
  .configure({ ref: 'apitoken' })

export type Apitoken = typeof ApitokenSchema.infer

export const AptemplateSchema = type({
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
  'org_id?': 'string.uuid',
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
})
  .describe('')
  .configure({ ref: 'aptemplate' })

export type Aptemplate = typeof AptemplateSchema.infer

export const AssetSchema = type({
  'created_time?': 'number',
  'for_site?': 'boolean',
  'id?': 'string.uuid',
  mac: type('string').describe('bluetooth MAC'),
  'map_id?': 'string.uuid',
  'modified_time?': 'number',
  name: type('string').describe('name / label of the device'),
  'org_id?': 'string.uuid',
  'site_id?': 'string.uuid',
  'tag_id?': 'string.uuid',
})
  .describe('Asset')
  .configure({ ref: 'asset' })

export type Asset = typeof AssetSchema.infer

export const AssetFilterSchema = type({
  'ap_mac?': 'string',
  'beam?': 'number.integer',
  'created_time?': 'number',
  'disasbled?': type('boolean').describe('whether the asset filter is disabled'),
  'eddystone_uid_namespace?': type('string').describe(
    'eddystone uid namespace used to filter assets',
  ),
  'eddystone_url?': type('string').describe('eddystone url used to filter assets'),
  'for_site?': 'boolean',
  'ibeacon_major?': type('number.integer').describe('ibeacon major value used to filter assets'),
  'ibeacon_uuid?': type('string.uuid').describe('ibeacon uuid used to filter assets'),
  'id?': 'string.uuid',
  'mfg_company_id?': type('number.integer').describe(
    'ble manufacturing-specific company-id used to filter assets',
  ),
  'modified_time?': 'number',
  name: 'string',
  'org_id?': 'string.uuid',
  'rssi?': 'number.integer',
  'service_uuid?': type('string.uuid').describe('ble service data uuid used to filter assets'),
  'site_id?': 'string.uuid',
})
  .describe('Asset Filter')
  .configure({ ref: 'asset_filter' })

export type AssetFilter = typeof AssetFilterSchema.infer

export const AutoPreemptionSchema = type({
  'day_of_week?': "'any' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'",
  'enabled?': type('boolean').describe('whether auto preemption should happen'),
  'time_of_day?': type('string').describe('any / HH:MM (24-hour format)'),
})
  .describe('schedule to preempt ap’s which are not connected to preferred peer')
  .configure({ ref: 'auto_preemption' })

export type AutoPreemption = typeof AutoPreemptionSchema.infer

export const BeaconSchema = type({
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
  'site_id?': 'string.uuid',
  'type?': "'ibeacon' | 'eddystone-uid' | 'eddystone-url'",
  'x?': type('number').describe('x in pixel'),
  'y?': type('number').describe('y in pixel'),
})
  .describe('Beacon')
  .configure({ ref: 'beacon' })

export type Beacon = typeof BeaconSchema.infer

export const CaptureSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type({
                  'ap_mac?': 'string | null',
                  'client_mac?': type('string | null').describe(
                    'client mac, required if `type`==`client`; optional otherwise',
                  ),
                  'duration?': type('number.integer <= 86400').describe(
                    'duration of the capture, in seconds',
                  ),
                  'includes_mcast?': 'boolean',
                  'max_pkt_len?': 'number.integer <= 2048',
                  'num_packets?': type('number.integer').describe(
                    'number of packets to capture, 0 for unlimited, default is 1024 for client-capture',
                  ),
                  'ssid?': type('string | null').describe('optional filter by ssid'),
                  type: type("'client'").describe('client'),
                }).describe('Initiate a Client Packet Capture'),
              ).or(
                type({
                  'ap_mac?': 'string | null',
                  'client_mac?': type('string | null').describe(
                    'client mac, required if `type`==`client`; optional otherwise',
                  ),
                  'duration?': type('number.integer <= 86400').describe(
                    'duration of the capture, in seconds',
                  ),
                  'includes_mcast?': 'boolean',
                  'max_pkt_len?': 'number.integer <= 2048',
                  'num_packets?': type('number.integer').describe(
                    'number of packets to capture, 0 for unlimited',
                  ),
                  'ssid?': type('string | null').describe('optional filter by ssid'),
                  type: type("'new_assoc'").describe('new-assoc'),
                }).describe('Initiate a packet Capture for New Wireless Client Associations'),
              ),
            ).or(
              type({
                'ap_mac?': 'string | null',
                'duration?': type('number.integer <= 86400').describe(
                  'duration of the capture, in seconds',
                ),
                'format?': type("'pcap' | 'string'").describe('pcap format'),
                'max_pkt_len?': type('number.integer <= 2048').describe(
                  'max_len of each packet to capture',
                ),
                'num_packets?': type('number.integer').describe(
                  'number of packets to capture, 0 for unlimited',
                ),
                'tcpdump_expression?': type('string').describe('tcpdump expression'),
                type: type("'wired'").describe('wired'),
              }).describe('Initiate a Wired Packet Capture'),
            ),
          ).or(
            type({
              'ap_mac?': 'string | null',
              'band?': "'24' | '5' | '6' | '24,5,6'",
              'duration?': type('number.integer <= 86400').describe(
                'duration of the cpture, in seconds',
              ),
              'format?': type("'pcap' | 'string'").describe('pcap format'),
              'max_pkt_len?': type('number.integer <= 2048').describe(
                'max_len of each packet to capture',
              ),
              'num_packets?': type('number.integer').describe(
                'number of packets to capture, 0 for unlimited',
              ),
              'ssid?': 'string',
              type: type("'wlan'").describe('wlan'),
              'wlan_id?': type('string.uuid').describe('WLAN ID'),
            }).describe('Initiate a WLAN Packet Capture'),
          ),
        ).or(
          type({
            'ap_mac?': 'string | null',
            'band?': type("'24' | '5' | '6' | '24,5,6'").describe('only used for radiotap'),
            'client_mac?': 'string | null',
            'duration?': type('number.integer <= 86400').describe(
              'duration of the cpture, in seconds',
            ),
            'format?': "'pcap' | 'stream'",
            'max_pkt_len?': type('number.integer <= 2048').describe(
              'max_len of each packet to capture',
            ),
            'num_packets?': type('number.integer >= 0').describe(
              'number of packets to capture, 0 for unlimited',
            ),
            'radiotap_tcpdump_expression?': type('string').describe(
              'tcpdump expression for radiotap interface (802.11 + radio headers)',
            ),
            'ssid?': 'string | null',
            'tcpdump_expression?': type('string').describe(
              'tcpdump expression common for wired,radiotap',
            ),
            type: type("'radiotap,wired'").describe('radiotap,wired'),
            'wired_tcpdump_expression?': type('string').describe('tcpdump expression for wired'),
            'wireless_tcpdump_expression?': type('string').describe(
              'tcpdump expression for radiotap interface (802.11)',
            ),
            'wlan_id?': type('string').describe('wlan id associated with the respective ssid.'),
          }).describe('Initiate a Radiotap Packet Capture and Wired Packet Capture'),
        ),
      ).or(
        type({
          'ap_mac?': 'string | null',
          'band?': "'24' | '5' | '6' | '24,5,6'",
          'client_mac?': 'string | null',
          'duration?': type('number.integer <= 86400').describe(
            'duration of the cpture, in seconds',
          ),
          'format?': "'pcap' | 'stream'",
          'max_pkt_len?': type('number.integer <= 2048').describe(
            'max_len of each packet to capture',
          ),
          'num_packets?': type('number.integer >= 0').describe(
            'number of packets to capture, 0 for unlimited',
          ),
          'ssid?': 'string',
          'tcpdump_expression?': type('string').describe('tcpdump expression specific to radiotap'),
          type: type("'radiotap'").describe('radiotap'),
          'wlan_id?': type('string').describe('wlan id associated with the respective ssid.'),
        }).describe('Initiate a Radiotap Packet Capture'),
      ),
    ).or(
      type({
        'duration?': type('number.integer >= 0 & number.integer <= 86400').describe(
          'duration of the cpture, in seconds',
        ),
        'format?': "'stream' | 'pcap'",
        'gateways?': type({
          '[string]': type({
            'ports?': type({
              '[string]': type({
                'tcpdump_expression?': type('string').describe('tcpdump expression per port'),
              }),
            }).describe('Property key is the port ID'),
          }),
        }).describe('List of SSRs. Property key is the SSR MAC'),
        'max_pkt_len?': type('number.integer >= 0 & number.integer <= 2048').describe(
          'max_len of each packet to capture',
        ),
        'num_packets?': type('number.integer >= 0').describe(
          'number of packets to capture, 0 for unlimited',
        ),
        type: "'gateway'",
      }),
    ),
  ).or(
    type({
      'ap_mac?': type('string | null').describe('filter by ap_mac'),
      'band?': type("'24' | '5' | '6'").describe('Only Single value allowed'),
      'channel?': type('string').describe(
        'specify the channel value where scan PCAP has to be started',
      ),
      'client_mac?': type('string').describe('filter by client mac'),
      'duration?': type('number.integer >= 0 & number.integer <= 86400').describe(
        'duration of the capture, in seconds',
      ),
      'format?': "'pcap' | 'stream'",
      'max_pkt_len?': type('number.integer >= 128 & number.integer <= 2048').describe(
        'max_len of each packet to capture',
      ),
      'num_packets?': type('number.integer').describe(
        'number of packets to capture, 0 for unlimited',
      ),
      'tcpdump_expression?': type('string').describe(
        'tcpdump expression, port specific if specified under ports dict, otherwise applicable across ports if specified at top level of payload. Port specific value overrides top level value when both exist.',
      ),
      type: 'string',
      'width?': type('string').describe('specify the bandwidth value with respect to the channel.'),
    }),
  ),
)
  .or(
    type({
      'duration?': type('number.integer >= 0 & number.integer <= 86400').describe(
        'duration of the capture, in seconds',
      ),
      'format?': "'pcap' | 'stream'",
      'max_pkt_len?': type('number.integer >= 128 & number.integer <= 2048').describe(
        'max_len of each packet to capture',
      ),
      'num_packets?': type('number.integer').describe(
        'number of packets to capture, 0 for unlimited',
      ),
      'switches?': type({
        '[string]': type({
          'ports?': type({ '[string]': type(type({})).or('null') }).describe(
            'Property key is the interface name',
          ),
        }),
      }).describe('Property key is the switch mac'),
      'tcpdump_expression?': type('string').describe(
        'tcpdump expression, port specific if specified under ports dict, otherwise applicable across ports if specified at top level of payload. Port specific value overrides top level value when both exist.',
      ),
      'type?': "'switch'",
    }),
  )
  .describe('')
  .configure({ ref: 'capture' })

export type Capture = typeof CaptureSchema.infer

export const CoaServerSchema = type({
  disable_event_timestamp_check: 'boolean',
  enabled: 'boolean',
  ip: 'string.ip.v4',
  port: 'string',
  secret: 'string',
})
  .describe('CoA Server')
  .configure({ ref: 'coa_server' })

export type CoaServer = typeof CoaServerSchema.infer

export const ConstDeviceApSchema = type({
  'ap_type?': 'string',
  'band24?': type({
    'max_clients?': 'number.integer',
    'max_power?': 'number.integer',
    'min_power?': 'number.integer',
  }),
  'band5?': type({
    'max_clients?': 'number.integer',
    'max_power?': 'number.integer',
    'min_power?': 'number.integer',
  }),
  'band6?': type({
    'max_clients?': 'number.integer',
    'max_power?': 'number.integer',
    'min_power?': 'number.integer',
  }),
  'ce_dfs_ok?': 'boolean',
  'cisco_pace?': 'boolean',
  'description?': 'string',
  'disallowed_channels?': type({
    '[string]': type({ '[string]': 'number.integer[]' }).describe(
      'Property key is the RF band (e.g. "band5")',
    ),
  }).describe('Property key is a list of country codes (e.g. "GB, DE")'),
  'display?': 'string',
  'extio?': type({
    '[string]': type({ 'default_dir?': "'IN' | 'OUT'", 'input?': 'boolean', 'output?': 'boolean' }),
  }).describe('Property key is the GPIO port name (e.g. "D0", "A1")'),
  'fcc_dfs_ok?': 'boolean',
  'has_11ax?': 'boolean',
  'has_compass?': 'boolean',
  'has_ext_ant?': 'boolean',
  'has_extio?': 'boolean',
  'has_height?': 'boolean',
  'has_module_port?': 'boolean',
  'has_poe_out?': 'boolean',
  'has_scanning_radio?': 'boolean',
  'has_selectable_radio?': 'boolean',
  'has_usb?': 'boolean',
  'has_vble?': 'boolean',
  'has_wifi_band24?': 'boolean',
  'has_wifi_band5?': 'boolean',
  'has_wifi_band6?': 'boolean',
  'max_poe_out?': 'number.integer',
  'max_wlans?': 'number.integer',
  'model?': 'string',
  'other_dfs_ok?': 'boolean',
  'outdoor?': 'boolean',
  'radios?': type({ '[string]': 'string' }).describe(
    'Property key is the radio number (e.g. r0, r1, ...). Property value is the RF band (e.g. "24", "5", ...)',
  ),
  'shared_scanning_radio?': 'boolean',
  'type?': "'ap'",
  'unmanaged?': 'boolean',
  'vble?': type({
    'beacon_rate?': 'number.integer',
    'beams?': 'number.integer',
    'power?': 'number.integer',
  }),
})
  .describe('')
  .configure({ ref: 'const_device_ap' })

export type ConstDeviceAp = typeof ConstDeviceApSchema.infer

export const ConstDeviceGatewaySchema = type({
  'defaults?': type({
    '[string]': type('string').describe('list of interfaces names (e.g. "ge-0/0/3,ge-1/0/3")'),
  }).describe('Object Key is the interface type name (e.g. "lan_ports", "wan_ports", ...)'),
  'description?': 'string',
  'experimental?': 'boolean',
  'fans_pluggable?': 'boolean',
  'ha_node0_fpc?': 'number.integer',
  'ha_node1_fpc?': 'number.integer',
  'has_bgp?': 'boolean',
  'has_fxp0?': 'boolean',
  'has_ha_control?': 'boolean',
  'has_ha_data?': 'boolean',
  'has_irb?': 'boolean',
  'has_poe_out?': 'boolean',
  'has_snapshot?': 'boolean',
  'irb_disabled_by_default?': 'boolean',
  'model?': 'string',
  'number_fans?': 'number.integer',
  'oc_device?': 'boolean',
  'pic?': type({
    '[string]': type('string').describe('list of type and number of ports (e.g. "mge*8, ge*16")'),
  }).describe('Object Key is the PIC number'),
  'ports?': type({
    'display?': 'string',
    'pci_address?': 'string',
    'speed?': 'number.integer',
  }).describe('Object Key is the interface name (e.g. "ge-0/0/1", ...)'),
  'sub_required?': 'string',
  't128_device?': 'boolean',
  'type?': "'gateway'",
}).configure({ ref: 'const_device_gateway' })

export type ConstDeviceGateway = typeof ConstDeviceGatewaySchema.infer

export const ConstDeviceSwitchSchema = type({
  'alias?': 'string',
  'defaults?': type({ '_ports?': 'string' }),
  'description?': 'string',
  'display?': 'string',
  'evolved_os?': 'boolean',
  'evpn_ri_type?': 'string',
  'experimental?': 'boolean',
  'fans_pluggable?': 'boolean',
  'has_bgp?': 'boolean',
  'has_ets?': 'boolean',
  'has_evpn?': 'boolean',
  'has_irb?': 'boolean',
  'has_poe_out?': 'boolean',
  'has_snapshot?': 'boolean',
  'has_vc?': 'boolean',
  'model?': 'string',
  'modular?': 'boolean',
  'no_shaping_rate?': 'boolean',
  'number_fans?': 'number.integer',
  'oc_device?': 'boolean',
  'oob_interface?': 'string',
  'packet_action_drop_only?': 'boolean',
  'pic?': type({
    '[string]': type('string').describe('list of type and number of ports (e.g. "mge*8, ge*16")'),
  }).describe('Object Key is the PIC number'),
  'sub_required?': 'string',
  'type?': "'switch'",
}).configure({ ref: 'const_device_switch' })

export type ConstDeviceSwitch = typeof ConstDeviceSwitchSchema.infer

export const ConstDeviceUnknownSchema = type({
  'ap_type?': 'string',
  'description?': 'string',
  'display?': 'string',
  'has_extio?': 'boolean',
  'has_vble?': 'boolean',
  'has_wifi_band24?': 'boolean',
  'has_wifi_band5?': 'boolean',
  'model?': 'string',
  'unmanaged?': 'boolean',
}).configure({ ref: 'const_device_unknown' })

export type ConstDeviceUnknown = typeof ConstDeviceUnknownSchema.infer

export const CurdUiSettingsSchema = type({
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
  site_id: 'string.uuid',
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
})
  .describe('CURD UI Settings')
  .configure({ ref: 'curd_ui_settings' })

export type CurdUiSettings = typeof CurdUiSettingsSchema.infer

export const DeviceApSchema = type({
  'aeroscout?': ApAeroscoutSchema,
  'ble_config?': ApBleSchema,
  'centrak?': type({ 'enabled?': 'boolean' }),
  'client_bridge?': ApClientBridgeSchema,
  'created_time?': 'number',
  'deviceprofile_id?': 'string.uuid | null',
  'disable_eth1?': type('boolean').describe('whether to disable eth1 port'),
  'disable_eth2?': type('boolean').describe('whether to disable eth2 port'),
  'disable_eth3?': type('boolean').describe('whether to disable eth3 port'),
  'disable_module?': type('boolean').describe('whether to disable module port'),
  'for_site?': 'boolean',
  'height?': type('number').describe('height, in meters, optional'),
  'id?': 'string.uuid',
  'image1_url?': 'string | null',
  'image2_url?': 'string | null',
  'image3_url?': 'string | null',
  'iot_config?': ApIotSchema,
  'ip_config?': ApIpSchema,
  'led?': ApLedSchema,
  'locked?': type('boolean').describe('whether this map is considered locked down'),
  'map_id?': type('string.uuid').describe('map where the device belongs to'),
  'mesh?': ApMeshSchema,
  'modified_time?': 'number',
  'name?': 'string',
  'notes?': type('string').describe('any notes about this AP'),
  'ntp_servers?': 'string[]',
  'org_id?': 'string.uuid',
  'orientation?': type('number >= 0 & number <= 359').describe(
    'orientation, 0-359, in degrees, up is 0, right is 90.',
  ),
  'poe_passthrough?': type('boolean').describe(
    'whether to enable power out through module port (for APH) or eth1 (for APL/BT11)',
  ),
  'port_config?': type({ '[string]': ApPortConfigSchema }).describe(
    'eth0 is allowed in mesh relay mode, otherwise eth0 is not allowed here. \nThe property key is the interface(s) name (e.g. "eth1" or"eth1,eth2")',
  ),
  'pwr_config?': type({
    'base?': type('number').describe(
      'additional power to request during negotiating with PSE over PoE, in mW',
    ),
    'prefer_usb_over_wifi?': type('boolean').describe(
      'whether to enable power out to peripheral, meanwhile will reduce power to wifi (only for AP45 at power mode)',
    ),
  }).describe('power related configs'),
  'radio_config?': ApRadioSchema,
  'site_id?': 'string.uuid',
  'uplink_port_config?': type({
    'dot1x?': type('boolean').describe(
      "Whether to do 802.1x against uplink switch. When enaled, AP cert will be used to do EAP-TLS and the Org's CA Cert has to be provisioned at the switch",
    ),
  }),
  'usb_config?': ApUsbSchema,
  'vars?': type({}).describe(
    'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
  ),
  'x?': type('number').describe('x in pixel'),
  'y?': type('number').describe('y in pixel'),
})
  .describe('AP')
  .configure({ ref: 'device_ap' })

export type DeviceAp = typeof DeviceApSchema.infer

export const JunosDhcpdSchema = type({ 'enabled?': 'boolean' })
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['enabled'].includes(key) ||
        type({
          'dns_servers?': type('string[]').describe(
            'if `type`==`local` - optional, if not defined, system one will be used',
          ),
          'dns_suffix?': type('string[]').describe(
            'if `type`==`local` - optional, if not defined, system one will be used',
          ),
          'fixed_bindings?': type({
            '[string]': type({ 'ip?': 'string', 'name?': 'string' }),
          }).describe('The property key is the MAC Address'),
          'gateway?': type('string').describe(
            'if `type`==`local` - optional, `ip` will be used if not provided',
          ),
          'ip_end?': type('string').describe('if `type`==`local`'),
          'ip_start?': type('string').describe('if `type`==`local`'),
          'options?': type({
            '[string]': type({
              'type?':
                "'string' | 'boolean' | 'ip' | 'hex' | 'int16' | 'int32' | 'uint16' | 'uint32'",
              'value?': 'string',
            }),
          }).describe('Property key is the DHCP option number'),
          'servers?': type('string[]').describe('if `type`==`relay`'),
          'type?': type("'local' | 'relay'").describe('DHCP Server (local) or DHCP Relay (relay)'),
          'vendor_encapulated?': type({
            '[string]': type({
              'type?':
                "'string' | 'boolean' | 'ip' | 'hex' | 'int16' | 'int32' | 'uint16' | 'uint32'",
              'value?': 'string',
            }),
          }).describe(
            'Property key is <enterprise number>:<sub option code>, with\n* enterprise number: 1-65535  (https://www.iana.org/assignments/enterprise-numbers/enterprise-numbers)\n* sub option code: 1-255, sub-option code',
          ),
        }).allows(value),
    ),
  )
  .describe('if DHCP Server/Relay is intended. The property key is the network name')
  .configure({ ref: 'junos_dhcpd' })

export type JunosDhcpd = typeof JunosDhcpdSchema.infer

export const JunosIpConfigSchema = type({
  'dns?': 'string[]',
  'dns_suffix?': 'string[]',
  'gateway?': 'string',
  'ip?': 'string',
  'netmask?': type('string').describe('used only if `subnet` is not specified in `networks`'),
  'network?': type('string').describe(
    'the network where this mgmt IP reside, this will be used as default network for outbound-ssh, dns, ntp, dns, tacplus, radius, syslog, snmp',
  ),
  'type?': "'static' | 'dynamic'",
  'use_mgmt_vrf?': type('boolean').describe(
    'for host-out traffic (NTP/TACPLUS/RADIUS/SYSLOG/SNMP)',
  ),
})
  .describe('Junos IP Config')
  .configure({ ref: 'junos_ip_config' })

export type JunosIpConfig = typeof JunosIpConfigSchema.infer

export const JunosOobIpConfigSchema = type({
  'dns?': 'string[]',
  'dns_suffix?': 'string[]',
  'gateway?': 'string',
  'ip?': 'string',
  'netmask?': type('string').describe('used only if `subnet` is not specified in `networks`'),
  'network?': type('string').describe('optional, the network to be used for mgmt'),
  'type?': "'static' | 'dynamic'",
  'use_mgmt_vrf?': type('boolean').describe(
    'if supported on the platform. If enabled, DNS will be using this routing-instance, too',
  ),
  'use_mgmt_vrf_for_host_out?': type('boolean').describe(
    'whether to use `mgmt_junos` for host-out traffic (NTP/TACPLUS/RADIUS/SYSLOG/SNMP), if alternative service is desired',
  ),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        [
          'dns',
          'dns_suffix',
          'gateway',
          'ip',
          'netmask',
          'network',
          'type',
          'use_mgmt_vrf',
          'use_mgmt_vrf_for_host_out',
        ].includes(key) ||
        type({
          'ip?': 'string',
          'netmask?': type('string').describe(
            'used only if `subnet` is not specified in `networks`',
          ),
          'network?': type('string').describe('optional, the network to be used for mgmt'),
          'type?': "'static' | 'dynamic'",
        })
          .describe(
            '- If HA configuration: key parameter will be nodeX (eg: node1)\n- If there are 2 routing engines, re1 mgmt IP has to be set separately (if desired): key parameter = `re1`',
          )
          .allows(value),
    ),
  )
  .describe('Junos out-of-band (vme/em0/fxp0) IP config')
  .configure({ ref: 'junos_oob_ip_config' })

export type JunosOobIpConfig = typeof JunosOobIpConfigSchema.infer

export const JunosIpConfigGatewaySchema = type({
  'dns?': type('string[]').describe('except for out-of-band interface (vme/em0/fxp0)'),
  'dns_suffix?': type('string[]').describe('except for out-of-band interface (vme/em0/fxp0)'),
  'gateway?': type('string').describe('except for out-of-band interface (vme/em0/fxp0)'),
  'ip?': 'string',
  'netmask?': type('string').describe('used only if `subnet` is not specified in `networks`'),
  'network?': type('string').describe('optional, the network to be used for mgmt'),
  'poser_password?': type('string').describe('if `type`==`pppoe`'),
  'ppoe_username?': type('string').describe('if `type`==`pppoe`'),
  'pppoe_auth?': type("'none' | 'chap' | 'pap'").describe('if `type`==`pppoe`'),
  'type?': "'dhcp' | 'static' | 'ppoe'",
})
  .describe('Junos IP Config')
  .configure({ ref: 'junos_ip_config_gateway' })

export type JunosIpConfigGateway = typeof JunosIpConfigGatewaySchema.infer

export const JunosPortConfigGatewaySchema = type({
  'description?': 'string',
  'disable_autoneg?': 'boolean',
  'dsl_config?': type({
    'ppoe_auth?': "'none' | 'chap' | 'pap'",
    'ppoe_password?': 'string',
    'ppoe_username?': 'string',
  }).describe('if `wan_type`==`dsl`'),
  'duplex?': "'half' | 'full' | 'auto'",
  'ip_config?': JunosIpConfigGatewaySchema,
  'lte_apn?': type('string').describe('if `wan_type`==`lte`'),
  'lte_auth?': type("'none' | 'chap' | 'pap'").describe('if `wan_type`==`lte`'),
  'lte_backup?': 'boolean',
  'lte_password?': type('string').describe('if `wan_type`==`lte`'),
  'lte_username?': type('string').describe('if `wan_type`==`lte`'),
  'mtu?': 'number.integer',
  'name?': type('string').describe("name that we'll use to derive config"),
  'networks?': type('string[]').describe('if `usage`==`lan`'),
  'outer_vlan_id?': type('number.integer').describe('for Q-in-Q'),
  'pci_address?': type('string').describe('For 128T only'),
  'poe_disabled?': 'boolean',
  'port_network?': type('string').describe('if `usage`==`lan`'),
  'preserve_dscp?': type('boolean').describe(
    'whether to preserve dscp when sending traffic over VPN (SSR-only)',
  ),
  'redundant?': type('boolean').describe('if HA mode'),
  'reth_idx?': type('number.integer').describe('if HA mode'),
  'reth_node?': type('string').describe('if HA mode'),
  'speed?': 'string',
  'svr_port_range?': type('string').describe('For 128T only'),
  'traffic_shaping?': type({
    'class_percentages?': type('number.integer[]').describe(
      'percentages for differet class of traffic: high / medium / low / best-effort\nsum must be equal to 100',
    ),
    'enabled?': 'boolean',
  }),
  usage: type("'lan' | 'wan' | 'ha_data' | 'ha_control'").describe('port usage name'),
  'vlan_id?': type('number.integer').describe('if WAN interface is on a VLAN'),
  'vpn_paths?': type({
    '[string]': type({
      'bfd_profile?': "'lte' | 'broadband'",
      'bfd_udp_transform?': 'boolean',
      'role?': "'spoke' | 'hub'",
      'traffic_shaping?': type({
        'class_percentage?': type('number.integer[]').describe(
          'percentages for differet class of traffic: high / medium / low / best-effort\nsum must be equal to 100',
        ),
        'enabled?': 'boolean',
        'max_tx_kbps?': 'number.integer',
      }),
    }),
  }),
  'wan_ext_ip?': type('string').describe(
    'optional, if spoke should reach this port by a different IP',
  ),
  'wan_source_nat?': type({
    'disabled?': type('boolean').describe('or to disable the source-nat'),
    'nat_pool?': type('string').describe('if alternative nat_pool is desired'),
  }).describe(
    'optional, by default, source-NAT is performed on all WAN Ports using the interface-ip',
  ),
  'wan_type?': type("'broadband' | 'dsl' | 'lte'").describe('if `usage`==`wan`'),
})
  .describe('Gateway port config')
  .configure({ ref: 'junos_port_config_gateway' })

export type JunosPortConfigGateway = typeof JunosPortConfigGatewaySchema.infer

export const DeviceGatewaySchema = type({
  'additional_config_cmds?': 'string[]',
  'created_time?': 'number',
  'deviceprofile_id?': 'string.uuid',
  'dhcpd_config?': JunosDhcpdSchema,
  'extra_routes?': type({ '[string]': type({ 'via?': 'string' }) }).describe(
    'The property key is the destination',
  ),
  'for_site?': 'boolean',
  'id?': 'string.uuid',
  'image1_url?': 'string',
  'image2_url?': 'string',
  'image3_url?': 'string',
  'ip_config?': JunosIpConfigSchema,
  'managed?': 'boolean',
  'modified_time?': 'number',
  'msp_id?': 'string.uuid',
  'name?': 'string',
  'networks?': type({ '[string]': type({ 'vlan_id?': 'number.integer' }) }).describe(
    'The property key is the network name or a CIDR',
  ),
  'ntp_servers?': 'string[]',
  'oob_ip_config?': JunosOobIpConfigSchema,
  'org_id?': 'string.uuid',
  'port_config?': type({ '[string]': JunosPortConfigGatewaySchema }).describe(
    'The property key is the port name or range (e.g. "ge-0/0/0-10")',
  ),
  'site_id?': 'string.uuid',
  'vars?': type({}),
})
  .describe('device gateway')
  .configure({ ref: 'device_gateway' })

export type DeviceGateway = typeof DeviceGatewaySchema.infer

export const DeviceOtherSchema = type({
  'created_time?': 'number.integer',
  'device_mac?': 'string',
  'id?': 'string',
  'mac?': 'string',
  'model?': 'string',
  'modified_time?': 'number.integer',
  'name?': 'string',
  'org_id?': 'string',
  'serial?': 'string',
  'site_id?': 'string',
  'vendor?': 'string',
}).configure({ ref: 'device_other' })

export type DeviceOther = typeof DeviceOtherSchema.infer

export const DeviceSearchApSchema = type({
  'band_24_bandwith?': type('string').describe('Bandwith of band_24'),
  'band_24_channel?': type('number.integer').describe('Channel of band_24'),
  'band_24_power?': 'number.integer',
  'band_5_bandwith?': type('string').describe('Bandwith of band_5'),
  'band_5_channel?': type('number.integer').describe('Channel of band_5'),
  'band_5_power?': 'number.integer',
  'band_6_bandwith?': 'string',
  'band_6_channel?': type('number.integer').describe('Channel of band_6'),
  'band_6_power?': 'number.integer',
  'eth0_port_speed?': type('number.integer').describe('Port speed of eth0'),
  'ext_ip?': 'string',
  'hostname?': type('string[]').describe('partial / full hostname'),
  'ip?': type('string').describe('ip address'),
  'lldp_mgmt_addr?': type('string').describe('LLDP management ip address'),
  'lldp_port_desc?': 'string',
  'lldp_port_id?': type('string').describe('LLDP port id'),
  'lldp_power_allocated?': 'number.integer',
  'lldp_power_draw?': 'number.integer',
  'lldp_system_desc?': type('string').describe('LLDP system description'),
  'lldp_system_name?': type('string').describe('LLDP system name'),
  'mac?': type('string').describe('device model'),
  'model?': 'string',
  'mxedge_id?': type('string').describe('Mist Edge id, if AP is connecting to a Mist Edge'),
  'mxtunnel_status?': type('string').describe('MxTunnel status'),
  'org_id?': 'string',
  'power_constrained?': 'boolean',
  'site_id?': type('string').describe('site id'),
  'sku?': 'string',
  'timestamp?': 'number',
  'uptime?': 'number.integer',
  'version?': type('string').describe('version'),
})
  .describe('')
  .configure({ ref: 'device_search_ap' })

export type DeviceSearchAp = typeof DeviceSearchApSchema.infer

export const DeviceSearchSwitchGatewaySchema = type({
  'ext_ip?': 'string',
  'hostname?': 'string[]',
  'ip?': 'string',
  'last_hostname?': 'string',
  'mac?': 'string',
  'model?': 'string',
  'num_members?': 'number.integer',
  'org_id?': 'string',
  'site_id?': 'string',
  'timestamp?': 'number',
  'type?': 'string',
  'uptime?': 'number.integer',
  'version?': 'string',
}).configure({ ref: 'device_search_switch_gateway' })

export type DeviceSearchSwitchGateway = typeof DeviceSearchSwitchGatewaySchema.infer

export const JunosAclPoliciesSchema = type({
  'allow_dst_tags?': type('string[]').describe(
    '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
  ),
  'deny_dst_tags?': type('string[]').describe(
    '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
  ),
  'name?': 'string',
  'src_tags?': 'string[]',
})
  .describe(
    '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
  )
  .configure({ ref: 'junos_acl_policies' })

export type JunosAclPolicies = typeof JunosAclPoliciesSchema.infer

export const JunosAclTagsSchema = type({
  'gbp_tag?': type('number').describe(
    'required if\n- `type`==`dynamic_gbp` (gbp_tag received from RADIUS)\n- `type`==`static_gbp` (applying gbp tag against matching conditions)',
  ),
  'macs?': type('string[]').describe(
    'required if \n- `type`==`mac`\n- `type`==`static_gbp` if from matching mac',
  ),
  'network?': type('string').describe(
    'if:\n- `type`==`mac` (optional. default is `any`)\n- `type`==`subnet` (optional. default is `any`)\n- `type`==`network`\n- `type`==`resource` (optional. default is `any`)\n- `type`==`static_gbp` if from matching network (vlan)',
  ),
  'radius_group?': type('string').describe(
    'required if \n- `type`==`radius_group` \n- `type`==`static_gbp` if from matching radius_group',
  ),
  'specs?': type(
    type({
      'port_range?': type('number.integer').describe('matched dst port, "0" means any'),
      'protocol?': type('string').describe(
        '`tcp` / `udp` / `icmp` / `gre` / `any` / `:protocol_number`. `protocol_number` is between 1-254',
      ),
    }),
  )
    .array()
    .describe('if `type`==`resource`\nempty means unrestricted, i.e. any'),
  'subnets?': type('string[]').describe(
    'if \n- `type`==`subnet` \n- `type`==`resource` (optional. default is `any`)\n- `type`==`static_gbp` if from matching subnet',
  ),
  type: "'mac' | 'subnet' | 'network' | 'radius_group' | 'any' | 'resource' | 'dynamic_gbp' | 'static_gbp'",
}).configure({ ref: 'junos_acl_tags' })

export type JunosAclTags = typeof JunosAclTagsSchema.infer

export const JunosDhcpSnoopingSchema = type({
  'all_networks?': 'boolean',
  'enable_arp_spoof_check?': type('boolean').describe('Enable for dynamic ARP inspection check '),
  'enable_ip_source_guard?': type('boolean').describe(
    'Enable for check for forging source IP address',
  ),
  'enabled?': 'boolean',
  'networks?': type('string[]').describe(
    'if `all_networks`==`false`, list of network with DHCP snooping enabled',
  ),
})
  .describe('')
  .configure({ ref: 'junos_dhcp_snooping' })

export type JunosDhcpSnooping = typeof JunosDhcpSnoopingSchema.infer

export const JunosEvpnConfigSchema = type({
  'enabled?': 'boolean',
  'role?': "'core' | 'distribution' | 'access'",
})
  .describe('EVPN Junos settings')
  .configure({ ref: 'junos_evpn_config' })

export type JunosEvpnConfig = typeof JunosEvpnConfigSchema.infer

export const JunosNetworksSchema = type({
  'dns?': 'string[]',
  'dns_suffix?': 'string[]',
  'gateway?': 'string',
  'ospf_interface_type?': 'string',
  'subnet?': type('string').describe(
    'optional for pure switching, required when L3 / routing features are used',
  ),
  vlan_id: 'number.integer',
  'zone?': type('string').describe('used for gateway'),
})
  .describe(
    'A network represents a network segment. It can either represent a VLAN (then usually ties to a L3 subnet), optionally associate it with a subnet which can later be used to create addition routes. Used for ports doing `family ethernet-switching`. It can also be a pure L3-subnet that can then be used against a port that with `family inet`.',
  )
  .configure({ ref: 'junos_networks' })

export type JunosNetworks = typeof JunosNetworksSchema.infer

export const JunosOspfConfigSchema = type({
  'areas?': type({
    '[string]': type({
      'no_summary?': type('boolean').describe(
        'for a stub/nssa area, where to avoid forwarding type-3 LSA to this area',
      ),
    }),
  }).describe(
    'OSPF areas to run on this device and the corresponding per-area-specific configs. The property key is the area',
  ),
  'enabled?': type('boolean').describe('whether to rung OSPF on this device'),
})
  .describe('Junos OSPF config')
  .configure({ ref: 'junos_ospf_config' })

export type JunosOspfConfig = typeof JunosOspfConfigSchema.infer

export const JunosOtherIpConfigsSchema = type({
  'evpn_anycast?': type('boolean').describe('for EVPN, if anycast is desired'),
  'ip?': type('string').describe('required if `type`==`static`'),
  'netmask?': type('string').describe(
    'optional, `subnet` from `network` definition will be used if defined  ',
  ),
  'type?': "'static' | 'dhcp'",
})
  .describe("optional, if it's required to have switch's L3 presense on a network/vlan")
  .configure({ ref: 'junos_other_ip_configs' })

export type JunosOtherIpConfigs = typeof JunosOtherIpConfigsSchema.infer

export const JunosPortConfigSchema = type({
  'ae_disable_lacp?': type('boolean').describe('To disable LACP support for the AE interface'),
  'ae_idx?': type('number.integer').describe('Users could force to use the designated AE name'),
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
  'no_local_overwrite?': type('boolean').describe('prevent helpdesk to override the port config'),
  'poe_disabled?': 'boolean',
  'speed?': "'auto' | '10m' | '100m' | '1g' | '2.5g' | '5g'",
  usage: type('string').describe(
    'port usage name. \n\nIf EVPN is used, use `evpn_uplink`or `evpn_downlink`',
  ),
})
  .describe('Switch port config')
  .configure({ ref: 'junos_port_config' })

export type JunosPortConfig = typeof JunosPortConfigSchema.infer

export const JunosPortMirrorSchema = type({
  'egress_port_ids?': type('string[]').describe(
    'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
  ),
  'filter?': type({}),
  'ingress_networks?': type('string[]').describe(
    'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
  ),
  'ingress_port_ids?': type('string[]').describe(
    'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
  ),
  'output_network?': 'string',
  'output_port_id?': type('string').describe(
    'only one of of `output_port_id` or `output_network` should be specified',
  ),
}).configure({ ref: 'junos_port_mirror' })

export type JunosPortMirror = typeof JunosPortMirrorSchema.infer

export const JunosStormControlSchema = type({
  'no_broadcast?': type('boolean').describe(
    'whether to disable storm control on broadcast traffic',
  ),
  'no_multicast?': type('boolean').describe(
    'whether to disable storm control on multicast traffic',
  ),
  'no_registered_multicast?': type('boolean').describe(
    'whether to disable storm control on registered multicast traffic',
  ),
  'no_unknown_unicast?': type('boolean').describe(
    'whether to disable storm control on unknown unicast traffic',
  ),
  'percentage?': type('number.integer >= 0 & number.integer <= 100').describe(
    'bandwidth-percentage, configures the storm control level as a percentage of the available bandwidth',
  ),
})
  .describe('Switch storm control')
  .configure({ ref: 'junos_storm_control' })

export type JunosStormControl = typeof JunosStormControlSchema.infer

export const JunosPortUsagesSchema = type({
  'all_networks?': type('boolean').describe(
    'if `mode`==`trunk`, whether to trunk all network/vlans',
  ),
  'allow_dhcpd?': type('boolean').describe(
    'if DHCP snooping is enabled, whether DHCP server is allowed on the interfaces with. All the interfaces from port configs using this port usage are effected. Please notice that allow_dhcpd is a tri-state.\n\nWhen it is not defined, it means using the system’s default setting which depends on whether the port is a access or trunk port.',
  ),
  'bypass_auth_when_server_down?': type('boolean').describe(
    'if `port_auth`==`dot1x`, whether to allow the device to connect if RADIUS server is down',
  ),
  'description?': type('string').describe('description'),
  'disable_autoneg?': type('boolean').describe(
    'if speed and duplex are specified, whether to disable autonegotiation',
  ),
  'disabled?': type('boolean').describe('whether the port is disabled'),
  'duplex?': type("'half' | 'full' | 'auto'").describe(
    'link connection mode, choices are auto (default), full, and half',
  ),
  'enable_mac_auth?': type('boolean').describe(
    'if `port_auth`==`dot1x`, whether to enable MAC Auth',
  ),
  'enable_qos?': 'boolean',
  'guest_network?': type('string').describe(
    'if `port_auth`==`dot1x`, which network to put the device into if the device cannot do dot1x. default is null (i.e. not allowed)',
  ),
  'mac_auth_only?': type('boolean').describe('only effect once `enable_mac_auth`==`true`'),
  'mac_limit?': type('number.integer >= 0').describe(
    'max number of mac addresses, default is 0 for unlimited, otherwise range is 1 or higher, with upper bound constrained by platform',
  ),
  'mode?': type("'access' | 'trunk' | 'inet' | 'wan'").describe('access (default) / trunk'),
  'mtu?': type('number.integer').describe(
    'media maximum transmission unit (MTU) is the largest data unit that can be forwarded without fragmentation. The default value is 1514.',
  ),
  'networks?': type('string[]').describe('if `mode`==`trunk`, the list of network/vlans'),
  'persist_mac?': type('boolean').describe(
    'if `mode`==`access` and `port_auth`!=`dot1x`, whether the port should retain dynamically learned MAC addresses',
  ),
  'poe_disabled?': type('boolean').describe('whether PoE capabilities are disabled for a port'),
  'port_auth?': type('string').describe('if dot1x is desired, set to dot1x'),
  'port_network?': type('string').describe('native network/vlan for untagged traffic'),
  'rejected_network?': type('boolean').describe(
    'if `port_auth`==`dot1x`, when radius server reject / fails',
  ),
  'speed?': type('string').describe('speed, default is auto to automatically negotiate speed'),
  'storm_control?': JunosStormControlSchema,
  'stp_edge?': type('boolean').describe(
    'when enabled, the port is not expected to receive BPDU frames',
  ),
  'voip_network?': type('string').describe(
    'network/vlan for voip traffic, must also set port_network. to authenticate device, set port_auth',
  ),
})
  .describe('Junos port usages')
  .configure({ ref: 'junos_port_usages' })

export type JunosPortUsages = typeof JunosPortUsagesSchema.infer

export const JunosPortUsagesDynamicSchema = type({
  mode: "'dynamic'",
  'reset_default_when?': type("'none' | 'link_down'").describe(
    'Control when the DPC port should be changed to the default port usage\nConfiguring to none will let the DPC port keep at the current port usage.',
  ),
  'rules?': type(
    type({
      'equals?': 'string',
      'equals_any?': type('string[]').describe('use `equals_any` to match any item in a list'),
      'expression?': type('string').describe(
        '"[0:3]":"abcdef" -> "abc"\n"split(.)[1]": "a.b.c" -> "b"\n"split(-)[1][0:3]: "a1234-b5678-c90" -> "b56"',
      ),
      src: "'lldp_chassis_id' | 'lldp_system_name' | 'lldp_serial_number' | 'lldp_hardware_revision' | 'lldp_manufacturer_name' | 'lldp_oui' | 'radius_username' | 'radius_usermac' | 'radius_dynamicfilter' | 'link_peermac'",
      'usage?': type('string').describe('`port_usage` name'),
    }),
  ).array(),
})
  .describe(
    'This is a special mode where the actually usage is determined by a set of rules the port will start with `access` mode and isolated depending on the rules, if resolved, the port will have the resolved usage applied.',
  )
  .configure({ ref: 'junos_port_usages_dynamic' })

export type JunosPortUsagesDynamic = typeof JunosPortUsagesDynamicSchema.infer

export const JunosVrfConfigSchema = type({
  'enabled?': type('boolean').describe('whether to enable VRF (when supported on the device)'),
}).configure({ ref: 'junos_vrf_config' })

export type JunosVrfConfig = typeof JunosVrfConfigSchema.infer

export const JunosVrrpConfigSchema = type({
  'enabled?': 'boolean',
  'groups?': type({ '{vrrp_group}?': type({ 'priority?': 'number.integer' }) }),
})
  .describe('Junos VRRP config')
  .configure({ ref: 'junos_vrrp_config' })

export type JunosVrrpConfig = typeof JunosVrrpConfigSchema.infer

export const DeviceSwitchSchema = type({
  'acl_policies?': type(JunosAclPoliciesSchema).array(),
  'acl_tags?': type({ 'any?': type({ 'type?': 'string' }).describe('implicit, cannot override') })
    .narrow((data) =>
      Object.entries(data).every(
        ([key, value]) => ['any'].includes(key) || JunosAclTagsSchema.allows(value),
      ),
    )
    .describe('ACL Tags to identify traffic source or destination. Key name is the tag name'),
  'additional_config_cmds?': 'string[]',
  'created_time?': 'number',
  'deviceprofile_id?': 'string.uuid',
  'dhcp_config?': JunosDhcpdSchema,
  'dhcp_snooping?': JunosDhcpSnoopingSchema,
  'disable_auto_config?': type('boolean').describe(
    'for a claimed switch, we control the configs by default. This option (disables the behavior)',
  ),
  'dns_servers?': type('string[]').describe(
    'Global dns settings. To keep compatibility, dns settings in `ip_config` and `oob_ip_config` will overwrite this setting',
  ),
  'dns_suffix?': type('string[]').describe(
    'Global dns settings. To keep compatibility, dns settings in `ip_config` and `oob_ip_config` will overwrite this setting',
  ),
  'evpn_config?': JunosEvpnConfigSchema,
  'extra_routes?': type({
    '[string]': type({ 'via?': type('string').describe('next-hop IP Address') }),
  }).describe('The property key is the network name or a CIDR'),
  'id?': 'string.uuid',
  'image1_url?': 'string | null',
  'image2_url?': 'string | null',
  'image3_url?': 'string | null',
  'ip_config?': JunosIpConfigSchema,
  'managed?': type('boolean').describe(
    'for an adopted switch, we don’t overwrite their existing configs automatically',
  ),
  'modified_time?': 'number',
  'name?': 'string',
  'networks?': JunosNetworksSchema,
  'notes?': 'string',
  'ntp_servers?': type('string[]').describe(
    'list of NTP servers specific to this device. By default, those in Site Settings will be used',
  ),
  'oob_ip_config?': JunosOobIpConfigSchema,
  'org_id?': 'string.uuid',
  'ospf_config?': JunosOspfConfigSchema,
  'other_ip_configs?': type({ '[string]': JunosOtherIpConfigsSchema }).describe(
    'The property key is the network name',
  ),
  'port_config?': type({ '[string]': JunosPortConfigSchema }).describe(
    'The property key is the port name or range (e.g. "ge-0/0/0-10")',
  ),
  'port_mirroring?': type({ 'port_mirror?': JunosPortMirrorSchema }),
  'port_usages?': type({ 'dynamic?': JunosPortUsagesDynamicSchema })
    .narrow((data) =>
      Object.entries(data).every(
        ([key, value]) => ['dynamic'].includes(key) || JunosPortUsagesSchema.allows(value),
      ),
    )
    .describe('The property key is the port profile name'),
  'radius_config?': JunosRadiusConfigSchema,
  'role?': "'access' | 'aggregation'",
  'router_id?': type('string').describe('used for OSPF / BGP / EVPN'),
  'site_id?': 'string.uuid',
  'vars?': type({}).describe(
    'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
  ),
  'virtual_chassis?': type({
    'members?': type(
      type({
        'mac?': type('string').describe('fpc0, same as the mac of device_id'),
        'vc_role?': type("'master' | 'linecard' | 'backup'").describe(
          'Both vc_role master and backup will be matched to routing-engine role in Junos preprovisioned VC config',
        ),
      }),
    )
      .array()
      .describe('list of Virtual Chassis mem'),
    'preprovisioned?': type('boolean').describe(
      'to configure whether the VC is preprovisioned or nonprovisioned',
    ),
  }).describe('required for preprovisioned Virtual Chassis'),
  'vrf_config?': JunosVrfConfigSchema,
  'vrrp_config?': JunosVrrpConfigSchema,
})
  .describe(
    'Switch Configuration\nYou can configure `port_usages` and `networks` settings at the device level, but most of the time it\'s better use the Site Setting to achieve better consistency and be able to re-use the same settings across switches entries defined here will "replace" those defined in Site Setting/Network Template',
  )
  .configure({ ref: 'device_switch' })

export type DeviceSwitch = typeof DeviceSwitchSchema.infer

export const DeviceSwitchVcSchema = type({
  'member?': type('number.integer').describe('Only if `op`==`renumber`'),
  'members?': type(
    type({
      'mac?': type('string').describe('same as the mac of device_id. Required if `op`==`add`'),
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
})
  .describe('Virtual Chassis')
  .configure({ ref: 'device_switch_vc' })

export type DeviceSwitchVc = typeof DeviceSwitchVcSchema.infer

export const DeviceUpgradeSchema = type({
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
  'start_time?': type('number').describe('upgrade start time in epoch seconds, default is now'),
  'strategy?': type("'big_bang' | 'canary' | 'serial' | 'rrm'").describe(
    '`big_bang` (upgrade all at once), `serial` (one at a time), `canary` or `rrm`',
  ),
  'version?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('')
  .configure({ ref: 'device_upgrade' })

export type DeviceUpgrade = typeof DeviceUpgradeSchema.infer

export const DeviceUpgradeResponseSchema = type({
  'counts?': type({
    'download_requested?': type('number.integer').describe(
      'count of devices which cloud has requested to download firmware',
    ),
    'downloaded?': type('number.integer').describe(
      'count of ap’s which have the firmware downloaded',
    ),
    'failed?': type('number.integer').describe('count of devices which have failed to upgrade'),
    'reboot_in_progress?': type('number.integer').describe('count of devices which are rebooting'),
    'rebooted?': type('number.integer').describe(
      'count of devices which have rebooted successfully',
    ),
    'scheduled?': type('number.integer').describe(
      'count of devices which cloud has scheduled an upgrade for',
    ),
    'skipped?': type('number.integer').describe(
      'count of devices which skipped upgrade since requested version was same as running version. Use force to always upgrade',
    ),
    'total?': type('number.integer').describe('count of devices part of this upgrade'),
    'upgraded?': type('number.integer').describe(
      'count of devices which have upgraded successfully',
    ),
  }),
  'current_phase?': type('number.integer').describe('current canary or rrm phase in progress'),
  'enable_p2p?': type('boolean').describe('whether to allow local AP-to-AP FW upgrade'),
  'force?': type('boolean').describe(
    'whether to force upgrade when requested version is same as running version',
  ),
  id: type('string.uuid')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('unique id for the upgrade'),
  'max_failure_percentage?': type('number.integer').describe('percentage of failures allowed'),
  'max_failures?': type('number.integer[]').describe(
    'number of failures allowed within a canary phase or serial rollout',
  ),
  'reboot_at?': type('number.integer').describe('reboot start time in epoch'),
  'start_time?': type('number').describe('firmware download start time in epoch'),
  'status?': type("'created' | 'completed' | 'canceled' | 'downloading'").describe(
    'status upgrade is in',
  ),
  'strategy?': type("'big_bang'").describe('upgrade strategy'),
  'target_version?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('version to upgrade to'),
  'upgrade_plan?': type({}).describe(
    'a dictionary of rrm phase number to devices part of that phase',
  ),
})
  .describe('')
  .configure({ ref: 'device_upgrade_response' })

export type DeviceUpgradeResponse = typeof DeviceUpgradeResponseSchema.infer

export const DeviceprofileSchema = type({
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
  'map_id?': type('string.uuid | null').describe('Device Only.. Map where the device belongs to'),
  'mesh?': ApMeshSchema,
  'modified_time?': 'number',
  'name?': 'string | null',
  'notes?': type('string | null').describe('Device Only. Any notes about this AP'),
  'ntp_servers?': 'string[]',
  'org_id?': 'string.uuid',
  'orientation?': type('number >= 0 & number <= 359').describe(
    'Device Only. Orientation, 0-359, in degrees, up is 0, right is 90.',
  ),
  'orientation_overwrite?': type('boolean').describe('whether the user overwrite the orientation'),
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
})
  .describe('Device Profile')
  .configure({ ref: 'deviceprofile' })

export type Deviceprofile = typeof DeviceprofileSchema.infer

export const EventCallSchema = type({
  'app?': 'string',
  'audio_quality?': 'string',
  'meeting_id?': 'string',
  'org_id?': 'string',
  'reason?': 'string',
  'screen_share_quality?': 'string',
  'site_id?': 'string',
  'timestamp?': 'number.integer',
  'type?': 'string',
  'video_quality?': 'string',
  'wcid?': 'string',
}).configure({ ref: 'event_call' })

export type EventCall = typeof EventCallSchema.infer

export const EventsClientSchema = type({
  'ap?': 'string',
  band: "'24' | '5'",
  'bssid?': 'string',
  'channel?': 'number.integer',
  proto: type("'a' | 'b' | 'g' | 'n' | 'ac' | 'ax'").describe('b / g / n / a / ac'),
  'ssid?': 'string',
  'text?': 'string',
  timestamp: 'number',
  'type?': type('string').describe('event type, e.g. MARVIS_EVENT_CLIENT_FBT_FAILURE'),
  'type_code?': type('number.integer').describe('for assoc/disassoc events'),
  'wlan_id?': 'string.uuid',
})
  .describe('client events')
  .configure({ ref: 'events_client' })

export type EventsClient = typeof EventsClientSchema.infer

export const EventsDeviceApSchema = type({
  'last_reboot_time?': 'number',
  'text?': 'string',
  timestamp: 'number',
  'type?': 'string',
  'type_code?': 'number.integer',
})
  .describe('ap events')
  .configure({ ref: 'events_device_ap' })

export type EventsDeviceAp = typeof EventsDeviceApSchema.infer

export const EventsRogueSchema = type({
  ap: 'string',
  bssid: 'string',
  channel: 'number.integer',
  rssi: 'number.integer',
  ssid: 'string',
  timestamp: 'number',
})
  .describe('rogue events')
  .configure({ ref: 'events_rogue' })

export type EventsRogue = typeof EventsRogueSchema.infer

export const EventsSkyatpSchema = type({
  device_mac: 'string',
  'for_site?': 'boolean',
  ip: 'string',
  mac: 'string',
  org_id: 'string.uuid',
  site_id: 'string.uuid',
  threat_level: 'number.integer',
  timestamp: 'number',
  type: 'string',
})
  .describe('SkyATP events')
  .configure({ ref: 'events_skyatp' })

export type EventsSkyatp = typeof EventsSkyatpSchema.infer

export const JunosBgpConfigSchema = type({
  'auth_key?': 'string',
  'bfd_minimum_interval?': type('number.integer >= 0 & number.integer <= 255000').describe(
    'default:\n* 1000 if `type`==`external``\n* 350  `type`==`internal`',
  ),
  'communities?': type(
    type({ 'id?': 'string', 'local_preference?': 'number.integer', 'vpn_name?': 'string' }),
  ).array(),
  'disable_bfd?': type('boolean').describe(
    'BFD provides faster path failure detection and is enabled by default',
  ),
  'export?': 'string',
  'export_policy?': type('string').describe(
    'default export policies if no per-neighbor policies defined',
  ),
  'graceful_restart_time?': type('number.integer >= 0 & number.integer <= 4095').describe(
    '`0` means disable',
  ),
  'hold_time?': 'number.integer >= 0 & number.integer <= 65535',
  'import?': 'string',
  'import_policy?': type('string').describe(
    'default import policies if no per-neighbor policies defined',
  ),
  'local_as?': 'number.integer',
  'neighbor_as?': 'number.integer',
  'neighbors?': type({
    '[string]': type({
      'export_policy?': 'string',
      'hold_time?': 'number.integer >= 0 & number.integer <= 65535',
      'import_policy?': 'string',
      'multihop_ttl?': type('number.integer >= 0 & number.integer <= 255').describe(
        'assuming BGP neighbor is directly connected',
      ),
      'neighbor_as?': 'number.integer',
    }),
  }).describe('if per-neighbor as is desired. Property key is the neighbor address'),
  'networks?': type('string[]').describe(
    'if `type`!=`external`or `via`==`wan`networks where we expect BGP neighbor to connect to/from',
  ),
  'type?': "'internal' | 'external'",
  'via?': type("'lan' | 'wan'").describe('network name'),
  'vpn_name?': 'string',
  'wan_name?': type('string').describe('if `via`==`wan`'),
}).configure({ ref: 'junos_bgp_config' })

export type JunosBgpConfig = typeof JunosBgpConfigSchema.infer

export const TemplateGatewayMatchingSchema = type({
  'enable?': 'boolean',
  'rules?': type(
    type(
      type({
        'additional_config_cmds?': 'string[]',
        'name?': 'string',
        'port_config?': type({ '[string]': JunosPortConfigSchema }),
      }).narrow((data) =>
        Object.entries(data).every(
          ([key, value]) =>
            ['additional_config_cmds', 'name', 'port_config'].includes(key) ||
            type('string')
              .describe(
                'property key define the type of matchine. e.g: `match_name[0:3]`, `match_model[0-6]` or   `match_role`',
              )
              .allows(value),
        ),
      ),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})
  .describe('Gateway matching')
  .configure({ ref: 'template_gateway.matching' })

export type TemplateGatewayMatching = typeof TemplateGatewayMatchingSchema.infer

export const NetworkSchema = type({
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
  'org_id?': 'string.uuid',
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
      'static_nat?': type({ '[string]': type({ 'name?': 'string', 'to?': 'string' }) }).describe(
        'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
      ),
      'summarized_nat_pool?': 'string',
    }),
  }).describe('whether this network can be accessed from vpn'),
})
  .describe(
    'Networks are usually subnets that have cross-site significance. `networks`in Org Settings will got merged into `networks`in Site Setting. For gateways, they can be used to define Service Routes.',
  )
  .configure({ ref: 'network' })

export type Network = typeof NetworkSchema.infer

export const JunosRoutingPolicySchema = type({
  'terms?': type(
    type({
      'action?': type({
        'accept?': 'boolean',
        'community?': type('string[]').describe('when used as export policy, optional'),
        'exclude_as_path?': type('string[]').describe(
          'when used as export policy, optional. To exclude certain AS ',
        ),
        'export_communitites?': type('string[]').describe('when used as export policy, optional'),
        'local_preference?': type('string').describe(
          'optional, for an import policy, local_preference can be changed',
        ),
        'prepend_as_path?': type('string[]').describe(
          'when used as export policy, optional. By default, the local AS will be prepended, to change it',
        ),
        'summarize?': type('string').describe(
          'for an export policy, summarization/aggregation can be added',
        ),
      }).describe('when used as import policy'),
      'matching?': type({
        'as_path?': type('string[]').describe('takes regular expression'),
        'community?': 'string[]',
        'network?': 'string[]',
        'prefix?': type('string[]').describe(
          'zero or more criteria/filter can be specified to match the term, all criteria have to be met',
        ),
        'protocol?': type('string[]').describe('`direct`, `bgp`, `osp`, ...'),
        'route_exists?': type({
          'route?': 'string',
          'vrf_name?': type('string').describe(
            'name of the vrf instance\nit can also be the name of the VPN or wan if they',
          ),
        }),
        'vpn_name?': type('string[]').describe(
          "for a lan/wan bgp_config's export policy to vpn/overlay",
        ),
        'vpn_path?': type('string[]').describe(
          "for a vpn bgp_config's import policy (usually on spoke)",
        ),
      }).describe(
        'zero or more criteria/filter can be specified to match the term, all criteria have to be met',
      ),
    }),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'zero or more criteria/filter can be specified to match the term, all criteria have to be met',
    ),
}).configure({ ref: 'junos_routing_policy' })

export type JunosRoutingPolicy = typeof JunosRoutingPolicySchema.infer

export const JunosIdpConfigSchema = type({
  'alert_only?': 'string',
  'enabled?': 'boolean',
  'profile?': "'strict' | 'standard'",
})
  .describe('')
  .configure({ ref: 'junos_idp_config' })

export type JunosIdpConfig = typeof JunosIdpConfigSchema.infer

export const GatewaytemplateTunnelConfigsSchema = type({
  'ike_lifetime?': type('number.integer').describe('Only if:\n* `provider`== `custom-ipsec`'),
  'ike_mode?': type("'main' | 'aggressive'").describe('Only if:\n* `provider`== `custom-ipsec`'),
  'ike_proposals?': type(
    type({
      'auth_algo?': "'sha1' | 'sha2' | 'md5'",
      'dh_group?': type(
        "'1' | '2' | '5' | '14' | '15' | '16' | '19' | '20' | '21' | '24'",
      ).describe(
        '* 1 \n* 2 (1024-bit) \n* 5\n* 14 (default, 2048-bit)\n* 15 (3072-bit) \n* 16 (4096-bit)\n* 19 (256-bit ECP)\n* 20 (384-bit ECP)\n* 21 (521-bit ECP) \n* 24 (2048-bit ECP)',
      ),
      'enc_algo?': "'aes256' | '3des' | 'aes128' | 'aes_gcm256' | 'aes_gcm128' | null",
    }),
  )
    .array()
    .describe('if `provider`== `custom-ipsec`'),
  'ipsec_lifetime?': type('number.integer').describe('if `provider`== `custom-ipsec`'),
  'ipsec_proposals?': type(
    type({
      'auth_algo?': "'sha1' | 'sha2' | 'md5'",
      'dh_group?': type(
        "'1' | '2' | '5' | '14' | '15' | '16' | '19' | '20' | '21' | '24'",
      ).describe(
        'Only if:\n* `provider`== `custom-ipsec`\nValues:\n* 1 \n* 2 (1024-bit) \n* 5\n* 14 (default, 2048-bit) \n* 15 (3072-bit) \n* 16 (4096-bit)\n* 19 (256-bit ECP)\n* 20 (384-bit ECP)\n* 21 (521-bit ECP) \n* 24 (2048-bit ECP)',
      ),
      'enc_algo?': "'aes256' | '3des' | 'aes128' | 'aes_gcm128' | 'aes_gcm256' | null",
    }),
  )
    .array()
    .describe('Only if:\n* `provider`== `custom-ipsec`'),
  'local_id?': type('string').describe(
    'Only if:\n* `provider`== `zscaler-ipsec`\n* `provider`==`jse-ipsec`\n* `provider`== `custom-ipsec`',
  ),
  'mode?': "'active-standby' | 'active-active'",
  'primary?': type({
    'hosts?': type(type('string').describe('IP Address of the remote host')).array(),
    'internal_ips?': type('string[]').describe(
      'Only if:\n* `provider`== `zscaler-gre` \n* `provider`== `custom-gre`',
    ),
    'probe_ips?': 'string[]',
    'remote_ids?': type('string[]').describe('Only if:\n* `provider`== `custom-ipsec`'),
    'wan_names?': 'string[]',
  }),
  'probe?': type({
    'interval?': type('number.integer').describe('how often to trigger the probe'),
    'threshold?': type('number.integer').describe(
      'number of consecutive misses before declaring the tunnel down',
    ),
    'timeout?': type('number.integer').describe(
      'time within which to complete the connectivity check',
    ),
    'type?': "'icmp' | 'http'",
  }).describe('Only if:\n* `provider`== `custom-ipsec`'),
  'protocol?': type("'ipsec' | 'gre'").describe('Only if:\n* `provider`== `custom-ipsec`'),
  'provider?': "'zscaler-ipsec' | 'zscaler-gre' | 'customer-gre' | 'jse-ipsec' | 'custom-ipsec'",
  'psk?': type('string').describe(
    'Only if:\n* `provider`== `zscaler-ipsec`\n* `provider`==`jse-ipsec`\n* `provider`== `custom-ipsec`',
  ),
  'secondary?': type({
    'hosts?': type(type('string').describe('IP Address of the remote host')).array(),
    'internal_ips?': type('string[]').describe('Only if:\n* `provider`== `custom-ipsec`'),
    'probe_ips?': 'string[]',
    'remote_ids?': type('string[]').describe('Only if: \n* `provider`== `custom-ipsec`'),
    'wan_names?': 'string[]',
  }),
  'version?': type("'1' | '2'").describe(
    'Only if:\n* `provider`== `custom-gre` \n* `provider`== `custom-ipsec`',
  ),
}).configure({ ref: 'gatewaytemplate_tunnel_configs' })

export type GatewaytemplateTunnelConfigs = typeof GatewaytemplateTunnelConfigsSchema.infer

export const GatewaytemplateSchema = type({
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
  'networks?': type({ '[string]': NetworkSchema }).describe('The property key is the network name'),
  'oob_ip_config?': JunosOobIpConfigSchema,
  'org_id?': 'string.uuid',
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
})
  .describe('Gateway Template is applied to a site for gateway(s) in a site.')
  .configure({ ref: 'gatewaytemplate' })

export type Gatewaytemplate = typeof GatewaytemplateSchema.infer

export const GuestSchema = type({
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
})
  .describe('Guest')
  .configure({ ref: 'guest' })

export type Guest = typeof GuestSchema.infer

export const ImageUploadSchema = type({
  'file?': type('File').describe('binary file'),
  'json?': type('string').describe('JSON string describing your upload'),
  'file {}': 'unknown',
}).configure({ ref: 'image_upload' })

export type ImageUpload = typeof ImageUploadSchema.infer

export const InventorySchema = type({
  'adopted?': type('boolean').describe(
    'only if `type`==`switch` or `type`==`gateway`\nwhether the switch/gateway is adopted',
  ),
  'connected?': type('boolean').describe('whether the device is connected'),
  'created_time?': type('number.integer').describe('inventory created time, in epoch'),
  'deviceprofile_id?': type('string | null').describe(
    'deviceprofile id if assigned, null if not assigned',
  ),
  'hw_rev?': type('string').describe('device hardware revision number'),
  'id?': type('string').describe('device id'),
  'jsi?': 'boolean',
  'mac?': type('string').describe('device MAC address'),
  'magic?': type('string').describe('device claim code'),
  'model?': type('string').describe('device model'),
  'modified_time?': type('number.integer').describe('inventory last modified time, in epoch'),
  'name?': type('string').describe('device name if assigned'),
  'org_id?': type('string').describe('org id'),
  'serial?': type('string').describe('device serial'),
  'site_id?': type('string | null').describe('site id if assigned, null if not assigned'),
  'sku?': type('string').describe('device stock keeping unit'),
  'type?': type("'ap' | 'switch' | 'gateway'").describe('device type'),
}).configure({ ref: 'inventory' })

export type Inventory = typeof InventorySchema.infer

export const JunosEvpnOptionsSchema = type({
  'core_as_border?': type('boolean').describe(
    'optional, for ERB or CLOS, you can either use esilag to upstream routers or to also be the virtual-gateway\nwhen `routed_at` != `core`, whether to do virtual-gateway at core as well',
  ),
  'overlay?': type({ 'as?': type('number.integer').describe('optional, these are defaults') }),
  'per_vlan_vga_v4_mac?': type('boolean').describe(
    "by default, JUNOS uses 00-00-5e-00-01-01 as the virtual-gateway-address's v4-mac\nif enabled, 00-00-5e-00-XX-YY will be used (where XX=vlan_id/256, YY=vlan_id%256)",
  ),
  'routed_at?': type("'edge' | 'core' | 'distribution'").describe(
    'optional, where virtual-gateway should reside',
  ),
  'underlay?': type({
    'as_base?': 'number.integer',
    'routed_id_prefix?': 'string',
    'subnet?': 'string',
  }),
})
  .describe('EVPN Options')
  .configure({ ref: 'junos_evpn_options' })

export type JunosEvpnOptions = typeof JunosEvpnOptionsSchema.infer

export const JunosEvpnTopologySchema = type({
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
}).configure({ ref: 'junos_evpn_topology' })

export type JunosEvpnTopology = typeof JunosEvpnTopologySchema.infer

export const JunosOspfAreasSchema = type({
  'networks?': type({
    '[string]': type({
      'auth_keys?': type({ '[string]': 'string' }).describe(
        'if `auth_type`==`md5`. The property key is the key number',
      ),
      'auth_password?': type('string').describe(
        'if `auth_type`==`password`, the password, max length is 8',
      ),
      'auth_type?': type("'none' | 'md5' | 'password'").describe('auth type'),
      'dead_interval?': 'number.integer >= 1 & number.integer <= 65535',
      'hello_interval?': 'number.integer >= 1 & number.integer <= 255',
      'interface_type?': type("'nbma' | 'p2p' | 'p2mp'").describe(
        'interface type (nbma = non-broadcast multi-access)',
      ),
      'passive?': type('boolean').describe('whether to send OSPF-Hello'),
    }),
  }).describe('networks to participate in an OSPF area. The property key is the network name'),
  'type?': type("'default' | 'stub' | 'nssa'").describe(
    'OSPF type, default (default) / stub / nssa',
  ),
})
  .describe('Junos OSPF areas')
  .configure({ ref: 'junos_ospf_areas' })

export type JunosOspfAreas = typeof JunosOspfAreasSchema.infer

export const JunosSnmpConfigSchema = type({
  'client_list?': type(type({ 'client_list_name?': 'string', 'clients?': 'string[]' })).array(),
  'contact?': 'string',
  'description?': 'string',
  'enabled?': 'boolean',
  'engine_id?': "'local' | 'engine-id-suffix' | 'use-default-ip-address' | 'use-mac-address'",
  'location?': 'string',
  'name?': 'string',
  'trap_groups?': type(
    type({
      'categories?': 'string[]',
      'group_name?': type('string').describe(
        'Categories list can refer to https://www.juniper.net/documentation/software/topics/task/configuration/snmp-trap-groups-configuring-junos-nm.html',
      ),
      'targets?': 'string[]',
      'version?': "'v1' | 'v2' | 'all'",
    }),
  ).array(),
  'v2c_config?': type(
    type({
      'authorization?': 'string',
      'client_list_name?': type('string').describe(
        'client_list_name here should refer to client_list above',
      ),
      'community_name?': 'string',
      'view?': type('string').describe('view name here should be defined in views above'),
    }),
  ).array(),
  'v3_config?': type({
    'notify?': type(
      type({ 'name?': 'string', 'tag?': 'string', 'type?': "'trap' | 'inform'" }),
    ).array(),
    'notify_filter?': type(
      type({
        'contents?': type(type({ 'include?': 'boolean', 'oid?': 'string' })).array(),
        'profile_name?': 'string',
      }),
    ).array(),
    'target_address?': type(
      type({
        'address?': 'string',
        'address_mask?': 'string',
        'port?': 'number.integer',
        'tag_list?': type('string').describe('<refer to notify tag, can be multiple with blank'),
        'target_address_name?': 'string',
        'target_parameters?': type('string').describe('refer to notify target parameters name'),
      }),
    ).array(),
    'target_parameters?': type(
      type({
        'message_processing_model?': "'v1' | 'v2c' | 'v3'",
        'name?': 'string',
        'notify_filter?': type('string').describe('refer to profile-name in notify-filter'),
        'security_level?': "'authentication' | 'none' | 'privacy'",
        'security_model?': "'usm' | 'v1' | 'v2c'",
        'security_name?': type('string').describe('refer to security_name in usm'),
      }),
    ).array(),
    'usm?': type({
      'engine-id?': type('string').describe('required only if `engine_type`==`remote_engine`'),
      'engine_type?': "'remote_engine' | 'local_engine'",
      'users?': type(
        type({
          'authentication_password?': type('string')
            .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
            .describe(
              'Not required if `authentication_type`==`authentication-none`\ninclude alphabetic, numeric, and special characters, but it cannot include control characters. ',
            ),
          'authentication_type?': type(
            "'authentication-md5' | 'authentication-sha' | 'authentication-sha224' | 'authentication-sha256' | 'authentication-sha384' | 'authentication-sha512' | 'authentication-none'",
          ).describe('sha224, sha256, sha384, sha512 are supported in 21.1 and newer release'),
          'encryption_password?': type('string')
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
            .describe(
              'Not required if `encryption_type`==`privacy-none`\ninclude alphabetic, numeric, and special characters, but it cannot include control characters',
            ),
          'encryption_type?': "'privacy-aes128' | 'privacy-des' | 'privacy-3des' | 'privacy-none'",
          'name?': 'string',
        }),
      ).array(),
    }),
    'vacm?': type({
      'access?': type(
        type({
          'group_name?': 'string',
          'prefix_list?': type(
            type({
              'context_prefix?': type('string').describe(
                'only required if `type`==`context_prefix`',
              ),
              'notify_view?': type('string').describe('refer to view name'),
              'read_view?': type('string').describe('refer to view name'),
              'security_level?': "'privacy' | 'authentication' | 'none'",
              'security_model?': "'any' | 'usm' | 'v1' | 'v2c'",
              'type?': "'default_context_prefix'",
              'write_view?': type('string').describe('refer to view name'),
            }),
          ).array(),
        }),
      ).array(),
      'security_to_group?': type({
        'content?': type(
          type({
            'group?': type('string').describe('refer to group_name under access'),
            'security_name?': 'string',
          }),
        ).array(),
        'security_model?': "'usm' | 'v1' | 'v2c'",
      }),
    }),
  }),
  'views?': type({
    'include?': type('boolean').describe('if the root oid configured is included'),
    'oid?': 'string',
    'view_name?': 'string',
  }),
}).configure({ ref: 'junos_snmp_config' })

export type JunosSnmpConfig = typeof JunosSnmpConfigSchema.infer

export const JunosVrfInstanceSchema = type({
  extra_routes: type({
    '[string]': type({ 'via?': 'string.ip.v4' }).describe('The property key is a CIDR'),
  }),
  networks: 'string[]',
})
  .describe('')
  .configure({ ref: 'junos_vrf_instance' })

export type JunosVrfInstance = typeof JunosVrfInstanceSchema.infer

export const JunosVrrpGroupSchema = type({
  'auth_key?': type('string').describe('if `auth_type`==`md5`'),
  'auth_password?': type('string').describe('if `auth_type`==`simple`'),
  'auth_type?': "'md5' | 'simple'",
  'networks?': type({ '[string]': type({ 'ip?': 'string' }) }).describe(
    'The property key is the network name',
  ),
})
  .describe('Junos VRRP group')
  .configure({ ref: 'junos_vrrp_group' })

export type JunosVrrpGroup = typeof JunosVrrpGroupSchema.infer

export const LicenseSchema = type({
  'amendments?': type(
    type({
      'created_time?': 'number',
      'end_time?': 'number.integer',
      'id?': 'string',
      'modified_time?': 'number',
      'quantity?': 'number.integer',
      'start_time?': 'number.integer',
      'subscription_id?': 'string',
      'type?': type.enumerated(
        'SUB-MAN',
        'SUB-AST',
        'SUB-VNA',
        'SUB-DATA',
        'SUB-ENG',
        'SUB-PMA',
        'SUB-EX12',
        'SUB-EX24',
        'SUB-EX48',
        'SUB-SVNA',
        'SUB-ME',
        'SUB-WAN1',
        'SUB-WAN2',
        'SUB-WVNA1',
        'SUB-WVNA2',
        'SUB-SRX1',
        'SUB-SRX2',
      ),
    }),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'entitled?': type({ '[string]': 'number.integer' }).describe(
    'Property key is license type (e.g. SUB-MAN)  and Property value is the number of licenses entitled.',
  ),
  'licenses?': type(
    type({
      'created_time?': 'number',
      'end_time?': type('number.integer').describe('end date of the license term'),
      'id?': 'string.uuid',
      'modified_time?': 'number',
      'order_id?': 'string',
      'org_id?': 'string.uuid',
      'quantity?': type('number.integer').describe('number of devices entitled for this license'),
      'remaining_quantity?': type('number.integer').describe(
        'Number of licences left in this subscription',
      ),
      'start_time?': type('number.integer').describe('start date of the license term'),
      'subscription_id?': 'string',
      'type?': type.enumerated(
        'SUB-MAN',
        'SUB-AST',
        'SUB-VNA',
        'SUB-DATA',
        'SUB-ENG',
        'SUB-PMA',
        'SUB-EX12',
        'SUB-EX24',
        'SUB-EX48',
        'SUB-SVNA',
        'SUB-ME',
        'SUB-WAN1',
        'SUB-WAN2',
        'SUB-WVNA1',
        'SUB-WVNA2',
        'SUB-SRX1',
        'SUB-SRX2',
      ),
    }),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('list of registered licenses'),
  'summary?': type({ '[string]': 'number.integer' }).describe(
    'Property key is license type (e.g. SUB-MAN) and Property value is the number of licenses consumed.',
  ),
})
  .describe('License')
  .configure({ ref: 'license' })

export type License = typeof LicenseSchema.infer

export const MapNodeSchema = type({
  'edges?': type({ '[string]': 'string' }),
  name: 'string',
  'position?': type({ x: 'number', y: 'number' }),
})
  .describe('Nodes on maps')
  .configure({ ref: 'map_node' })

export type MapNode = typeof MapNodeSchema.infer

export const MapSchema = type({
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
})
  .describe('Map')
  .configure({ ref: 'map' })

export type Map = typeof MapSchema.infer

export const MxedgeDasSchema = type({
  'coa_servers?': type(
    type({
      'disable_event_timestamp_check?': type('boolean').describe(
        'whether to disable Event-Timestamp Check',
      ),
      'enabled?': 'boolean',
      'host?': type('string').describe('this server configured to send CoA|DM to mist edges'),
      'port?': type('number.integer').describe('mist edges will allow this host on this port'),
      'secret?': 'string',
    }),
  )
    .array()
    .describe('dynamic authorization clients configured to send CoA|DM to mist edges on port 3799'),
  'enabled?': 'boolean',
})
  .describe('configure cloud-assisted dynamic authorization service on this cluster of mist edges')
  .configure({ ref: 'mxedge_das' })

export type MxedgeDas = typeof MxedgeDasSchema.infer

export const MxclusterNacSchema = type({
  'acct_server_port?': 'number.integer',
  'auth_server_port?': 'number.integer',
  'client_ips?': type({
    '[string]': type({
      'secret?': type('string').describe('if different from above'),
      'site_id?': type('string.uuid').describe('present only for 3rd party clients'),
      'vendor?': type('string').describe("if not specified, we'll try to determine it dynamically"),
    }).describe('Property key is the RADIUS Client IP/Subnet.'),
  }),
  'enabled?': 'boolean',
  'secret?': 'string',
})
  .describe('')
  .configure({ ref: 'mxcluster_nac' })

export type MxclusterNac = typeof MxclusterNacSchema.infer

export const MxclusterRadsecSchema = type({
  'acct_servers?': type(
    type({
      'host?': type('string').describe('ip / hostname of RADIUS server'),
      'port?': type('number.integer').describe('Acct port of RADIUS server'),
      'secret?': type('string').describe('secret of RADIUS server'),
      'ssids?': type('string[]').describe(
        'list of ssids that will use this server if match_ssid is true and match is found',
      ),
    }),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
    ),
  'auth_servers?': type(
    type({
      'host?': type('string').describe('ip / hostname of RADIUS server'),
      'keywrap_enabled?': type('boolean').describe(
        'if used for Mist APs, enable keywrap algorithm. Default is false',
      ),
      'keywrap_format?': type("'hex' | 'ascii'").describe('if used for Mist APs'),
      'keywrap_kek?': type('string').describe('if used for Mist APs, encryption key'),
      'keywrap_mack?': type('string').describe(
        'if used for Mist APs, Message Authentication Code Key',
      ),
      'port?': type('number.integer').describe('Auth port of RADIUS server'),
      'secret?': type('string').describe('secret of RADIUS server'),
      'ssids?': type('string[]').describe(
        'list of ssids that will use this server if match_ssid is true and match is found',
      ),
    }),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'list of RADIUS authentication servers, order matters where the first one is treated as primary',
    ),
  'enabled?': type('boolean').describe(
    'whether to enable service on Mist Edge i.e. RADIUS proxy over TLS',
  ),
  'match_ssid?': type('boolean').describe(
    'whether to match ssid in request message to select from a subset of RADIUS servers',
  ),
  'proxy_hosts?': type('string[]').describe(
    'hostnames or IPs for Mist AP to use as the TLS Server (i.e. they are reachable from AP) in addition to `tunterm_hosts`',
  ),
  'server_selection?': type("'ordered' | 'unordered'").describe(
    'ordered (default) / unordered. When ordered, Mist Edge will prefer and go back to the first radius server if possible',
  ),
  'source?': type("'tunnel' | 'oob' | 'any'").describe(
    'Specify source address to use when connecting to RADIUS servers',
  ),
})
  .describe('MxEdge Radsec Configuration')
  .configure({ ref: 'mxcluster_radsec' })

export type MxclusterRadsec = typeof MxclusterRadsecSchema.infer

export const SiteTuntermMonitoringSchema = type({
  'host?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('can be ip, ipv6, hostname'),
  'port?': type('number.integer').describe('when `protocol`==`tcp`'),
  'protocol?': "'arp' | 'ping' | 'tcp'",
  'timeout?': 'number.integer',
}).configure({ ref: 'site_tunterm_monitoring' })

export type SiteTuntermMonitoring = typeof SiteTuntermMonitoringSchema.infer

export const MxclusterSchema = type({
  'created_time?': 'number',
  'for_site?': 'boolean',
  'id?': 'string.uuid',
  'mist_das?': MxedgeDasSchema,
  'mist_nac?': MxclusterNacSchema,
  'modified_time?': 'number',
  'name?': 'string',
  'org_id?': 'string.uuid',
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
          type({ 'enabled?': 'boolean', 'servers?': 'string[]', 'type?': "'relay'" }).allows(value),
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
})
  .describe('mxCluster')
  .configure({ ref: 'mxcluster' })

export type Mxcluster = typeof MxclusterSchema.infer

export const MxedgeSchema = type({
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
  'site_id?': 'string.uuid',
  'tunterm_dhcpd_config?': type({
    'enabled?': 'boolean',
    'servers?': type('string[]').describe('list of DHCP servers; required if `type`==`relay`'),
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
      'query_interval?': type('number.integer').describe('querier’s query interval, in seconds'),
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
    'upstream_port_vlan_id?': type('number.integer').describe('native VLAN id for upstream ports'),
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
})
  .describe('MxEdge')
  .configure({ ref: 'mxedge' })

export type Mxedge = typeof MxedgeSchema.infer

export const MxedgeMgmtSchema = type({
  'mist_password?': 'string',
  'root_password?': 'string',
}).configure({ ref: 'mxedge_mgmt' })

export type MxedgeMgmt = typeof MxedgeMgmtSchema.infer

export const MxedgeUpgradeResponseSchema = type({
  channel: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  counts: type({
    failed: 'number.integer',
    queued: 'number.integer',
    success: 'number.integer',
    upgrading: 'number.integer',
  }),
  id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  status: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  strategy: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  versions: type({}),
})
  .describe('')
  .configure({ ref: 'mxedge_upgrade_response' })

export type MxedgeUpgradeResponse = typeof MxedgeUpgradeResponseSchema.infer

export const MxtunnelSchema = type({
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
  'mxcluster_ids?': type('string.uuid[]').describe('list of mxclusters to deploy this tunnel to'),
  'name?': 'string | null',
  'org_id?': 'string.uuid',
  'protocol?': "'udp' | 'ip'",
  'site_id?': 'string.uuid',
  'vlan_ids?': type('number.integer[]').describe('list of vlan_ids that will be used'),
})
  .describe('MxTunnel')
  .configure({ ref: 'mxtunnel' })

export type Mxtunnel = typeof MxtunnelSchema.infer

export const NacRuleMatchingSchema = type({
  'auth_type?': "'cert' | 'idp' | 'mab' | 'psk'",
  'nactags?': 'string[]',
  'port_types?': type("'wireless' | 'wired'").array(),
  'site_ids?': type('string.uuid[]').describe('list of site ids to match'),
  'sitegroup_ids?': type('string.uuid[]').describe('list of sitegroup ids to match'),
}).configure({ ref: 'nac_rule_matching' })

export type NacRuleMatching = typeof NacRuleMatchingSchema.infer

export const NacRuleSchema = type({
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
  'order?': type('number').describe('the order of the rule, lower value implies higher priority'),
  'org_id?': 'string.uuid',
}).configure({ ref: 'nac_rule' })

export type NacRule = typeof NacRuleSchema.infer

export const NacTagSchema = type({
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
  'org_id?': 'string.uuid',
  'radius_group?': type('string').describe('if `type`==`radius_group`'),
  type: "'match' | 'radius_group' | 'vlan' | 'gbp_tag'",
  'values?': type('string[]').describe('if `type`==`match`'),
  'vlan?': type('string').describe('if `type`==`vlan`'),
}).configure({ ref: 'nac_tag' })

export type NacTag = typeof NacTagSchema.infer

export const RemoteSyslogSchema = type({
  'archive?': type({ 'files?': 'number.integer', 'size?': 'string' }),
  'console?': type({
    'contents?': type(
      type({
        'facility?':
          "'any' | 'authorization' | 'conflict-log' | 'change-log' | 'daemon' | 'dfc' | 'kernel' | 'interactive-commands' | 'ftp' | 'firewall' | 'external' | 'pfe' | 'ntp' | 'security' | 'user'",
        'severity?':
          "'any' | 'alert' | 'emergency' | 'critical' | 'warning' | 'info' | 'notice' | 'error'",
      }),
    ).array(),
  }),
  'enabled?': 'boolean',
  'files?': type(
    type({
      'archive?': type({ 'files?': 'number.integer', 'size?': 'string' }),
      'contents?': type(
        type({
          'facility?':
            "'any' | 'authorization' | 'conflict-log' | 'change-log' | 'daemon' | 'dfc' | 'kernel' | 'interactive-commands' | 'ftp' | 'firewall' | 'external' | 'pfe' | 'ntp' | 'security' | 'user'",
          'severity?':
            "'any' | 'alert' | 'emergency' | 'critical' | 'warning' | 'info' | 'notice' | 'error'",
        }),
      ).array(),
      'explicit_priority?': 'boolean',
      'file?': 'string',
      'match?': 'string',
      'structured_data?': 'boolean',
    }),
  ).array(),
  'network?': type('string').describe(
    'if source_address is configured, will use the vlan firstly otherwise use source_ip',
  ),
  'send_to_all_servers?': 'boolean',
  'servers?': type(
    type({
      'contents?': type(
        type({
          'facility?':
            "'any' | 'authorization' | 'conflict-log' | 'change-log' | 'daemon' | 'dfc' | 'kernel' | 'interactive-commands' | 'ftp' | 'firewall' | 'external' | 'pfe' | 'ntp' | 'security' | 'user'",
          'severity?':
            "'any' | 'alert' | 'emergency' | 'critical' | 'warning' | 'info' | 'notice' | 'error'",
        }),
      ).array(),
      'explicit_priority?': 'boolean',
      'facility?':
        "'any' | 'authorization' | 'conflict-log' | 'change-log' | 'daemon' | 'dfc' | 'kernel' | 'interactive-commands' | 'ftp' | 'firewall' | 'external' | 'pfe' | 'ntp' | 'security' | 'user'",
      'host?': 'string',
      'match?': 'string',
      'port?': 'number.integer',
      'protocol?': "'udp' | 'tcp'",
      'routing_instance?': 'string',
      'severity?':
        "'any' | 'alert' | 'emergency' | 'critical' | 'warning' | 'info' | 'notice' | 'error'",
      'source_address?': type('string').describe(
        'if source_address is configured, will use the vlan firstly otherwise use source_ip',
      ),
      'structured_data?': 'boolean',
      'tag?': 'string',
    }),
  ).array(),
  'time_format?': "'millisecond' | 'year' | 'year millisecond'",
  'users?': type(
    type({
      'contents?': type(
        type({
          'facility?':
            "'any' | 'authorization' | 'conflict-log' | 'change-log' | 'daemon' | 'dfc' | 'kernel' | 'interactive-commands' | 'ftp' | 'firewall' | 'external' | 'pfe' | 'ntp' | 'security' | 'user'",
          'severity?':
            "'any' | 'alert' | 'emergency' | 'critical' | 'warning' | 'info' | 'notice' | 'error'",
        }),
      ).array(),
      'match?': 'string',
      'user?': 'string',
    }),
  ).array(),
}).configure({ ref: 'remote_syslog' })

export type RemoteSyslog = typeof RemoteSyslogSchema.infer

export const TemplateSwitchMatchingSchema = type({
  'enable?': 'boolean',
  'rules?': type(
    type(
      type({
        'additional_config_cmds?': 'string[]',
        'match_role?': type('string').describe('role to match'),
        'name?': 'string',
        'port_config?': type({ '[string]': JunosPortConfigSchema }),
        'switch_mgmt?': type({
          'ap_affinity_threshold?': 'string',
          'config_revert_timer?': 'number.integer',
          'dhcp_option_fqdn?': type('boolean').describe(
            'Enable to provide the FQDN with DHCP option 81',
          ),
          'mxedge_proxy_host?': 'string',
          'mxedge_proxy_port?': 'number.integer',
          'use_mxedge_proxy?': 'boolean',
        }),
      }).narrow((data) =>
        Object.entries(data).every(
          ([key, value]) =>
            ['additional_config_cmds', 'match_role', 'name', 'port_config', 'switch_mgmt'].includes(
              key,
            ) ||
            type('string')
              .describe(
                'property key define the type of matching, value is the string to match. e.g: `match_name[0:3]`, `match_name[2:6]`, `match_model`,  `match_model[0-6]`',
              )
              .allows(value),
        ),
      ),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})
  .describe('Switch template')
  .configure({ ref: 'template_switch.matching' })

export type TemplateSwitchMatching = typeof TemplateSwitchMatchingSchema.infer

export const NetworktemplateSchema = type({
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
  'org_id?': 'string.uuid',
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
})
  .describe('Network Template')
  .configure({ ref: 'networktemplate' })

export type Networktemplate = typeof NetworktemplateSchema.infer

export const NoteSchema = type({
  'note?': type('string').describe('Some text note describing the intent'),
}).configure({ ref: 'note' })

export type Note = typeof NoteSchema.infer

export const OauthAppStatusSchema = type({
  'accounts?': type(
    type({
      'account_id?': type('string').describe('Linked apps(zoom/teams) account id'),
      'error?': type('string').describe(
        'This error is provided only when the apps(zoom) account refresh token fails in the backend',
      ),
      'last_status?': type('number.integer | string').describe(
        'Is the last data pull for apps(zoom/teams) account is successful or not',
      ),
      'last_sync?': 'number.integer | string',
      'linked_by?': type('string').describe(
        'First name of the user who linked the apps(zoom/teams) account',
      ),
      'name?': type('string').describe(
        'Name of the company whose (zoom/teams) account mist has subscribed to',
      ),
    }),
  )
    .array()
    .describe('List of linked apps(zoom/teams) account details'),
  'authorization_url?': type('string').describe('Only if `forward_url` is set in the request'),
  'linked?': type('boolean').describe(
    'OAuth application linked status, is mist portal authorized with the OAuth appliation',
  ),
}).configure({ ref: 'oauth_app_status' })

export type OauthAppStatus = typeof OauthAppStatusSchema.infer

export const OrgSchema = type({
  'alarmtemplate_id?': 'string.uuid | null',
  'allow_mist?': 'boolean',
  'created_time?': 'number',
  'id?': 'string.uuid',
  'modified_time?': 'number',
  'msp_id?': 'string.uuid | null',
  name: 'string',
  'orggroup_ids?': 'string.uuid[]',
  'session_expiry?': 'number',
})
  .describe(
    'An organization usualy represents a customer - which has inventories, licenses. An Organization can contain multiple sites. A site usually represents a deployment at the same location (a campus, an office).',
  )
  .configure({ ref: 'org' })

export type Org = typeof OrgSchema.infer

export const OrgAutoRulesSchema = type({
  'expression?': type('string | null').describe(
    '"[0:3]"            // "abcdef" -> "abc"\n"split(.)[1]"      // "a.b.c" -> "b"\n"split(-)[1][0:3]" // "a1234-b5678-c90" -> "b56"  ',
  ),
  'model?': 'string',
  'prefix?': 'string | null',
  src: "'name' | 'subnet' | 'lldp_system_name' | 'dns_suffix' | 'model' | 'lldp_port_desc'",
  'subnet?': 'string',
  'suffix?': 'string | null',
  'value?': 'string',
})
  .describe('auto_rules in org settings')
  .configure({ ref: 'org_auto_rules' })

export type OrgAutoRules = typeof OrgAutoRulesSchema.infer

export const OrgDeviceUpgradeResponseSchema = type({
  'enable_p2p?': type('boolean').describe('whether to allow local AP-to-AP FW upgrade'),
  'force?': type('boolean').describe(
    'whether to force upgrade when requested version is same as running version',
  ),
  id: type('string.uuid')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('unique id for the upgrade'),
  'start_time?': type('number').describe('upgrade start time in epoch'),
  'status?': type("'created' | 'in_progress' | 'completed' | 'canceled'").describe(
    'status upgrade is in',
  ),
  'strategy?': type("'big_bang'").describe('upgrade strategy'),
  'target_version?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('version to upgrade to'),
  'upgrades?': type(
    type({
      'site_id?': 'string.uuid',
      'upgrade?': type({
        'id?': 'string.uuid',
        'start_time?': type('number.integer').describe('upgrade start time in epoch'),
        'status?': type("'created' | 'in_progress' | 'completed' | 'cancelled'").describe(
          'status upgrade is in',
        ),
        'targets?': type({
          'downloaded?': type('string.uuid[]').describe(
            'devices which have the firmware downloaded',
          ),
          'failed?': type('string.uuid[]').describe('devices which have the failed to upgrade'),
          'reboot_in_progress?': type('string.uuid[]').describe('devices which are rebooting'),
          'rebooted?': type('string.uuid[]').describe('devices which have rebooted successfully'),
          'scheduled?': type('string.uuid[]').describe(
            'devices which cloud has scheduled an upgrade',
          ),
          'skipped?': type('string.uuid[]').describe(
            'devices which have skipped upgrade since requested version was same as running version. Use `force` to always upgrade',
          ),
          'upgraded?': type('string.uuid[]').describe('devices which have upgraded successfully'),
        }),
      }),
    }),
  ).array(),
}).configure({ ref: 'org_device_upgrade_response' })

export type OrgDeviceUpgradeResponse = typeof OrgDeviceUpgradeResponseSchema.infer

export const OrgInfoSchema = type({
  'alarmtemplate_id?': 'string.uuid | null',
  'allow_mist?': 'boolean',
  'created_time?': 'number',
  id: 'string.uuid',
  'modified_time?': 'number',
  'msp_id?': 'string.uuid',
  'msp_logo_url?': type('string.url').describe(
    'logo uploaded by the MSP with advanced tier, only present if provided',
  ),
  'msp_name?': type('string').describe('name of the msp the org belongs to'),
  name: 'string',
  'orggroup_ids?': 'string.uuid[]',
  'session_expiry?': 'number',
})
  .describe('')
  .configure({ ref: 'org_info' })

export type OrgInfo = typeof OrgInfoSchema.infer

export const TacacsSchema = type({
  'acct_servers?': type(
    type({
      'host?': 'string',
      'port?': 'number.integer',
      'secret?': 'string',
      'timeout?': 'number.integer >= 1 & number.integer <= 90',
    }),
  ).array(),
  'enabled?': 'boolean',
  'network?': type('string').describe('which network the TACACS server resides'),
  'tacplus_servers?': type(
    type({
      'host?': 'string',
      'port?': 'number.integer',
      'secret?': 'string',
      'timeout?': 'number.integer >= 1 & number.integer <= 90',
    }),
  ).array(),
}).configure({ ref: 'tacacs' })

export type Tacacs = typeof TacacsSchema.infer

export const SimpleAlertSchema = type({
  'arp_failure?': type({
    'client_count?': 'number.integer',
    'duration?': type('number.integer >= 5 & number.integer <= 60').describe(
      'failing within minutes',
    ),
    'incident_count?': 'number.integer',
  }),
  'dhcp_failure?': type({
    'client_count?': 'number.integer',
    'duration?': type('number.integer >= 5 & number.integer <= 60').describe(
      'failing within minutes',
    ),
    'incident_count?': 'number.integer',
  }),
  'dns_failure?': type({
    'client_count?': 'number.integer',
    'duration?': type('number.integer >= 5 & number.integer <= 60').describe(
      'failing within minutes',
    ),
    'incident_count?': 'number.integer',
  }),
})
  .describe(
    'Set of heuristic rules will be enabled when marvis subscription is not available.\nIt triggers when, in a Z minute window, there are more than Y distinct client encountring over X failures',
  )
  .configure({ ref: 'simple_alert' })

export type SimpleAlert = typeof SimpleAlertSchema.infer

export const OrgSettingSchema = type({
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
    'use_wxtunnel?': type('boolean').describe('whether to use wxtunnel for mgmt connectivity'),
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
  'org_id?': 'string.uuid',
  'password_policy?': type({
    'enabled?': type('boolean').describe('whether the policy is enabled'),
    'freshness?': type('number.integer').describe('days, required if password policy is enabled'),
    'min_length?': type('number.integer').describe('required password length'),
    'requires_special_char?': type('boolean').describe('whether to require special character'),
    'requires_two_factor_auth?': type('boolean').describe('whether to require two-factor auth'),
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
})
  .describe('Org Settings')
  .configure({ ref: 'org_setting' })

export type OrgSetting = typeof OrgSettingSchema.infer

export const OrggroupSchema = type({
  'created_time?': 'number',
  'id?': 'string.uuid',
  'modified_time?': 'number',
  'msp_id?': 'string.uuid',
  name: 'string',
  'org_ids?': 'string.uuid[]',
})
  .describe('Organizations Group')
  .configure({ ref: 'orggroup' })

export type Orggroup = typeof OrggroupSchema.infer

export const PortalTemplateSchema = type({
  'accessCodeAlternateEmail?': type('string').describe('“Please provide valid alternate email”'),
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
  'created_time?': 'number',
  'email?': type('boolean').describe('whether email field is required'),
  'emailAccessDomainError?': type('string').describe(
    'error message when a user has valid social login but doesn’t match specified email domains.',
  ),
  'emailCancel?': type('string').describe('“Cancel”'),
  'emailCodeError?': type('string').describe('“Please provide valid alternate email”'),
  'emailError?': type('string').describe('error message when email not provided'),
  'emailFieldLabel?': type('string').describe('“Enter your email address”'),
  'emailLabel?': type('string').describe('label of email field'),
  'emailMessage?': type('string').describe(
    '“We will email you an authentication code which you can use to connect to the WiFi network.”',
  ),
  'emailSubmit?': type('string').describe('“Send Access Code”'),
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
  'for_site?': 'boolean',
  'id?': 'string.uuid',
  'message?': type('string').describe('“Please enjoy the complimentary Wifi”'),
  'modified_time?': 'number',
  'name?': type('boolean').describe('whether name field is required'),
  'nameError?': type('string').describe('error message when name not provided'),
  'nameLabel?': type('string').describe('label of name field'),
  'optout?': type('boolean').describe('whether to display “Do Not Store My Personal Information”'),
  'optoutLabel?': type('string').describe('label for “Do Not Store My Personal Information”'),
  'org_id?': 'string.uuid',
  pageTitle: type('string').describe('“Welcome”'),
  'passphraseCancel?': type('string').describe('“Cancel”'),
  'passphraseError?': type('string').describe('error message when invalid passphrase is provided'),
  'passphraseLabel?': type('string').describe('Passphrase'),
  'passphraseMessage?': type('string').describe('“Login using passphrase”'),
  'passphraseSubmit?': type('string').describe('“Sign in”'),
  'passphraseTitle?': type('string').describe('Title for passphrase details page'),
  'poweredBy?': type('boolean').describe('whether to show “Powered by Mist”'),
  'requiredFieldLabel?': type('string').describe('label to denote required field'),
  'signInLabel?': type('string').describe('label of the button to /signin'),
  'site_id?': 'string.uuid',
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
  'smsNumberCancel?': type('string').describe('label for canceling mobile details for SMS auth'),
  'smsNumberError?': type('string').describe('“Invalid Mobile Number”'),
  'smsNumberFieldLabel?': type('string').describe('label for field to provide mobile number'),
  'smsNumberFormat?': type('string').describe('“2125551212 (digits only)”'),
  'smsNumberMessage?': type('string').describe(
    '“We will send an access code to your mobile number which you can use to connect to the WiFi network. Message and data rates may apply.”',
  ),
  'smsNumberSubmit?': type('string').describe('label for submit button for code generation'),
  'smsNumberTitle?': type('string').describe('Title for phone number details'),
  'smsUsernameFormat?': type('string').describe('“username”'),
  'smsValidityDuration?': type('number').describe(
    'how long confirmation code should be considered valid (in minutes)',
  ),
  'sponsorBackLink?': type('string').describe('“Go back and edit request form”'),
  'sponsorCancel?': type('string').describe('“Cancel”'),
  'sponsorEmail?': type('string').describe('label for Sponsor Email'),
  'sponsorEmailError?': type('string').describe('“Please provide valid sponsor email”'),
  'sponsorEmailTemplate?': type('string').describe(
    '“html template to replace/override default sponsor email template”',
  ),
  'sponsorInfoApproved?': type('string').describe('“Your request was approved by”'),
  'sponsorInfoDenied?': type('string').describe('“Your request was denied by”'),
  'sponsorInfoPending?': type('string').describe('“Your notification has been sent to”'),
  'sponsorName?': type('string').describe('label for Sponsor Name'),
  'sponsorNameError?': type('string').describe('“Please provide sponsor’s name”'),
  'sponsorNotePending?': type('string').describe('“Please wait for them to acknowledge.”'),
  'sponsorStatusApproved?': type('string').describe('text to display if sponsor approves request'),
  'sponsorStatusDenied?': type('string').describe('text to display when sponsor denies request'),
  'sponsorStatusPending?': type('string').describe('text to display if request is still pending'),
  'sponsorSubmit?': type('string').describe(
    'submit button label to notify sponsor about guest request',
  ),
  'tos?': 'boolean',
  'tosAcceptLabel?': type('string').describe('prefix of the label of the link to go to /tos'),
  'tosError?': type('string').describe('error message when tos not accepted'),
  'tosLink?': type('string').describe('label of the link to go to /tos'),
  'tosText?': type('string').describe('text of the Terms of Service'),
})
  .describe('Portal Template')
  .configure({ ref: 'portal_template' })

export type PortalTemplate = typeof PortalTemplateSchema.infer

export const PskSchema = type({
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
  'site_id?': 'string.uuid',
  ssid: type('string').describe('SSID this PSK should be applicable to'),
  'usage?': "'multi' | 'single'",
  'vlan_id?': type('number.integer').describe('VLAN for this PSK key'),
})
  .describe('PSK')
  .configure({ ref: 'psk' })

export type Psk = typeof PskSchema.infer

export const PskPortalSchema = type({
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
  'org_id?': 'string',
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
}).configure({ ref: 'psk_portal' })

export type PskPortal = typeof PskPortalSchema.infer

export const ResponseInventorySchema = type({
  'added?': 'string[]',
  'duplicated?': 'string[]',
  'error?': 'string[]',
  'inventory_added?': type(
    type(
      type({ mac: 'string', magic: 'string', model: 'string', serial: 'string', type: 'string' }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'inventory_duplicated?': type(
    type(
      type({ mac: 'string', magic: 'string', model: 'string', serial: 'string', type: 'string' }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
}).configure({ ref: 'response_inventory' })

export type ResponseInventory = typeof ResponseInventorySchema.infer

export const RfdiagSchema = type({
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
})
  .describe('RF Diag')
  .configure({ ref: 'rfdiag' })

export type Rfdiag = typeof RfdiagSchema.infer

export const RfdiagResponseSchema = type(
  type(
    type({
      'asset_id?': type('string.uuid').describe('if `type`==`asset`, id of the asset'),
      'asset_name?': type('string').describe('if `type`==`asset`, name of the asset'),
      'client_name?': type('string').describe('if `type`==`client`, hostname of the client'),
      duration: type('number.integer').describe('recording length in seconds, max is 120'),
      end_time: type('number.integer').describe('timestamp of end of recording'),
      frame_count: type('number.integer').describe('Number of frames in the output'),
      'id?': 'string',
      'mac?': type('string').describe('if `type`==`client` or `asset`, mac of the device'),
      map_id: 'string.uuid',
      name: 'string',
      'next?': type('string').describe(
        'Optional. id of the next recoding if present. Only valid for site survey.',
      ),
      raw_events: type('string').describe(
        'URL to a JSON file that contains array of raw location diag events',
      ),
      ready: type('boolean').describe('whether it’s ready for playback'),
      'sdkclient_id?': type('string.uuid').describe(
        'if `type`==`sdkclient`, sdkclient_id of this recording',
      ),
      'sdkclient_name?': type('string').describe('if `type`==`sdkclient`, name of the sdkclient'),
      'sdkclient_uuid?': type('string.uuid').describe(
        'if `type`==`sdkclient`, device_id of sdkclient',
      ),
      start_time: type('number.integer').describe('timestamp of the recording (the start)'),
      type: type("'sdkclient' | 'client' | 'asset'").describe('sdkclient / client / asset'),
      url: type('string').describe(
        'URL to a JSON file that contains an array of frames, each frame is the same format',
      ),
    }),
  ).array(),
)
  .and(type('unknown[] >= 1'))
  .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
  .describe('RF Diag response')
  .configure({ ref: 'rfdiag.response' })

export type RfdiagResponse = typeof RfdiagResponseSchema.infer

export const RftemplateSchema = type({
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
  'org_id?': 'string.uuid',
  'scanning_enabled?': type('boolean').describe('whether scanning radio is enabled'),
  'site_id?': 'string.uuid',
})
  .describe('RF Template')
  .configure({ ref: 'rftemplate' })

export type Rftemplate = typeof RftemplateSchema.infer

export const RrmBandSchema = type({
  'bandwidth?': type('20 | 40 | 80 | 160').describe('proposed bandwidth'),
  'channel?': type('number.integer').describe('proposed channel'),
  'curr_bandwidht?': type('20 | 40 | 80 | 160').describe('current bandwidth'),
  'curr_channel?': type('number.integer').describe('current channel'),
  'curr_power?': type('number.integer').describe('current tx power'),
  'curr_usage?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('current radio band'),
  'power?': type('number.integer').describe('proposed tx power'),
  'usage?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('proposed radio band'),
})
  .describe('')
  .configure({ ref: 'rrm_band' })

export type RrmBand = typeof RrmBandSchema.infer

export const RrmBandMetricSchema = type({
  cochannel_neighbors: type('number').describe('average number of co-channel neighbors'),
  density: type('number >= 0 & number <= 1').describe(
    'defined by how APs can hear from one and another, 0 - 1 (everyone can hear everyone)',
  ),
  neighbors: type('number').describe('average number of neighbors'),
  noise: type('number').describe('average noise in dBm'),
})
  .describe('')
  .configure({ ref: 'rrm_band_metric' })

export type RrmBandMetric = typeof RrmBandMetricSchema.infer

export const RrmSchema = type({
  band_24: type({ '[string]': RrmBandSchema }).describe(
    'proposal on band 2.4G, key is ap_id, value is the proposal',
  ),
  band_24_metric: RrmBandMetricSchema,
  band_5: type({ '[string]': RrmBandSchema }).describe(
    'proposal on band 5G, key is ap_id, value is the proposal',
  ),
  band_5_metric: RrmBandMetricSchema,
  'band_6?': type({ '[string]': RrmBandSchema }).describe(
    'proposal on band 6G, key is ap_id, value is the proposal',
  ),
  'band_6_metric?': RrmBandMetricSchema,
  rftemplate: RftemplateSchema,
  rftemplate_id: 'string.uuid',
  rftemplate_name: 'string',
  status: "'unknown' | 'updating' | 'ready'",
  timestamp: type('number').describe('time where the status was updated'),
})
  .describe('RRM')
  .configure({ ref: 'rrm' })

export type Rrm = typeof RrmSchema.infer

export const RssizoneSchema = type({
  'created_time?': 'number',
  devices: type(
    type({ device_id: 'string.uuid', rssi: type('number.integer').describe('RSSI threshold') }),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of devices and the respective RSSI values to be considered in the zone'),
  'for_site?': 'boolean',
  'id?': 'string.uuid',
  'modified_time?': 'number',
  'name?': type('string').describe('The name of the zone'),
  'org_id?': 'string.uuid',
  'site_id?': 'string.uuid',
})
  .describe('RSSI Zone')
  .configure({ ref: 'rssizone' })

export type Rssizone = typeof RssizoneSchema.infer

export const SdkinviteSchema = type({
  'created_time?': 'number',
  'enabled?': 'boolean',
  'expire_time?': 'number.integer',
  'id?': 'string.uuid',
  'modified_time?': 'number',
  name: type('string').describe('name, will show up in mobile'),
  'org_id?': 'string.uuid',
  'quota?': type('number.integer').describe('number of time this invite can be used'),
  'quota_limited?': type('boolean').describe('whether quota limiting is enabled'),
  'site_id?': 'string.uuid',
})
  .describe('SDK invite')
  .configure({ ref: 'sdkinvite' })

export type Sdkinvite = typeof SdkinviteSchema.infer

export const SdktemplateSchema = type({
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
  'org_id?': 'string.uuid',
  'search_txtcolor?': 'string',
  'site_id?': 'string.uuid',
  'welcome_msg?': 'string',
})
  .describe('SDK Template')
  .configure({ ref: 'sdktemplate' })

export type Sdktemplate = typeof SdktemplateSchema.infer

export const WlanAirwatchSchema = type({
  'api_key?': type('string').describe('API Key'),
  'console_url?': type('string').describe('console URL'),
  'enabled?': 'boolean',
  'password?': type('string').describe('password'),
  'username?': type('string').describe('username'),
})
  .describe('airwatch wlan settings')
  .configure({ ref: 'wlan_airwatch' })

export type WlanAirwatch = typeof WlanAirwatchSchema.infer

export const WlanAppQosSchema = type({
  'apps?': type({
    'skype-business-video?': type({
      'dscp?': 'number.integer',
      'dst_subnet?': 'string',
      'src_subnet?': 'string',
    }),
    'skype-business-voice?': type({ 'dscp?': 'number.integer' }),
  }),
  'enabled?': 'boolean',
  'others?': type(
    type(
      type({
        'dscp?': 'number.integer',
        'dst_subnet?': 'string',
        'port_ranges?': 'string',
        'protocol?': 'string',
        'src_subnet?': 'string',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})
  .describe('app qos wlan settings')
  .configure({ ref: 'wlan_app_qos' })

export type WlanAppQos = typeof WlanAppQosSchema.infer

export const WlanAuthSchema = type({
  'anticlog_threshold?': type('number.integer >= 16 & number.integer <= 32').describe(
    'SAE anti-clogging token threshold',
  ),
  'eap_reauth?': type('boolean').describe('whether to trigger EAP reauth when the session ends'),
  'enable_mac_auth?': type('boolean').describe(
    'whether to enable MAC Auth, uses the same auth_servers',
  ),
  'key_idx?': type('number.integer >= 1 & number.integer <= 4').describe('when type=wep'),
  'keys?': type('string | null')
    .array()
    .describe(
      'when type=wep, four 10-character or 26-character hex string, null can be used. All keys, if provided, have to be in the same length',
    ),
  'multi_psk_only?': type('boolean').describe('whether to only use multi_psk'),
  'owe?': 'string',
  'pairwise?': type('string | null')
    .array()
    .describe('when type=psk / eap, one or more of wpa2-ccmp / wpa1-tkip / wpa1-ccmp / wpa2-tkip'),
  'private_wlan?': type('boolean').describe(
    'whether private wlan is enabled. only applicable to multi_psk mode',
  ),
  'psk?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  )
    .or('null')
    .describe('when type=psk, 8-64 characters, or 64 hex characters'),
  type: "'open' | 'psk' | 'wep' | 'eap' | 'psk-tkip' | 'psk-wpa2-tkip'",
  'wep_as_secondary_auth?': type('boolean').describe('enable WEP as secondary auth'),
})
  .describe('authentication wlan settings')
  .configure({ ref: 'wlan_auth' })

export type WlanAuth = typeof WlanAuthSchema.infer

export const WlanBonjourSchema = type({
  additional_vlan_ids: type('number.integer[]').describe(
    'additional VLAN IDs (on the LAN side or from other WLANs) should we be forwarding bonjour queries/responses',
  ),
  'enabled?': type('boolean').describe(
    'whether to enable bonjour for this WLAN. Once enabled, limit_bcast is assumed true, allow_mdns is assumed false',
  ),
  services: type({
    '[string]': type({
      'disable_local?': type('boolean').describe(
        'whether to prevent wireless clients to discover bonjour devices on the same WLAN',
      ),
      'radius_groups?': type('string[]').describe(
        'optional, if the service is further restricted for certain RADIUS groups',
      ),
      'scope?': type('string').describe(
        'how bonjour services should be discovered for the same WLAN, same_site (default) / same_map / same_ap',
      ),
    }),
  }).describe('what services are allowed'),
})
  .describe('bonjour gateway wlan settings')
  .configure({ ref: 'wlan_bonjour' })

export type WlanBonjour = typeof WlanBonjourSchema.infer

export const WlanCiscoCwaSchema = type({
  'allowed_hostnames?': type('string[]').describe(
    'list of hostnames without http(s):// (matched by substring)',
  ),
  'allowed_subnets?': type('string[]').describe('list of CIDRs'),
  'blocked_subnets?': type('string[]').describe('list of blocked CIDRs'),
  'enabled?': 'boolean',
})
  .describe(
    'Cisco CWA (central web authentication) required RADIUS with COA in order to work. See CWA: https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine/115732-central-web-auth-00.html\n',
  )
  .configure({ ref: 'wlan_cisco_cwa' })

export type WlanCiscoCwa = typeof WlanCiscoCwaSchema.infer

export const WlanHotspot20Schema = type({
  'enabled?': type('boolean').describe('whether to enable hotspot 2.0 config'),
  'operators?': type('string[]').describe(
    'list of operators to support, options: att, google, tmobile, charter, boingo, hughes_systique, single_digits, global_reach',
  ),
  'venue_name?': type('string').describe('venue name, default is site name'),
})
  .describe('hostspot 2.0 wlan settings')
  .configure({ ref: 'wlan_hotspot_20' })

export type WlanHotspot20 = typeof WlanHotspot20Schema.infer

export const WlanPortalSchema = type({
  'amazon_client_id?': type('string | null').describe(
    'amazon OAuth2 client id. This is optional. If not provided, it will use a default one.',
  ),
  'amazon_client_secret?': type('string | null').describe(
    'amazon OAuth2 client secret. If amazon_client_id was provided, provide a correspoinding value. Else leave blank.',
  ),
  'amazon_email_domains?': type('string[]').describe(
    'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
  ),
  'amazon_enabled?': type('boolean').describe('whether amazon is enabled as a login method'),
  'auth?': type("'none' | 'email' | 'external' | 'sso' | null").describe('authentication scheme'),
  'azure_client_id?': type('string | null').describe('azure active directory app client id'),
  'azure_client_secret?': type('string | null').describe(
    'azure active directory app client secret',
  ),
  'azure_enabled?': type('boolean').describe(
    'whether Azure Active Directory is enabled as a login method',
  ),
  'azure_tenant_id?': type('string | null').describe('azure active directory tenant id.'),
  'broadnet_password?': type('string').describe('when `sms_provider`==`broadnet`'),
  'broadnet_sid?': type('string').describe('when `sms_provider`==`broadnet`'),
  'broadnet_user_id?': type('string').describe('when `sms_provider`==`broadnet`'),
  'bypass_when_cloud_down?': type('boolean').describe(
    'whether to bypass the guest portal when cloud not reachable (and apply the default policies)',
  ),
  'clickatell_api_key?': type('string').describe('when `sms_provider`==`clickatell`'),
  'cross_site?': type('boolean').describe(
    'whether to allow guest to roam between sites of same org without reauthentication',
  ),
  'email_enabled?': type('boolean').describe(
    'whether email (access code verification) is enabled as a login method',
  ),
  'enabled?': type('boolean').describe('whether guest portal is enabled'),
  'expire?': type('number').describe('how long to remain authorized, in minutes'),
  'external_portal_url?': type('string').describe(
    'external portal URL (e.g. https://host/url) where we can append our query parameters to',
  ),
  'facebook_client_id?': type('string | null').describe(
    'facebook OAuth2 app id. This is optional. If not provided, it will use a default one.',
  ),
  'facebook_client_secret?': type('string | null').describe(
    'facebook OAuth2 app secret. If facebook_client_id was provided, provide a correspoinding value. Else leave blank.',
  ),
  'facebook_email_domains?': type('string[]').describe(
    'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
  ),
  'facebook_enabled?': type('boolean').describe('whether facebook is enabled as a login method'),
  'forward?': type('boolean').describe(
    'whether to forward the user to another URL after authorized',
  ),
  'forward_url?': type('string | null').describe('the URL to forward the user to'),
  'google_client_id?': type('string | null').describe(
    'Google OAuth2 app id. This is optional. If not provided, it will use a default one.',
  ),
  'google_client_secret?': type('string | null').describe(
    'Google OAuth2 app secret. If google_client_id was provided, provide a correspoinding value. Else leave blank.',
  ),
  'google_email_domains?': type('string[]').describe(
    'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
  ),
  'google_enabled?': type('boolean').describe('whether google is enabled as login method'),
  'gupshup_password?': type('string').describe('when `sms_provider`==`gupshup`'),
  'gupshup_userid?': type('string').describe('when `sms_provider`==`gupshup`'),
  'microsoft_client_id?': type('string | null').describe(
    'microsoft 365 OAuth2 client id. This is optional. If not provided, it will use a default one.',
  ),
  'microsoft_client_secret?': type('string | null').describe(
    'microsoft 365 OAuth2 client secret. If microsoft_client_id was provided, provide a correspoinding value. Else leave blank.',
  ),
  'microsoft_email_domains?': type('string[]').describe(
    'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
  ),
  'microsoft_enabled?': type('boolean').describe(
    'whether microsoft 365 is enabled as a login method',
  ),
  'passphrase_enabled?': type('boolean').describe('whether password is enabled'),
  'password?': type('string | null').describe('passphrase'),
  'portal_allowed_hostnames?': type('string').describe(
    'list of hostnames without http(s):// (matched by substring)',
  ),
  'portal_allowed_subnets?': type('string').describe('list of CIDRs'),
  'portal_api_secret?': type('string').describe(
    'api secret (auto-generated) that can be used to sign guest authorization requests',
  ),
  'portal_denied_hostnames?': type('string').describe(
    'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
  ),
  'portal_image?': type('string').describe('Url of portal background image'),
  'portal_sso_url?': type('string').describe('for SAML, this is used as the ACS URL'),
  'predefined_sponsors_enabled?': type('boolean').describe(
    'whether to show list of sponsor emails mentioned in `sponsors` object as a dropdown. If both `sponsor_notify_all` and `predefined_sponsors_enabled` are false, behaviour is acc to `sponsor_email_domains\\',
  ),
  'privacy?': 'boolean',
  'puzzel_password?': type('string').describe('when `sms_provider`==`puzzel`'),
  'puzzel_service_id?': type('string').describe('when `sms_provider`==`puzzel`'),
  'puzzel_username?': type('string').describe('when `sms_provider`==`puzzel`'),
  'smsMessageFormat?': 'string',
  'sms_enabled?': type('boolean').describe('whether sms is enabled as a login method'),
  'sms_provider?':
    "'manual' | 'twilio' | 'broadnet' | 'clickatell' | 'puzzel' | 'gupshup' | 'telstra'",
  'sponsor_auto_approve?': type('boolean').describe('if `sponsor_auto_approve`==`false'),
  'sponsor_email_domains?': type('string[]').describe(
    'list of domain allowed for sponsor email. Required if `sponsor_enabled` is `true` and `sponsors` is empty.',
  ),
  'sponsor_enabled?': type('boolean').describe('whether sponsor is enabled'),
  'sponsor_link_validity_duration?': type('string').describe(
    'how long to remain valid sponsored guest request approve/deny link received in email, in minutes.',
  ),
  'sponsor_notify_all?': type('boolean').describe(
    'whether to notify all sponsors that are mentioned in `sponsors` object. Both `sponsor_notify_all` and `predefined_sponsors_enabled` should be true in order to notify sponsors. If true, email sent to 10 sponsors in no particular order.',
  ),
  'sponsors?': type({ '[string]': 'string' }).describe(
    'object of allowed sponsors email with name. Required if `sponsor_enabled` is `true` and `sponsor_email_domains` is empty.',
  ),
  'sso_default_role?': type('string').describe(
    'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
  ),
  'sso_forced_role?': 'string',
  'sso_idp_cert?': type('string').describe('IDP Cert (used to verify the signed response)'),
  'sso_idp_sign_algo?': type('string').describe('signing algorithm for SAML Assertion'),
  'sso_idp_sso_url?': type('string').describe('IDP Single-Sign-On URL'),
  'sso_issuer?': type('string').describe('IDP issuer URL'),
  'sso_nameid_format?': "'email' | 'unspecified'",
  'telstra_client_id?': type('string').describe(
    'when `sms_provider`==`telstra`, Client ID provided by Telstra',
  ),
  'telstra_client_secret?': type('string').describe(
    'when `sms_provider`==`telstra`, Client secret provided by Telstra',
  ),
  'thumbnail?': type('string').describe('Url of portal background image thumbnail'),
  'twilio_auth_token?': type('string | null').describe(
    'when `sms_provider`==`twilio`, Auth token account with twilio account',
  ),
  'twilio_phone_number?': type('string | null').describe(
    'when `sms_provider`==`twilio`, Twilio phone number associated with the account. See example for accepted format.',
  ),
  'twilio_sid?': type('string | null').describe(
    'when `sms_provider`==`twilio`, Account SID provided by Twilio',
  ),
})
  .describe('portal wlan settings')
  .configure({ ref: 'wlan_portal' })

export type WlanPortal = typeof WlanPortalSchema.infer

export const WlanDataratesSchema = type({
  'ht?': type('string | null').describe(
    'MCS bitmasks for 4 streams (16-bit for each stream, MCS0 is least significant bit), e.g. 00ff 00f0 001f limits HT rates to MCS 0-7 for 1 stream, MCS 4-7 for 2 stream (i.e. MCS 12-15), MCS 1-5 for 3 stream (i.e. MCS 16-20)',
  ),
  'legacy?': type('string[]').describe(
    'list of supported rates (IE=1) and extended supported rates (IE=50) for custom template, append ‘b’ at the end to indicate a rate being basic/mandatory. If `template`==`custom` is configured and legacy does not define at least one basic rate, it will use `no-legacy` default values',
  ),
  'min_rssi?': type('number.integer').describe(
    'Minimum RSSI for client to connect, 0 means not enforcing',
  ),
  'template?': type('string | null').describe(
    '* `no-legacy`: no 11b\n* `compatible`: all, like before, default setting that Broadcom/Atheros used\n* `legacy-only`: disable 802.11n and 802.11ac \n* `high-density`: no 11b, no low rates\n* `custom`: user defined',
  ),
  'vht?': type('string').describe(
    'MCS bitmasks for 4 streams (16-bit for each stream, MCS0 is least significant bit), e.g. 03ff 01ff 00ff limits VHT rates to MCS 0-9 for 1 stream, MCS 0-8 for 2 streams, and MCS 0-7 for 3 streams.',
  ),
})
  .describe('data rates wlan settings')
  .configure({ ref: 'wlan_datarates' })

export type WlanDatarates = typeof WlanDataratesSchema.infer

export const WlanSchema = type({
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
  'client_limit_up_enabled?': type('boolean').describe('if uplink limiting per-client is enabled'),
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
      'default_vlan_id?': type('number.integer >= 1 & number.integer <= 4094 | null').describe(
        'vlan_id to use when there’s no match from RADIUS',
      ),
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
  'enable_local_keycaching?': type('boolean').describe('enable AP-AP keycaching via multicast'),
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
  'site_id?': 'string.uuid',
  'sle_excluded?': type('boolean').describe('whether to exclude this WLAN from SLE metrics'),
  ssid: type('string').describe('the name of the SSID'),
  'template_id?': 'string.uuid | null',
  'thumbnail?': type('string.url | null').describe('Url of portal background image thumbnail'),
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
})
  .describe(
    'WLAN\n\n**Note**: portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
  )
  .configure({ ref: 'wlan' })

export type Wlan = typeof WlanSchema.infer

export const SecpolicySchema = type({
  'created_time?': 'number',
  'id?': 'string.uuid',
  'modified_time?': 'number',
  'name?': 'string',
  'org_id?': 'string.uuid',
  'site_id?': 'string.uuid',
  'wlans?': type(type(WlanSchema).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})
  .describe(
    'Security Policy is designed to audit / catch discripancies between “what’s intended to be running” versus “what’s actually running” in a network. Many big organizations have separated Security and IT team (for good reasons). Each site can be assigned a security policy. Whenever an AP is provisioned, the configuration will be checked against the security policy. Any violations will be flagged in Device Config History where you can search for the when and where the violation occurs.',
  )
  .configure({ ref: 'secpolicy' })

export type Secpolicy = typeof SecpolicySchema.infer

export const ServiceSchema = type({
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
  'max_latency?': type('string').describe('when `traffic_type`==`custom`, for uplink selection'),
  'max_loss?': type('number.integer').describe(
    'when `traffic_type`==`custom`, for uplink selection',
  ),
  'modified_time?': 'number.integer',
  'name?': 'string',
  'org_id?': 'string.uuid',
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
})
  .describe('WIP')
  .configure({ ref: 'service' })

export type Service = typeof ServiceSchema.infer

export const ServicePolicySchema = type({
  action: "'allow' | 'deny'",
  'created_time?': 'number',
  'id?': 'string',
  'modified_time?': 'number',
  name: 'string',
  'org_id?': 'string',
  services: 'string[]',
  tenants: 'string[]',
})
  .describe('')
  .configure({ ref: 'service_policy' })

export type ServicePolicy = typeof ServicePolicySchema.infer

export const SiteSchema = type({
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
})
  .describe('Site')
  .configure({ ref: 'site' })

export type Site = typeof SiteSchema.infer

export const SiteAutoUpgradeSchema = type({
  'custom_versions?': type({ '[string]': 'string' }).describe(
    'custom versions for different models. The property key is the model name (e.g. "AP41")',
  ),
  'day_of_week?': "'any' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun' | '' | null",
  'enabled?': type('boolean').describe(
    'whether auto upgrade should happen (Note that Mist may auto-upgrade if the version is not supported)',
  ),
  'time_of_day?': type('string').describe(
    'any / HH:MM (24-hour format), upgrade will happen within up to 1-hour from this time',
  ),
  'version?': type("'beta' | 'stable' | 'custom'").describe('desired version'),
})
  .describe('Auto Upgrade Settings')
  .configure({ ref: 'site_auto_upgrade' })

export type SiteAutoUpgrade = typeof SiteAutoUpgradeSchema.infer

export const SiteEngagementSchema = type({
  dwell_tag_names: type({
    bounce: 'string',
    engaged: 'string',
    passerby: 'string',
    stationed: 'string',
  }),
  'dwell_tags?': type({
    'bounce?': 'string | null',
    'engaged?': 'string | null',
    'passerby?': 'string | null',
    'stationed?': 'string | null',
  }).describe(
    'add tags to visits within the duration (in seconds), available tags (passerby, bounce, engaged, stationed)',
  ),
  'hours?': type({
    'fri?': 'string',
    'mon?': 'string',
    'sta?': 'string',
    'sun?': 'string',
    'thu?': 'string',
    'tue?': 'string',
    'wed?': 'string',
  }).describe(
    'hours of operation filter, the available days (mon, tue, wed, thu, fri, sat, sun). \n\n**Note**: If the dow is not defined then it’s treated as 00:00-23:59.',
  ),
  'max_dwell?': type('number.integer <= 68400').describe(
    'max time, default is 43200(12h), max is 68400 (18h)',
  ),
  'min_dwell?': type('number.integer >= 0').describe('min time'),
})
  .describe(
    '**Note**: if hours does not exist, it’s treated as everyday of the week, 00:00-23:59. Currently we don’t allow multiple ranges for the same day\n\n**Note**: default values for `dwell_tags`: passerby (1,300) bounce (301, 14400) engaged (14401, 28800) stationed (28801, 42000)\n\n**Note**: default values for `dwell_tag_names`: passerby = “Passerby”, bounce = “Visitor”, engaged = “Associates”, stationed = “Assets”',
  )
  .configure({ ref: 'site_engagement' })

export type SiteEngagement = typeof SiteEngagementSchema.infer

export const SiteGatewaySchema = type({
  'admin_sshkeys?': type('string[]').describe('for SSR only, as direct root access is not allowed'),
  'app_probing?': type({
    'apps?': 'string[]',
    'custom_apps?': type(
      type({
        'app_type?': 'string',
        'hostname?': 'string[]',
        'name?': 'string',
        'protocol?': "'http' | 'tcp' | 'udp'",
      }),
    ).array(),
    'enabled?': 'boolean',
  }),
  'app_usage?': type('boolean').describe('consumes uplink bandwidth, requires WA license'),
  'config_revert_timer?': type('number >= 1 & number <= 30').describe(
    'he rollback timer for commit confirmed',
  ),
  'probe_hosts?': 'string[]',
  'root_password?': type('string').describe('for SRX only'),
  'security_log_source_address?': 'string',
  'security_log_source_interface?': 'string',
})
  .describe('Gateway Site settings')
  .configure({ ref: 'site_gateway' })

export type SiteGateway = typeof SiteGatewaySchema.infer

export const SiteMxtunnelSchema = type({
  'ap_subnets?': type('string[]').describe(
    'list of subnets where we allow AP to establish Mist Tunnels from',
  ),
  'clusters?': type(type({ 'name?': 'string', 'tunterm_hosts?': 'string[]' }))
    .array()
    .describe('for AP, how to connect to tunterm or radsecproxy'),
  'created_time?': 'number',
  'for_site?': 'boolean',
  'hello_interval?': type('number.integer >= 1 & number.integer <= 300').describe(
    'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries',
  ),
  'hello_retries?': 'number.integer >= 2 & number.integer <= 30',
  'hosts?': type('string[]').describe(
    'hostnames or IPs where a Mist Tunnel will use as the Peer (i.e. they are reachable from AP)',
  ),
  'id?': 'string.uuid',
  'modified_time?': 'number',
  'mtu?': type('number.integer >= 0 & number.integer <= 1500').describe(
    '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU',
  ),
  'org_id?': 'string.uuid',
  'protocol?': "'udp' | 'ip'",
  'radsec?': type({
    'acct_servers?': type(AcctServerSchema).array(),
    'auth_servers?': type(AuthServerSchema).array(),
    'enabled?': 'boolean',
    'use_mxedge?': 'boolean',
  }),
  'site_id?': 'string.uuid',
  'vlan_ids?': type('number.integer | string')
    .array()
    .describe('list of vlan_ids that will be use'),
})
  .describe('Site MxTunnel')
  .configure({ ref: 'site_mxtunnel' })

export type SiteMxtunnel = typeof SiteMxtunnelSchema.infer

export const SiteOccupancyAnalyticsSchema = type({
  'assets_enabled?': type('boolean').describe(
    'indicate whether named BLE assets should be included in the zone occupancy calculation',
  ),
  'clients_enabled?': type('boolean').describe(
    'indicate whether connected WiFi clients should be included in the zone occupancy calculation',
  ),
  'min_duration?': type('number.integer').describe('minimum duration'),
  'sdkclients_enabled?': type('boolean').describe(
    'indicate whether SDK clients should be included in the zone occupancy calculation',
  ),
  'unconnected_clients_enabled?': type('boolean').describe(
    'indicate whether unconnected WiFi clients should be included in the zone occupancy calculation',
  ),
})
  .describe('Occupancy Analytics settings')
  .configure({ ref: 'site_occupancy_analytics' })

export type SiteOccupancyAnalytics = typeof SiteOccupancyAnalyticsSchema.infer

export const SiteRogueSchema = type({
  'enabled?': type('boolean').describe('whether or not rogue detection is enabled'),
  'honeypot_enabled?': type('boolean').describe('whether or not honeypot detection is enabled'),
  'min_duration?': type('number.integer <= 59').describe(
    'minimum duration for a bssid to be considered rogue',
  ),
  'min_rssi?': type('number.integer >= -85').describe(
    'minimum RSSI for an AP to be considered rogue (ignoring APs that’s far away)',
  ),
  'whitelisted_bssids?': type('string[]').describe(
    'list of BSSIDs to whitelist. Ex: "cc-:8e-:6f-:d4-:bf-:16", "cc-8e-6f-d4-bf-16", "cc-73-*", "cc:82:*"',
  ),
  'whitelisted_ssids?': type('string[]').describe('list of SSIDs to whitelist'),
})
  .describe('Rogue site settings')
  .configure({ ref: 'site_rogue' })

export type SiteRogue = typeof SiteRogueSchema.infer

export const SiteSsrSchema = type({ 'conductor_hosts?': 'string[]', 'disable_stats?': 'boolean' })
  .describe('')
  .configure({ ref: 'site_ssr' })

export type SiteSsr = typeof SiteSsrSchema.infer

export const SiteSwitchSchema = type({
  'ap_affinity_threshold?': type('number.integer').describe(
    'ap_affinity_threshold ap_affinity_threshold can be added as a field under site/setting. By default this value is set to 12. If the field is set in both site/setting and org/setting, the value from site/setting will be used.',
  ),
  'config_revert_timer?': type('number >= 1 & number <= 30').describe(
    'the rollback timer for commit confirmed',
  ),
  'dhcp_option_fqdn?': type('boolean').describe('Enable to provide the FQDN with DHCP option 81'),
  'mxedge_proxy_host?': 'string',
  'mxedge_proxy_port?': 'number.integer',
  'protect_re?': type({
    'allowed_services?': type('string[]').describe("optionally, services we'll allow"),
    'custom?': type(
      type({
        'port_range?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 6553 || ctx.mustBe('at most 6553 characters'))
          .describe('matched dst port, `0` means any'),
        'protocol?': "'tcp' | 'udp' | 'icmp' | 'any'",
        'subnets?': 'string[]',
      }),
    ).array(),
    'enabled?': type('boolean').describe(
      'when enabled, all traffic that is not essential to our operation will be dropped\ne.g. ntp / dns / traffic to mist will be allowed by default',
    ),
    'trusted_hosts?': type('string[]').describe(
      "when `enabled`==`true`, all traffic that is not essential to our operation will be dropped (e.g. if dhcpd is enabled, we'll make sure it works)",
    ),
  }).describe('restrict inbound-traffic to host  (draft)'),
  'root_password?': 'string',
  'use_mxedge_proxy?': type('boolean').describe('to use mxedge as proxy'),
})
  .describe('Switch site settings')
  .configure({ ref: 'site_switch' })

export type SiteSwitch = typeof SiteSwitchSchema.infer

export const SiteWidsSchema = type({
  'repeated_auth_failures?': type({
    'duration?': type('number').describe(
      'window where a trigger will be detected and action to be taken (in seconds)',
    ),
    'threshold?': type('number.integer').describe('count of events to trigger'),
  }),
})
  .describe('WIDS site settings')
  .configure({ ref: 'site_wids' })

export type SiteWids = typeof SiteWidsSchema.infer

export const SiteWifiSchema = type({
  'cisco_enabled?': 'boolean',
  'disable_11k?': type('boolean').describe('whether to disable 11k'),
  'disable_radios_when_power_constrained?': 'boolean',
  'enable_arp_spoof_check?': type('boolean').describe(
    'when proxy_arp is enabled, check for arp spoofing.',
  ),
  'enable_channel_144?': type('boolean').describe(
    'whether to enable channel 144 (some older clients may not support it)',
  ),
  'enable_shared_radio_scanning?': 'boolean',
  'enable_vna?': type('boolean').describe(
    'enable Virtual Network Assistant (using SUB-VNA license)',
  ),
  'enabled?': type('boolean').describe('enable WIFI feature (using SUB-MAN license)'),
  'locate_connected?': type('boolean').describe('whether to locate connected clients'),
  'locate_unconnected?': type('boolean').describe('whether to locate unconnected clients'),
  'mesh_allow_dfs?': type('boolean').describe(
    'whether to allow Mesh to use DFS channels. For DFS channels, Remote Mesh AP would have to do CAC when scanning for new Base AP, which is slow and will distrupt the connection. If roaming is desired, keep it disabled.',
  ),
  'mesh_enable_crm?': type('boolean').describe('used to enable/disable CRM'),
  'mesh_enabled?': type('boolean').describe('whether to enable Mesh feature for the site'),
  'mesh_psk?': type('string').describe(
    'optional passphrase of mesh networking, default is generated randomly',
  ),
  'mesh_ssid?': type('string').describe(
    'optional ssid of mesh networking, default is based on site_id',
  ),
  'proxy_arp?': type("'default' | 'enabled' | 'disabled'").describe('default / enabled / disabled'),
})
  .describe('Wi-Fi site settings')
  .configure({ ref: 'site_wifi' })

export type SiteWifi = typeof SiteWifiSchema.infer

export const SiteZoneOccupancyAlertSchema = type({
  'email_notifiers?': type('string[]').describe(
    'list of email addresses to send email notifications when the alert threshold is reached',
  ),
  'enabled?': type('boolean').describe(
    'indicate whether zone occupancy alert is enabled for the site',
  ),
  'threshold?': type('number.integer >= 0 & number.integer <= 30').describe(
    'sending zone-occupancy-alert webhook message only if a zone stays non-compliant (i.e. actual occupancy > occupancy_limit) for a minimum duration specified in the threshold, in minutes',
  ),
})
  .describe('Zone Occupancy alert site settings')
  .configure({ ref: 'site_zone_occupancy_alert' })

export type SiteZoneOccupancyAlert = typeof SiteZoneOccupancyAlertSchema.infer

export const SiteSettingSchema = type({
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
  'auto_placement?': type({ 'orientation?': 'number', 'x?': 'number', 'y?': 'number' }).describe(
    "if we're able to determine its x/y/orientation, this will be populated",
  ),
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
  'mxedge?': type({ 'mist_das?': MxedgeDasSchema, 'radsec?': MxclusterRadsecSchema }).describe(
    'site mist edges form a cluster of radsecproxy servers',
  ),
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
  'site_id?': 'string.uuid',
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
})
  .describe('Site Settings')
  .configure({ ref: 'site_setting' })

export type SiteSetting = typeof SiteSettingSchema.infer

export const SitegroupSchema = type({
  'created_time?': 'number',
  'id?': 'string.uuid',
  'modified_time?': 'number',
  name: 'string',
  'org_id?': 'string.uuid',
  'site_ids?': 'string.uuid[]',
})
  .describe('Sites Group')
  .configure({ ref: 'sitegroup' })

export type Sitegroup = typeof SitegroupSchema.infer

export const SitetemplateSchema = type({
  'auto_upgrade?': type({
    'day_of_week?': 'string',
    'enabled?': 'boolean',
    'time_of_day?': 'string',
    'version?': 'string',
  }),
  'name?': 'string',
  'vars?': type({ 'SSID_STR?': 'string', 'VLAN_ID?': 'string' }),
}).configure({ ref: 'sitetemplate' })

export type Sitetemplate = typeof SitetemplateSchema.infer

export const SleClassifierSummarySchema = type({
  classifier: type({
    impact: type({ num_aps: 'number', num_users: 'number' }),
    interval: 'number',
    name: type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
    samples: type({ degraded: 'number[]', duration: 'number[]', total: 'number[]' }),
    x_label: type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
    y_label: type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  }),
  end: 'number',
  failures: type(type({})).array(),
  impact: type({
    num_aps: 'number',
    num_users: 'number',
    total_aps: 'number',
    total_users: 'number',
  }),
  metric: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  start: 'number',
})
  .describe('')
  .configure({ ref: 'sle_classifier_summary' })

export type SleClassifierSummary = typeof SleClassifierSummarySchema.infer

export const SleHistogramSchema = type({
  data: type(type(type({ 'range?': type('number | null').array(), value: 'number' })).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  end: 'number',
  metric: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  start: 'number',
  x_label: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  y_label: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('')
  .configure({ ref: 'sle_histogram' })

export type SleHistogram = typeof SleHistogramSchema.infer

export const SleImpactSummarySchema = type({
  ap: type(
    type(
      type({
        ap_mac: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        degraded: 'number',
        duration: 'number',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        total: 'number',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  band: type(
    type(
      type({
        band: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        degraded: 'number',
        duration: 'number',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        total: 'number',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  classifier: 'string',
  device_os: type(
    type(
      type({
        degraded: 'number',
        device_os: 'string',
        duration: 'number',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        total: 'number',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  device_type: type(
    type(
      type({
        degraded: 'number',
        device_type: 'string',
        duration: 'number',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        total: 'number',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  end: 'number',
  failure: 'string',
  metric: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  start: 'number',
  wlan: type(
    type(
      type({
        degraded: 'number',
        duration: 'number',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        total: 'number',
        wlan_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})
  .describe('')
  .configure({ ref: 'sle_impact_summary' })

export type SleImpactSummary = typeof SleImpactSummarySchema.infer

export const SleImpactedApplicationsSchema = type({
  'apps?': type(
    type({
      'app?': 'string',
      'degraded?': 'number.integer',
      'duration?': 'number.integer',
      'name?': 'string',
      'threshold?': 'number.integer',
      'total?': 'number.integer',
    }),
  ).array(),
  'classifier?': 'string',
  'end?': 'number.integer',
  'failure?': 'string',
  'limit?': 'string',
  'metric?': 'string',
  'page?': 'number.integer',
  'start?': 'number.integer',
  'total_count?': 'number.integer',
}).configure({ ref: 'sle_impacted_applications' })

export type SleImpactedApplications = typeof SleImpactedApplicationsSchema.infer

export const SleImpactedApsSchema = type({
  aps: type(
    type(
      type({
        ap_mac: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        degraded: 'number',
        duration: 'number',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        total: 'number',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  classifier: 'string',
  end: 'number',
  failure: 'string',
  limit: 'number',
  metric: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  page: 'number',
  start: 'number',
  total_count: 'number',
})
  .describe('')
  .configure({ ref: 'sle_impacted_aps' })

export type SleImpactedAps = typeof SleImpactedApsSchema.infer

export const SleImpactedChassisSchema = type({
  'chassis?': type(
    type({
      'chassis?': 'string',
      'degraded?': 'number',
      'duration?': 'number',
      'role?': 'string',
      'switch_mac?': 'string',
      'switch_name?': 'string',
      'total?': 'number',
    }),
  ).array(),
  'classifier?': 'string',
  'end?': 'number.integer',
  'failure?': 'string',
  'limit?': 'number.integer',
  'metric?': 'string',
  'page?': 'number.integer',
  'start?': 'number.integer',
  'total_count?': 'number.integer',
}).configure({ ref: 'sle_impacted_chassis' })

export type SleImpactedChassis = typeof SleImpactedChassisSchema.infer

export const SleImpactedClientsSchema = type({
  'classifier?': 'string',
  'clients?': type(
    type({
      'degraded?': 'number.integer',
      'duration?': 'number.integer',
      'mac?': 'string',
      'name?': 'string',
      'switches?': type(
        type({ 'interfaces?': 'string[]', 'switch_mac?': 'string', 'switch_name?': 'string' }),
      ).array(),
      'total?': 'number.integer',
    }),
  ).array(),
  'end?': 'number.integer',
  'failure?': 'string',
  'limit?': 'number.integer',
  'metric?': 'string',
  'page?': 'number.integer',
  'start?': 'number.integer',
  'total_count?': 'number.integer',
}).configure({ ref: 'sle_impacted_clients' })

export type SleImpactedClients = typeof SleImpactedClientsSchema.infer

export const SleImpactedGatewaysSchema = type({
  'classifier?': 'string',
  'end?': 'number.integer',
  'failure?': 'string',
  'gateways?': type(
    type({
      'degraded?': 'number',
      'duration?': 'number.integer',
      'gateway_mac?': 'string',
      'gateway_model?': 'string',
      'gateway_version?': 'string',
      'name?': 'string',
      'total?': 'number.integer',
    }),
  ).array(),
  'limit?': 'number.integer',
  'metric?': 'string',
  'page?': 'number.integer',
  'start?': 'number.integer',
  'total_count?': 'number.integer',
}).configure({ ref: 'sle_impacted_gateways' })

export type SleImpactedGateways = typeof SleImpactedGatewaysSchema.infer

export const SleImpactedInterfacesSchema = type({
  'classifier?': 'string',
  'end?': 'number.integer',
  'failure?': 'string',
  'interfaces?': type(
    type({
      'degraded?': 'number',
      'duration?': 'number',
      'interface_name?': 'string',
      'switch_mac?': 'string',
      'switch_name?': 'string',
      'total?': 'number',
    }),
  ).array(),
  'limit?': 'number.integer',
  'metric?': 'string',
  'page?': 'number.integer',
  'start?': 'number.integer',
  'total_count?': 'number.integer',
}).configure({ ref: 'sle_impacted_interfaces' })

export type SleImpactedInterfaces = typeof SleImpactedInterfacesSchema.infer

export const SleImpactedSwitchesSchema = type({
  'classifier?': 'string',
  'end?': 'number.integer',
  'failure?': 'string',
  'limit?': 'number.integer',
  'metric?': 'string',
  'page?': 'number.integer',
  'start?': 'number.integer',
  'switches?': type(
    type({
      'degraded?': 'number',
      'duration?': 'number',
      'interface?': 'string[]',
      'name?': 'string',
      'switch_mac?': 'string',
      'switch_model?': 'string',
      'switch_version?': 'string',
      'total?': 'number',
    }),
  ).array(),
  'total_count?': 'number.integer',
}).configure({ ref: 'sle_impacted_switches' })

export type SleImpactedSwitches = typeof SleImpactedSwitchesSchema.infer

export const SleImpactedUsersSchema = type({
  classifier: 'string',
  end: 'number',
  failure: 'string',
  limit: 'number',
  metric: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  page: 'number',
  start: 'number',
  total_count: 'number',
  users: type(
    type(
      type({
        ap_mac: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        ap_name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        degraded: 'number',
        device_os: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        device_type: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        duration: 'number',
        mac: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        ssid: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        total: 'number',
        wlan_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})
  .describe('')
  .configure({ ref: 'sle_impacted_users' })

export type SleImpactedUsers = typeof SleImpactedUsersSchema.infer

export const SleSummarySchema = type({
  classifiers: type(
    type(
      type({
        'impact?': type({
          num_aps: 'number',
          num_users: 'number',
          total_aps: 'number',
          total_users: 'number',
        }),
        interval: 'number',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'samples?': type({ degraded: 'number[]', duration: 'number[]', total: 'number[]' }),
        x_label: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        y_label: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  end: 'number',
  events: type(type({})).array(),
  impact: type({
    num_aps: 'number',
    num_users: 'number',
    total_aps: 'number',
    total_users: 'number',
  }),
  sle: type({
    interval: 'number',
    name: type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
    samples: type({ degraded: 'number[]', total: 'number[]', value: 'number[]' }),
    x_label: type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
    y_label: type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  }),
  start: 'number',
})
  .describe('')
  .configure({ ref: 'sle_summary' })

export type SleSummary = typeof SleSummarySchema.infer

export const SleThresholdSchema = type({
  'default?': 'number',
  'direction?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'maximum?': 'number',
  'metric?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'minimum?': 'number',
  'threshold?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'units?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('')
  .configure({ ref: 'sle_threshold' })

export type SleThreshold = typeof SleThresholdSchema.infer

export const SsoSchema = type({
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
  'oauth_cc_client_id?': type('string').describe('if `oauth_type`==`okta`, Client Credentials'),
  'oauth_cc_client_secret?': type('string').describe(
    'if `oauth_type`==`okta`, oauth_cc_client_secret is RSA private key, of the form "-----BEGIN RSA PRIVATE KEY--...."',
  ),
  'oauth_discovery_url?': type('string').describe('if `idp_type`==`oauth`'),
  'oauth_ropc_client_id?': type('string').describe('ropc = Resource Owner Password Credentials'),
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
})
  .describe('SSO')
  .configure({ ref: 'sso' })

export type Sso = typeof SsoSchema.infer

export const SsoroleSchema = type({
  'created_time?': 'number',
  'for_site?': 'boolean',
  'id?': 'string.uuid',
  'modified_time?': 'number',
  'msp_id?': 'string.uuid',
  name: 'string',
  'org_id?': 'string.uuid',
  privileges: type(type(PrivilegesSchema).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'site_id?': 'string.uuid',
})
  .describe('SSO Role response')
  .configure({ ref: 'ssorole' })

export type Ssorole = typeof SsoroleSchema.infer

export const SsrUpgradeResponseSchema = type({
  channel: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  counts: type({
    failed: 'number.integer',
    queued: 'number.integer',
    success: 'number.integer',
    upgrading: 'number.integer',
  }),
  device_type: 'string',
  id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  status: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  strategy: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  versions: type({}),
})
  .describe('')
  .configure({ ref: 'ssr_upgrade_response' })

export type SsrUpgradeResponse = typeof SsrUpgradeResponseSchema.infer

export const StatsAssetSchema = type({
  'battery_voltage?': type('number').describe('battery voltage, in mV'),
  'eddystone_uid_instance?': 'string',
  'eddystone_uid_namespace?': 'string',
  'eddystone_url_url?': 'string',
  'ibeacon_major?': 'number.integer',
  'ibeacon_minor?': 'number.integer',
  'ibeacon_uuid?': 'string.uuid',
  'last_seen?': type('number').describe('last seen timestamp'),
  mac: type('string').describe('bluetooth MAC'),
  'map_id?': type('string.uuid').describe('map where the device belongs to'),
  'name?': type('string').describe('name / label of the device'),
  'rssizones?': type(type({ 'id?': 'string.uuid', 'since?': 'number' }))
    .array()
    .describe('only send this for individual asset stat'),
  'x?': type('number').describe('x in pixel'),
  'y?': type('number').describe('y in pixel'),
  'zones?': type(type({ 'id?': 'string.uuid', 'since?': 'number' }))
    .array()
    .describe('only send this for individual asset stat'),
})
  .describe('Asset statistics')
  .configure({ ref: 'stats_asset' })

export type StatsAsset = typeof StatsAssetSchema.infer

export const StatsBeaconSchema = type(
  type(
    type({
      'battery_voltage?': type('number').describe('battery voltage, in mV'),
      'eddystone_instance?': 'string',
      'eddystone_namespace?': 'string',
      last_seen: 'number',
      mac: 'string',
      map_id: 'string.uuid',
      name: 'string',
      power: 'number.integer',
      type: 'string',
      x: 'number',
      y: 'number',
    }),
  ).array(),
)
  .and(type('unknown[] >= 1'))
  .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
  .describe('Beacon statistics')
  .configure({ ref: 'stats_beacon' })

export type StatsBeacon = typeof StatsBeaconSchema.infer

export const StatsBgpSchema = type({
  'for_overlay?': type('boolean').describe('if this is created for overlay'),
  'local_as?': type('number.integer').describe('AS'),
  'mac?': type('string').describe('router mac address'),
  'neighbor?': 'string',
  'neighbor_as?': 'number.integer',
  'neighbor_mac?': type('string').describe("if it's another device in the same org"),
  'org_id?': type('string').describe('router org ID'),
  'rx_pkts?': 'number.integer',
  'rx_routes?': type('number.integer').describe('number of received routes'),
  'site_id?': type('string').describe('router site ID'),
  'state?': "'idle' | 'connect' | 'active' | 'open_sent' | 'open_config' | 'established'",
  'timestamp?': 'number',
  'tx_pkts?': 'number.integer',
  'tx_routes?': 'number.integer',
  'up?': 'boolean',
  'uptime?': 'number.integer',
  'vrf_name?': 'string',
}).configure({ ref: 'stats_bgp' })

export type StatsBgp = typeof StatsBgpSchema.infer

export const StatsCallSchema = type({
  'app?': 'string',
  'audio_quality?': 'number.integer',
  'end_time?': 'number.integer',
  'mac?': 'string',
  'meeting_id?': 'string',
  'org_id?': 'string',
  'rating?': 'number.integer',
  'screen_share_quality?': 'number.integer',
  'site_id?': 'string',
  'start_time?': 'number.integer',
  'video_quality?': 'number.integer',
}).configure({ ref: 'stats_call' })

export type StatsCall = typeof StatsCallSchema.infer

export const StatsClientSchema = type({
  _ttl: type('number').describe('TTL of the validity of the stat'),
  'accuracy?': type('number.integer').describe('estimated clinet location accuracy, in meter'),
  'airespace_ifname?': 'string',
  'airwatch?': type({ authorized: 'boolean' }).describe('information if airwatch enabled'),
  ap_id: type('string.uuid').describe('AP ID the client is connected to'),
  ap_mac: type('string').describe('AP the client is connected to'),
  band: "'24' | '5'",
  channel: type('number.integer').describe('current channel'),
  dual_band: type('boolean').describe(
    'whether the client is dual-band capable (determined by whether we’ve seen probe requests from both bands)',
  ),
  family: type('string').describe(
    'device family, through fingerprinting. iPod / Nexus Galaxy / Windows Mobile or CE …',
  ),
  'guest?': type({
    authorized: type('boolean').describe('whether this guest is authorized'),
    authorized_expiring_time: type('number').describe('when the guest authorization will expire'),
    authorized_time: type('number').describe('when the guest is authorized'),
    company: 'string',
    email: 'string',
    field1: 'string',
    name: 'string',
  }).describe('information about this portal'),
  hostname: type('string').describe('hostname that we learned from sniffing DHCP'),
  idle_time: type('number').describe(
    'how long, in seconds, has the client been idle (since the last RX packet)',
  ),
  ip: 'string.ip.v4',
  'ip6?': 'string.ip.v6',
  is_guest: type('boolean').describe('whether this is a guest'),
  key_mgmt: type('string').describe('e.g. WPA2-PSK/CCMP'),
  last_seen: type('number').describe('last seen timestamp'),
  mac: type('string').describe('client mac'),
  manufacture: type('string').describe('device manufacture, through fingerprinting or OUI'),
  'map_id?': type('string.uuid').describe('estimated client location - map_id'),
  model: type('string').describe('device model, may be available if we can identify them'),
  'num_locating_aps?': type('number.integer').describe('number of APs used to locate this client'),
  os: type('string').describe('device os, through fingerprinting'),
  power_saving: type('boolean').describe('if it’s currently in power-save mode'),
  proto: "'a' | 'b' | 'g' | 'n' | 'ac' | 'ax'",
  'psk_id?': type('string.uuid').describe('PSK id (if multi-psk is used)'),
  rssi: type('number').describe('signal strength'),
  rx_bps: type('number').describe(
    'rate of receiving traffic from the clients, bits/seconds, last known',
  ),
  rx_bytes: type('number').describe('amount of traffic received from client since client connects'),
  rx_packets: type('number').describe(
    'amount of traffic received from client since client connects',
  ),
  rx_rate: type('number').describe('RX Rate, Mbps'),
  rx_retries: type('number').describe('amount of rx retries'),
  snr: type('number').describe('signal over noise'),
  ssid: type('string').describe('SSID the client is connected to'),
  tx_bps: type('number').describe(
    'rate of transmitting traffic to the clients, bits/seconds, last known',
  ),
  tx_bytes: type('number').describe('amount of traffic sent to client since client connects'),
  tx_packets: type('number').describe('amount of traffic sent to client since client connects'),
  tx_rate: type('number').describe('TX Rate, Mbps'),
  tx_retries: type('number').describe('amount of tx retries'),
  'type?': type('string').describe(
    'client’s type, regular / vip / resource / blocked (if client object is created)',
  ),
  uptime: type('number').describe('how long, in seconds, has the client been connected'),
  username: type('string').describe(
    'username that we learned from 802.1X exchange or Per-user PSK or User Portal',
  ),
  'vlan_id?': type('number.integer').describe('vlan id, could be empty (from older AP)'),
  wlan_id: type('string.uuid').describe('WLAN ID the client is connected to'),
  'x?': type('number').describe('estimated client location in pixels'),
  'x_m?': type('number').describe('estimated client location in meter'),
  'y?': type('number').describe('estimated client location in pixels'),
  'y_m?': type('number').describe('estimated client location in meter'),
})
  .describe('Client statistics')
  .configure({ ref: 'stats_client' })

export type StatsClient = typeof StatsClientSchema.infer

export const StatsClientDetailSchema = type(
  type(
    type({
      _ttl: type('number').describe('TTL of the validity of the stat'),
      'accuracy?': type('number.integer').describe('estimated client location accuracy, in meter'),
      'airespace_ifname?': 'string',
      'airwatch?': type({ authorized: 'boolean' }).describe('information if airwatch enabled'),
      ap_id: type('string.uuid').describe('AP ID the client is connected to'),
      ap_mac: type('string').describe('AP the client is connected to'),
      band: "'24' | '5'",
      channel: type('number.integer').describe('current channel'),
      dual_band: type('boolean').describe(
        'whether the client is dual-band capable (determined by whether we’ve seen probe requests from both bands)',
      ),
      family: type('string').describe(
        'device family, through fingerprinting. iPod / Nexus Galaxy / Windows Mobile or CE …',
      ),
      'guest?': type({
        authorized: type('boolean').describe('whether this guest is authorized'),
        authorized_expiring_time: type('number').describe(
          'when the guest authorization will expire',
        ),
        authorized_time: type('number').describe('when the guest is authorized'),
        company: 'string',
        email: 'string',
        field1: 'string',
        name: 'string',
      }).describe('information about this portal'),
      hostname: type('string').describe('hostname that we learned from sniffing DHCP'),
      idle_time: type('number').describe(
        'how long, in seconds, has the client been idle (since the last RX packet)',
      ),
      ip: 'string',
      is_guest: type('boolean').describe('whether this is a guest'),
      key_mgmt: type('string').describe('e.g. WPA2-PSK/CCMP'),
      last_seen: type('number').describe('last seen timestamp'),
      mac: type('string').describe('client mac'),
      manufacture: type('string').describe('device manufacture, through fingerprinting or OUI'),
      'map_id?': type('string.uuid').describe('estimated client location - map_id'),
      model: type('string').describe('device model, may be available if we can identify them'),
      'num_locating_aps?': type('number.integer').describe(
        'number of APs used to locate this client',
      ),
      os: type('string').describe('device os, through fingerprinting'),
      power_saving: type('boolean').describe('if it’s currently in power-save mode'),
      proto: "'a' | 'b' | 'g' | 'n' | 'ac' | 'ax'",
      'psk_id?': type('string.uuid').describe('PSK id (if multi-psk is used)'),
      rssi: type('number').describe('signal strength'),
      'rssizones?': type(type({ 'id?': 'string.uuid', 'since?': 'number.integer' }))
        .array()
        .describe('list of rssizone_id’s where client is in and since when (if known)'),
      rx_bps: type('number').describe(
        'rate of receiving traffic from the clients, bits/seconds, last known',
      ),
      rx_bytes: type('number').describe(
        'amount of traffic received from client since client connects',
      ),
      rx_packets: type('number').describe(
        'amount of traffic received from client since client connects',
      ),
      rx_rate: type('number').describe('RX Rate, Mbps'),
      rx_retries: type('number').describe('amount of rx retries'),
      snr: type('number').describe('signal over noise'),
      ssid: type('string').describe('SSID the client is connected to'),
      tx_bps: type('number').describe(
        'rate of transmitting traffic to the clients, bits/seconds, last known',
      ),
      tx_bytes: type('number').describe('amount of traffic sent to client since client connects'),
      tx_packets: type('number').describe('amount of traffic sent to client since client connects'),
      tx_rate: type('number').describe('TX Rate, Mbps'),
      tx_retries: type('number').describe('amount of tx retries'),
      'type?': type('string').describe(
        'client’s type, regular / vip / resource / blocked (if client object is created)',
      ),
      uptime: type('number').describe('how long, in seconds, has the client been connected'),
      username: type('string').describe(
        'username that we learned from 802.1X exchange or Per-user PSK or User Portal',
      ),
      'vbeacons?': type(type({ 'id?': 'string.uuid', 'since?': 'number.integer' }))
        .array()
        .describe('list of beacon_id’s where the client is in and since when (if known)'),
      'vlan_id?': type('number.integer').describe('vlan id, could be empty (from older AP)'),
      wlan_id: type('string.uuid').describe('WLAN ID the client is connected to'),
      'wxrule_id?': type('string.uuid').describe(
        'current WxlanRule using for a Client or an authorized Guest (portal user). null if default rule is matched.',
      ),
      'wxrule_usage?': type(type({ 'tag_id?': 'string.uuid', 'usage?': 'number.integer' }))
        .array()
        .describe('current WxlanRule usage per tag_id'),
      'x?': type('number').describe('estimated clinet location in pixels'),
      'x_m?': type('number').describe('estimated client location in meter'),
      'y?': type('number').describe('estimated clinet location in pixels'),
      'y_m?': type('number').describe('estimated client location in meter'),
      'zones?': type(type({ 'id?': 'string.uuid', 'since?': 'number.integer' }))
        .array()
        .describe('list of zone_id’s where client is in and since when (if known)'),
    }),
  ).array(),
)
  .and(type('unknown[] >= 1'))
  .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
  .describe('Client statistics')
  .configure({ ref: 'stats_client_detail' })

export type StatsClientDetail = typeof StatsClientDetailSchema.infer

export const StatsClientWiredSchema = type({
  '_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '_ttl?': type('number').describe('TTL of the validity of the stat'),
  'auth_state?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('client authorization status'),
  'device_id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Device ID the client is connected to'),
  'eth_port?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('port on AP where the wired client is connected'),
  'last_seen?': type('number').describe('time when last Tx/Rx observed'),
  mac: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('client mac'),
  'rx_bytes?': type('number').describe('amount of traffic sent to client since client connects'),
  'rx_pkts?': type('number').describe('amount of traffic sent to client since client connects'),
  'site_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'tx_bytes?': type('number').describe(
    '\tamount of traffic received from client since client connects',
  ),
  'tx_pkts?': type('number').describe(
    'amount of traffic received from client since client connects',
  ),
  'uptime?': type('number').describe('how long, in seconds, has the client been connected'),
  'vlan_id?': type('number').describe('vlan id, could be empty'),
})
  .describe('')
  .configure({ ref: 'stats_client_wired' })

export type StatsClientWired = typeof StatsClientWiredSchema.infer

export const StatsDeviceApSchema = type({
  'ble_config?': type({
    'beacon_rate?': 'number.integer',
    'beacon_rate_model?': 'string',
    'beam_disabled?': 'number.integer[]',
    'power?': 'number.integer',
    'power_mode?': 'string',
  }),
  'ble_stat?': type({
    'beacon_rate?': 'number.integer',
    'eddystone_uid_enabled?': 'boolean',
    'eddystone_uid_freq_msec?': 'number.integer',
    'eddystone_uid_instance?': 'string',
    'eddystone_uid_namespace?': 'string',
    'eddystone_url_enabled?': 'boolean',
    'eddystone_url_freq_msec?': type('number.integer').describe(
      'Frequency (msec) of data emmit by Eddystone-UID beacon',
    ),
    'eddystone_url_url?': 'string',
    'ibeacon_enabled?': 'boolean',
    'ibeacon_major?': 'number.integer',
    'ibeacon_minor?': 'number.integer',
    'ibeacon_uuid?': 'string.uuid',
    'major?': 'number.integer',
    'minors?': 'number.integer[]',
    'power?': 'number.integer',
    'rx_bytes?': 'number.integer',
    'rx_pkts?': 'number.integer',
    'tx_bytes?': 'number.integer',
    'tx_pkts?': 'number.integer',
    'tx_resets?': type('number.integer').describe('resets due to tx hung'),
    'uuid?': 'string.uuid',
  }),
  'cert_expiry?': 'number',
  'env_stat?': type({
    'accel_x?': 'number',
    'accel_y?': 'number',
    'accel_z?': 'number',
    'ambient_temp?': 'number.integer',
    'attitude?': 'number.integer',
    'cpu_temp?': 'number.integer',
    'humidity?': 'number.integer',
    'magne_x?': 'number',
    'magne_y?': 'number',
    'magne_z?': 'number',
    'pressure?': 'number.integer',
    'vcore_voltage?': 'number',
  }).describe(
    'device environment, including CPU temperature, Ambient temperature, Humidity, Attitude, Pressure, Accelerometers, Magnetometers and vCore Voltage',
  ),
  'ext_ip?': 'string',
  'fwupdate?': type({
    'progress?': 'number.integer',
    'status?': 'string',
    'status_id?': 'number.integer',
    'timestamp?': 'number.integer',
  }),
  'iot_stat?': type({ 'DI2?': type({ 'value?': 'number.integer' }) }),
  'ip?': 'string',
  'ip_config?': type({
    'dns?': 'string[]',
    'dns_suffix?': 'string[]',
    'gateway?': 'string',
    'ip?': 'string',
    'netmask?': 'string',
    'type?': 'string',
  }),
  'ip_stat?': type({
    'dns?': 'string[]',
    'dns_suffix?': 'string[]',
    'gateway?': 'string',
    'gateway6?': 'string',
    'ip?': 'string',
    'ip6?': 'string',
    'ips?': type({ '[string]': type('string').describe('the property key is the VLAN name') }),
    'netmask?': 'string',
    'netmask6?': 'string',
  }),
  'l2tp_stat?': type({
    '[string]': type({
      'sessions?': type(
        type(
          type({
            'local_sid?': type('number.integer').describe(
              'remote sessions id (dynamically unless Tunnel is said to be static)',
            ),
            'remote_id?': type('string').describe('WxlanTunnel Remote ID (user-configured)'),
            'remote_sid?': type('number.integer').describe(
              'remote sessions id (dynamically unless Tunnel is said to be static)',
            ),
            'state?': 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('list of sessions'),
      'state?': type('string').describe(
        'idle / wait-ctrl-reply / wait-ctrl-conn / established / established_with_sessions',
      ),
      'uptime?': type('number.integer').describe('uptime'),
      'wxtunnel_id?': type('string.uuid').describe('WxlanTunnel ID'),
    }).describe('the property key is the L2TP tunnel id'),
  }).describe('l2tp tunnel status (key is the wxtunnel_id)'),
  'last_seen?': type('number').describe('last seen timestamp'),
  'last_trouble?': type({ code: 'string', timestamp: 'number.integer' }),
  'led?': type({ 'brightness?': 'number.integer', 'enabled?': 'boolean' }),
  'lldp_stat?': type({
    'chassis_id?': 'string',
    'lldp_med_supported?': type('boolean').describe('whether it support LLDP-MED'),
    'mgmt_addr?': type('string').describe(
      'switch’s management address (if advertised), can be IPv4, IPv6, or MAC',
    ),
    'port_desc?': type('string').describe('port description, e.g. “2/20”, “Port 2 on Switch0”'),
    'power_allocated?': type('number').describe('in mW, provided/allocated by PSE'),
    'power_draw?': type('number').describe('in mW, total power needed by PD'),
    'power_request_count?': type('number.integer').describe(
      'number of negotiations, if it keeps increasing, we don’t have a stable power',
    ),
    'power_requested?': type('number').describe('in mW, the current power requested by PD'),
    'system_desc?': type('string').describe(
      'description provided by switch, e.g. “HP J9729A 2920-48G-POE+ Switch”',
    ),
    'system_name?': type('string').describe('name of the switch, e.g. “TC2-OWL-Stack-01”'),
  }).describe('LLDP Stat (neighbor information, power negotiations)'),
  'locating?': 'boolean',
  'locked?': type('boolean').describe(
    'whether this AP is considered locked (placement / orientation has been vetted)',
  ),
  mac: type('string').describe('device mac'),
  'map_id?': 'string.uuid',
  'mesh_downlinks?': type({
    '[string]': type({
      'band?': 'string',
      'channel?': 'number.integer',
      'idle_time?': 'number.integer',
      'last_seen?': 'number.integer',
      'proto?': 'string',
      'rssi?': 'number.integer',
      'rx_bps?': 'number.integer',
      'rx_bytes?': 'number.integer',
      'rx_packets?': 'number.integer',
      'rx_rate?': 'number.integer',
      'rx_retries?': 'number.integer',
      'site_id?': 'string.uuid',
      'snr?': 'number.integer',
      'tx_bps?': 'number.integer',
      'tx_bytes?': 'number.integer',
      'tx_packets?': 'number.integer',
      'tx_rate?': 'number.integer',
      'tx_retries?': 'number.integer',
    }).describe('the property key is the mesh downlink id'),
  }),
  'mesh_uplink?': type({
    'band?': 'string',
    'channel?': 'number.integer',
    'idle_time?': 'number.integer',
    'last_seen?': 'number.integer',
    'proto?': 'string',
    'rssi?': 'number.integer',
    'rx_bps?': 'number.integer',
    'rx_bytes?': 'number.integer',
    'rx_packets?': 'number.integer',
    'rx_rate?': 'number.integer',
    'rx_retries?': 'number.integer',
    'snr?': 'number.integer',
    'tx_bps?': 'number.integer',
    'tx_bytes?': 'number.integer',
    'tx_packets?': 'number.integer',
    'tx_rate?': 'number.integer',
    'tx_retries?': 'number.integer',
    'uplink_ap_id?': 'string.uuid',
    'uplink_site_id?': 'string.uuid',
  }),
  model: type('string').describe('device model'),
  'mount?': 'string',
  'name?': 'string',
  'num_clients?': type('number.integer').describe(
    'how many wireless clients are currently connected',
  ),
  'port_stat?': type({
    '[string]': type({
      'full_duplex?': 'boolean',
      'rx_bytes?': 'number',
      'rx_errors?': 'number',
      'rx_pkts?': 'number',
      'speed?': 'number.integer',
      'tx_bytes?': 'number',
      'tx_pkts?': 'number',
      'up?': 'boolean',
    }),
  }),
  'power_budget?': type('number').describe('in mW, surplus if positie or deficit if negative'),
  'power_src?': type('string').describe(
    'DC Input / PoE 802.3at / PoE 802.3af / LLDP / ? (unknown)',
  ),
  'radio_config?': type({
    'band_24?': type({
      'bandwidth?': 'number',
      'channel?': 'number.integer',
      'dynamic_chaining_enabled?': 'boolean',
      'power?': 'number',
      'rx_chain?': 'number.integer',
      'tx_chain?': 'number.integer',
    }),
    'band_5?': type({
      'bandwidth?': 'number',
      'channel?': 'number.integer',
      'dynamic_chaining_enabled?': 'boolean',
      'power?': 'number',
      'rx_chain?': 'number.integer',
      'tx_chain?': 'number.integer',
    }),
    'band_6?': type({
      'bandwidth?': 'number',
      'channel?': 'number.integer',
      'dynamic_chaining_enabled?': 'boolean',
      'power?': 'number',
      'rx_chain?': 'number.integer',
      'tx_chain?': 'number.integer',
    }),
    'scanning_enabled?': 'boolean',
  }),
  'radio_stat?': type({
    'band_24?': type({
      'bandwidth?': type('20 | 40').describe('current channel bandwidth'),
      'channel?': type('number.integer').describe('current channel the radio is running on'),
      'dynamic_chaining_enalbed?': type('boolean').describe('Use dynamic chaining for downlink'),
      'mac?': type('string').describe(
        'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
      ),
      'num_clients?': type('number.integer').describe('number of clients'),
      'power?': type('number.integer').describe('transmit power (in dBm)'),
      'rx_bytes?': 'number',
      'rx_pkts?': 'number',
      'tx_bytes?': 'number',
      'tx_pkts?': 'number',
      'util_all?': type('number.integer').describe('all utilization in percentage'),
      'util_non_wifi?': type('number.integer').describe(
        'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
      ),
      'util_rx_in_bss?': type('number.integer').describe(
        'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
      ),
      'util_rx_other_bss?': type('number.integer').describe(
        'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
      ),
      'util_tx?': type('number.integer').describe('transmission utilization in percentage'),
      'util_unknown_wifi?': type('number.integer').describe(
        'reception of “No Category” utilization in percentage, all 802.11 frames that are corrupted at the receiver',
      ),
    }).describe('radio stat of 2.4G radio'),
    'band_5?': type({
      'bandwidth?': type('20 | 40 | 80').describe('current channel bandwidth'),
      'channel?': type('number.integer').describe('current channel the radio is running on'),
      'dynamic_chaining_enalbed?': type('boolean').describe('Use dynamic chaining for downlink'),
      'mac?': type('string').describe(
        'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
      ),
      'num_clients?': 'number',
      'power?': type('number.integer').describe('transmit power (in dBm)'),
      'rx_bytes?': 'number',
      'rx_pkts?': 'number',
      'tx_bytes?': 'number',
      'tx_pkts?': 'number',
      'util_all?': type('number.integer').describe('all utilization in percentage'),
      'util_non_wifi?': type('number.integer').describe(
        'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
      ),
      'util_rx_in_bss?': type('number.integer').describe(
        'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
      ),
      'util_rx_other_bss?': type('number.integer').describe(
        'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
      ),
      'util_tx?': type('number.integer').describe('transmission utilization in percentage'),
      'util_unknown_wifi?': type('number.integer').describe(
        'reception of “No Category” utilization in percentage, all 802.11 frames that are corrupted at the receiver',
      ),
    }).describe('radio stat of 5G radio'),
    'band_6?': type({
      'bandwidth?': type('20 | 40 | 80 | 160').describe('current channel bandwidth'),
      'channel?': type('number.integer').describe('current channel the radio is running on'),
      'dynamic_chaining_enalbed?': type('boolean').describe('Use dynamic chaining for downlink'),
      'mac?': type('string').describe(
        'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
      ),
      'num_clients?': 'number',
      'power?': type('number.integer').describe('transmit power (in dBm)'),
      'rx_bytes?': 'number',
      'rx_pkts?': 'number',
      'tx_bytes?': 'number',
      'tx_pkts?': 'number',
      'util_all?': type('number.integer').describe('all utilization in percentage'),
      'util_non_wifi?': type('number.integer').describe(
        'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
      ),
      'util_rx_in_bss?': type('number.integer').describe(
        'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
      ),
      'util_rx_other_bss?': type('number.integer').describe(
        'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
      ),
      'util_tx?': type('number.integer').describe('transmission utilization in percentage'),
      'util_unknown_wifi?': type('number.integer').describe(
        'reception of “No Category” utilization in percentage, all 802.11 frames that are corrupted at the receiver',
      ),
    }).describe('radio stat of 6G radio'),
  }).describe('a map of radio stats, key can be band_24 / band_5'),
  'rx_bps?': 'number',
  'rx_bytes?': 'number.integer',
  'rx_pkts?': 'number.integer',
  'serial?': type('string').describe('serial'),
  'status?': "'connected' | 'disconnected' | 'restarting' | 'upgrading'",
  'tx_bps?': 'number',
  'tx_bytes?': 'number',
  'tx_pkts?': 'number',
  'type?': type('string').describe('device type, ap / ble'),
  'uptime?': type('number').describe('how long, in seconds, has the device been up (or rebooted)'),
  'usb_stat?': type({
    'channel?': 'number.integer',
    'connected?': 'boolean',
    'last_activity?': 'number.integer',
    'type?': 'string',
    'up?': 'boolean',
  }),
  'version?': 'string',
  'x?': 'number',
  'y?': 'number',
})
  .describe('AP statistics')
  .configure({ ref: 'stats_device_ap' })

export type StatsDeviceAp = typeof StatsDeviceApSchema.infer

export const StatsDeviceGatewaySchema = type({
  'cluster_stat?': type({ '[string]': type({ 'status?': 'string' }) }),
  'cpu2_stat?': 'string',
  'cpu_stat?': type({
    'idle?': 'number',
    'interrupt?': 'number',
    'load_avg?': type(type({})).array(),
    'system?': 'number',
    'user?': 'number',
  }),
  'hostname?': 'string',
  'ip?': type('string').describe('IP address'),
  'ip_stat?': type({
    'dns?': type(type({})).array(),
    'dns_suffix?': type(type({})).array(),
    'gateway?': 'string',
    'gateway6?': 'string',
    'ip?': 'string',
    'ip6?': 'string',
    'ips?': type({ '{vlan}?': 'string' }),
    'netmask?': 'string',
    'netmask6?': 'string',
  }),
  'last_seen?': type('number').describe('last seen timestamp'),
  mac: type('string').describe('device mac'),
  'memory_stat?': type({ usage: 'number' }),
  'model?': type('string').describe('device model'),
  'module2_stat?': 'string',
  'module_stat?': type(
    type(
      type({
        'fans?': type(
          type(type({ 'airflow?': 'string', 'name?': 'string', 'status?': 'string' })).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'model?': 'string',
        'poe?': type({ 'max_power?': 'number', 'power_draw?': 'number' }),
        'psus?': type(type(type({ 'name?': 'string', 'status?': 'string' })).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'serial?': 'string',
        'temperatures?': type(
          type(type({ 'celsius?': 'number', 'name?': 'string', 'status?': 'string' })).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'vc_links?': type(
          type(
            type({
              'neighbor_module_idx?': 'number.integer',
              'neighbor_port_id?': 'string',
              'port_id?': 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'vc_role?': 'string',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'name?': 'string',
  'serial?': type('string').describe('serial'),
  'spu2_stat?': 'string',
  'spu_stat?': type({
    'cpu?': 'number',
    'memory?': 'number',
    'sessions?': type({
      'current?': 'number',
      'max?': 'number',
      'pending?': 'number',
      'valid?': 'number',
    }),
  }),
  'status?': 'string',
  'type?': 'string',
  'uptime?': 'number',
  'version?': 'string',
})
  .describe('Gateway statistics')
  .configure({ ref: 'stats_device_gateway' })

export type StatsDeviceGateway = typeof StatsDeviceGatewaySchema.infer

export const StatsDeviceOtherSchema = type({
  'last_config?': 'number.integer',
  'last_seen?': 'number.integer',
  'mac?': 'string',
  'uptime?': 'number.integer',
  'vendor?': 'string',
  'vendor_specific?': type({}),
  'version?': 'string',
}).configure({ ref: 'stats_device_other' })

export type StatsDeviceOther = typeof StatsDeviceOtherSchema.infer

export const StatsDeviceSwitchSchema = type({
  'cpu_stat?': type({
    'idle?': type('number.integer').describe('Percentage of CPU time that is idle'),
    'interrupt?': type('number.integer').describe(
      'Percentage of CPU time being used by interrupts',
    ),
    'load_avg?': type(type({})).array().describe('Load averages for the last 1, 5, and 15 minutes'),
    'system?': type('number.integer').describe(
      'Percentage of CPU time being used by system processes',
    ),
    'user?': type('number.integer').describe('Percentage of CPU time being used by user processe'),
  }),
  'hostname?': 'string',
  'if_stat?': type({
    '[string]': type({
      'ips?': 'string[]',
      'port_id?': 'string',
      'rx_bytes?': 'number.integer',
      'rx_pkts?': 'number.integer',
      'tx_bytes?': 'number.integer',
      'tx_pkts?': 'number.integer',
      'up?': 'boolean',
    }),
  }).describe('Property key is the interface name'),
  'ip?': 'string',
  'ip_stat?': type({
    'dns?': type(type({})).array(),
    'dns_suffix?': type(type({})).array(),
    'gateway?': 'string',
    'gateway6?': 'string',
    'ip?': 'string',
    'ip6?': 'string',
    'ips?': type({ 'vlan1?': 'string', 'vlan193?': 'string', 'vlan3157?': 'string' }),
    'netmask?': 'string',
    'netmask6?': 'string',
  }),
  'last_seen?': 'number',
  'last_trouble?': type({
    'code?': type('string').describe(
      'Codes:\n- 102   No DHCP lease received on any interface\n- 103   No default gateway\n- 104   Gateway unreachable\n- 105   No DNS server\n- 106   DNS lookup failed\n- 108   Agent cannot connect to controller\n- 109   Authentication failed\n- 110   Underlying service (i.e. Netconf/SSH/HTTPS) is down\n- 113   DNS failure with Mist cloud\n- 114   Empty DNS response with Mist cloud',
    ),
    'timestamp?': 'number.integer',
  }).describe('last trouble code of switch'),
  'mac?': 'string',
  'memory_stat?': type({ 'usage?': 'number' }).describe(
    'memory usage stat (for virtual chassis, memory usage of master RE)',
  ),
  'model?': 'string',
  'module_stat?': type(
    type(
      type({
        'fans?': type(
          type(type({ 'airflow?': 'string', 'name?': 'string', 'status?': 'string' })).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'model?': 'string',
        'pics?': type({
          'idx?': 'number.integer',
          'port_groups?': type(type({ 'count?': 'number.integer', 'type?': 'string' })).array(),
        }),
        'poe?': type({ 'max_power?': 'number', 'power_draw?': 'number' }),
        'psus?': type(type(type({ 'name?': 'string', 'status?': 'string' })).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'serial?': 'string',
        'temperatures?': type(
          type(type({ 'celsius?': 'number', 'name?': 'string', 'status?': 'string' })).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'vc_links?': type(
          type(
            type({
              'neighbor_module_idx?': 'number.integer',
              'neighbor_port_id?': 'string',
              'port_id?': 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'vc_role?': 'string',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'name?': 'string',
  'serial?': 'string',
  'status?': 'string',
  'type?': 'string',
  'uptime?': 'number',
  'version?': 'string',
})
  .describe('Switch statistics')
  .configure({ ref: 'stats_device_switch' })

export type StatsDeviceSwitch = typeof StatsDeviceSwitchSchema.infer

export const StatsMxedgeSchema = type({
  'cpu_stat?': type({
    'cpus?': type({
      '[string]': type({
        'idle?': 'number.integer',
        'interrupt?': 'number.integer',
        'system?': 'number.integer',
        'usage?': 'number.integer',
        'user?': 'number.integer',
      }),
    }),
    'idle?': type('number.integer').describe(
      'percentage of Idle, Idle/(Idle + Busy) since last sampling',
    ),
    'interrupt?': type('number.integer').describe(
      'percentage of Interrupt, (Irq + SoftIrq)/(Idle + Busy) since last sampling',
    ),
    'system?': type('number.integer').describe(
      'percentage of System, System/(Idle + Busy) since last sampling',
    ),
    'usage?': type('number.integer').describe(
      'percentage of load, Busy/(Idle + Busy) since last sampling',
    ),
    'user?': type('number.integer').describe(
      'percentage of User, User/(Idle + Busy) since last sampling',
    ),
  }).describe('CPU/core stats list'),
  'created_time?': 'number.integer',
  'for_site?': 'boolean',
  'id?': 'string.uuid',
  'ip_stat?': type({
    'ip?': 'string',
    'ips?': type({ '[string]': 'string' }).describe(
      'Property key is the interface name. IPs for each net interface',
    ),
    'macs?': type({
      '[string]': type('string').describe('MAC addresses for each net interface'),
    }).describe('Property key is the interface name. MAC for each net interface'),
  }).describe('OOBM IP stats'),
  'lag_stat?': type({
    '[string]': type({
      'active_ports?': type('string[]').describe(
        'list of ports active on the LAG defined by the LACP',
      ),
    }),
  }).describe('Stat for LAG (Link Aggregation Group). Property key is the LAG name'),
  'last_seen?': 'number.integer',
  'mac?': 'string',
  'memory_stat?': type({
    'active?': type('number.integer').describe(
      'The amount of memory, in kibibytes, that has been used more recently and is usually not reclaimed unless absolutely necessary.',
    ),
    'available?': type('number.integer').describe(
      'An estimate of how much memory is available for starting new applications, without swapping.',
    ),
    'buffers?': type('number.integer').describe(
      'The amount, in kibibytes, of temporary storage for raw disk blocks.',
    ),
    'cached?': type('number.integer').describe(
      'The amount of physical RAM, in kibibytes, used as cache memory.',
    ),
    'free?': type('number.integer').describe(
      'The amount of physical RAM, in kibibytes, left unused by the system',
    ),
    'inactive?': type('number.integer').describe(
      'The amount of memory, in kibibytes, that has been used less recently and is more eligible to be reclaimed for other purposes.',
    ),
    'swap_cached?': type('number.integer').describe(
      'The amount of memory, in kibibytes, that has once been moved into swap, then back into the main memory, but still also remains in the swapfile.',
    ),
    'swap_free?': type('number.integer').describe('The total amount of swap free, in kibibytes.'),
    'swap_total?': type('number.integer').describe(
      'The total amount of swap available, in kibibytes.',
    ),
    'total?': type('number.integer').describe(
      'Total amount of usable RAM, in kibibytes, which is physical RAM minus a number of reserved bits and the kernel binary code',
    ),
    'usage?': 'number.integer',
  }).describe('Memory usage'),
  'model?': 'string',
  'modified_time?': 'number.integer',
  'mxagent_registered?': 'boolean',
  'mxcluster_id?': 'string.uuid',
  'name?': type('string').describe('The name of the tunnel'),
  'num_tunnels?': 'number.integer',
  'org_id?': 'string.uuid',
  'port_stat?': type({
    '[string]': type({
      'full_duplex?': 'boolean',
      'mac?': 'string',
      'rx_bytes?': 'number',
      'rx_errors?': 'number.integer',
      'rx_pkts?': 'number.integer',
      'speed?': 'number.integer',
      'state?': 'string',
      'tx_bytes?': 'number.integer',
      'tx_errors?': 'number.integer',
      'tx_pkts?': 'number.integer',
      'up?': 'boolean',
    }),
  }),
  'sensor_stat?': type({}),
  'service_stat?': type({
    'mxagent?': type({
      'ext_ip?': type('string').describe(
        'external IP from ep-terminator’s point of view. valid only for service having its own cloud connection',
      ),
      'last_seen?': type('number.integer').describe(
        'timestamp when the last stats is seen (cloud unix time, in second). valid only for service having its own stats or whole system (last among last_seen of all services)',
      ),
      'package_state?': type('string').describe('package/service installation state.'),
      'package_version?': type('string').describe('package/service installation state.'),
      'running_state?': type('string').describe('service running state.'),
      'uptime?': type('number.integer').describe('service uptime.'),
    }),
    'tunterm?': type({
      'ext_ip?': type('string').describe(
        'external IP from ep-terminator’s point of view. valid only for service having its own cloud connection',
      ),
      'last_seen?': type('number.integer').describe(
        'timestamp when the last stats is seen (cloud unix time, in second). valid only for service having its own stats or whole system (last among last_seen of all services)',
      ),
      'package_state?': type('string').describe('package/service installation state.'),
      'package_version?': type('string').describe('package/service installation state.'),
      'running_state?': type('string').describe('service running state.'),
      'uptime?': type('number.integer').describe('service uptime.'),
    }),
  }).describe('stat for each services'),
  'services?': type(type({})).array(),
  'site_id?': 'string.uuid',
  'status?': 'string',
  'tunterm_id?': 'string.uuid',
  'tunterm_ip_config?': type({ 'gateway?': 'string', 'ip?': 'string', 'netmask?': 'string' }),
  'tunterm_port_config?': type({
    'downstream_ports?': type(type({})).array(),
    'separate_upstream_downstream?': 'boolean',
    'upstream_ports?': type(type({})).array(),
  }),
  'tunterm_registered?': 'boolean',
  'tunterm_stat?': type({ 'monitoring_failed?': 'boolean' }),
  'uptime?': 'number.integer',
  'virtualization_type?': type('string').describe('Virtualization environment'),
})
  .describe('')
  .configure({ ref: 'stats_mxedge' })

export type StatsMxedge = typeof StatsMxedgeSchema.infer

export const StatsMxtunnelSchema = type({
  'ap?': 'string',
  'for_site?': 'boolean',
  'last_seen?': 'number.integer',
  'mxcluster_id?': 'string.uuid',
  'mxedge_id?': 'string.uuid',
  'mxtunnel_id?': 'string.uuid',
  'org_id?': 'string.uuid',
  'peer_mxedge_id?': type('string.uuid').describe(
    'MxEdge ID of the peer(mist edge to mist edge tunnel)',
  ),
  'remote_ip?': 'string',
  'remote_port?': 'number.integer',
  'rx_control_pkts?': 'number.integer',
  'sessions?': type(
    type(
      type({
        local_sid: type('number.integer').describe(
          'remote sessions id (dynamically unless Tunnel is said to be static)',
        ),
        remote_id: type('string').describe('WxlanTunnel Remote ID'),
        remote_sid: type('number.integer').describe(
          'remote sessions id (dynamically unless Tunnel is said to be static)',
        ),
        state: 'string',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('list of sessions\n'),
  'site_id?': 'string.uuid',
  'state?': type(
    "'idle' | 'wait-ctrl-reply' | 'wait-ctrl-conn' | 'established' | 'established_with_session'",
  ).describe('idle / wait-ctrl-reply / wait-ctrl-conn / established / established_with_sessions'),
  'tx_control_pkts?': 'number.integer',
  'uptime?': 'number.integer',
})
  .describe('MxTunnels statistics ')
  .configure({ ref: 'stats_mxtunnel' })

export type StatsMxtunnel = typeof StatsMxtunnelSchema.infer

export const StatsOrgSchema = type({
  alarmtemplate_id: 'string.uuid',
  allow_mist: 'boolean',
  created_time: 'number',
  id: 'string.uuid',
  modified_time: 'number',
  msp_id: 'string.uuid',
  name: 'string',
  num_devices: 'number.integer',
  num_devices_connected: 'number.integer',
  num_devices_disconnected: 'number.integer',
  num_inventory: 'number.integer',
  num_sites: 'number.integer',
  orggroup_ids: 'string.uuid[]',
  session_expiry: 'number.integer',
  sle: type(
    type(
      type({ path: 'string', 'user_minutes?': type({ ok: 'number', total: 'number' }) }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})
  .describe('Org statistics')
  .configure({ ref: 'stats_org' })

export type StatsOrg = typeof StatsOrgSchema.infer

export const StatsSdkclientSchema = type({
  id: 'string.uuid',
  last_seen: type('number').describe('last seen timestamp'),
  'map_id?': type('string.uuid | null').describe('map_id of the sdk client (if known), or null'),
  'name?': type('string').describe('name of the sdk client (if provided)'),
  network_connection: type({
    mac: 'string',
    rssi: 'number',
    signal_level: 'number',
    type: 'string',
  }).describe(
    'various network connection info for the SDK client (if known, else omitted), with RSSI in dBm, and signal level as',
  ),
  uuid: type('string.uuid').describe('uuid of the sdk client'),
  'x?': type('number').describe('x (in pixels) of user location on the map (if known)'),
  'y?': type('number').describe('y (in pixels) of user location on the map (if known)'),
})
  .describe('SDK Client statistics')
  .configure({ ref: 'stats_sdkclient' })

export type StatsSdkclient = typeof StatsSdkclientSchema.infer

export const StatsSdkclientDetailsSchema = type({
  id: 'string.uuid',
  last_seen: type('number').describe('last seen timestamp'),
  'map_id?': type('string.uuid | null').describe('map_id of the sdk client (if known), or null'),
  'name?': type('string').describe('name of the sdk client (if provided)'),
  'network_connection?': type({
    mac: 'string',
    rssi: 'number',
    signal_level: 'number',
    type: 'string',
  }).describe(
    'various network connection info for the SDK client (if known, else omitted), with RSSI in dBm, and signal level as',
  ),
  uuid: type('string.uuid').describe('uuid of the sdk client'),
  'vbeacons?': type(type(type({ id: 'string.uuid', since: 'number' })).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('list of beacon_id’s of the sdk client is in and since when (if known)'),
  'x?': type('number').describe('x (in pixels) of user location on the map (if known)'),
  'y?': type('number').describe('y (in pixels) of user location on the map (if known)'),
  'zones?': type(type(type({ id: 'string.uuid', since: 'number' })).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('list of zone_id’s of the sdk client is in and since when (if known)'),
})
  .describe('SDK Client Details statistics')
  .configure({ ref: 'stats_sdkclient_details' })

export type StatsSdkclientDetails = typeof StatsSdkclientDetailsSchema.infer

export const StatsSiteSchema = type({
  address: 'string',
  alarmtemplate_id: 'string.uuid',
  country_code: 'string',
  created_time: 'number',
  id: 'string.uuid',
  lat: 'number',
  latlng: type({ lat: 'number', lng: 'number' }),
  lng: 'number',
  modified_time: 'number',
  msp_id: 'string',
  name: 'string',
  networktemplate_id: 'string.uuid',
  num_ap: 'number.integer',
  num_ap_connected: 'number.integer',
  num_clients: 'number.integer',
  num_devices: 'number.integer',
  num_devices_connected: 'number.integer',
  num_gateway: 'number.integer',
  num_gateway_connected: 'number.integer',
  num_switch: 'number.integer',
  num_switch_connected: 'number.integer',
  org_id: 'string.uuid',
  rftemplate_id: 'string.uuid',
  'secpolicy_id?': 'unknown',
  sitegroup_ids: 'string.uuid[]',
  timezone: 'string',
  tzoffset: 'number.integer',
})
  .describe('Site statistics')
  .configure({ ref: 'stats_site' })

export type StatsSite = typeof StatsSiteSchema.infer

export const StatsSwitchPortSchema = type({
  'for_site?': 'boolean',
  mac: 'string',
  neighbor_mac: type('string').describe('chassis identifier of the chassis type listed'),
  'neighbor_port_desc?': type('string').describe(
    'description supplied by the system on the interface E.g. “GigabitEthernet2/0/39”',
  ),
  'neighbor_system_name?': type('string').describe(
    'name supplied by the system on the interface E.g. neighbor system name E.g. “Kumar-Acc-SW.mist.local”',
  ),
  org_id: 'string.uuid',
  'poe_disabled?': type('boolean').describe('is the POE configured not be disabled.'),
  port_id: 'string',
  port_mac: type('string').describe('interface mac address'),
  rx_bytes: type('number.integer').describe('rx bytes'),
  rx_pkts: type('number.integer').describe('rx packets'),
  site_id: 'string.uuid',
  'speed?': type('number.integer').describe('port speed'),
  tx_bytes: type('number.integer').describe('tx bytes'),
  tx_pkts: type('number.integer').describe('tx packets'),
  'up?': type('boolean').describe('indicates if interface is up'),
  'xcvr_part_number?': 'string',
})
  .describe('Switch port statistics')
  .configure({ ref: 'stats_switch_port' })

export type StatsSwitchPort = typeof StatsSwitchPortSchema.infer

export const StatsUnconnectedClientsSchema = type({
  ap_mac: type('string').describe('mac address of the AP that heard the client'),
  last_seen: type('number').describe('last seen timestamp'),
  mac: type('string').describe('mac address of the (unconnected) client'),
  manufacture: type('string').describe('device manufacture, through fingerprinting or OUI'),
  'map_id?': type('string.uuid | null').describe('map_id of the client (if known), or null'),
  rssi: type('number.integer').describe(
    'client RSSI observered by the AP that heard the client (in dBm)',
  ),
  'x?': type('number.integer').describe('x (in pixels) of user location on the map (if known)'),
  y: type('number.integer').describe('y (in pixels) of user location on the map (if known)'),
})
  .describe('Unconnected clients statistics')
  .configure({ ref: 'stats_unconnected_clients' })

export type StatsUnconnectedClients = typeof StatsUnconnectedClientsSchema.infer

export const StatsWantunnelSchema = type({
  'auth_algo?': type('string').describe('authentication algorithm'),
  'encrypt_algo?': type('string').describe('encryption algorithm'),
  'ike_version?': type('string').describe('ike version'),
  'ip?': type('string').describe('ip address'),
  'last_event?': type('string').describe('reason of why the tunnel is down'),
  'mac?': type('string').describe('router mac address'),
  'node?': type('string').describe('node0/node1'),
  'org_id?': 'string',
  'peer_host?': type('string').describe('peer host'),
  'peer_ip?': type('string').describe('peer ip address'),
  'protocol?': "'ipsec' | 'gre'",
  'rx_bytes?': 'number.integer',
  'rx_pkts?': 'number.integer',
  'site_id?': 'string',
  'tunnel_name?': type('string').describe('Mist Tunnel Name'),
  'tx_bytes?': 'number.integer',
  'tx_pkts?': 'number.integer',
  'up?': 'boolean',
  'uptime?': type('number.integer').describe('duration from first (or last) SA was established'),
}).configure({ ref: 'stats_wantunnel' })

export type StatsWantunnel = typeof StatsWantunnelSchema.infer

export const StatsWxruleSchema = type({
  action: 'string',
  client_mac: 'string[]',
  dst_allow_wxtags: 'string[]',
  dst_deny_wxtags: 'string[]',
  dst_wxtags: 'string[]',
  name: 'string',
  order: 'number.integer',
  src_wxtags: 'string[]',
  usage: type({}),
})
  .describe('Wxrule statistics')
  .configure({ ref: 'stats_wxrule' })

export type StatsWxrule = typeof StatsWxruleSchema.infer

export const StatsZoneSchema = type({
  'assets_waits?': type({
    avg: type('number').describe('average wait time in seconds'),
    max: type('number').describe('longest wait time in seconds'),
    min: type('number').describe('shortest wait time in seconds'),
    p95: type('number').describe('95th percentile of all the wait time(s)'),
  }).describe('ble asset wait time right now'),
  'clients_waits?': type({
    avg: type('number').describe('average wait time in seconds'),
    max: type('number').describe('longest wait time in seconds'),
    min: type('number').describe('shortest wait time in seconds'),
    p95: type('number').describe('95th percentile of all the wait time(s)'),
  }).describe('client wait time right now'),
  id: type('string.uuid').describe('id of the zone'),
  map_id: type('string.uuid').describe('map_id of the zone'),
  name: type('string').describe('name of the zone'),
  'num_assets?': type('number.integer').describe('number of assets'),
  'num_clients?': type('number.integer').describe(
    'number of wifi clients (unconnected + connected)',
  ),
  num_sdkclients: type('number.integer').describe('number of sdk clients'),
  'sdkclients_waits?': type({
    avg: type('number').describe('average wait time in seconds'),
    max: type('number').describe('longest wait time in seconds'),
    min: type('number').describe('shortest wait time in seconds'),
    p95: type('number').describe('95th percentile of all the wait time(s)'),
  }).describe('sdkclient wait time right now'),
})
  .describe('Zone statistics')
  .configure({ ref: 'stats_zone' })

export type StatsZone = typeof StatsZoneSchema.infer

export const StatsZoneDetailsSchema = type({
  'assets?': type('string[]').describe(
    'list of ble assets currently in the zone and when they entered',
  ),
  client_waits: type({
    avg: type('number.integer').describe('average wait time in seconds'),
    max: type('number.integer').describe('longest wait time in seconds'),
    min: type('number.integer').describe('shortest wait time in seconds'),
    p95: type('number.integer').describe('95th percentile of all the wait time(s)'),
  }).describe('client wait time right now'),
  'clients?': type('string[]').describe(
    'list of clients currently in the zone and when they entered',
  ),
  id: type('string.uuid').describe('id of the zone'),
  map_id: type('string.uuid').describe('map_id of the zone'),
  name: type('string').describe('name of the zone'),
  num_clients: 'number.integer',
  num_sdkclients: type('number.integer').describe('sdkclient wait time right now'),
  'sdkclients?': type('string[]').describe(
    'list of sdkclients currently in the zone and when they entered',
  ),
})
  .describe('Zone details statistics')
  .configure({ ref: 'stats_zone_details' })

export type StatsZoneDetails = typeof StatsZoneDetailsSchema.infer

export const TemplateSchema = type({
  'applies?': type({
    'org_id?': type('string.uuid').describe(
      'org id, should be the same as the org, this shadows sitegroup_ids and site_ids',
    ),
    'site_ids?': type('string.uuid[]').describe('list of site ids'),
    'sitegroup_ids?': type('string.uuid[]').describe('list of sitegroup ids'),
  }).describe('where this template should be applied to, can be org_id, site_ids, sitegroup_ids'),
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
  'org_id?': 'string.uuid',
})
  .describe('Template')
  .configure({ ref: 'template' })

export type Template = typeof TemplateSchema.infer

export const TicketSchema = type({
  'case_number?': 'string',
  'comments?': type(
    type({
      'attachments?': type(
        type({ 'content_type?': 'string', 'content_url?': 'string', 'size?': 'number.integer' }),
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
})
  .describe('Support Ticket')
  .configure({ ref: 'ticket' })

export type Ticket = typeof TicketSchema.infer

export const VbeaconSchema = type({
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
  'site_id?': 'string.uuid',
  'url?': type('string').describe('URL to show, optional'),
  'uuid?': type('string.uuid').describe('bluetooth tag UUID'),
  'wayfinding_nodename?': type('string').describe(
    'the name to be used in wayfinding_path or wayfinding_grid blob',
  ),
  'x?': type('number').describe('x in pixel'),
  'y?': type('number').describe('y in pixel'),
})
  .describe('vBeacon')
  .configure({ ref: 'vbeacon' })

export type Vbeacon = typeof VbeaconSchema.infer

export const VpnSchema = type({
  'created_time?': 'number.integer',
  'id?': 'string.uuid',
  'modified_time?': 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'org_id?': 'string.uuid',
  paths: type({
    '[string]': type({
      'bfd_profile?': "'broadband' | 'lte'",
      'ip?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('if different from the wan port'),
    }),
  }),
})
  .describe('')
  .configure({ ref: 'vpn' })

export type Vpn = typeof VpnSchema.infer

export const WebhookSchema = type({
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
}).configure({ ref: 'webhook' })

export type Webhook = typeof WebhookSchema.infer

export const WebhookAlarmsSchema = type({
  events: type(
    type(
      type({
        'aps?': 'string[]',
        'bssids?': 'string[]',
        'count?': type('number.integer').describe(
          'If present, represents number of events of given type occurred in current interval, default=1',
        ),
        'event_id?': type('string.uuid').describe('event id'),
        'for_site?': 'boolean',
        id: 'string.uuid',
        last_seen: 'number',
        org_id: type('string.uuid').describe('org id'),
        site_id: type('string.uuid').describe('site id'),
        'ssids?': 'string[]',
        timestamp: 'number.integer',
        type: type('string').describe('event type'),
        'update?': type('boolean').describe(
          'If presents, represents that this is an update to event with given id sent earlier. default=false',
        ),
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('list of events'),
  topic: type('string').describe('topic subscribed to'),
})
  .describe(
    '**N.B.**: Fields like `aps`, `bssids`, `ssids` are event specific. They are relevant to this event type ( rogue-ap-detected). For a different event type, different fields may be sent. These don’t contain all affected entities and are representative samples of entities (capped at 10). For marvis action related events, we expose `details` to include more event specific details.\n\nEvents specific fields for other alarm event type can be found with API https://api.mist.com/api/v1/const/alarm_defs, under “fields” array of /alarm_defs response object.',
  )
  .configure({ ref: 'webhook_alarms' })

export type WebhookAlarms = typeof WebhookAlarmsSchema.infer

export const WebhookAssetRawSchema = type({
  events: type(
    type(
      type({
        asset_id: type('string.uuid').describe('asset id'),
        beam: type('number.integer').describe(
          'antenna index, from 1-8, clock-wise starting from the LED',
        ),
        device_id: type('string.uuid').describe('device where the asset reading is from'),
        'ibeacon_major?': type('number.integer').describe('iBeacon major'),
        'ibeacon_minor?': type('number.integer').describe('iBeacon minor'),
        'ibeacon_uuid?': type('string.uuid').describe('iBeacon UUID'),
        mac: type('string').describe('MAC of the beacon'),
        map_id: type('string.uuid').describe('map id'),
        mfg_company_id: type('number').describe('optional, BLE manufacturing company ID'),
        mfg_data: type('string').describe(
          'optional, BLE manufacturing data in hex byte-string format (ie: “112233AABBCC”)',
        ),
        rssi: type('number').describe('signal strength'),
        'service_data_data?': type('string').describe('optional, data from service data'),
        'service_data_last_rx_time?': type('number.integer').describe(
          'optional, last data transmit time from service data',
        ),
        'service_data_rx_cnt?': type('number.integer').describe(
          'optional, data transmit count from service data',
        ),
        'service_data_uuid?': type('string.uuid').describe('optional, UUID from service data'),
        'service_packets?': type(
          type({
            'service_data?': type('string').describe('ata from service data'),
            'service_uuid?': type('string').describe('UUID from service data'),
          }),
        )
          .array()
          .describe('list of service data packets heard from the asset/ beacon'),
        site_id: type('string.uuid').describe('site id'),
        timestamp: 'number',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('list of events'),
  topic: type('string').describe('topic subscribed to'),
})
  .describe('asset raw webhook')
  .configure({ ref: 'webhook_asset_raw' })

export type WebhookAssetRaw = typeof WebhookAssetRawSchema.infer

export const WebhookAuditsSchema = type({
  events: type(
    type(
      type({
        admin_name: 'string',
        device_id: 'string.uuid',
        id: 'string.uuid',
        message: 'string',
        org_id: 'string.uuid',
        site_id: 'string.uuid',
        src_ip: 'string',
        timestamp: 'number',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  topic: 'string',
})
  .describe('audit webhook')
  .configure({ ref: 'webhook_audits' })

export type WebhookAudits = typeof WebhookAuditsSchema.infer

export const WebhookClientJoinSchema = type({
  events: type(
    type(
      type({
        ap: type('string').describe('mac address of the AP the client connected to'),
        ap_name: type('string').describe('user-friendly name of the AP the client connected to.'),
        band: type('string').describe('5GHz or 2.4GHz band'),
        bssid: 'string',
        connect: type('number.integer').describe('time when the user connects'),
        connect_float: type('number').describe(
          'floating point connect timestamp with millisecond precision',
        ),
        mac: type('string').describe('the client’s mac'),
        org_id: 'string.uuid',
        rssi: type('number').describe('RSSI when the client associated'),
        site_id: 'string.uuid',
        site_name: 'string',
        ssid: type('string').describe('ESSID'),
        timestamp: 'number',
        version: type('number').describe('schema version of this message'),
        wlan_id: 'string.uuid',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  topic: 'string',
})
  .describe('client join webhook')
  .configure({ ref: 'webhook_client_join' })

export type WebhookClientJoin = typeof WebhookClientJoinSchema.infer

export const WebhookClientSessionsSchema = type({
  events: type(
    type(
      type({
        ap: type('string').describe('mac address of the AP the client roamed or disconnected from'),
        ap_name: type('string').describe(
          'user-friendly name of the AP the client roamed or disconnected from.',
        ),
        band: type('string').describe('5GHz or 2.4GHz band'),
        bssid: 'string',
        client_family: type('string').describe('device family E.g. “Mac”, “iPhone”, “Apple watch”'),
        client_manufacture: type('string').describe('device manufacturer E.g. “Apple”'),
        client_model: type('string').describe('device model E.g. “8+”, “XS”'),
        client_os: type('string').describe(
          'device operating system E.g. “Mojave”, “Windows 10”, “Linux”',
        ),
        connect: type('number.integer').describe('time when the user connects'),
        connect_float: type('number').describe(
          'floating point connect timestamp with millisecond precision',
        ),
        disconnect: type('number.integer').describe('time when the user disconnects'),
        disconnect_float: type('number').describe(
          'floating point disconnect timestamp with millisecond precision',
        ),
        duration: type('number.integer').describe(
          'the duration of the roamed or complete session indicated by termination_reason field.',
        ),
        mac: type('string').describe('the client’s mac'),
        next_ap: type('string').describe('the AP the client has roamed to.'),
        org_id: 'string.uuid',
        rssi: type('number').describe('latest average RSSI before the user disconnects'),
        site_id: 'string.uuid',
        site_name: 'string',
        ssid: 'string',
        termination_reason: type('number.integer').describe(
          '1 disassociate - when the client disassociates. 2 inactive - when the client is timeout. 3 roamed - when the client is roamed between APs',
        ),
        timestamp: 'number',
        version: type('number').describe('schema version of this message'),
        wlan_id: 'string.uuid',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  topic: 'string',
})
  .describe('client session webhook')
  .configure({ ref: 'webhook_client_sessions' })

export type WebhookClientSessions = typeof WebhookClientSessionsSchema.infer

export const WebhookDeviceEventsSchema = type({
  events: type(
    type(
      type({
        'ap?': type('string').describe('(will be deprecated soon; please use mac instead) ap mac'),
        'ap_name?': type('string').describe(
          '(will be deprecated soon; please use device_name instead) ap name',
        ),
        'audit_id?': type('string.uuid').describe('(optional) audit id'),
        device_name: type('string').describe('device name'),
        device_type: type("'ap' | 'switch' | 'gateway'").describe(
          'device type (ap/switch/gateway)',
        ),
        ev_type: type("'notice' | 'warn'").describe('(optional) event advisory (notice/warn)'),
        mac: type('string').describe('device mac'),
        org_id: type('string.uuid').describe('org id'),
        'reason?': type('string').describe('(optional) event reason'),
        'site_id?': type('string.uuid').describe('site id'),
        'site_name?': type('string').describe('site name'),
        'text?': type('string').describe('(optional) event description'),
        timestamp: type('number.integer').describe('time the event occurred e.g. 1565987313'),
        type: type('string').describe('event type'),
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('list of events'),
  topic: type('string').describe('topic subscribed to'),
})
  .describe('device event  webhook')
  .configure({ ref: 'webhook_device_events' })

export type WebhookDeviceEvents = typeof WebhookDeviceEventsSchema.infer

export const WebhookDeviceUpdownsSchema = type({
  events: type(
    type(
      type({
        ap: 'string',
        ap_name: 'string',
        'for_site?': 'boolean',
        org_id: 'string.uuid',
        site_id: 'string.uuid',
        site_name: 'string',
        timestamp: 'number',
        type: 'string',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  topic: 'string',
})
  .describe('device up/down webhook')
  .configure({ ref: 'webhook_device_updowns' })

export type WebhookDeviceUpdowns = typeof WebhookDeviceUpdownsSchema.infer

export const WebhookDiscoveredRawRssiSchema = type({
  'events?': type(
    type({
      'ap_loc?': type('number[]').describe(
        'coordinates (if any) of reporting AP (updated once in 60s per client)',
      ),
      beam: type('number.integer').describe(
        'antenna index, from 1-8, clock-wise starting from the LED',
      ),
      device_id: type('string.uuid').describe('device id of the reporting AP'),
      'ibeacon_major?': 'number.integer',
      'ibeacon_minor?': 'number.integer',
      'ibeacon_uuid?': 'string.uuid',
      'is_asset?': 'boolean',
      mac: type('string').describe('MAC of the asset/ beacon'),
      map_id: 'string.uuid',
      'mfg_company_id?': type('string').describe('BLE manufacturing company ID'),
      'mfg_data?': type('string').describe(
        'BLE manufacturing data in hex byte-string format (ie: “112233AABBCC”)',
      ),
      org_id: 'string.uuid',
      rssi: type('number').describe('signal strength'),
      'service_packets?': type(
        type({ 'service_data?': 'string', 'service_uuid?': 'string.uuid' }),
      ).array(),
      site_id: 'string.uuid',
      'timestamp?': 'number.integer',
    }),
  ).array(),
  topic: 'string',
}).configure({ ref: 'webhook_discovered_raw_rssi' })

export type WebhookDiscoveredRawRssi = typeof WebhookDiscoveredRawRssiSchema.infer

export const WebhookLocationSchema = type({
  events: type(
    type(
      type({
        'battery_voltage?': 'number.integer',
        'eddystone_uid_instance?': 'string',
        'eddystone_uid_namespace?': 'string',
        'eddystone_url_url?': 'string',
        'ibeacon_major?': 'number.integer',
        'ibeacon_minor?': 'number.integer',
        'ibeacon_uuid?': 'string.uuid',
        id: type('string.uuid').describe(
          'unique id of the client (a client would have different id for different org)',
        ),
        'mac?': 'string',
        map_id: type('string.uuid').describe('map id'),
        'mfg_company_id?': type('number.integer').describe(
          'optional, BLE manufacturing company ID',
        ),
        'mfg_data?': type('string').describe(
          'optional, BLE manufacturing data in hex byte-string format (ie "112233AABBCC")',
        ),
        'name?': type('string').describe('name of the client, may be empty'),
        site_id: 'string.uuid',
        timestamp: type('number.integer').describe('timestamp of the event, epoch'),
        type: 'string',
        'wifi_beacon_extended_info?': type(
          type({
            'frame_ctrl?': type('number.integer').describe('frame control field of 802.11 header'),
            'payload?': type('string').describe('Extended Info Payload associated with frame'),
            'seq_ctrl?': type('number.integer').describe('sequence control field of 802.11 header'),
          }),
        )
          .array()
          .describe(
            'optional, list of extended beacon info packets heard from the client, frame and sequence control included with the payload',
          ),
        x: type('number.integer').describe('x, in meter'),
        y: type('number.integer').describe('y, in meter'),
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('list of events'),
  topic: type('string').describe('topic subscribed to'),
})
  .describe('location  webhook')
  .configure({ ref: 'webhook_location' })

export type WebhookLocation = typeof WebhookLocationSchema.infer

export const WebhookOccupancyAlertsSchema = type({
  events: type(
    type(
      type({
        'alert_events?': type(
          type(
            type({
              current_occupancy: 'number.integer',
              map_id: 'string.uuid',
              occupancy_limit: 'number.integer',
              org_id: 'string.uuid',
              timestamp: 'number',
              type: type("'COMPLIANCE-VIOLATION' | 'COMPLIANCE-OK'").describe(
                'event type (COMPLIANCE-VIOLATION / COMPLIANCE-OK)',
              ),
              zone_id: 'string.uuid',
              zone_name: 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'list of occupancy alerts for non-compliance zones within the site detected around the same time',
          ),
        'for_site?': 'boolean',
        site_id: 'string.uuid',
        site_name: 'string',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  topic: 'string',
})
  .describe('occupancy alert  webhook')
  .configure({ ref: 'webhook_occupancy_alerts' })

export type WebhookOccupancyAlerts = typeof WebhookOccupancyAlertsSchema.infer

export const WebhookPingSchema = type({
  events: type(
    type(
      type({ id: 'string.uuid', name: 'string', site_id: 'string.uuid', timestamp: 'number' }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  topic: 'string',
})
  .describe('ping webhook')
  .configure({ ref: 'webhook_ping' })

export type WebhookPing = typeof WebhookPingSchema.infer

export const WebhookSdkclientScanDataSchema = type({
  events: type(
    type(
      type({
        connection_ap: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('mac address of the AP the client is connected to'),
        connection_band: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('5GHz or 2.4GHz band, of the BSSID the client is connected to'),
        connection_bssid: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('BSSID of the AP the client is connected to'),
        connection_channel: type('number.integer').describe(
          'channel of the band the client is connected to',
        ),
        connection_rssi: type('number').describe('RSSI of the client’s connection to the AP/BSSID'),
        last_seen: type('number').describe('time client last seen with scan data'),
        mac: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('the client’s mac'),
        'scan_data?': type(
          type(
            type({
              ap: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .describe('mac address of the AP associated with the BSSID scanned'),
              band: type("'2.4' | '5'").describe(
                '5GHz or 2.4GHz band, associated with the BSSID scanned',
              ),
              bssid: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .describe('BSSID found during client’s background scan for wifi'),
              channel: type('number.integer').describe('channel of the band found in the scan'),
              rssi: type('number').describe('client’s RSSI relative to the BSSID scanned'),
              ssid: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .describe('ESSID containing the BSSID scanned'),
              timestamp: type('number').describe('time the scan of the particular BSSID occurred'),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        site_id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Site ID'),
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  topic: "'sdkclient-scan-data'",
})
  .describe('')
  .configure({ ref: 'webhook_sdkclient-scan-data' })

export type WebhookSdkclientScanData = typeof WebhookSdkclientScanDataSchema.infer

export const WebhookZoneSchema = type({
  events: type(
    type(
      type({
        'asset_id?': type('string.uuid').describe('uuid of named asset'),
        id: type('string.uuid').describe('uuid of SDK-client'),
        'mac?': type('string').describe('mac address of wifi client or asset'),
        map_id: type('string.uuid').describe('map id'),
        'name?': type('string').describe('name of the client, may be empty'),
        site_id: type('string.uuid').describe('site id'),
        timestamp: type('number.integer').describe('timestamp of the event, epoch'),
        trigger: type("'enter' | 'exit'").describe('enter / exit'),
        type: 'string',
        zone_id: type('string.uuid').describe('zone id'),
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('list of events'),
  topic: type('string').describe('topic subscribed to'),
})
  .describe('zone webhook')
  .configure({ ref: 'webhook_zone' })

export type WebhookZone = typeof WebhookZoneSchema.infer

export const WiredClientResponseSchema = type({
  'device_mac?': 'string[]',
  'device_mac_port?': type(
    type(
      type({
        'device_mac?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'ip?': 'string',
        'port_id?': 'string',
        'port_parent?': 'string',
        'start?': 'string',
        'vlan?': 'number.integer',
        'when?': 'string',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'ip?': 'string[]',
  'mac?': 'string',
  'org_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'port_id?': 'string[]',
  'site_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'timestamp?': 'number',
  'vlan?': 'number.integer[]',
})
  .describe('')
  .configure({ ref: 'wired_client.response' })

export type WiredClientResponse = typeof WiredClientResponseSchema.infer

export const WlanPortalTemplateSchema = type({
  'accessCodeAlternateEmail?': type('string').describe('“Please provide valid alternate email”'),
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
  'optout?': type('boolean').describe('whether to display “Do Not Store My Personal Information”'),
  'optoutLabel?': type('string').describe('label for “Do Not Store My Personal Information”'),
  pageTitle: type('string').describe('“Welcome”'),
  'passphraseCancel?': type('string').describe('“Cancel”'),
  'passphraseError?': type('string').describe('error message when invalid passphrase is provided'),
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
  'smsNumberCancel?': type('string').describe('label for canceling mobile details for SMS auth'),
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
  'sponsorStatusApproved?': type('string').describe('text to display if sponsor approves request'),
  'sponsorStatusDenied?': type('string').describe('text to display when sponsor denies request'),
  'sponsorStatusPending?': type('string').describe('text to display if request is still pending'),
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
})
  .describe('portal template wlan settings')
  .configure({ ref: 'wlan_portal_template' })

export type WlanPortalTemplate = typeof WlanPortalTemplateSchema.infer

export const WxlanRuleSchema = type({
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
  'site_id?': 'string.uuid',
  src_wxtags: type('string[]').describe('tag list to determine if this rule would match'),
})
  .describe('WXlan')
  .configure({ ref: 'wxlan_rule' })

export type WxlanRule = typeof WxlanRuleSchema.infer

export const WxlanTagSchema = type({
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
})
  .describe(
    'WxLAN Tag\n* type:\n** client: created manually (e.g. on wireless client table, when they spot a device of interest, they can create an wxlan tag for it\n** resource: created automatically when we discover a network resource\n** subnet: create automatically when a subnet is discovered\n\n* match:\n** wlan_id, ap_id: values are a list of Wlan / Device ids\n** client_mac: values are a list of MAC addresses\n\n* radius_group: this is a smart tag that matches RADIUS-Filter-ID, Airespace-ACL-Name (VendorID=14179, VendorType=6) / Aruba-User-Role (VendorID=14823, VendorType=1)\n* radius_username: this matches the ATTR-User-Name(1)\n* radius_class: thie matches the ATTR-Class(25)\n* radius_attr: the values are [ “6=1”, “26=10.2.3.4” ], this support other RADIUS attributes where we know the type\n* radius_vendor: the values are [ “14179.10=1”, “14178.16=1.2.3.4” ], this matches vendor attributes and will be dynamically evaluated',
  )
  .configure({ ref: 'wxlan_tag' })

export type WxlanTag = typeof WxlanTagSchema.infer

export const WxlanTunnelSchema = type({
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
    'enabled?': type('boolean').describe('whether ipsec is enabled, requires DMVPN be enabled'),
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
        'comment?': type('string').describe('optional, user-specified string for display purpose'),
        'enable_cookie?': 'boolean',
        'ethertype?': "'ethernet' | 'vlan'",
        'local_session_id?': type('number.integer >= 1 & number.integer <= 4294967295').describe(
          '1-4294967295',
        ),
        'pseudo_802.1ad_enabled?': type('boolean').describe(
          'optional. Enables the pseudo 802.1ad QinQ mode where the AP device drops the outer vlan tag (QinQ). This mode is useful when tunneling Mist AP’s to some aggregation routers.',
        ),
        'remote_id?': type('string').describe(
          'remote-id of the session, has to be unique in the same tunnel',
        ),
        'remote_session_id?': type('number.integer >= 1 & number.integer <= 4294967295').describe(
          '1-4294967295',
        ),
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
})
  .describe('WxLAn Tunnel')
  .configure({ ref: 'wxlan_tunnel' })

export type WxlanTunnel = typeof WxlanTunnelSchema.infer

export const ZoneSchema = type({
  'created_time?': 'number',
  'for_site?': 'boolean',
  'id?': 'string.uuid',
  map_id: type('string.uuid').describe('map where this zone is defined'),
  'modified_time?': 'number',
  name: type('string').describe('The name of the zone'),
  'org_id?': 'string.uuid',
  'site_id?': 'string.uuid',
  vertices: type(
    type({ x: type('number').describe('x in pixel'), y: type('number').describe('y in pixel') }),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'vertices used to define an area. It’s assumed that the last point connects to the first point and forms an closed area',
    ),
})
  .describe('Zone')
  .configure({ ref: 'zone' })

export type Zone = typeof ZoneSchema.infer

export const AdminIdParamsSchema = resolver(type('string.uuid'))
export const AlarmIdParamsSchema = resolver(type('string.uuid'))
export const AlarmtemplateIdParamsSchema = resolver(type('string.uuid'))
export const ApitokenIdParamsSchema = resolver(type('string.uuid'))
export const AptemplateIdParamsSchema = resolver(type('string.uuid'))
export const AssetIdParamsSchema = resolver(type('string.uuid'))
export const AssetfilterIdParamsSchema = resolver(type('string.uuid'))
export const BeaconIdParamsSchema = resolver(type('string.uuid'))
export const ClientMacParamsSchema = resolver(type('string').and(/^[0-9a-fA-F]{12}$/))
export const CountryCodeParamsSchema = resolver(type('string').and(/^[a-zA-Z]{2}$/))
export const DeviceIdParamsSchema = resolver(type('string.uuid'))
export const DeviceMacParamsSchema = resolver(type('string').and(/^[0-9a-fA-F]{12}$/))
export const DeviceprofileIdParamsSchema = resolver(type('string.uuid'))
export const DurationParamsSchema = resolver(type('string'))
export const EndParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0'),
)
export const EvpnTopologyIdParamsSchema = resolver(type('string.uuid'))
export const GatewaytemplateIdParamsSchema = resolver(type('string.uuid'))
export const GuestMacParamsSchema = resolver(type('string').and(/^[0-9a-fA-F]{12}$/))
export const ImageNameParamsSchema = resolver(type('string'))
export const IntervalParamsSchema = resolver(type('string'))
export const InviteIdParamsSchema = resolver(type('string.uuid'))
export const IpParamsSchema = resolver(type('string.ip.v4'))
export const LimitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0'),
)
export const MapIdParamsSchema = resolver(type('string.uuid'))
export const MetricParamsSchema = resolver(type('string'))
export const MspIdParamsSchema = resolver(type('string.uuid'))
export const MxclusterIdParamsSchema = resolver(type('string.uuid'))
export const MxedgeIdParamsSchema = resolver(type('string.uuid'))
export const MxtunnelIdParamsSchema = resolver(type('string.uuid'))
export const NacruleIdParamsSchema = resolver(type('string.uuid'))
export const NactagIdParamsSchema = resolver(type('string.uuid'))
export const NameParamsSchema = resolver(type('string'))
export const NetworkIdParamsSchema = resolver(type('string.uuid'))
export const NetworktemplateIdParamsSchema = resolver(type('string.uuid'))
export const OrgIdParamsSchema = resolver(type('string.uuid'))
export const OrggroupIdParamsSchema = resolver(type('string.uuid'))
export const PageParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1'),
)
export const PskIdParamsSchema = resolver(type('string.uuid'))
export const PskIdQueryParamsSchema = resolver(type('string.uuid'))
export const PskportalIdParamsSchema = resolver(type('string.uuid'))
export const QParamsSchema = resolver(type('string'))
export const ResolutionParamsSchema = resolver(type("'default' | 'fine'"))
export const RfdiagIdParamsSchema = resolver(type('string.uuid'))
export const RftemplateIdParamsSchema = resolver(type('string.uuid'))
export const RogueBssidParamsSchema = resolver(type('string').and(/^[0-9a-fA-F]{12}$/))
export const RogueTypeParamsSchema = resolver(type("'honeypot' | 'lan' | 'others' | 'spoof'"))
export const RssizoneIdParamsSchema = resolver(type('string.uuid'))
export const SdkclientIdParamsSchema = resolver(type('string.uuid'))
export const SdkinviteIdParamsSchema = resolver(type('string.uuid'))
export const SdktemplateIdParamsSchema = resolver(type('string.uuid'))
export const SecpolicyIdParamsSchema = resolver(type('string.uuid'))
export const SecretParamsSchema = resolver(type('string'))
export const ServiceIdParamsSchema = resolver(type('string.uuid'))
export const ServicepolicyIdParamsSchema = resolver(type('string.uuid'))
export const SiteIdParamsSchema = resolver(type('string.uuid'))
export const SiteNameParamsSchema = resolver(type('string'))
export const SitegroupIdParamsSchema = resolver(type('string.uuid'))
export const SitetemplateIdParamsSchema = resolver(type('string.uuid'))
export const SsoIdParamsSchema = resolver(type('string.uuid'))
export const SsoroleIdParamsSchema = resolver(type('string.uuid'))
export const StartParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0'),
)
export const TemplateIdParamsSchema = resolver(type('string.uuid'))
export const TicketIdParamsSchema = resolver(type('string.uuid'))
export const TokenParamsSchema = resolver(type('string'))
export const UisettingIdParamsSchema = resolver(type('string.uuid'))
export const UpgradeIdParamsSchema = resolver(type('string.uuid'))
export const VbeaconIdParamsSchema = resolver(type('string.uuid'))
export const VpnIdParamsSchema = resolver(type('string.uuid'))
export const WebhookIdParamsSchema = resolver(type('string.uuid'))
export const WlanIdParamsSchema = resolver(type('string.uuid'))
export const WxrulesIdParamsSchema = resolver(type('string.uuid'))
export const WxtagIdParamsSchema = resolver(type('string.uuid'))
export const WxtunnelIdParamsSchema = resolver(type('string.uuid'))
export const ZoneIdParamsSchema = resolver(type('string.uuid'))
export const ZoneTypeParamsSchema = resolver(type("'zones' | 'rssizones'"))

export const ApiTokenSecurityScheme = {
  description:
    'Like many other API providers, it’s also possible to generate API Tokens to be used (in HTTP Header) for authentication. An API token ties to a Admin with equal or less privileges.\n\n**Notes**:\n* an API token generated for a specific admin has the same privilege as the user\n* an API token will be automatically removed if not used for > 90 days\n\nSSO admins cannot generate these API tokens. Refer Org level API tokens which can have privileges of a specific Org/Site for more information.',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
export const BasicAuthSecurityScheme = {
  description:
    'While our current UI uses Session / Cookie-based authentication, it’s also possible to do Basic Auth.',
  scheme: 'basic',
  type: 'http',
}

export const AdminResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            admin_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            email: 'user@example.com',
            first_name: 'string',
            last_name: 'string',
            privileges: [
              {
                msp_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                msp_name: 'string',
                name: 'string',
                org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                org_name: 'string',
                orggroup_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
                role: 'admin',
                scope: 'org',
                site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                sitegroup_ids: ['6f4bf402-45f9-2a56-6c8b-7f83d3bc98e9'],
              },
            ],
          },
        },
      },
      schema: resolver(AdminSchema),
    },
  },
  description: 'OK',
}
export const AdminsArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              admin_id: '456b7016-a916-a4b1-78dd-72b947c152b7',
              email: 'jsmith@mycorp.org',
              first_name: 'Joe',
              last_name: 'Smith',
              privileges: [
                { role: 'admin', scope: 'msp' },
                { org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1', role: 'admin', scope: 'org' },
                {
                  orggroup_id: '507f1bab-13ba-73e2-f291-2bcb8d1362b0',
                  role: 'read',
                  scope: 'orggroup',
                },
              ],
            },
          ],
        },
        'example-2': {
          value: [
            {
              admin_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              email: 'user@example.com',
              first_name: 'string',
              last_name: 'string',
              privileges: [
                {
                  msp_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                  msp_name: 'string',
                  name: 'string',
                  org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                  org_name: 'string',
                  orggroup_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
                  role: 'admin',
                  scope: 'org',
                  site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                  sitegroup_ids: ['6f4bf402-45f9-2a56-6c8b-7f83d3bc98e9'],
                },
              ],
            },
          ],
        },
      },
      schema: resolver(
        type(type(AdminSchema).array())
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    },
  },
  description: 'OK',
}
export const AlarmsSearchResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 0,
            limit: 0,
            next: 'string',
            results: [
              {
                ack_admin_id: '6603c94c-eaf9-4014-9edf-b9f8eed6b183',
                ack_admin_name: 'string',
                acked: true,
                acked_time: 0,
                aps: ['string'],
                bssids: ['string'],
                count: 0,
                gateways: ['string'],
                group: 'string',
                hostnames: ['string'],
                id: '483f6eca-6276-4993-bfeb-56cbbbba6f08',
                last_seen: 0,
                note: 'string',
                org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
                severity: 'string',
                site_id: '72771e6a-6f5e-4de4-a5b9-1266c4197811',
                ssids: ['string'],
                switches: ['string'],
                timestamp: 0,
                type: 'string',
              },
            ],
            start: 0,
            total: 0,
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const AlarmtemplateResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            created_time: 0,
            delivery: {
              additional_emails: ['string'],
              enabled: true,
              to_org_admins: true,
              to_site_admins: true,
            },
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            modified_time: 0,
            name: 'string',
            org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            rules: {
              adhoc_network: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              air_magnet_scan: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              ap_offline: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              bad_cable: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              beacon_flood: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              bssid_spoofing: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              device_down: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              device_restarted: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              dhcp_failure: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              disassociation_flood: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              dot1x_failure: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              eap_dictionary_attack: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              eap_failure_injection: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              eap_handshake_flood: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              eap_spoofed_success: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              eapol_logoff_attack: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              essid_jack: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              excessive_client: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              excessive_eapol_start: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              gateway_down: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              gw_bad_cable: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              gw_negotiation_mismatch: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              honeypot_ssid: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              krack_attack: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              missing_vlan: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              monkey_jack: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              negotiation_mismatch: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              non_compliant: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              out_of_sequence: { enabled: true },
              psk_failure: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              repeated_auth_failures: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              rogue_ap: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              rogue_client: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              secpolicy_violation: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              ssid_injection: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              switch_down: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              tkip_icv_attack: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              vendor_ie_missing: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              watched_station: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
              zero_ssid_association: {
                delivery: {
                  additional_emails: ['string'],
                  enabled: true,
                  to_org_admins: true,
                  to_site_admins: true,
                },
                enabled: true,
              },
            },
          },
        },
      },
      schema: resolver(AlarmtemplateSchema),
    },
  },
  description: 'OK',
}
export const AlarmtemplatesArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              created_time: 0,
              delivery: {
                additional_emails: ['string'],
                enabled: true,
                to_org_admins: true,
                to_site_admins: true,
              },
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              modified_time: 0,
              name: 'string',
              org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              rules: {
                adhoc_network: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                air_magnet_scan: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                ap_offline: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                bad_cable: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                beacon_flood: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                bssid_spoofing: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                device_down: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                device_restarted: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                dhcp_failure: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                disassociation_flood: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                dot1x_failure: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                eap_dictionary_attack: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                eap_failure_injection: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                eap_handshake_flood: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                eap_spoofed_success: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                eapol_logoff_attack: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                essid_jack: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                excessive_client: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                excessive_eapol_start: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                gateway_down: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                gw_bad_cable: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                gw_negotiation_mismatch: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                honeypot_ssid: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                krack_attack: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                missing_vlan: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                monkey_jack: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                negotiation_mismatch: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                non_compliant: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                out_of_sequence: { enabled: true },
                psk_failure: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                repeated_auth_failures: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                rogue_ap: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                rogue_client: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                secpolicy_violation: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                ssid_injection: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                switch_down: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                tkip_icv_attack: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                vendor_ie_missing: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                watched_station: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
                zero_ssid_association: {
                  delivery: {
                    additional_emails: ['string'],
                    enabled: true,
                    to_org_admins: true,
                    to_site_admins: true,
                  },
                  enabled: true,
                },
              },
            },
          ],
        },
      },
      schema: resolver(type(AlarmtemplateSchema).array()),
    },
  },
  description: 'OK',
}
export const AnomalyMetricsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          end: 'number.integer',
          limit: 'number.integer',
          page: 'number.integer',
          results: type(type(AnomalySchema).array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          start: 'number.integer',
        }),
      ),
    },
  },
  description: 'OK',
}
export const ApitokenResponse = {
  content: {
    'application/json': {
      examples: {
        'Org API Token': {
          value: {
            created_time: 0,
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            key: 'string',
            last_used: 0,
            name: 'string',
            org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            privileges: [
              {
                msp_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                msp_name: 'string',
                name: 'string',
                org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                org_name: 'string',
                orggroup_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
                role: 'admin',
                scope: 'org',
                site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                sitegroup_ids: ['6f4bf402-45f9-2a56-6c8b-7f83d3bc98e9'],
              },
            ],
          },
        },
        'User API Token': {
          value: {
            created_time: 0,
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            key: 'string',
            last_used: 0,
            name: 'string',
            org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
          },
        },
      },
      schema: resolver(ApitokenSchema),
    },
  },
  description: 'OK',
}
export const ApitokensArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'Org API Tokens': {
          value: [
            {
              created_time: 0,
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              key: 'string',
              last_used: 0,
              name: 'string',
              org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              privileges: [
                {
                  msp_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                  msp_name: 'string',
                  name: 'string',
                  org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                  org_name: 'string',
                  orggroup_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
                  role: 'admin',
                  scope: 'org',
                  site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                  sitegroup_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
                },
              ],
            },
          ],
        },
        'User API Tokens': {
          value: [
            {
              created_time: 0,
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              key: 'string',
              last_used: 0,
              name: 'string',
              org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            },
          ],
        },
      },
      schema: resolver(type(ApitokenSchema).array()),
    },
  },
  description: 'OK',
}
export const AptemplateResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            ap_matching: {
              enabled: true,
              rules: [
                {
                  match_model: 'string',
                  name: 'string',
                  port_config: {
                    property1: {
                      disabled: true,
                      dynamic_vlan: {
                        default_vlan_id: 0,
                        enabled: true,
                        type: 'string',
                        vlans: { property1: 'string', property2: 'string' },
                      },
                      enable_mac_auth: true,
                      forwarding: 'all',
                      mx_tunnel_id: '5f5cac07-0805-46ea-aafd-5c5729042729',
                      mxtunnel_name: 'string',
                      port_auth: 'none',
                      port_vlan_id: 0,
                      radius_config: {
                        acct_interim_interval: 0,
                        acct_servers: [{ host: 'string', port: 1813, secret: 'string' }],
                        auth_servers: [{ host: 'string', port: 1812, secret: 'string' }],
                        auth_servers_retries: 3,
                        auth_servers_timeout: 5,
                      },
                      radsec: {
                        enabled: true,
                        server_name: 'string',
                        servers: [{ host: 'string', port: 0 }],
                        use_mxedge: true,
                      },
                      vlan_id: 0,
                      vland_ids: [0],
                      wxtunnel_id: 'string',
                      wxtunnel_remote_id: 'string',
                    },
                    property2: {
                      disabled: true,
                      dynamic_vlan: {
                        default_vlan_id: 0,
                        enabled: true,
                        type: 'string',
                        vlans: { property1: 'string', property2: 'string' },
                      },
                      enable_mac_auth: true,
                      forwarding: 'all',
                      mx_tunnel_id: '5f5cac07-0805-46ea-aafd-5c5729042729',
                      mxtunnel_name: 'string',
                      port_auth: 'none',
                      port_vlan_id: 0,
                      radius_config: {
                        acct_interim_interval: 0,
                        acct_servers: [{ host: 'string', port: 1813, secret: 'string' }],
                        auth_servers: [{ host: 'string', port: 1812, secret: 'string' }],
                        auth_servers_retries: 3,
                        auth_servers_timeout: 5,
                      },
                      radsec: {
                        enabled: true,
                        server_name: 'string',
                        servers: [{ host: 'string', port: 0 }],
                        use_mxedge: true,
                      },
                      vlan_id: 0,
                      vland_ids: [0],
                      wxtunnel_id: 'string',
                      wxtunnel_remote_id: 'string',
                    },
                  },
                },
              ],
            },
            created_time: 0,
            for_site: true,
            id: '482f6eca-6276-4993-bfeb-57cbbbba6f08',
            modified_time: 0,
            org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
            site_id: '72771e6a-6f5e-4de4-a5b9-1266c4197811',
          },
        },
      },
      schema: resolver(AptemplateSchema),
    },
  },
  description: 'Example response',
}
export const AptemplatesArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              ap_matching: {
                enabled: true,
                rules: [
                  {
                    match_model: 'string',
                    name: 'string',
                    port_config: {
                      property1: {
                        additional_vlan_ids: [0],
                        disabled: true,
                        dynamic_vlan: {
                          default_vlan_id: 0,
                          enabled: true,
                          type: 'string',
                          vlans: { property1: 'string', property2: 'string' },
                        },
                        enable_mac_auth: true,
                        forwarding: 'all',
                        mx_tunnel_id: '5f5cac07-0805-46ea-aafd-5c5729042729',
                        mxtunnel_name: 'string',
                        port_auth: 'none',
                        port_vlan_id: 0,
                        radius_config: {
                          acct_interim_interval: 0,
                          acct_servers: [
                            {
                              host: 'string',
                              keywrap_enabled: true,
                              keywrap_format: 'string',
                              keywrap_kek: 'string',
                              keywrap_mack: 'string',
                              port: 1813,
                              secret: 'string',
                            },
                          ],
                          auth_servers: [
                            {
                              host: 'string',
                              keywrap_enabled: true,
                              keywrap_format: 'string',
                              keywrap_kek: 'string',
                              keywrap_mack: 'string',
                              port: 1812,
                              secret: 'string',
                            },
                          ],
                          auth_servers_retries: 3,
                          auth_servers_timeout: 5,
                          coa_enabled: false,
                          coa_port: 3799,
                          network: 'string',
                          source_ip: 'string',
                        },
                        radsec: {
                          enabled: true,
                          idle_timeout: 0,
                          server_name: 'string',
                          servers: [{ host: 'string', port: 0 }],
                          use_mxedge: true,
                        },
                        vlan_id: 0,
                        vland_ids: [0],
                        wxtunnel_id: 'string',
                        wxtunnel_remote_id: 'string',
                      },
                      property2: {
                        additional_vlan_ids: [0],
                        disabled: true,
                        dynamic_vlan: {
                          default_vlan_id: 0,
                          enabled: true,
                          type: 'string',
                          vlans: { property1: 'string', property2: 'string' },
                        },
                        enable_mac_auth: true,
                        forwarding: 'all',
                        mx_tunnel_id: '5f5cac07-0805-46ea-aafd-5c5729042729',
                        mxtunnel_name: 'string',
                        port_auth: 'none',
                        port_vlan_id: 0,
                        radius_config: {
                          acct_interim_interval: 0,
                          acct_servers: [
                            {
                              host: 'string',
                              keywrap_enabled: true,
                              keywrap_format: 'string',
                              keywrap_kek: 'string',
                              keywrap_mack: 'string',
                              port: 1813,
                              secret: 'string',
                            },
                          ],
                          auth_servers: [
                            {
                              host: 'string',
                              keywrap_enabled: true,
                              keywrap_format: 'string',
                              keywrap_kek: 'string',
                              keywrap_mack: 'string',
                              port: 1812,
                              secret: 'string',
                            },
                          ],
                          auth_servers_retries: 3,
                          auth_servers_timeout: 5,
                          coa_enabled: false,
                          coa_port: 3799,
                          network: 'string',
                          source_ip: 'string',
                        },
                        radsec: {
                          enabled: true,
                          idle_timeout: 0,
                          server_name: 'string',
                          servers: [{ host: 'string', port: 0 }],
                          use_mxedge: true,
                        },
                        vlan_id: 0,
                        vland_ids: [0],
                        wxtunnel_id: 'string',
                        wxtunnel_remote_id: 'string',
                      },
                    },
                  },
                ],
              },
              created_time: 0,
              for_site: true,
              id: '497f6eca-6276-4998-bfeb-53cbbbba6f08',
              modified_time: 0,
              org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
              site_id: '72771e6a-6f5e-4de4-a5b9-1266c4197811',
              wifi: {
                cisco_enabled: true,
                disable_11k: false,
                disable_radios_when_power_constrained: true,
                enable_arp_spoof: true,
                enable_shared_radio_scanning: false,
                enabled: true,
                locate_connected: false,
                locate_unconnected: false,
                mesh_allow_dfs: false,
                mesh_enable_crm: true,
                mesh_enabled: true,
                proxy_arp: false,
              },
            },
          ],
        },
      },
      schema: resolver(type(AptemplateSchema).array()),
    },
  },
  description: 'Example response',
}
export const AssetResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            created_time: 0,
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            mac: 'string',
            map_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            modified_time: 0,
            name: 'string',
            org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            tag_id: '6f4bf402-45f9-2a56-6c8b-7f83d3bc98e9',
          },
        },
      },
      schema: resolver(AssetSchema),
    },
  },
  description: 'OK',
}
export const AssetOfInterestArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              _checkpoint_prep: 0,
              _checkpoint_preparer: 0,
              _checkpoint_scan: 0,
              _id: 'string',
              _timestamp: 0,
              _ttl: 0,
              ap_mac: 'string',
              beam: 0,
              by: 'string',
              curr_site: 'string',
              device_name: 'string',
              id: 'string',
              last_seen: 0,
              mac: 'string',
              manufacture: 'string',
              map_id: 'string',
              name: 'string',
              rssi: 0,
            },
          ],
        },
      },
      schema: resolver(type(AssetOfInterestSchema).array()),
    },
  },
  description: 'Example response',
}
export const AssetStatsResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            battery_voltage: 0,
            eddystone_uid_instance: 'string',
            eddystone_uid_namespace: 'string',
            eddystone_url_url: 'string',
            ibeacon_major: 0,
            ibeacon_minor: 0,
            ibeacon_uuid: '1f89bc00-d0af-481b-82fe-a6629259a39f',
            last_seen: 0,
            mac: 'string',
            map_id: '09d2b626-2e4e-45ef-a3c4-e6aeb6c83db1',
            name: 'string',
            rssizones: [{ id: '480f6eca-6276-4993-bfeb-59cbbbba6f08', since: 0 }],
            x: 0,
            y: 0,
            zones: [{ id: '479f6eca-6276-4993-bfeb-5acbbbba6f08', since: 0 }],
          },
        },
      },
      schema: resolver(StatsAssetSchema),
    },
  },
  description: 'OK',
}
export const AssetfilterResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            created_time: 0,
            disasbled: true,
            eddystone_uid_namespace: 'string',
            eddystone_url: 'string',
            for_site: true,
            ibeacon_major: 0,
            ibeacon_uuid: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            mfg_company_id: 0,
            modified_time: 0,
            name: 'string',
            org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
          },
        },
      },
      schema: resolver(AssetFilterSchema),
    },
  },
  description: 'OK',
}
export const AssetfiltersArrayResponse = {
  content: { 'application/json': { schema: resolver(type(AssetFilterSchema).array()) } },
  description: 'OK',
}
export const AssetsArrayResponse = {
  content: { 'application/json': { schema: resolver(type(AssetSchema).array()) } },
  description: 'OK',
}
export const AssetsArrayStatsResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              battery_voltage: 0,
              eddystone_uid_instance: 'string',
              eddystone_uid_namespace: 'string',
              eddystone_url_url: 'string',
              ibeacon_major: 0,
              ibeacon_minor: 0,
              ibeacon_uuid: '1f89bc00-d0af-481b-82fe-a6629259a39f',
              last_seen: 0,
              mac: 'string',
              map_id: '09d2b626-2e4e-45ef-a3c4-e6aeb6c83db1',
              name: 'string',
              rssizones: [{ id: '478f6eca-6276-4993-bfeb-5bcbbbba6f08', since: 0 }],
              x: 0,
              y: 0,
              zones: [{ id: '477f6eca-6276-4993-bfeb-5ccbbbba6f08', since: 0 }],
            },
          ],
        },
      },
      schema: resolver(type(StatsAssetSchema).array()),
    },
  },
  description: 'OK',
}
export const AssetsArrayStatsSearchResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 0,
            limit: 0,
            next: 'string',
            results: [
              {
                battery_voltage: 0,
                eddystone_uid_instance: 'string',
                eddystone_uid_namespace: 'string',
                eddystone_url_url: 'string',
                ibeacon_major: 0,
                ibeacon_minor: 0,
                ibeacon_uuid: '1f89bc00-d0af-481b-82fe-a6629259a39f',
                last_seen: 0,
                mac: 'string',
                map_id: '09d2b626-2e4e-45ef-a3c4-e6aeb6c83db1',
                name: 'string',
                rssizones: [{ id: '476f6eca-6276-4993-bfeb-5dcbbbba6f08', since: 0 }],
                x: 0,
                y: 0,
                zones: [{ id: '475f6eca-6276-4993-bfeb-5ecbbbba6f08', since: 0 }],
              },
            ],
            start: 0,
            total: 0,
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const BeaconResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            created_time: 0,
            eddystone_instance: 'string',
            eddystone_namespace: 'string',
            eddystone_url: 'string',
            ibeacon_major: 0,
            ibeacon_minor: 0,
            ibeacon_uuid: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            mac: 'string',
            map_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            modified_time: 0,
            name: 'string',
            org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            power: 0,
            site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            type: 'eddystone-uid',
            x: 0,
            y: 0,
          },
        },
      },
      schema: resolver(BeaconSchema),
    },
  },
  description: 'OK',
}
export const BeaconsArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              created_time: 0,
              eddystone_instance: 'string',
              eddystone_namespace: 'string',
              eddystone_url: 'string',
              ibeacon_major: 0,
              ibeacon_minor: 0,
              ibeacon_uuid: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              mac: 'string',
              map_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              modified_time: 0,
              name: 'string',
              org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              power: 0,
              site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              type: 'eddystone-uid',
              x: 0,
              y: 0,
            },
          ],
        },
      },
      schema: resolver(type(type(BeaconSchema).array()).and(type('unknown[] >= 0'))),
    },
  },
  description: 'OK',
}
export const BgpStatsArraySearchResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 1619518989.4989712,
            limit: 10,
            results: [
              {
                as: 65000,
                mac: '020001c04668',
                neighbor: '15.8.3.5',
                neighbor_mac: 'c15353123096',
                org_id: '0c160b7f-1027-4cd1-923b-744534c4b070',
                rx_pkts: 63366,
                rx_routes: 60,
                site_id: '725a8d34-a126-4f2c-b990-d1219421cb75',
                state: 'established',
                tx_pkts: 1735,
                uptime: 31355,
                vrf_name: 'default',
              },
            ],
            start: 1619518689.4989705,
            total: 1,
          },
        },
      },
      schema: resolver(
        type({
          'end?': 'number',
          'limit?': 'number.integer',
          'results?': type(StatsBgpSchema).array(),
          'start?': 'number',
          'total?': 'number.integer',
        }),
      ),
    },
  },
  description: 'Example response',
}
export const CallEventsArraySearchResponse = {
  content: {
    'application/json': {
      examples: {
        'Example 1': {
          value: {
            end: 1674819324,
            limit: 10,
            results: [
              {
                app: 'zoom',
                audio_quality: 'good',
                meeting_id: '87609329850',
                org_id: '2818e386-8dec-2562-9ede-5b8a0fbbdc71',
                reason: 'Host ended the meeting.',
                screen_share_quality: 'good',
                site_id: '1916d52a-4a90-11e5-8b45-1258369c38a9',
                timestamp: 1674199827,
                type: 'CLIENT_LEFT_CALL',
                video_quality: 'good',
                wcid: '82c70a73-e2e1-42f9-6da0-97db44b7b9ad',
              },
              {
                app: 'zoom',
                meeting_id: '87609329850',
                org_id: '2818e386-8dec-2562-9ede-5b8a0fbbdc71',
                reason: 'Network connection error.',
                site_id: '1916d52a-4a90-11e5-8b45-1258369c38a9',
                timestamp: 1674199827,
                type: 'CLIENT_DISCONNECTED_FROM_CALL',
                wcid: '82c70a73-e2e1-42f9-6da0-97db44b7b9ad',
              },
              {
                app: 'zoom',
                meeting_id: '87609329850',
                org_id: '2818e386-8dec-2562-9ede-5b8a0fbbdc71',
                site_id: '1916d52a-4a90-11e5-8b45-1258369c38a9',
                timestamp: 1674199827,
                type: 'CLIENTS_JOINED_CALL',
                wcid: '82c70a73-e2e1-42f9-6da0-97db44b7b9ad',
              },
            ],
            start: 1674153000,
            total: 3,
          },
        },
      },
      schema: resolver(
        type({
          'end?': 'number.integer',
          'limit?': 'number.integer',
          'results?': type(EventCallSchema).array(),
          'start?': 'number.integer',
          'total?': 'number.integer',
        }),
      ),
    },
  },
  description: 'Example response',
}
export const CallStatsArrayResponse = {
  content: {
    'application/json': {
      examples: {},
      schema: resolver(
        type({
          'end?': 'number',
          'limit?': 'number.integer',
          'next?': 'string',
          'results?': type(StatsCallSchema).array(),
          'start?': 'number',
          'total?': 'number.integer',
        }),
      ),
    },
  },
  description: 'Example response',
}
export const CertificateResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            cert: '-----BEGIN CERTIFICATE-----\nMIIowDQYJKoZIhvcNAQELBQE\n-----END CERTIFICATE-----',
          },
        },
      },
      schema: resolver(type({ cert: 'string' })),
    },
  },
  description: 'OK',
}
export const ClientEventsSearchResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 1513176951,
            limit: 10,
            results: [
              {
                ap: '5c5b350eb31b',
                band: '5',
                bssid: '5c5b350918f1',
                channel: 149,
                proto: 'ac',
                ssid: 'Guest',
                text: 'Status code 0 "Successful" ',
                timestamp: 1513358874.667,
                type: 'CLIENT_DNS_OK',
                type_code: 15,
                wlan_id: 'be22bba7-8e22-e1cf-5185-b880816fe2cf',
              },
            ],
            start: 1512572151,
            total: 1,
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const ClientSessionsSearchResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 1513177200,
            limit: 10,
            results: [
              {
                ap: '5c5b350e0262',
                band: '5',
                client_manufacture: 'Apple',
                connect: 1565208388,
                disconnect: 1565208448,
                duration: 60.09423865,
                mac: 'b019c66c8348',
                org_id: '3139f2c2-fac6-11e5-8156-0242ac110006',
                site_id: '70e0f468-fc13-11e5-85ad-0242ac110008',
                ssid: 'Dummy WLAN 2',
                tags: ['disassociate'],
                timestamp: 1565208448.662,
                wlan_id: '99bb4c74-f954-4f36-b844-6b030faffabc',
              },
            ],
            start: 1511967600,
            total: 100,
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const ClientsSearchResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 0,
            limit: 0,
            results: [
              {
                ap: 'string',
                band: '24',
                bssid: 'string',
                channel: 0,
                proto: 'a',
                ssid: 'string',
                text: 'string',
                timestamp: 0,
                type: 'string',
                type_code: 0,
                wlan_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              },
            ],
            start: 0,
            total: 0,
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const ConfigsHistorySearchResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 1531862583,
            limit: 10,
            results: [
              {
                channel_24: 11,
                channel_5: 100,
                radio_macs: ['5c5b352e000a', '5c5b352e000b', '5c5b352e000c'],
                radios: [
                  { band: '24', channel: 11 },
                  { band: '5', channel: 100 },
                ],
                secpolicy_violated: false,
                ssids: ['test24', 'test5'],
                ssids_24: ['test24'],
                ssids_5: ['test5'],
                timestamp: 1531855856.643369,
                version: 'apfw-0.2.14754-cersei-75c8',
                wlans: [
                  {
                    auth: 'psk',
                    bands: ['24'],
                    id: 'be22bba7-8e22-e1cf-5185-b880816fe2cf',
                    ssid: 'test24',
                    vlan_ids: ['1'],
                  },
                  {
                    auth: 'psk',
                    bands: ['5'],
                    id: 'f8c18724-4118-3487-811a-f98964988604',
                    ssid: 'test5',
                    vlan_ids: ['1'],
                  },
                ],
              },
            ],
            start: 1531776183,
            total: 1,
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const ConstApplicationsResponse = {
  content: {
    'application/json': {
      examples: {
        'Example 1': {
          value: [
            { app_id: true, group: 'Emails', key: 'all-email', name: 'All Emails' },
            {
              app_id: true,
              category: 'Collaboration',
              group: 'Emails',
              key: 'gmail',
              name: 'Gmail',
              ssr_app_id: true,
            },
            {
              app_id: true,
              category: 'Collaboration',
              group: 'Emails',
              key: 'yahoo-mail',
              name: 'Yahoo Mail',
              ssr_app_id: true,
            },
            {
              app_id: true,
              app_image_url: '',
              app_probe: true,
              category: 'FileSharing',
              group: 'File Sharing',
              key: 'dropbox',
              name: 'Dropbox',
              ssr_app_id: true,
            },
            { app_id: true, group: 'Online Backup', key: 'icloud-backup', name: 'iCloud backup' },
            {
              app_id: true,
              category: 'FileSharing',
              group: 'Peer 2 Peer',
              key: 'bit-torrent',
              name: 'BitTorrent',
              ssr_app_id: true,
            },
            { app_id: true, group: 'Social', key: 'all-social', name: 'All Socials' },
            {
              app_id: true,
              app_image_url: '',
              app_probe: true,
              category: 'SocialMedia',
              group: 'Social',
              key: 'facebook',
              name: 'Facebook',
              ssr_app_id: true,
            },
          ],
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'Example response',
}
export const ConstDeviceModelsResponse = {
  content: {
    'application/json': {
      examples: {
        'Example 1': {
          value: [
            {
              alias: 'string',
              ap_type: 'string',
              band24: { max_clients: 0, max_power: 0, min_power: 0 },
              band5: { max_clients: 0, max_power: 0, min_power: 0 },
              band6: { max_clients: 0, max_power: 0, min_power: 0 },
              ce_dfs_ok: true,
              cisco_pace: true,
              defaults: { _ports: 'string', property1: 'string', property2: 'string' },
              description: 'string',
              disallowed_channels: {
                property1: { property1: [0], property2: [0] },
                property2: { property1: [0], property2: [0] },
              },
              display: 'string',
              evolved_os: false,
              evpn_ri_type: 'string',
              experimental: false,
              extio: {
                property1: { default_dir: 'IN', input: true, output: true },
                property2: { default_dir: 'IN', input: true, output: true },
              },
              fans_pluggable: true,
              fcc_dfs_ok: true,
              ha_node0_fpc: 0,
              ha_node1_fpc: 0,
              has_11ax: true,
              has_bgp: false,
              has_compass: true,
              has_ets: false,
              has_evpn: false,
              has_ext_ant: true,
              has_extio: true,
              has_fxp0: true,
              has_ha_control: false,
              has_ha_data: false,
              has_height: true,
              has_irb: false,
              has_module_port: true,
              has_poe_out: true,
              has_scanning_radio: true,
              has_selectable_radio: true,
              has_snapshot: true,
              has_usb: true,
              has_vble: true,
              has_vc: true,
              has_wifi_band24: true,
              has_wifi_band5: true,
              has_wifi_band6: true,
              irb_disabled_by_default: false,
              max_poe_out: 0,
              max_wlans: 0,
              model: 'string',
              modular: false,
              no_shaping_rate: false,
              number_fans: 0,
              oc_device: false,
              oob_interface: 'string',
              other_dfs_ok: true,
              outdoor: true,
              packet_action_drop_only: false,
              pic: { property1: 'string', property2: 'string' },
              ports: { display: 'string', pci_address: 'string', speed: 0 },
              radios: { property1: 'string', property2: 'string' },
              shared_scanning_radio: true,
              sub_required: 'string',
              t128_device: false,
              type: 'gateway',
              unmanaged: true,
              vble: { beacon_rate: 0, beams: 0, power: 0 },
            },
          ],
        },
      },
      schema: resolver(
        type(
          type(
            type(type(ConstDeviceApSchema).or(ConstDeviceSwitchSchema)).or(
              ConstDeviceGatewaySchema,
            ),
          ).or(ConstDeviceUnknownSchema),
        ).array(),
      ),
    },
  },
  description: 'Example response',
}
export const DeviceResponse = {
  content: {
    'application/json': {
      examples: {
        ap: {
          value: {
            aeroscout: { enabled: false, host: 'string', locate_connected: true },
            ble_config: {
              beacon_enabled: true,
              beacon_rate: 0,
              beacon_rate_mode: 'default',
              beam_disabled: [0],
              eddystone_uid_adv_power: -100,
              eddystone_uid_beams: 'string',
              eddystone_uid_enabled: true,
              eddystone_uid_freq_msec: 0,
              eddystone_uid_instance: 'string',
              eddystone_uid_namespace: 'string',
              eddystone_url_adv_power: 0,
              eddystone_url_beams: 'string',
              eddystone_url_enabled: true,
              eddystone_url_freq_msec: 0,
              eddystone_url_url: 'string',
              ibeacon_adv_power: -100,
              ibeacon_beams: 'string',
              ibeacon_enabled: false,
              ibeacon_freq_msec: 0,
              ibeacon_major: 0,
              ibeacon_minor: 0,
              ibeacon_uuid: '1f89bc00-d0af-481b-82fe-a6629259a39f',
              power: 9,
              power_mode: 'string',
            },
            created_time: 0,
            deviceprofile_id: '366a0f23-8d77-404c-8908-b2e629ba0782',
            disable_eth1: false,
            disable_eth2: false,
            disable_eth3: false,
            disable_module: false,
            for_site: true,
            height: 0,
            id: '474f6eca-6276-4993-bfeb-5fcbbbba6f08',
            image1_url: 'string',
            image2_url: 'string',
            image3_url: 'string',
            iot_config: {
              A1: { enabled: false, name: 'string', output: true, pullup: 'internal', value: 0 },
              A2: { enabled: false, name: 'string', output: true, pullup: 'internal', value: 0 },
              A3: { enabled: false, name: 'string', output: true, pullup: 'internal', value: 0 },
              A4: { enabled: false, name: 'string', output: true, pullup: 'internal', value: 0 },
              DI1: { enabled: false, name: 'string', pullup: 'internal' },
              DI2: { enabled: false, name: 'string', pullup: 'internal' },
              DO: { enabled: false, name: 'string', output: true, pullup: 'internal', value: 0 },
            },
            ip_config: {
              dns: ['string'],
              dns_suffix: ['string'],
              gateway: '192.168.0.1',
              gateway6: '2001:0db8:85a3:0000:0000:8a2e:0370:7334',
              ip: '192.168.0.1',
              ip6: '2001:0db8:85a3:0000:0000:8a2e:0370:7334',
              mtu: 0,
              netmask: '192.168.0.1',
              netmask6: '2001:0db8:85a3:0000:0000:8a2e:0370:7334',
              type: 'static',
              type6: 'static',
              vlan_id: 1,
            },
            led: { brightness: 0, enabled: true },
            map_id: '09d2b626-2e4e-45ef-a3c4-e6aeb6c83db1',
            mesh: { enabled: false, group: 0, role: 'base' },
            modified_time: 0,
            name: 'string',
            notes: 'string',
            ntp_servers: ['string'],
            org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
            orientation: 0,
            orientation_overwrite: true,
            poe_passthrough: false,
            port_config: {
              property1: {
                disabled: true,
                dynamic_vlan: {
                  default_vlan_id: 0,
                  enabled: true,
                  type: 'string',
                  vlans: { property1: 'string', property2: 'string' },
                },
                enable_mac_auth: true,
                forwarding: 'all',
                mx_tunnel_id: '5f5cac07-0805-46ea-aafd-5c5729042729',
                mxtunnel_name: 'string',
                port_auth: 'none',
                port_vlan_id: 0,
                radius_config: {
                  acct_interim_interval: 0,
                  acct_servers: [{ host: 'string', port: 1813, secret: 'string' }],
                  auth_servers: [{ host: 'string', port: 1812, secret: 'string' }],
                  auth_servers_retries: 3,
                  auth_servers_timeout: 5,
                  coa_enabled: false,
                  coa_port: 3799,
                  network: 'string',
                  source_ip: 'string',
                },
                radsec: {
                  enabled: true,
                  idle_timeout: 0,
                  server_name: 'string',
                  servers: [{ host: 'string', port: 0 }],
                  use_mxedge: true,
                },
                vlan_id: 0,
                vland_ids: [0],
                wxtunnel_id: 'string',
                wxtunnel_remote_id: 'string',
              },
              property2: {
                disabled: true,
                dynamic_vlan: {
                  default_vlan_id: 0,
                  enabled: true,
                  type: 'string',
                  vlans: { property1: 'string', property2: 'string' },
                },
                enable_mac_auth: true,
                forwarding: 'all',
                mx_tunnel_id: '5f5cac07-0805-46ea-aafd-5c5729042729',
                mxtunnel_name: 'string',
                port_auth: 'none',
                port_vlan_id: 0,
                radius_config: {
                  acct_interim_interval: 0,
                  acct_servers: [{ host: 'string', port: 1813, secret: 'string' }],
                  auth_servers: [{ host: 'string', port: 1812, secret: 'string' }],
                  auth_servers_retries: 3,
                  auth_servers_timeout: 5,
                  coa_enabled: false,
                  coa_port: 3799,
                  network: 'string',
                  source_ip: 'string',
                },
                radsec: {
                  enabled: true,
                  idle_timeout: 0,
                  server_name: 'string',
                  servers: [{ host: 'string', port: 0 }],
                  use_mxedge: true,
                },
                vlan_id: 0,
                vland_ids: [0],
                wxtunnel_id: 'string',
                wxtunnel_remote_id: 'string',
              },
            },
            pwr_config: { base: 0 },
            radio_config: {
              ant_gain_24: 0,
              ant_gain_5: 0,
              ant_gain_6: 0,
              band_24: {
                allow_rrm_disable: true,
                ant_gain: 0,
                antenna_mode: 'default',
                bandwidth: 20,
                channel: 0,
                channels: [0],
                disabled: true,
                power: 0,
                power_max: 0,
                power_min: 0,
                preamble: 'short',
                usage: '24',
              },
              band_24_usage: '24',
              band_5: {
                allow_rrm_disable: true,
                ant_gain: 0,
                antenna_mode: 'default',
                bandwidth: 20,
                channel: 0,
                channels: [0],
                disabled: true,
                power: 0,
                power_max: 0,
                power_min: 0,
                preamble: 'short',
                usage: '24',
              },
              band_5_on_24_radio: {
                allow_rrm_disable: true,
                ant_gain: 0,
                antenna_mode: 'default',
                bandwidth: 20,
                channel: 0,
                channels: [0],
                disabled: true,
                power: 0,
                power_max: 0,
                power_min: 0,
                preamble: 'short',
                usage: '24',
              },
              band_6: {
                allow_rrm_disable: true,
                ant_gain: 0,
                antenna_mode: 'default',
                bandwidth: 20,
                channel: 0,
                channels: [0],
                disabled: true,
                power: 0,
                power_max: 0,
                power_min: 0,
                preamble: 'short',
                usage: '24',
              },
              scanning_enabled: true,
            },
            site_id: '72771e6a-6f5e-4de4-a5b9-1266c4197811',
            switch_config: {
              enabled: false,
              eth0: { enable_vlan: true, port_vlan_id: 0, vlan_ids: [0] },
              eth1: { enable_vlan: true, port_vlan_id: 0, vlan_ids: [0] },
              eth2: { enable_vlan: true, port_vlan_id: 0, vlan_ids: [0] },
              eth3: { enable_vlan: true, port_vlan_id: 0, vlan_ids: [0] },
              module: { enable_vlan: true, port_vlan_id: 0, vlan_ids: [0] },
              wds: { enable_vlan: true, port_vlan_id: 0, vlan_ids: [0] },
            },
            usb_config: {
              cacert: 'string',
              channel: 0,
              enabled: true,
              host: 'string',
              port: 0,
              type: 'imagotag',
              verify_cert: true,
            },
            vars: {},
            x: 0,
            y: 0,
          },
        },
        gateway: {
          value: {
            additional_config_cmds: ['set snmp community public'],
            created_time: 0,
            deviceprofile_id: '6f4bf402-45f9-2a56-6c8b-7f83d3bc98e9',
            dhcpd_config: {
              corp: {
                dns_servers: ['8.8.8.8', '4.4.4.4'],
                dns_suffix: ['.mist.local', '.mist.com'],
                fixed_bindings: { '5684dae9ac8b': { ip: '192.168.70.35', name: 'John' } },
                gateway: '192.168.70.1',
                ip_end: '192.168.70.200',
                ip_start: '192.168.70.100',
                type: 'local',
              },
              enabled: true,
            },
            extra_routes: { '0.0.0.0/0': { via: '10.2.1.1' } },
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            image1_url: 'https://url/to/image.png',
            ip_configs: { corp: { ip: '192.168.10.1', type: 'static' } },
            managed: false,
            modified_time: 0,
            name: 'corp-a135',
            networks: {},
            ntp_servers: ['pool.ntp.org', 'time.google.com'],
            oob_ip_config: { ip: '192.168.50.3', netmask: '255.255.255.0', type: 'static' },
            org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            port_config: {
              'cl-0/0/1': {
                ip_config: { type: 'pppoe' },
                usage: 'wan',
                wan_config: { backup_only: true },
              },
              'ge-0/0/0': { ip_config: { type: 'dhcp' }, usage: 'wan' },
              'ge-0/0/0,ge-7/0/0': { clustered: true, ip_config: {}, reth_idx: 3, usage: 'wan' },
              'ge-0/0/1-5': { usage: 'lan' },
              'ge-0/0/7': { ip_config: { type: 'static' }, usage: 'wan' },
            },
            port_forward: {
              'remote-ssh': {
                ip_port: '10.2.5.3',
                ip_range: '10.2.5.1/32-10.2.5.20/32',
                protocol: 'tcp',
              },
            },
            site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            vars: { RADIUS_IP1: '172.31.2.5', RADIUS_SECRET: '11s64632d' },
          },
        },
        switch: {
          value: {
            additional_config_cmds: ['set snmp community public'],
            created_time: 0,
            deviceprofile_id: '6f4bf402-45f9-2a56-6c8b-7f83d3bc98e9',
            disable_auto_config: false,
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            image1_url: 'https://url/to/image.png',
            ip_config: {
              dns: ['8.8.8.8', '4.4.4.4'],
              dns_suffix: ['.mist.local', '.mist.com'],
              gateway: '10.2.1.254',
              ip: '10.2.1.1',
              netmask: '255.255.255.0',
              network: 'default',
              type: 'static',
            },
            managed: false,
            modified_time: 0,
            name: 'corp-a135',
            networks: {},
            notes: 'slightly off center',
            ntp_servers: ['pool.ntp.org', 'time.google.com'],
            oob_ip_config: {},
            org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            other_ip_configs: {
              guest: { ip: '10.3.3.1', netmask: '255.255.255.0', type: 'static' },
            },
            port_config: {
              '*': { usage: 'default' },
              'ge-0/0/0': { aggregated: true, description: 'to dist-sw-01', usage: 'uplink' },
              'ge-0/0/1': { dynamic_usage: 'dynamic', usage: 'default' },
              'ge-0/0/8-16,ge-1/0/0-47': { usage: 'ap' },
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
            role: 'access',
            site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            vars: { RADIUS_IP1: '172.31.2.5', RADIUS_SECRET: '11s64632d' },
          },
        },
      },
      schema: resolver(type(type(DeviceApSchema).or(DeviceSwitchSchema)).or(DeviceGatewaySchema)),
    },
  },
  description: 'OK',
}
export const DeviceConfigCmdResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: { cli: ['set system hostname corp-a135'] } } },
      schema: resolver(type({ cli: 'string[]' })),
    },
  },
  description: 'OK',
}
export const DeviceIotResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: { A1: 1, DO: 0 } } },
      schema: resolver(
        type({ '[string]': 'number.integer' }).describe(
          'The property key is the IoT port name (e.g. "A1")',
        ),
      ),
    },
  },
  description: 'OK',
}
export const DeviceMetricResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 1604347200,
            interval: 3600,
            limit: 168,
            page: 1,
            results: [
              10, 11, 12, 12, 10, 9, 9, 9, 10, 10, 11, 11, 11, 11, 11, 11, 11, 10, 11, 11, 10, 11,
              11, 10,
            ],
            rt: [
              '2020-11-01T20:00:00Z',
              '2020-11-01T21:00:00Z',
              '2020-11-01T22:00:00Z',
              '2020-11-01T23:00:00Z',
              '2020-11-02T00:00:00Z',
              '2020-11-02T01:00:00Z',
              '2020-11-02T02:00:00Z',
              '2020-11-02T03:00:00Z',
              '2020-11-02T04:00:00Z',
              '2020-11-02T05:00:00Z',
              '2020-11-02T06:00:00Z',
              '2020-11-02T07:00:00Z',
              '2020-11-02T08:00:00Z',
              '2020-11-02T09:00:00Z',
              '2020-11-02T10:00:00Z',
              '2020-11-02T11:00:00Z',
              '2020-11-02T12:00:00Z',
              '2020-11-02T13:00:00Z',
              '2020-11-02T14:00:00Z',
              '2020-11-02T15:00:00Z',
              '2020-11-02T16:00:00Z',
              '2020-11-02T17:00:00Z',
              '2020-11-02T18:00:00Z',
              '2020-11-02T19:00:00Z',
            ],
            start: 1604260800,
          },
        },
      },
      schema: resolver(
        type({
          end: 'number.integer',
          interval: 'number.integer',
          results: type('string | number.integer').array(),
          'rt?': 'string[]',
          start: 'number.integer',
        }),
      ),
    },
  },
  description: 'OK',
}
export const DeviceOtherResponse = {
  content: {
    'application/json': {
      examples: {
        'Example 1': {
          value: {
            created_time: 1676983730,
            device_mac: '001122334455',
            id: 'ae9dee49-69e7-4710-a114-5b827a777738',
            mac: '5c5b35000018',
            model: 'AP41',
            modified_time: 1676983730,
            name: 'hallway',
            org_id: '2818e386-8dec-2562-9ede-5b8a0fbbdc71',
            serial: 'FXLH2015150025',
            site_id: '4ac1dcf4-9d8b-7211-65c4-057819f0862b',
            vendor: 'cradlepoint',
          },
        },
      },
      schema: resolver(DeviceOtherSchema),
    },
  },
  description: 'Example response',
}
export const DeviceOtherArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'Example 1': {
          value: [
            {
              created_time: 1676983730,
              device_mac: '001122334455',
              id: 'ae9dee49-69e7-4710-a114-5b827a777738',
              mac: '5c5b35000018',
              model: 'AP41',
              modified_time: 1676983730,
              name: 'hallway',
              org_id: '2818e386-8dec-2562-9ede-5b8a0fbbdc71',
              serial: 'FXLH2015150025',
              site_id: '4ac1dcf4-9d8b-7211-65c4-057819f0862b',
              vendor: 'cradlepoint',
            },
          ],
        },
      },
      schema: resolver(type(DeviceOtherSchema).array()),
    },
  },
  description: 'Example response',
}
export const DeviceOtherStatsResponse = {
  content: {
    'application/json': {
      examples: {
        'Example 1': {
          value: {
            last_config: 1675392788,
            last_seen: 1675843629,
            mac: '5c5b35000018',
            uptime: 20296,
            vendor: 'cradlepoint',
            vendor_specific: {},
            version: '7.22.70',
          },
        },
      },
      schema: resolver(StatsDeviceOtherSchema),
    },
  },
  description: 'Example response',
}
export const DeviceRadioChannelsResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            band24_40mhz_allowed: false,
            band24_channels: {
              '20': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              '40': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
            },
            band24_enabled: true,
            band5_channels: {
              '20': [
                36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136,
                140, 144, 149, 153, 157, 161, 165,
              ],
              '40': [
                36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136,
                140, 144, 149, 153, 157, 161,
              ],
              '80': [
                36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136,
                140, 144, 149, 153, 157, 161,
              ],
              dfs: [52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140, 144],
              outdoor: [
                36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136,
                140, 144, 149, 153, 157, 161, 165,
              ],
            },
            band5_enabled: true,
            certified: true,
            code: 840,
            dfs_ok: true,
            key: 'US',
            name: 'United States',
            uses: 'US_FCC',
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const DeviceUpgradeResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            counts: { downloaded: 0, failed: 0, reboot_in_progress: 0, rebooted: 0, total: 0 },
            enable_p2p: true,
            force: true,
            id: '473f6eca-6276-4993-bfeb-53cbbbba6f18',
            start_time: 0,
            status: 'created',
            strategy: 'big_bang',
            target_version: 'string',
          },
        },
      },
      schema: resolver(DeviceUpgradeResponseSchema),
    },
  },
  description: 'OK',
}
export const DeviceUpgradeArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              counts: {
                download_requested: 0,
                downloaded: 0,
                failed: 0,
                reboot_in_progress: 0,
                rebooted: 0,
                skipped: 0,
                total: 0,
              },
              enable_p2p: true,
              force: true,
              id: '472f6eca-6276-4993-bfeb-53cbbbba6f28',
              start_time: 0,
              status: 'created',
              strategy: 'big_bang',
              target_version: 'string',
            },
          ],
        },
      },
      schema: resolver(type(DeviceUpgradeResponseSchema).array()),
    },
  },
  description: 'Example response',
}
export const DeviceVersionResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            { model: 'AP41', tag: 'stable', version: 'v0.1.543' },
            { model: 'AP21', version: 'v0.1.545' },
          ],
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const DeviceprofileResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            aeroscout: { enabled: true, host: 'string' },
            ble_config: {
              beacon_enabled: true,
              beacon_rate: 0,
              beacon_rate_mode: 'default',
              beam_disabled: [0],
              eddystone_uid_adv_power: -100,
              eddystone_uid_beams: 'string',
              eddystone_uid_enabled: true,
              eddystone_uid_freq_msec: 0,
              eddystone_uid_instance: 'string',
              eddystone_uid_namespace: 'string',
              eddystone_url_adv_power: 0,
              eddystone_url_beams: 'string',
              eddystone_url_enabled: true,
              eddystone_url_freq_msec: 0,
              eddystone_url_url: 'string',
              ibeacon_adv_power: -100,
              ibeacon_beams: 'string',
              ibeacon_enabled: true,
              ibeacon_freq_msec: 0,
              ibeacon_major: 0,
              ibeacon_minor: 0,
              ibeacon_uuid: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              power: 1,
              power_mode: 'string',
            },
            created_time: 0,
            disable_eth1: true,
            disable_module: true,
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            ip_config: {
              dns: ['string'],
              dns_suffix: ['string'],
              gateway: '192.168.0.1',
              gateway6: '2001:0db8:85a3:0000:0000:8a2e:0370:7334',
              ip: '192.168.0.1',
              ip6: '2001:0db8:85a3:0000:0000:8a2e:0370:7334',
              mtu: 0,
              netmask: '192.168.0.1',
              netmask6: '2001:0db8:85a3:0000:0000:8a2e:0370:7334',
              type: 'static',
              type6: 'static',
              vlan_id: 1,
            },
            mesh: { enabled: true, group: 0, role: 'base' },
            modified_time: 0,
            name: 'string',
            org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            poe_passthrough: true,
            radio_config: {
              ant_gain_24: 0,
              ant_gain_5: 0,
              band_24: {
                allow_rrm_disable: true,
                antenna_mode: 'default',
                bandwidth: 20,
                channel: 0,
                disabled: true,
                power: 0,
                power_max: 0,
                power_min: 0,
                preamble: 'auto',
                usage: '24',
              },
              band_24_usage: '24',
              band_5: {
                allow_rrm_disable: true,
                antenna_mode: 'default',
                bandwidth: 20,
                channel: 0,
                disabled: true,
                power: 0,
                power_max: 0,
                power_min: 0,
                preamble: 'auto',
                usage: '24',
              },
              band_5_on_24_radio: {
                allow_rrm_disable: true,
                antenna_mode: 'default',
                bandwidth: 20,
                channel: 0,
                disabled: true,
                power: 0,
                power_max: 0,
                power_min: 0,
                preamble: 'auto',
                usage: '24',
              },
              scanning_enabled: true,
            },
            site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            switch_config: {
              enabled: true,
              eth0: { port_vlan_id: 1, vlan_ids: [0] },
              eth1: { port_vlan_id: 1, vlan_ids: [0] },
              eth2: { port_vlan_id: 1, vlan_ids: [0] },
              eth3: { port_vlan_id: 1, vlan_ids: [0] },
              module: { port_vlan_id: 1, vlan_ids: [0] },
              wds: { port_vlan_id: 1, vlan_ids: [0] },
            },
            usb_config: {
              cacert: 'string',
              channel: 0,
              enabled: true,
              host: 'string',
              port: 0,
              type: 'imagotag',
              verify_cert: true,
            },
          },
        },
      },
      schema: resolver(DeviceprofileSchema),
    },
  },
  description: 'OK',
}
export const DeviceprofilesArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              aeroscout: { enabled: false, host: 'string', locate_connected: true },
              ble_config: {
                beacon_enabled: true,
                beacon_rate: 0,
                beacon_rate_mode: 'default',
                beam_disabled: [0],
                eddystone_uid_adv_power: -100,
                eddystone_uid_beams: 'string',
                eddystone_uid_enabled: true,
                eddystone_uid_freq_msec: 0,
                eddystone_uid_instance: 'string',
                eddystone_uid_namespace: 'string',
                eddystone_url_adv_power: 0,
                eddystone_url_beams: 'string',
                eddystone_url_enabled: true,
                eddystone_url_freq_msec: 0,
                eddystone_url_url: 'string',
                ibeacon_adv_power: -100,
                ibeacon_beams: 'string',
                ibeacon_enabled: false,
                ibeacon_freq_msec: 0,
                ibeacon_major: 0,
                ibeacon_minor: 0,
                ibeacon_uuid: '1f89bc00-d0af-481b-82fe-a6629259a39f',
                power: 9,
                power_mode: 'string',
              },
              created_time: 0,
              disable_eth1: false,
              disable_eth2: false,
              disable_eth3: false,
              disable_module: false,
              for_site: true,
              height: 0,
              id: '471f6eca-6276-4993-bfeb-53cbbbba6f38',
              iot_config: {
                A1: { enabled: false, name: 'string', output: true, pullup: 'internal' },
                A2: { enabled: false, name: 'string', output: true, pullup: 'internal' },
                A3: { enabled: false, name: 'string', output: true, pullup: 'internal' },
                A4: { enabled: false, name: 'string', output: true, pullup: 'internal' },
                DI1: { enabled: false, name: 'string', pullup: 'internal' },
                DI2: { enabled: false, name: 'string', pullup: 'internal' },
                DO: { enabled: false, name: 'string', output: true, pullup: 'internal', value: 0 },
              },
              ip_config: {
                dns: ['string'],
                dns_suffix: ['string'],
                gateway: '192.168.0.1',
                gateway6: '2001:0db8:85a3:0000:0000:8a2e:0370:7334',
                ip: '192.168.0.1',
                ip6: '2001:0db8:85a3:0000:0000:8a2e:0370:7334',
                mtu: 0,
                netmask: '192.168.0.1',
                netmask6: '2001:0db8:85a3:0000:0000:8a2e:0370:7334',
                type: 'static',
                type6: 'static',
                vlan_id: 1,
              },
              led: { brightness: 0, enabled: true },
              map_id: '09d2b626-2e4e-45ef-a3c4-e6aeb6c83db1',
              mesh: { enabled: false, group: 0, role: 'base' },
              modified_time: 0,
              name: 'string',
              notes: 'string',
              ntp_servers: ['string'],
              org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
              orientation: 0,
              orientation_overwrite: true,
              poe_passthrough: false,
              port_config: {
                property1: {
                  disabled: true,
                  dynamic_vlan: {
                    default_vlan_id: 0,
                    enabled: true,
                    type: 'string',
                    vlans: { property1: 'string', property2: 'string' },
                  },
                  enable_mac_auth: true,
                  forwarding: 'all',
                  mx_tunnel_id: '5f5cac07-0805-46ea-aafd-5c5729042729',
                  mxtunnel_name: 'string',
                  port_auth: 'none',
                  port_vlan_id: 0,
                  radius_config: {
                    acct_interim_interval: 0,
                    acct_servers: [{ host: 'string', port: 1813, secret: 'string' }],
                    auth_servers: [{ host: 'string', port: 1812, secret: 'string' }],
                    auth_servers_retries: 3,
                    auth_servers_timeout: 5,
                  },
                  radsec: {
                    enabled: true,
                    server_name: 'string',
                    servers: [{ host: 'string', port: 0 }],
                    use_mxedge: true,
                  },
                  vlan_id: 0,
                  vland_ids: [0],
                  wxtunnel_id: 'string',
                  wxtunnel_remote_id: 'string',
                },
                property2: {
                  disabled: true,
                  dynamic_vlan: {
                    default_vlan_id: 0,
                    enabled: true,
                    type: 'string',
                    vlans: { property1: 'string', property2: 'string' },
                  },
                  enable_mac_auth: true,
                  forwarding: 'all',
                  mx_tunnel_id: '5f5cac07-0805-46ea-aafd-5c5729042729',
                  mxtunnel_name: 'string',
                  port_auth: 'none',
                  port_vlan_id: 0,
                  radius_config: {
                    acct_interim_interval: 0,
                    acct_servers: [{ host: 'string', port: 1813, secret: 'string' }],
                    auth_servers: [{ host: 'string', port: 1812, secret: 'string' }],
                    auth_servers_retries: 3,
                    auth_servers_timeout: 5,
                  },
                  radsec: {
                    enabled: true,
                    server_name: 'string',
                    servers: [{ host: 'string', port: 0 }],
                    use_mxedge: true,
                  },
                  vlan_id: 0,
                  vland_ids: [0],
                  wxtunnel_id: 'string',
                  wxtunnel_remote_id: 'string',
                },
              },
              pwr_config: { base: 0 },
              radio_config: {
                ant_gain_24: 0,
                ant_gain_5: 0,
                band_24: {
                  allow_rrm_disable: true,
                  ant_gain: 0,
                  antenna_mode: 'default',
                  bandwidth: 20,
                  channel: 0,
                  channels: [0],
                  disabled: true,
                  power: 0,
                  power_max: 0,
                  power_min: 0,
                  preamble: 'short',
                  usage: '24',
                },
                band_24_usage: '24',
                band_5: {
                  allow_rrm_disable: true,
                  ant_gain: 0,
                  antenna_mode: 'default',
                  bandwidth: 20,
                  channel: 0,
                  channels: [0],
                  disabled: true,
                  power: 0,
                  power_max: 0,
                  power_min: 0,
                  preamble: 'short',
                  usage: '24',
                },
                band_5_on_24_radio: {
                  allow_rrm_disable: true,
                  ant_gain: 0,
                  antenna_mode: 'default',
                  bandwidth: 20,
                  channel: 0,
                  channels: [0],
                  disabled: true,
                  power: 0,
                  power_max: 0,
                  power_min: 0,
                  preamble: 'short',
                  usage: '24',
                },
                scanning_enabled: true,
              },
              site_id: '72771e6a-6f5e-4de4-a5b9-1266c4197811',
              switch_config: {
                enabled: false,
                eth0: { enable_vlan: true, port_vlan_id: 0, vlan_ids: [0] },
                eth1: { enable_vlan: true, port_vlan_id: 0, vlan_ids: [0] },
                eth2: { enable_vlan: true, port_vlan_id: 0, vlan_ids: [0] },
                eth3: { enable_vlan: true, port_vlan_id: 0, vlan_ids: [0] },
                module: { enable_vlan: true, port_vlan_id: 0, vlan_ids: [0] },
                wds: { enable_vlan: true, port_vlan_id: 0, vlan_ids: [0] },
              },
              usb_config: {
                cacert: 'string',
                channel: 0,
                enabled: true,
                host: 'string',
                port: 0,
                type: 'imagotag',
                verify_cert: true,
              },
              vars: {},
              x: 0,
              y: 0,
            },
          ],
        },
      },
      schema: resolver(type(DeviceprofileSchema).array()),
    },
  },
  description: 'Example response',
}
export const DevicesArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              aeroscout: { enabled: true, host: 'string' },
              ble_config: {
                beacon_enabled: true,
                beacon_rate: 0,
                beacon_rate_mode: 'string',
                beam_disabled: [0],
                eddystone_uid_adv_power: -100,
                eddystone_uid_beams: 'string',
                eddystone_uid_enabled: true,
                eddystone_uid_freq_msec: 0,
                eddystone_uid_instance: 'string',
                eddystone_uid_namespace: 'string',
                eddystone_url_adv_power: 0,
                eddystone_url_beams: 'string',
                eddystone_url_enabled: true,
                eddystone_url_freq_msec: 0,
                eddystone_url_url: 'string',
                ibeacon_adv_power: -100,
                ibeacon_beams: 'string',
                ibeacon_enabled: true,
                ibeacon_freq_msec: 0,
                ibeacon_major: 0,
                ibeacon_minor: 0,
                ibeacon_uuid: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                power: 0,
                power_mode: 'string',
              },
              created_time: 0,
              deviceprofile_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              disable_eth1: true,
              disable_eth2: true,
              disable_eth3: true,
              disable_module: true,
              height: 0,
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              image1_url: 'string',
              iot_config: {
                A1: {
                  enabled: true,
                  name: 'string',
                  output: true,
                  pullup: 'internal',
                  value: true,
                },
                A2: {
                  enabled: true,
                  name: 'string',
                  output: true,
                  pullup: 'internal',
                  value: true,
                },
                A3: {
                  enabled: true,
                  name: 'string',
                  output: true,
                  pullup: 'internal',
                  value: true,
                },
                A4: {
                  enabled: true,
                  name: 'string',
                  output: true,
                  pullup: 'internal',
                  value: true,
                },
                DI1: { enabled: true, name: 'string', pullup: 'internal', value: true },
                DI2: { enabled: true, name: 'string', pullup: 'internal', value: true },
                DO: {
                  enabled: true,
                  name: 'string',
                  output: true,
                  pullup: 'internal',
                  value: true,
                },
              },
              ip_config: {
                dns: ['string'],
                dns_suffix: ['string'],
                gateway: 'string',
                gateway6: 'string',
                ip: 'string',
                ip6: 'string',
                mtu: 0,
                netmask: 'string',
                netmask6: 'string',
                type: 'static',
                type6: 'string',
                vlan_id: 1,
              },
              led: { brightness: 0, enabled: true },
              map_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              mesh: { enabled: true, group: 0, role: 'base' },
              modified_time: 0,
              name: 'string',
              notes: 'string',
              ntp_servers: ['string'],
              org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              orientation: 0,
              orientation_overwrite: true,
              poe_passthrough: true,
              pwr_config: { base: 0 },
              radio_config: {
                ant_gain_24: 0,
                ant_gain_5: 0,
                band_24: {
                  allow_rrm_disable: true,
                  antenna_mode: 'default',
                  bandwidth: 0,
                  channel: 0,
                  disabled: true,
                  power: 0,
                  power_max: 0,
                  power_min: 0,
                  preamble: 'auto',
                  usage: 'string',
                },
                band_24_usage: '24',
                band_5: {
                  allow_rrm_disable: true,
                  antenna_mode: 'default',
                  bandwidth: 0,
                  channel: 0,
                  disabled: true,
                  power: 0,
                  power_max: 0,
                  power_min: 0,
                  preamble: 'auto',
                  usage: 'string',
                },
                band_5_on_24_radio: {
                  allow_rrm_disable: true,
                  antenna_mode: 'default',
                  bandwidth: 0,
                  channel: 0,
                  disabled: true,
                  power: 0,
                  power_max: 0,
                  power_min: 0,
                  preamble: 'auto',
                  usage: 'string',
                },
                scanning_enabled: true,
              },
              site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              switch_config: {
                enabled: true,
                eth0: { port_vlan_id: 1, vlan_ids: [0] },
                eth1: { port_vlan_id: 1, vlan_ids: [0] },
                eth2: { port_vlan_id: 1, vlan_ids: [0] },
                eth3: { port_vlan_id: 1, vlan_ids: [0] },
                module: { port_vlan_id: 1, vlan_ids: [0] },
                wds: { port_vlan_id: 1, vlan_ids: [0] },
              },
              usb_config: {
                cacert: 'string',
                channel: 0,
                enabled: true,
                host: 'string',
                port: 0,
                type: 'string',
                verify_cert: true,
              },
              vars: {},
              x: 0,
              y: 0,
            },
          ],
        },
      },
      schema: resolver(
        type(type(type(DeviceApSchema).or(DeviceSwitchSchema)).or(DeviceGatewaySchema)).array(),
      ),
    },
  },
  description: 'OK',
}
export const DevicesArrayStatsResponse = {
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
              fwupdate: { progress: 10, status: 'inprogress', status_id: 5, timestamp: 1428949501 },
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
                    { local_sid: 31, remote_id: 'vpn1', remote_sid: 13, state: 'established' },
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
              fwupdate: { progress: 10, status: 'inprogress', status_id: 5, timestamp: 1428949501 },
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
                    { local_sid: 31, remote_id: 'vpn1', remote_sid: 13, state: 'established' },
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
        type(
          type(type(StatsDeviceApSchema).or(StatsDeviceSwitchSchema)).or(StatsDeviceGatewaySchema),
        ).array(),
      ),
    },
  },
  description: 'OK',
}
export const DevicesEventsSearchResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 0,
            limit: 0,
            next: 'string',
            results: [
              {
                ap: '5c5b351e13b5',
                apfw: '5c5b351e13b5',
                model: 'BT11-WW',
                org_id: '4ac1dcf4-9d8b-7211-65c4-057819f0862a',
                site_id: '4ac1dcf4-9d8b-7211-65c4-057819f0862b',
                text: 'Succeeding DNS query from 172.29.101.134 to 172.29.101.7 for "portal.mistsys.com" on vlan 1, id 60224',
                timestamp: 1547235620.89,
                type: 'CLIENT_DNS_OK',
              },
            ],
            start: 0,
            total: 0,
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const DevicesSearchResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 0,
            limit: 0,
            next: 'string',
            results: [
              {
                hostname: [
                  'AP41-STB-3E5299-WH-2001',
                  'AP41-STB-3E5299-WH-50',
                  'AP41-STB-3E5299',
                  '5c5b353e5299',
                ],
                ip: '10.2.16.205',
                lldp_mgmt_addr: '10.2.10.139',
                lldp_port_desc: 'GigabitEthernet1/0/1',
                lldp_port_id: 'Gi1/0/1',
                lldp_system_desc:
                  'Cisco IOS Software, C2960S Software (C2960S-UNIVERSALK9-M), Version 15.2(1)E1, RELEASE SOFTWARE (fc2)\nTechnical Support: http://www.cisco.com/techsupport\nCopyright (c) 1986-2013 by Cisco Systems, Inc.\nCompiled Fri 22-Nov-13 07:10 by prod_rel_team',
                lldp_system_name: 'ME-DC-1-ACC-SW',
                mac: '5c5b353e5299',
                model: 'AP41',
                mxedge_id: '00000000-0000-0000-1000-43a81f238391',
                mxtunnel_status: 'down',
                org_id: '6748cfa6-4e12-11e6-9188-0242ac110007',
                site_id: 'a8178443-ecb5-461c-b854-f16627619ab3',
                sku: 'AP41-US',
                timestamp: 1596588619.007,
                uptime: 85280,
                version: '0.7.20216',
              },
            ],
            start: 0,
            total: 0,
          },
        },
      },
      schema: resolver(
        type({
          end: 'number.integer',
          limit: 'number.integer',
          'next?': 'string',
          results: type(
            type(type(DeviceSearchApSchema).or(DeviceSearchSwitchGatewaySchema)).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          start: 'number.integer',
          total: 'number.integer',
        }),
      ),
    },
  },
  description: 'OK',
}
export const EventsFastroamResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 1501023379,
            limit: 2,
            next: '/api/v1/sites/dca0a44b-324c-11e6-a776-0243ad110007/events/fast_roam?type=success&start=1428939600&end=1428949600&limit=200&token=AAAAEgAIAAVVJh4hF8AAAARzc2lkAH%2F%2F%2F%2F0%3D',
            results: [
              {
                ap_mac: '5c5b350e040b',
                client_mac: 'dc2b2a3fb13d',
                fromap: '5c5b350e0569',
                latency: 0.1874195,
                ssid: 'marvis_test',
                subtype: 'CLIENT_AUTHENTICATED_11R',
                timestamp: 1501000002283782,
              },
            ],
            start: 1500940800,
          },
        },
      },
      schema: resolver(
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
                'type?': type(
                  "'success' | 'fail' | 'none' | 'poor' | 'pingpong' | 'slow'",
                ).describe('success / fail / none / poor/ pingpong / slow'),
              }),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          start: 'number.integer',
        }),
      ),
    },
  },
  description: 'OK',
}
export const EventsInterferenceResponse = {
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
                ap_id: '00000000-0000-0000-1000-5c5b359e4fe0',
                band: 5,
                channel_util: 0.03,
                channels: [1, 2, 5],
                rssi: -64,
                source: 'Microwave Oven',
                timestamp: 1428939600,
              },
            ],
            start: 1428939600,
            total: 135,
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const EventsSearchResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 0,
            limit: 0,
            results: [
              {
                ap: 'string',
                band: '24',
                bssid: 'string',
                channel: 0,
                proto: 'a',
                ssid: 'string',
                text: 'string',
                timestamp: 0,
                type: 'string',
                type_code: 0,
                wlan_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              },
            ],
            start: 0,
            total: 0,
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const EvpnTopologyResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            id: '9197ec96-4c8d-529f-c595-035895e688b2',
            name: 'CC',
            pod_names: { '1': 'default', '2': 'default' },
            switches: [
              {
                downlink_ips: ['10.255.240.6', '10.255.240.8'],
                downlinks: ['5c5b35000007', '5c5b35000008'],
                evpn_id: 1,
                mac: '5c5b35000003',
                model: 'QFX10002-36Q',
                role: 'collapsed-core',
                uplinks: ['5c5b35000005', '5c5b35000006'],
              },
            ],
          },
        },
      },
      schema: resolver(JunosEvpnTopologySchema),
    },
  },
  description: 'Example response',
}
export const FileResponse = {
  content: { 'application/json': { schema: resolver(type('File').describe('File')) } },
  description: 'OK',
}
export const GatewaytemplateResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            additional_config_cmds: ['string'],
            bgp_config: {
              property1: {
                auth_key: 'string',
                bfd_minimum_interval: 0,
                communities: [{ id: 'string', local_preference: 0, vpn_name: 'string' }],
                export: 'string',
                export_policy: 'string',
                graceful_restart_time: 0,
                hold_time: 90,
                import: 'string',
                import_policy: 'string',
                local_as: 0,
                neighbor_as: 0,
                neighbors: {
                  property1: {
                    export_policy: 'string',
                    hold_time: 90,
                    import_policy: 'string',
                    multihop_ttl: 0,
                    neighbor_as: 0,
                  },
                  property2: {
                    export_policy: 'string',
                    hold_time: 90,
                    import_policy: 'string',
                    multihop_ttl: 0,
                    neighbor_as: 0,
                  },
                },
                networks: ['string'],
                type: 'internal',
                via: 'wan',
                wan_name: 'string',
              },
              property2: {
                auth_key: 'string',
                bfd_minimum_interval: 0,
                communities: [{ id: 'string', local_preference: 0, vpn_name: 'string' }],
                export: 'string',
                export_policy: 'string',
                graceful_restart_time: 0,
                hold_time: 90,
                import: 'string',
                import_policy: 'string',
                local_as: 0,
                neighbor_as: 0,
                neighbors: {
                  property1: {
                    export_policy: 'string',
                    hold_time: 90,
                    import_policy: 'string',
                    multihop_ttl: 0,
                    neighbor_as: 0,
                  },
                  property2: {
                    export_policy: 'string',
                    hold_time: 90,
                    import_policy: 'string',
                    multihop_ttl: 0,
                    neighbor_as: 0,
                  },
                },
                networks: ['string'],
                type: 'internal',
                via: 'wan',
                wan_name: 'string',
              },
            },
            created_time: 0,
            dhcpd_config: {
              property1: {
                dns_servers: ['192.168.0.1'],
                dns_suffix: ['string'],
                fixed_bindings: {
                  property1: { ip: '192.168.0.1', name: 'string' },
                  property2: { ip: '192.168.0.1', name: 'string' },
                },
                gateway: '192.168.0.1',
                ip_end: '192.168.0.1',
                ip_start: '192.168.0.1',
                servers: ['192.168.0.1'],
                type: 'local',
              },
              property2: {
                dns_servers: ['192.168.0.1'],
                dns_suffix: ['string'],
                fixed_bindings: {
                  property1: { ip: '192.168.0.1', name: 'string' },
                  property2: { ip: '192.168.0.1', name: 'string' },
                },
                gateway: '192.168.0.1',
                ip_end: '192.168.0.1',
                ip_start: '192.168.0.1',
                servers: ['192.168.0.1'],
                type: 'local',
              },
            },
            extra_routes: { property1: { via: '192.168.0.1' }, property2: { via: '192.168.0.1' } },
            gateway_matching: {
              enable: true,
              rules: [
                {
                  additional_config_cmds: ['string'],
                  name: 'string',
                  port_config: {
                    property1: {
                      ae_disable_lacp: true,
                      ae_idx: 0,
                      aggregated: false,
                      description: 'string',
                      disable_autoneg: false,
                      duplex: 'auto',
                      dynamic_usage: 'string',
                      esilag: true,
                      mtu: 1514,
                      no_local_overwrite: true,
                      poe_disabled: false,
                      speed: 'auto',
                      usage: 'string',
                    },
                    property2: {
                      ae_disable_lacp: true,
                      ae_idx: 0,
                      aggregated: false,
                      description: 'string',
                      disable_autoneg: false,
                      duplex: 'auto',
                      dynamic_usage: 'string',
                      esilag: true,
                      mtu: 1514,
                      no_local_overwrite: true,
                      poe_disabled: false,
                      speed: 'auto',
                      usage: 'string',
                    },
                  },
                  property1: 'string',
                  property2: 'string',
                },
              ],
            },
            id: '497f6eca-6276-4999-bfeb-53cbbbba6f08',
            ip_configs: {
              property1: { ip: '192.168.0.1', netmask: '/24' },
              property2: { ip: '192.168.0.1', netmask: '/24' },
            },
            modified_time: 0,
            name: 'string',
            networks: {
              property1: {
                created_time: 0,
                disallow_mist_services: false,
                gateway: '192.168.70.1',
                hosts: {
                  property1: {
                    external_ips: '172.16.10.32-172.16.10.35',
                    ips: '192.168.70.32-192.168.70.35',
                  },
                  property2: {
                    external_ips: '172.16.10.32-172.16.10.35',
                    ips: '192.168.70.32-192.168.70.35',
                  },
                },
                id: '497f6eca-6276-4992-bfeb-53cbbbba6f08',
                internal_access: { enabled: true },
                internet_access: {
                  create_simple_service_policy: false,
                  destination_nat: {
                    property1: { internal_ip: 'string', name: 'string', port: 'string' },
                    property2: { internal_ip: 'string', name: 'string', port: 'string' },
                  },
                  enabled: true,
                  restricted: false,
                  static_nat: {
                    property1: { internal_ip: 'string', name: 'string' },
                    property2: { internal_ip: 'string', name: 'string' },
                  },
                },
                isolation: true,
                modified_time: 0,
                name: 'string',
                org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
                subnet: '192.168.70.0/24',
                tenants: { property1: { addresses: 'string' }, property2: { addresses: 'string' } },
                vlan_id: 0,
                vpn_access: {
                  property1: {
                    allow_ping: true,
                    destination_nat: {
                      property1: { name: 'string', port: 'string', to: 'string' },
                      property2: { name: 'string', port: 'string', to: 'string' },
                    },
                    nat_pool: 'string',
                    routed: true,
                    source_nat: { exteral_ip: 'string' },
                    static_nat: {
                      property1: { name: 'string', to: 'string' },
                      property2: { name: 'string', to: 'string' },
                    },
                    summarized_nat_pool: 'string',
                  },
                  property2: {
                    allow_ping: true,
                    destination_nat: {
                      property1: { name: 'string', port: 'string', to: 'string' },
                      property2: { name: 'string', port: 'string', to: 'string' },
                    },
                    nat_pool: 'string',
                    routed: true,
                    source_nat: { exteral_ip: 'string' },
                    static_nat: {
                      property1: { name: 'string', to: 'string' },
                      property2: { name: 'string', to: 'string' },
                    },
                    summarized_nat_pool: 'string',
                  },
                },
              },
              property2: {
                created_time: 0,
                disallow_mist_services: false,
                gateway: '192.168.70.1',
                hosts: {
                  property1: {
                    external_ips: '172.16.10.32-172.16.10.35',
                    ips: '192.168.70.32-192.168.70.35',
                  },
                  property2: {
                    external_ips: '172.16.10.32-172.16.10.35',
                    ips: '192.168.70.32-192.168.70.35',
                  },
                },
                id: '497f6eca-6276-4991-bfeb-53cbbbba6f08',
                internal_access: { enabled: true },
                internet_access: {
                  create_simple_service_policy: false,
                  destination_nat: {
                    property1: { internal_ip: 'string', name: 'string', port: 'string' },
                    property2: { internal_ip: 'string', name: 'string', port: 'string' },
                  },
                  enabled: true,
                  restricted: false,
                  static_nat: {
                    property1: { internal_ip: 'string', name: 'string' },
                    property2: { internal_ip: 'string', name: 'string' },
                  },
                },
                isolation: true,
                modified_time: 0,
                name: 'string',
                org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
                subnet: '192.168.70.0/24',
                tenants: { property1: { addresses: 'string' }, property2: { addresses: 'string' } },
                vlan_id: 0,
                vpn_access: {
                  property1: {
                    allow_ping: true,
                    destination_nat: {
                      property1: { name: 'string', port: 'string', to: 'string' },
                      property2: { name: 'string', port: 'string', to: 'string' },
                    },
                    nat_pool: 'string',
                    routed: true,
                    source_nat: { exteral_ip: 'string' },
                    static_nat: {
                      property1: { name: 'string', to: 'string' },
                      property2: { name: 'string', to: 'string' },
                    },
                    summarized_nat_pool: 'string',
                  },
                  property2: {
                    allow_ping: true,
                    destination_nat: {
                      property1: { name: 'string', port: 'string', to: 'string' },
                      property2: { name: 'string', port: 'string', to: 'string' },
                    },
                    nat_pool: 'string',
                    routed: true,
                    source_nat: { exteral_ip: 'string' },
                    static_nat: {
                      property1: { name: 'string', to: 'string' },
                      property2: { name: 'string', to: 'string' },
                    },
                    summarized_nat_pool: 'string',
                  },
                },
              },
            },
            oob_ip_config: {
              additionalProperties: {
                ip: 'string',
                netmask: 'string',
                network: 'string',
                type: 'dynamic',
              },
              dns: ['string'],
              dns_suffix: ['string'],
              gateway: 'string',
              ip: 'string',
              netmask: 'string',
              network: 'string',
              type: 'dynamic',
            },
            org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
            path_preferences: {
              property1: {
                paths: {
                  cost: 0,
                  gateway_ip: 'string',
                  internet_access: false,
                  name: 'string',
                  networks: ['string'],
                  target_ips: ['string'],
                  type: 'local',
                },
                strategy: 'ordered',
              },
              property2: {
                paths: {
                  cost: 0,
                  gateway_ip: 'string',
                  internet_access: false,
                  name: 'string',
                  networks: ['string'],
                  target_ips: ['string'],
                  type: 'local',
                },
                strategy: 'ordered',
              },
            },
            port_config: {
              property1: {
                description: 'string',
                dsl_config: { ppoe_auth: 'none', ppoe_password: 'string', ppoe_username: 'string' },
                dsl_type: 'string',
                ip_config: {
                  dns: ['string'],
                  dns_suffix: ['string'],
                  gateway: 'string',
                  ip: 'string',
                  netmask: 'string',
                  network: 'string',
                  poser_password: 'string',
                  ppoe_username: 'string',
                  pppoe_auth: 'none',
                  type: 'dhcp',
                },
                lte_apn: 'string',
                lte_auth: 'none',
                lte_backup: true,
                lte_password: 'string',
                lte_username: 'string',
                name: 'string',
                networks: ['string'],
                pci_address: 'string',
                port_network: 'string',
                redundant: true,
                reth_idx: 0,
                reth_node: 'string',
                traffic_shaping: { enabled: true, max_tx_kbps: 0 },
                usage: 'lan',
                vlan_id: 0,
                vpn_paths: {
                  property1: { bfd_profile: 'broadband', role: 'spoke' },
                  property2: { bfd_profile: 'broadband', role: 'spoke' },
                },
                wan_ext_ip: 'string',
                wan_source_nat: { disabled: false, nat_pool: '64.2.4.0/30' },
                wan_type: 'broadband',
              },
              property2: {
                description: 'string',
                dsl_config: { ppoe_auth: 'none', ppoe_password: 'string', ppoe_username: 'string' },
                dsl_type: 'string',
                ip_config: {
                  dns: ['string'],
                  dns_suffix: ['string'],
                  gateway: 'string',
                  ip: 'string',
                  netmask: 'string',
                  network: 'string',
                  poser_password: 'string',
                  ppoe_username: 'string',
                  pppoe_auth: 'none',
                  type: 'dhcp',
                },
                lte_apn: 'string',
                lte_auth: 'none',
                lte_backup: true,
                lte_password: 'string',
                lte_username: 'string',
                name: 'string',
                networks: ['string'],
                pci_address: 'string',
                port_network: 'string',
                redundant: true,
                reth_idx: 0,
                reth_node: 'string',
                traffic_shaping: { enabled: true, max_tx_kbps: 0 },
                usage: 'lan',
                vlan_id: 0,
                vpn_paths: {
                  property1: { bfd_profile: 'broadband', role: 'spoke' },
                  property2: { bfd_profile: 'broadband', role: 'spoke' },
                },
                wan_ext_ip: 'string',
                wan_source_nat: { disabled: false, nat_pool: '64.2.4.0/30' },
                wan_type: 'broadband',
              },
            },
            routing_policies: {
              property1: {
                terms: [
                  {
                    action: {
                      accept: true,
                      community: ['65003:10'],
                      exclude_as_path: ['65002'],
                      export_communitites: ['string'],
                      local_preference: 'string',
                      prepend_as_path: ['65003'],
                    },
                    matching: {
                      as_path: ['65001'],
                      community: ['65001:2'],
                      network: ['string'],
                      prefix: ['192.168.0.0/16-30'],
                      protocol: ['direct'],
                      route_exists: { route: '192.168.0.0/24', vrf_name: 'default' },
                    },
                  },
                ],
              },
              property2: {
                terms: [
                  {
                    action: {
                      accept: true,
                      community: ['65003:10'],
                      exclude_as_path: ['65002'],
                      export_communitites: ['string'],
                      local_preference: 'string',
                      prepend_as_path: ['65003'],
                    },
                    matching: {
                      as_path: ['65001'],
                      community: ['65001:2'],
                      network: ['string'],
                      prefix: ['192.168.0.0/16-30'],
                      protocol: ['direct'],
                      route_exists: { route: '192.168.0.0/24', vrf_name: 'default' },
                    },
                  },
                ],
              },
            },
            service_policies: [
              {
                action: 'allow',
                ewf: [
                  {
                    alert_only: true,
                    block_message: 'Access to this URL Category has been blocked',
                    enabled: false,
                    profille: 'strict',
                  },
                ],
                idp: { alert_only: 'string', enabled: false, profile: 'strict' },
                local_routing: false,
                name: 'string',
                path_preferences: 'string',
                servicepolicy_id: 'a4b81837-7a2f-46c1-bf27-dc8af6edd0a0',
                services: ['string'],
                tenants: ['string'],
              },
            ],
            tunnel_configs: {
              property1: {
                ike_lifetime: 0,
                ike_mode: 'main',
                ike_proposals: [{ auth_algo: 'sha1', dh_group: '14', enc_algo: 'aes256' }],
                ipsec_lifetime: 0,
                ipsec_proposals: [{ auth_algo: 'sha1', dh_group: '14', enc_algo: 'aes256' }],
                local_id: 'string',
                primary: {
                  hosts: ['string'],
                  intern_ips: ['string'],
                  probe_ips: ['string'],
                  wan_names: ['string'],
                },
                probe: { interval: 0, threshold: 0, timeout: 0, type: 'icmp' },
                protocol: 'ipsec',
                provider: 'zscaler-ipsec',
                psk: 'string',
                secondary: {
                  hosts: ['string'],
                  intern_ips: ['string'],
                  probe_ips: ['string'],
                  wan_names: ['string'],
                },
                version: '2',
              },
              property2: {
                ike_lifetime: 0,
                ike_mode: 'main',
                ike_proposals: [{ auth_algo: 'sha1', dh_group: '14', enc_algo: 'aes256' }],
                ipsec_lifetime: 0,
                ipsec_proposals: [{ auth_algo: 'sha1', dh_group: '14', enc_algo: 'aes256' }],
                local_id: 'string',
                primary: {
                  hosts: ['string'],
                  intern_ips: ['string'],
                  probe_ips: ['string'],
                  wan_names: ['string'],
                },
                probe: { interval: 0, threshold: 0, timeout: 0, type: 'icmp' },
                protocol: 'ipsec',
                provider: 'zscaler-ipsec',
                psk: 'string',
                secondary: {
                  hosts: ['string'],
                  intern_ips: ['string'],
                  probe_ips: ['string'],
                  wan_names: ['string'],
                },
                version: '2',
              },
            },
            type: 'standalone',
          },
        },
      },
      schema: resolver(GatewaytemplateSchema),
    },
  },
  description: 'OK',
}
export const GatewaytemplatesArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              additional_config_cmds: ['string'],
              bgp_config: {
                property1: {
                  auth_key: 'string',
                  bfd_minimum_interval: 0,
                  communities: [{ id: 'string', local_preference: 0, vpn_name: 'string' }],
                  export: 'string',
                  export_policy: 'string',
                  graceful_restart_time: 0,
                  hold_time: 90,
                  import: 'string',
                  import_policy: 'string',
                  local_as: 0,
                  neighbor_as: 0,
                  neighbors: {
                    property1: {
                      export_policy: 'string',
                      hold_time: 90,
                      import_policy: 'string',
                      multihop_ttl: 0,
                      neighbor_as: 0,
                    },
                    property2: {
                      export_policy: 'string',
                      hold_time: 90,
                      import_policy: 'string',
                      multihop_ttl: 0,
                      neighbor_as: 0,
                    },
                  },
                  networks: ['string'],
                  type: 'internal',
                  via: 'lan',
                  wan_name: 'string',
                },
                property2: {
                  auth_key: 'string',
                  bfd_minimum_interval: 0,
                  communities: [{ id: 'string', local_preference: 0, vpn_name: 'string' }],
                  export: 'string',
                  export_policy: 'string',
                  graceful_restart_time: 0,
                  hold_time: 90,
                  import: 'string',
                  import_policy: 'string',
                  local_as: 0,
                  neighbor_as: 0,
                  neighbors: {
                    property1: {
                      export_policy: 'string',
                      hold_time: 90,
                      import_policy: 'string',
                      multihop_ttl: 0,
                      neighbor_as: 0,
                    },
                    property2: {
                      export_policy: 'string',
                      hold_time: 90,
                      import_policy: 'string',
                      multihop_ttl: 0,
                      neighbor_as: 0,
                    },
                  },
                  networks: ['string'],
                  type: 'internal',
                  via: 'lan',
                  wan_name: 'string',
                },
              },
              created_time: 0,
              dhcpd_config: {
                property1: {
                  dns_servers: ['192.168.0.1'],
                  dns_suffix: ['string'],
                  fixed_bindings: {
                    property1: { ip: '192.168.0.1', name: 'string' },
                    property2: { ip: '192.168.0.1', name: 'string' },
                  },
                  gateway: '192.168.0.1',
                  ip_end: '192.168.0.1',
                  ip_start: '192.168.0.1',
                  servers: ['192.168.0.1'],
                  type: 'local',
                },
                property2: {
                  dns_servers: ['192.168.0.1'],
                  dns_suffix: ['string'],
                  fixed_bindings: {
                    property1: { ip: '192.168.0.1', name: 'string' },
                    property2: { ip: '192.168.0.1', name: 'string' },
                  },
                  gateway: '192.168.0.1',
                  ip_end: '192.168.0.1',
                  ip_start: '192.168.0.1',
                  servers: ['192.168.0.1'],
                  type: 'local',
                },
              },
              extra_routes: {
                property1: { via: '192.168.0.1' },
                property2: { via: '192.168.0.1' },
              },
              gateway_matching: {
                enable: true,
                rules: [
                  {
                    additional_config_cmds: ['string'],
                    name: 'string',
                    port_config: {
                      property1: {
                        ae_disable_lacp: true,
                        ae_idx: 0,
                        aggregated: false,
                        description: 'string',
                        disable_autoneg: false,
                        duplex: 'auto',
                        dynamic_usage: 'string',
                        esilag: true,
                        mtu: 1514,
                        no_local_overwrite: true,
                        poe_disabled: false,
                        speed: 'auto',
                        usage: 'string',
                      },
                      property2: {
                        ae_disable_lacp: true,
                        ae_idx: 0,
                        aggregated: false,
                        description: 'string',
                        disable_autoneg: false,
                        duplex: 'auto',
                        dynamic_usage: 'string',
                        esilag: true,
                        mtu: 1514,
                        no_local_overwrite: true,
                        poe_disabled: false,
                        speed: 'auto',
                        usage: 'string',
                      },
                    },
                    property1: 'string',
                    property2: 'string',
                  },
                ],
              },
              id: '497f6eca-6276-4990-bfeb-53cbbbba6f08',
              ip_configs: {
                property1: { ip: '192.168.0.1', netmask: '/24' },
                property2: { ip: '192.168.0.1', netmask: '/24' },
              },
              modified_time: 0,
              name: 'string',
              networks: {
                property1: {
                  created_time: 0,
                  disallow_mist_services: false,
                  gateway: '192.168.70.1',
                  hosts: {
                    property1: {
                      external_ips: '172.16.10.32-172.16.10.35',
                      ips: '192.168.70.32-192.168.70.35',
                    },
                    property2: {
                      external_ips: '172.16.10.32-172.16.10.35',
                      ips: '192.168.70.32-192.168.70.35',
                    },
                  },
                  id: '497f6eca-6276-5000-bfeb-53cbbbba6f08',
                  internal_access: { enabled: true },
                  internet_access: {
                    create_simple_service_policy: false,
                    destination_nat: {
                      property1: { internal_ip: 'string', name: 'string', port: 'string' },
                      property2: { internal_ip: 'string', name: 'string', port: 'string' },
                    },
                    enabled: true,
                    restricted: false,
                    static_nat: {
                      property1: { internal_ip: 'string', name: 'string' },
                      property2: { internal_ip: 'string', name: 'string' },
                    },
                  },
                  isolation: true,
                  modified_time: 0,
                  name: 'string',
                  org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
                  subnet: '192.168.70.0/24',
                  tenants: {
                    property1: { addresses: 'string' },
                    property2: { addresses: 'string' },
                  },
                  vlan_id: 0,
                  vpn_access: {
                    property1: {
                      allow_ping: true,
                      destination_nat: {
                        property1: { name: 'string', port: 'string', to: 'string' },
                        property2: { name: 'string', port: 'string', to: 'string' },
                      },
                      nat_pool: 'string',
                      routed: true,
                      source_nat: { exteral_ip: 'string' },
                      static_nat: {
                        property1: { name: 'string', to: 'string' },
                        property2: { name: 'string', to: 'string' },
                      },
                      summarized_nat_pool: 'string',
                    },
                    property2: {
                      allow_ping: true,
                      destination_nat: {
                        property1: { name: 'string', port: 'string', to: 'string' },
                        property2: { name: 'string', port: 'string', to: 'string' },
                      },
                      nat_pool: 'string',
                      routed: true,
                      source_nat: { exteral_ip: 'string' },
                      static_nat: {
                        property1: { name: 'string', to: 'string' },
                        property2: { name: 'string', to: 'string' },
                      },
                      summarized_nat_pool: 'string',
                    },
                  },
                },
                property2: {
                  created_time: 0,
                  disallow_mist_services: false,
                  gateway: '192.168.70.1',
                  hosts: {
                    property1: {
                      external_ips: '172.16.10.32-172.16.10.35',
                      ips: '192.168.70.32-192.168.70.35',
                    },
                    property2: {
                      external_ips: '172.16.10.32-172.16.10.35',
                      ips: '192.168.70.32-192.168.70.35',
                    },
                  },
                  id: '497f6eca-6276-5001-bfeb-53cbbbba6f08',
                  internal_access: { enabled: true },
                  internet_access: {
                    create_simple_service_policy: false,
                    destination_nat: {
                      property1: { internal_ip: 'string', name: 'string', port: 'string' },
                      property2: { internal_ip: 'string', name: 'string', port: 'string' },
                    },
                    enabled: true,
                    restricted: false,
                    static_nat: {
                      property1: { internal_ip: 'string', name: 'string' },
                      property2: { internal_ip: 'string', name: 'string' },
                    },
                  },
                  isolation: true,
                  modified_time: 0,
                  name: 'string',
                  org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
                  subnet: '192.168.70.0/24',
                  tenants: {
                    property1: { addresses: 'string' },
                    property2: { addresses: 'string' },
                  },
                  vlan_id: 0,
                  vpn_access: {
                    property1: {
                      allow_ping: true,
                      destination_nat: {
                        property1: { name: 'string', port: 'string', to: 'string' },
                        property2: { name: 'string', port: 'string', to: 'string' },
                      },
                      nat_pool: 'string',
                      routed: true,
                      source_nat: { exteral_ip: 'string' },
                      static_nat: {
                        property1: { name: 'string', to: 'string' },
                        property2: { name: 'string', to: 'string' },
                      },
                      summarized_nat_pool: 'string',
                    },
                    property2: {
                      allow_ping: true,
                      destination_nat: {
                        property1: { name: 'string', port: 'string', to: 'string' },
                        property2: { name: 'string', port: 'string', to: 'string' },
                      },
                      nat_pool: 'string',
                      routed: true,
                      source_nat: { exteral_ip: 'string' },
                      static_nat: {
                        property1: { name: 'string', to: 'string' },
                        property2: { name: 'string', to: 'string' },
                      },
                      summarized_nat_pool: 'string',
                    },
                  },
                },
              },
              oob_ip_config: {
                additionalProperties: {
                  ip: 'string',
                  netmask: 'string',
                  network: 'string',
                  type: 'dynamic',
                },
                dns: ['string'],
                dns_suffix: ['string'],
                gateway: 'string',
                ip: 'string',
                netmask: 'string',
                network: 'string',
                type: 'dynamic',
              },
              org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
              path_preferences: {
                property1: {
                  paths: {
                    cost: 0,
                    gateway_ip: 'string',
                    internet_access: false,
                    name: 'string',
                    networks: ['string'],
                    target_ips: ['string'],
                    type: 'local',
                  },
                  strategy: 'ordered',
                },
                property2: {
                  paths: {
                    cost: 0,
                    gateway_ip: 'string',
                    internet_access: false,
                    name: 'string',
                    networks: ['string'],
                    target_ips: ['string'],
                    type: 'local',
                  },
                  strategy: 'ordered',
                },
              },
              port_config: {
                property1: {
                  description: 'string',
                  dsl_config: {
                    ppoe_auth: 'none',
                    ppoe_password: 'string',
                    ppoe_username: 'string',
                  },
                  dsl_type: 'string',
                  ip_config: {
                    dns: ['string'],
                    dns_suffix: ['string'],
                    gateway: 'string',
                    ip: 'string',
                    netmask: 'string',
                    network: 'string',
                    poser_password: 'string',
                    ppoe_username: 'string',
                    pppoe_auth: 'none',
                    type: 'dhcp',
                  },
                  lte_apn: 'string',
                  lte_auth: 'none',
                  lte_backup: true,
                  lte_password: 'string',
                  lte_username: 'string',
                  name: 'string',
                  networks: ['string'],
                  pci_address: 'string',
                  port_network: 'string',
                  redundant: true,
                  reth_idx: 0,
                  reth_node: 'string',
                  traffic_shaping: { enabled: true, max_tx_kbps: 0 },
                  usage: 'lan',
                  vlan_id: 0,
                  vpn_paths: {
                    property1: { bfd_profile: 'broadband', role: 'spoke' },
                    property2: { bfd_profile: 'broadband', role: 'spoke' },
                  },
                  wan_ext_ip: 'string',
                  wan_source_nat: { disabled: false, nat_pool: '64.2.4.0/30' },
                  wan_type: 'broadband',
                },
                property2: {
                  description: 'string',
                  dsl_config: {
                    ppoe_auth: 'none',
                    ppoe_password: 'string',
                    ppoe_username: 'string',
                  },
                  dsl_type: 'string',
                  ip_config: {
                    dns: ['string'],
                    dns_suffix: ['string'],
                    gateway: 'string',
                    ip: 'string',
                    netmask: 'string',
                    network: 'string',
                    poser_password: 'string',
                    ppoe_username: 'string',
                    pppoe_auth: 'none',
                    type: 'dhcp',
                  },
                  lte_apn: 'string',
                  lte_auth: 'none',
                  lte_backup: true,
                  lte_password: 'string',
                  lte_username: 'string',
                  name: 'string',
                  networks: ['string'],
                  pci_address: 'string',
                  port_network: 'string',
                  redundant: true,
                  reth_idx: 0,
                  reth_node: 'string',
                  traffic_shaping: { enabled: true, max_tx_kbps: 0 },
                  usage: 'lan',
                  vlan_id: 0,
                  vpn_paths: {
                    property1: { bfd_profile: 'broadband', role: 'spoke' },
                    property2: { bfd_profile: 'broadband', role: 'spoke' },
                  },
                  wan_ext_ip: 'string',
                  wan_source_nat: { disabled: false, nat_pool: '64.2.4.0/30' },
                  wan_type: 'broadband',
                },
              },
              routing_policies: {
                property1: {
                  terms: [
                    {
                      action: {
                        accept: true,
                        community: ['65003:10'],
                        exclude_as_path: ['65002'],
                        export_communitites: ['string'],
                        local_preference: 'string',
                        prepend_as_path: ['65003'],
                      },
                      matching: {
                        as_path: ['65001'],
                        community: ['65001:2'],
                        network: ['string'],
                        prefix: ['192.168.0.0/16-30'],
                        protocol: ['direct'],
                        route_exists: { route: '192.168.0.0/24', vrf_name: 'default' },
                      },
                    },
                  ],
                },
                property2: {
                  terms: [
                    {
                      action: {
                        accept: true,
                        community: ['65003:10'],
                        exclude_as_path: ['65002'],
                        export_communitites: ['string'],
                        local_preference: 'string',
                        prepend_as_path: ['65003'],
                      },
                      matching: {
                        as_path: ['65001'],
                        community: ['65001:2'],
                        network: ['string'],
                        prefix: ['192.168.0.0/16-30'],
                        protocol: ['direct'],
                        route_exists: { route: '192.168.0.0/24', vrf_name: 'default' },
                      },
                    },
                  ],
                },
              },
              service_policies: [
                {
                  action: 'allow',
                  ewf: [
                    {
                      alert_only: true,
                      block_message: 'Access to this URL Category has been blocked',
                      enabled: false,
                      profille: 'strict',
                    },
                  ],
                  idp: { alert_only: 'string', enabled: false, profile: 'strict' },
                  local_routing: false,
                  name: 'string',
                  path_preferences: 'string',
                  servicepolicy_id: 'a4b81837-7a2f-46c1-bf27-dc8af6edd0a0',
                  services: ['string'],
                  tenants: ['string'],
                },
              ],
              tunnel_configs: {
                property1: {
                  ike_lifetime: 0,
                  ike_mode: 'main',
                  ike_proposals: [{ auth_algo: 'sha1', dh_group: '14', enc_algo: 'aes256' }],
                  ipsec_lifetime: 0,
                  ipsec_proposals: [{ auth_algo: 'sha1', dh_group: '14', enc_algo: 'aes256' }],
                  local_id: 'string',
                  primary: {
                    hosts: ['string'],
                    intern_ips: ['string'],
                    probe_ips: ['string'],
                    wan_names: ['string'],
                  },
                  probe: { interval: 0, threshold: 0, timeout: 0, type: 'icmp' },
                  protocol: 'ipsec',
                  provider: 'zscaler-ipsec',
                  psk: 'string',
                  secondary: {
                    hosts: ['string'],
                    intern_ips: ['string'],
                    probe_ips: ['string'],
                    wan_names: ['string'],
                  },
                  version: '2',
                },
                property2: {
                  ike_lifetime: 0,
                  ike_mode: 'main',
                  ike_proposals: [{ auth_algo: 'sha1', dh_group: '14', enc_algo: 'aes256' }],
                  ipsec_lifetime: 0,
                  ipsec_proposals: [{ auth_algo: 'sha1', dh_group: '14', enc_algo: 'aes256' }],
                  local_id: 'string',
                  primary: {
                    hosts: ['string'],
                    intern_ips: ['string'],
                    probe_ips: ['string'],
                    wan_names: ['string'],
                  },
                  probe: { interval: 0, threshold: 0, timeout: 0, type: 'icmp' },
                  protocol: 'ipsec',
                  provider: 'zscaler-ipsec',
                  psk: 'string',
                  secondary: {
                    hosts: ['string'],
                    intern_ips: ['string'],
                    probe_ips: ['string'],
                    wan_names: ['string'],
                  },
                  version: '2',
                },
              },
              type: 'standalone',
            },
          ],
        },
      },
      schema: resolver(type(GatewaytemplateSchema).array()),
    },
  },
  description: 'OK',
}
export const GuestResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            authorized: true,
            authorized_expiring_time: 0,
            authorized_time: 0,
            company: 'string',
            email: 'user@example.com',
            field1: 'string',
            field2: 'string',
            field3: 'string',
            field4: 'string',
            mac: 'string',
            minutes: 0,
            name: 'string',
          },
        },
        'example-2': {
          value: {
            authorized: true,
            authorized_expiring_time: 1480704955,
            authorized_time: 1480704355,
            company: 'abc',
            email: 'john@abc.com',
            field1: 'xxx',
            mac: '5684dae9ac8b',
            name: 'John Smith',
          },
        },
      },
      schema: resolver(GuestSchema),
    },
  },
  description: 'OK',
}
export const GuestsArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              authorized: true,
              authorized_expiring_time: 0,
              authorized_time: 0,
              company: 'string',
              email: 'user@example.com',
              field1: 'string',
              field2: 'string',
              field3: 'string',
              field4: 'string',
              mac: 'string',
              minutes: 0,
              name: 'string',
            },
          ],
        },
        'example-2': {
          value: [
            {
              authorized: true,
              authorized_expiring_time: 1480704955,
              authorized_time: 1480704355,
              company: 'abc',
              email: 'john@abc.com',
              field1: 'xxx',
              mac: '5684dae9ac8b',
              name: 'John Smith',
            },
          ],
        },
      },
      schema: resolver(type(GuestSchema).array()),
    },
  },
  description: 'OK',
}
export const GuestsSearchResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 1531862583,
            limit: 2,
            next: '/api/v1/sites/8aaba0aa-09cc-44bd-9709-33b98040550c/guests/search?wlan_id=88ffe630-95b8-11e8-b294-346895ed1b7d&end=1531855849.000&limit=2&start=1531776183.0',
            results: [
              {
                ap: '5c5b350e0001',
                auth_method: 'passphrase',
                authorized_expiring_time: 1531810258.186273,
                authorized_time: 1531782218,
                company: 'mistsystems',
                email: 'user@mistsys.com',
                name: 'john',
                ssid: 'openNet',
                timestamp: 1531782218,
              },
              {
                ap: '5c5b350e0001',
                auth_method: 'facebook',
                authorized_expiring_time: 1531810821.145,
                authorized_time: 1531782632,
                company: 'xyz inc.',
                email: 'cool_user@yahoo.com',
                name: 'John White',
                ssid: 'openNet',
                timestamp: 1531782632,
              },
            ],
            start: 1531776183,
            total: 14,
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const IdResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: { id: '470f6eca-6276-4993-bfeb-53cbbbba6f48' } } },
      schema: resolver(type({ 'id?': 'string.uuid' })),
    },
  },
  description: 'OK',
}
export const InsightMetricResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: { end: 0, interval: 0, results: [{}], start: 0 } } },
      schema: resolver(
        type({
          end: 'number.integer',
          interval: 'number.integer',
          results: type(type(type({})).array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
            .describe('results depends on the `metric`'),
          start: 'number.integer',
        }),
      ),
    },
  },
  description: 'OK',
}
export const InsightRogueResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 1428954000,
            limit: 100,
            next: '/api/v1/sites/a3eda150-ab3f-11e4-aa18-13e21dd250cc/rogues?start=1498482000&end=1498485600&limit=10&interval=1h&type=others',
            results: [
              {
                ap_mac: '5c5b350e021c',
                avg_rssi: -72,
                bssid: 'd8-97-ba-76-b5-aa',
                channel: '11',
                num_aps: 4,
                ssid: 'xfinitywifi',
                times_heard: 8,
              },
            ],
            start: 1428939600,
          },
        },
      },
      schema: resolver(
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
                num_aps: type('number.integer').describe(
                  'num of aps that heard the ssid/bssid pair',
                ),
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
      ),
    },
  },
  description: 'OK',
}
export const InsightRogueClientsResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 1428954000,
            limit: 100,
            next: '/api/v1/sites/a3eda150-ab3f-11e4-aa18-13e21dd250cc/rogues/clients?start=1498482000&end=1498485600&limit=10&interval=1h',
            results: [
              {
                annotation: 'whitelist',
                ap_mac: '5c-5b-35-0e-02-1c',
                avg_rssi: -63.9,
                band: '5',
                bssid: 'd8-97-ba-76-b5-aa',
                client_mac: '34-f8-32-13-57-c2',
                num_aps: 2,
              },
            ],
            start: 1428939600,
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const LicenceResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            amendments: [
              {
                created_time: 1644684842,
                end_time: 1744156799,
                id: 'ff0a14f6-1234-5678-90ab-c8e64d4bc6c6',
                modified_time: 1644684842,
                quantity: -1,
                start_time: 1632873600,
                subscription_id: 'VNA-000000af',
                type: 'SUB-VNA',
              },
              {
                created_time: 1644684842,
                end_time: 1744156799,
                id: 'c1c28812-1234-5678-90ab-dc95680da61e',
                modified_time: 1644684842,
                quantity: -1,
                start_time: 1632873600,
                subscription_id: 'MAN-000008be',
                type: 'SUB-MAN',
              },
              {
                created_time: 1644684842,
                end_time: 1744243199,
                id: '96c0a41f-1234-5678-90ab-afe74817e9fd',
                modified_time: 1644684842,
                quantity: -1,
                start_time: 1586476800,
                subscription_id: 'EX24-000000bc',
                type: 'SUB-EX24',
              },
            ],
            entitled: { 'SUB-ENG': 26, 'SUB-EX24': 9, 'SUB-MAN': 26, 'SUB-VNA': 26 },
            licenses: [
              {
                created_time: 1555353534,
                end_time: 1586822399,
                id: '693a41a6-1234-5678-90ab-f53dbd3a31c0',
                modified_time: 1555353534,
                order_id: '00000000',
                org_id: '9777c1a0-1234-5678-90ab-02e208b2d34f',
                quantity: 2,
                remaining_quantity: 0,
                start_time: 1555286400,
                subscription_id: 'VNA-000000aa',
                type: 'SUB-VNA',
              },
              {
                created_time: 1576132516,
                end_time: 1586822399,
                id: '656607cf-1234-5678-90ab-fc9035614ea5',
                modified_time: 1576132516,
                order_id: '00000000',
                org_id: '9777c1a0-1234-5678-90ab-02e208b2d34f',
                quantity: 8,
                remaining_quantity: 0,
                start_time: 1576022400,
                subscription_id: 'VNA-000000ab',
                type: 'SUB-VNA',
              },
              {
                created_time: 1579204568,
                end_time: 1730764800,
                id: 'db50d0bc-1234-5678-90ab-e439958cb06b',
                modified_time: 1579204568,
                order_id: '00000000',
                org_id: '9777c1a0-1234-5678-90ab-02e208b2d34f',
                quantity: 2,
                remaining_quantity: 2,
                start_time: 1572998400,
                subscription_id: 'MAN-000000ac',
                type: 'SUB-MAN',
              },
              {
                created_time: 1579204568,
                end_time: 1730764800,
                id: '2ff9e84a-1234-5678-90ab-fb9ec0726e01',
                modified_time: 1579204568,
                order_id: '00000000',
                org_id: '9777c1a0-1234-5678-90ab-02e208b2d34f',
                quantity: 2,
                remaining_quantity: 2,
                start_time: 1572998400,
                subscription_id: 'ENG-000000ad',
                type: 'SUB-ENG',
              },
              {
                created_time: 1579204568,
                end_time: 1730764800,
                id: '16df7ea6-1234-5678-90ab-78018cd4024d',
                modified_time: 1579204568,
                order_id: '00000000',
                org_id: '9777c1a0-1234-5678-90ab-02e208b2d34f',
                quantity: 2,
                remaining_quantity: 2,
                start_time: 1572998400,
                subscription_id: 'VNA-000000ae',
                type: 'SUB-VNA',
              },
              {
                created_time: 1586237081,
                end_time: 1744243199,
                id: '1b6f68d5-1234-5678-90ab-70d3e6d18c73',
                modified_time: 1586237081,
                order_id: '00000000',
                org_id: '9777c1a0-1234-5678-90ab-02e208b2d34f',
                quantity: 14,
                remaining_quantity: 14,
                start_time: 1586563200,
                subscription_id: 'VNA-000000af',
                type: 'SUB-VNA',
              },
              {
                created_time: 1586237097,
                end_time: 1744243199,
                id: '1375c9bf-1234-5678-90ab-9c636708c89e',
                modified_time: 1586237097,
                order_id: '00000000',
                org_id: '9777c1a0-1234-5678-90ab-02e208b2d34f',
                quantity: 14,
                remaining_quantity: 14,
                start_time: 1586563200,
                subscription_id: 'MAN-000000ba',
                type: 'SUB-MAN',
              },
              {
                created_time: 1586237137,
                end_time: 1744243199,
                id: '5974e979-1234-5678-90ab-438f833ec1c9',
                modified_time: 1586237137,
                order_id: '00000000',
                org_id: '9777c1a0-1234-5678-90ab-02e208b2d34f',
                quantity: 14,
                remaining_quantity: 14,
                start_time: 1586563200,
                subscription_id: 'ENG-000000bb',
                type: 'SUB-ENG',
              },
              {
                created_time: 1629947267,
                end_time: 1744243199,
                id: '340a9cb3-1234-5678-90ab-b009344dbf3c',
                modified_time: 1629947267,
                order_id: '00000000',
                org_id: '9777c1a0-1234-5678-90ab-02e208b2d34f',
                quantity: 10,
                remaining_quantity: 9,
                start_time: 1586476800,
                subscription_id: 'EX24-000000bc',
                type: 'SUB-EX24',
              },
              {
                created_time: 1632941870,
                end_time: 1744156799,
                id: '9b599b0f-1234-5678-90ab-406081b58e7f',
                modified_time: 1632941870,
                order_id: '00000000',
                org_id: '9777c1a0-1234-5678-90ab-02e208b2d34f',
                quantity: 10,
                remaining_quantity: 10,
                start_time: 1632873600,
                subscription_id: 'ENG-000000bd',
                type: 'SUB-ENG',
              },
              {
                created_time: 1632941882,
                end_time: 1744156799,
                id: 'd6d8ead3-1234-5678-90ab-98badeac7287',
                modified_time: 1632941882,
                order_id: '00000000',
                org_id: '9777c1a0-1234-5678-90ab-02e208b2d34f',
                quantity: 11,
                remaining_quantity: 9,
                start_time: 1632873600,
                subscription_id: 'MAN-000008be',
                type: 'SUB-MAN',
              },
            ],
            summary: { 'SUB-ENG': 18, 'SUB-EX24': 3, 'SUB-MAN': 22, 'SUB-VNA': 20 },
          },
        },
      },
      schema: resolver(LicenseSchema),
    },
  },
  description: 'OK',
}
export const LicenceUsageResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              fully_loaded: { 'SUB-LOC': 30, 'SUB-MAN': 80 },
              num_devices: 80,
              site_id: '4ac1dcf4-9d8b-7211-65c4-057819f0862b',
              usages: { 'SUB-LOC': 30, 'SUB-MAN': 60 },
            },
          ],
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const LogsSearchResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 1428954000,
            limit: 100,
            results: [
              {
                admin_id: '72bfa2bd-e58a-4670-9d20-a1468f7a6f58',
                admin_name: 'test@mistsys.com',
                id: 'c6f9347b-b0a4-4a23-b927-fa9249f2ffb2',
                message: 'TEST AUDIT',
                org_id: '469f6eca-6276-4993-bfeb-53cbbbba6f58',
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
      ),
    },
  },
  description: 'OK',
}
export const MacsArrayResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: { macs: ['18-65-90-de-f4-c6', '84-89-ad-5d-69-0d'] } } },
      schema: resolver(type({ 'macs?': 'string[]' })),
    },
  },
  description: 'OK',
}
export const MapResponse = {
  content: { 'application/json': { schema: resolver(MapSchema) } },
  description: 'OK',
}
export const MapImportResponse = {
  content: {
    'application/json': {
      examples: {
        'example-assigned_and_placed': {
          value: {
            aps: [
              {
                action: 'assigned-placed',
                floorplan_id: '6f4bf402-45f9-2a56-6c8b-7f83d3bc98e9',
                height: 3,
                mac: '5c5b35000001',
                map_id: '845a23bf-bed9-e43c-4c86-6fa474be7ae5',
                orientation: 45,
              },
            ],
            floorplans: [
              {
                action: 'imported',
                id: 'cbdb7f0b-3be0-4872-88f9-58790b509c23',
                map_id: '845a23bf-bed9-e43c-4c86-6fa474be7ae5',
                name: 'map1',
              },
            ],
            site_id: '4ac1dcf4-9d8b-7211-65c4-057819f0862b',
            summary: { num_ap_assigned: 1, num_inv_assigned: 1, num_map_assigned: 1 },
          },
        },
        'example-assigned_named_and_placed': {
          value: {
            aps: [
              {
                action: 'assigned-named-placed',
                floorplan_id: '6f4bf402-45f9-2a56-6c8b-7f83d3bc98e9',
                mac: '5c5b35000001',
                map_id: '845a23bf-bed9-e43c-4c86-6fa474be7ae5',
                orientation: 45,
              },
            ],
            floorplans: [
              {
                action: 'imported',
                id: 'cbdb7f0b-3be0-4872-88f9-58790b509c23',
                map_id: '845a23bf-bed9-e43c-4c86-6fa474be7ae5',
                name: 'map1',
              },
            ],
            site_id: '4ac1dcf4-9d8b-7211-65c4-057819f0862b',
            summary: { num_ap_assigned: 1, num_inv_assigned: 1, num_map_assigned: 1 },
          },
        },
        'example-placed': {
          value: {
            aps: [
              {
                action: 'placed',
                floorplan_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                height: 3,
                mac: '5c5b35000001',
                map_id: '845a23bf-bed9-e43c-4c86-6fa474be7ae5',
                orientation: 45,
              },
            ],
            floorplans: [
              {
                action: 'imported',
                id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                map_id: '845a23bf-bed9-e43c-4c86-6fa474be7ae5',
                name: 'map1',
              },
            ],
            site_id: '4ac1dcf4-9d8b-7211-65c4-057819f0862b',
            summary: { num_ap_assigned: 1, num_inv_assigned: 1, num_map_assigned: 1 },
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const MapsArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              created_time: 0,
              flags: {},
              height: 0,
              height_m: 0,
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              latlng_br: { lat: 'string', lng: 'string' },
              latlng_tl: { lat: 'string', lng: 'string' },
              locked: true,
              modified_time: 0,
              name: 'string',
              occupancy_limit: 0,
              org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              orientation: 0,
              origin_x: 0,
              origin_y: 0,
              ppm: 0,
              site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              sitesurvey_path: [
                {
                  coordinate: 'string',
                  id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                  name: 'string',
                  nodes: [{ edges: { N2: 'string' }, name: 'string', position: { x: 0, y: 0 } }],
                },
              ],
              thumbnail_url: 'string',
              type: 'image',
              url: 'string',
              view: 'roadmap',
              wall_path: {
                coordinate: 'string',
                nodes: [{ edges: { N2: 'string' }, name: 'string', position: { x: 0, y: 0 } }],
              },
              wayfinding: {
                micello: {
                  account_key: 'string',
                  default_level_id: 0,
                  map_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                },
                snap_to_path: true,
              },
              wayfinding_path: {
                coordinate: 'string',
                nodes: [{ edges: { N2: 'string' }, name: 'string', position: { x: 0, y: 0 } }],
              },
              width: 0,
              width_m: 0,
            },
          ],
        },
      },
      schema: resolver(type(MapSchema).array()),
    },
  },
  description: 'OK',
}
export const MlResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              current: {
                Android: {
                  completed: 36,
                  int: -6,
                  level: 3,
                  ple: -3,
                  quality: '4',
                  src: 'device',
                  timestamp: 1442854794,
                },
                iOS: {
                  completed: 16,
                  int: -6,
                  level: 6,
                  ple: -3,
                  quality: '2',
                  src: 'default',
                  timestamp: 1442854704,
                },
                iPod: { int: -10, overwrite: true, ple: -5, src: 'overwrite' },
              },
              device_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            },
            {
              beacon_id: '7913f032-aab4-c3ae-e83e-5a2756ef4d40',
              current: {
                iOS: {
                  completed: 16,
                  int: -6,
                  level: 6,
                  ple: -3,
                  quality: 'last',
                  src: 'device',
                  timestamp: 1442854704,
                },
              },
            },
          ],
        },
      },
      schema: resolver(
        type(type(type({})).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    },
  },
  description: 'OK',
}
export const MlEventsResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 1428954000,
            interval: 600,
            start: 1428939600,
            updates: [
              {
                client_type: 'iOS',
                completed: 6,
                int: -6,
                level: 0,
                ple: -3,
                timestamp: 1442854794,
              },
              {
                client_type: 'iOS',
                completed: 4,
                int: -4,
                level: 0,
                ple: -2,
                timestamp: 1442854796,
              },
              {
                client_type: 'iOS',
                completed: 2,
                int: -2,
                level: 0,
                ple: -1,
                timestamp: 1442854798,
              },
            ],
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const MspResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            created_time: 0,
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            modified_time: 0,
            name: 'string',
          },
        },
      },
      schema: resolver(MspSchema),
    },
  },
  description: 'OK',
}
export const MxEdgeUpgradeResponse = {
  content: { 'application/json': { schema: resolver(MxedgeUpgradeResponseSchema) } },
  description: 'Example response',
}
export const MxEdgeUpgradesArrayResponse = {
  content: { 'application/json': { schema: resolver(type(MxedgeUpgradeResponseSchema).array()) } },
  description: 'Example response',
}
export const MxclusterResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            created_time: 0,
            for_site: true,
            id: '468f6eca-6276-4993-bfeb-53cbbbba6f68',
            modified_time: 0,
            name: 'string',
            org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
            radsec: {
              acct_servers: [{ host: 'string', port: 1813, secret: 'string' }],
              auth_servers: [{ host: 'string', port: 1812, secret: 'string' }],
              enabled: true,
              server_selection: 'ordered',
            },
            radsec_tls: { keypair: 'string' },
            site_id: '72771e6a-6f5e-4de4-a5b9-1266c4197811',
            tunterm_ap_subnets: ['string'],
            tunterm_dhcpd_config: {
              enabled: false,
              property1: { enabled: false, servers: ['string'], type: 'relay' },
              property2: { enabled: false, servers: ['string'], type: 'relay' },
              servers: ['string'],
              type: 'relay',
            },
            tunterm_extra_routes: { property1: { via: 'string' }, property2: { via: 'string' } },
            tunterm_hosts: ['string'],
            tunterm_monitoring: [{ host: 'string', port: 0, protocol: 'arp', timeout: 300 }],
          },
        },
      },
      schema: resolver(MxclusterSchema),
    },
  },
  description: 'OK',
}
export const MxclustersArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              created_time: 0,
              for_site: true,
              id: '467f6eca-6276-4993-bfeb-53cbbbba6f78',
              modified_time: 0,
              name: 'string',
              org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
              radsec: {
                acct_servers: [{ host: 'string', port: 1813, secret: 'string' }],
                auth_servers: [{ host: 'string', port: 1812, secret: 'string' }],
                enabled: true,
                server_selection: 'ordered',
              },
              radsec_tls: { keypair: 'string' },
              site_id: '72771e6a-6f5e-4de4-a5b9-1266c4197811',
              tunterm_ap_subnets: ['string'],
              tunterm_dhcpd_config: {
                enabled: false,
                property1: { enabled: false, servers: ['string'], type: 'relay' },
                property2: { enabled: false, servers: ['string'], type: 'relay' },
                servers: ['string'],
                type: 'relay',
              },
              tunterm_extra_routes: { property1: { via: 'string' }, property2: { via: 'string' } },
              tunterm_hosts: ['string'],
              tunterm_monitoring: [{ host: 'string', port: 0, protocol: 'arp', timeout: 300 }],
            },
          ],
        },
      },
      schema: resolver(type(MxclusterSchema).array()),
    },
  },
  description: 'OK',
}
export const MxedgeResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            id: '95ddd29a-6a3c-929e-a431-51a5b09f36a6',
            magic: 'L-NpT5gi-ADR8WTFd4EiQPY3cP5WdSoD',
            model: 'ME-100',
            mxagent_registered: true,
            mxcluster_id: '572586b7-f97b-a22b-526c-8b97a3f609c4',
            mxedge_mgmt: { mist_password: 'MIST_PASSWORD', root_password: 'ROOT_PASSWORD' },
            name: 'Guest',
            ntp_servers: [],
            oob_ip_config: {
              dns: ['8.8.8.8', '4.4.4.4'],
              gateway: '10.2.1.254',
              ip: '10.2.1.10',
              netmask: '255.255.255.0',
              type: 'static',
            },
            tunterm_dhcpd_config: {
              '2': { enabled: true, servers: ['11.2.3.44'] },
              enabled: false,
              servers: ['11.2.3.4'],
            },
            tunterm_extra_routes: { '11.0.0.0/8': { via: '10.3.3.1' } },
            tunterm_ip_config: {
              dns: ['8.8.8.8'],
              dns_suffix: ['.mist.local'],
              gateway: '10.2.1.254',
              ip: '10.2.1.1',
              netmask: '255.255.255.0',
            },
            tunterm_monitoring: [{ host: '10.2.8.15', port: 80, protocol: 'ping', timeout: 300 }],
            tunterm_other_ip_configs: { '5': { ip: '10.3.3.1', netmask: '255.255.255.0' } },
            tunterm_port_config: {
              downstream_ports: ['3'],
              separate_upstream_downstream: true,
              upstream_port_vlan_id: 30,
              upstream_ports: ['0', '1', '2'],
            },
            tunterm_registered: true,
            tunterm_switch_config: { '0': { port_vlan_id: 1, vlan_ids: [1, 3055] }, enabled: true },
          },
        },
      },
      schema: resolver(MxedgeSchema),
    },
  },
  description: 'OK',
}
export const MxedgeStatsResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            cpu_stat: {
              cpus: {
                cpu0: { idle: 79, interrupt: 0, system: 4, usage: 20, user: 16 },
                cpu1: { idle: 93, interrupt: 0, system: 4, usage: 6, user: 1 },
              },
              idle: 87,
              interrupt: 0,
              system: 5,
              usage: 12,
              user: 7,
            },
            ext_ip: '116.187.144.16',
            id: '387804a7-3474-85ce-15a2-f9a9684c9c90',
            ip_stat: {
              ip: '172.16.5.3',
              ips: { ens192: '172.16.5.3/24,fe81::20c:29ff:fef8:d18e/64' },
              tunterm_stat: { monitoring_failed: false },
            },
            lag_stat: { lag0: { active_ports: ['0', '1'] } },
            last_seen: 1547437078,
            magic: 'ExNpT5gi-ADR8WTFd4EiQPY3cP5WdSoD',
            memory_stats: {
              active: 1061085184,
              available: 4124860416,
              buffers: 789495808,
              cached: 718016512,
              free: 2818838528,
              inactive: 458158080,
              swap_cached: 0,
              swap_free: 8161062912,
              swap_total: 8161062912,
              total: 7947616256,
              usage: 65,
            },
            model: 'ME-S2019',
            mxagent_registered: false,
            mxcluster_id: '572586b7-f97b-a22b-526c-8b97a3f609c4',
            name: 'Guest',
            num_tunnels: 31,
            port_stat: {
              eth0: {
                full_duplex: true,
                lldp_stats: {
                  mgmt_addr: '122.16.3.11',
                  port_desc: 'GigabitEthernet4/0/16',
                  port_id: '\u0005Gi4/0/16',
                  system_desc: 'Cisco IOS Software',
                  system_name: 'ME-DC2-DIS-SW',
                },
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
            status: 'connected',
            tunterm_registered: false,
            uptime: 884221,
            version: '0.1.2',
            virtualization_type: 'VirtualizationVMware',
          },
        },
        'example-2': {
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
            ext_ip: 'string',
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            ip_stat: { ip: 'string', ips: { property1: 'string', property2: 'string' } },
            lag_stat: {
              property1: { active_ports: ['string'] },
              property2: { active_ports: ['string'] },
            },
            last_seen: 0,
            magic: 'string',
            memory_stats: {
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
            mxagent_registered: true,
            mxcluster_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            name: 'string',
            num_tunnels: 0,
            port_stat: {
              property1: {
                full_duplex: true,
                lldp_stats: {
                  mgmt_addr: 'string',
                  port_desc: 'string',
                  port_id: 'string',
                  system_desc: 'string',
                  system_name: 'string',
                },
                rx_bytes: 0,
                rx_errors: 0,
                rx_pkts: 0,
                speed: 0,
                tx_bytes: 0,
                tx_pkts: 0,
                up: true,
              },
              property2: {
                full_duplex: true,
                lldp_stats: {
                  mgmt_addr: 'string',
                  port_desc: 'string',
                  port_id: 'string',
                  system_desc: 'string',
                  system_name: 'string',
                },
                rx_bytes: 0,
                rx_errors: 0,
                rx_pkts: 0,
                speed: 0,
                tx_bytes: 0,
                tx_pkts: 0,
                up: true,
              },
            },
            status: 'string',
            tunterm_registered: true,
            tunterm_stat: { monitoring_failed: true },
            uptime: 0,
            version: 'string',
            virtualization_type: 'string',
          },
        },
      },
      schema: resolver(StatsMxedgeSchema),
    },
  },
  description: 'OK',
}
export const MxedgeUpdateInfoResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            { default: true, package: 'mxagent', version: '2.4.100' },
            { package: 'tunterm', version: '1.0.0' },
          ],
        },
      },
      schema: resolver(
        type(type(type({ 'default?': 'boolean', package: 'string', version: 'string' })).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    },
  },
  description: 'OK',
}
export const MxedgesArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              cpu_stat: {
                cpus: {
                  cpu0: { idle: 79, interrupt: 0, system: 4, usage: 20, user: 16 },
                  cpu1: { idle: 93, interrupt: 0, system: 4, usage: 6, user: 1 },
                },
                idle: 87,
                interrupt: 0,
                system: 5,
                usage: 12,
                user: 7,
              },
              ext_ip: '116.187.144.16',
              id: '387804a7-3474-85ce-15a2-f9a9684c9c90',
              ip_stat: {
                ip: '172.16.5.3',
                ips: { ens192: '172.16.5.3/24,fe81::20c:29ff:fef8:d18e/64' },
              },
              lag_stat: { lag0: { active_ports: ['0', '1'] } },
              last_seen: 1547437078,
              magic: 'ExNpT5gi-ADR8WTFd4EiQPY3cP5WdSoD',
              memory_stats: {
                active: 1061085184,
                available: 4124860416,
                buffers: 789495808,
                cached: 718016512,
                free: 2818838528,
                inactive: 458158080,
                swap_cached: 0,
                swap_free: 8161062912,
                swap_total: 8161062912,
                total: 7947616256,
                usage: 65,
              },
              model: 'ME-S2019',
              mxagent_registered: false,
              mxcluster_id: '572586b7-f97b-a22b-526c-8b97a3f609c4',
              name: 'Guest',
              num_tunnels: 31,
              port_stat: {
                eth0: {
                  full_duplex: true,
                  lldp_stats: {
                    mgmt_addr: '122.16.3.11',
                    port_desc: 'GigabitEthernet4/0/16',
                    port_id: '\u0005Gi4/0/16',
                    system_desc: 'Cisco IOS Software',
                    system_name: 'ME-DC2-DIS-SW',
                  },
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
              status: 'connected',
              tunterm_registered: false,
              tunterm_stat: { monitoring_failed: false },
              uptime: 884221,
              version: '0.1.2',
              virtualization_type: 'VirtualizationVMware',
            },
          ],
        },
      },
      schema: resolver(type(MxedgeSchema).array()),
    },
  },
  description: 'OK',
}
export const MxedgesArrayStatsResponse = {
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
              ext_ip: 'string',
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              ip_stat: { ip: 'string', ips: { property1: 'string', property2: 'string' } },
              lag_stat: {
                property1: { active_ports: ['string'] },
                property2: { active_ports: ['string'] },
              },
              last_seen: 0,
              magic: 'string',
              memory_stats: {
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
              mxagent_registered: true,
              mxcluster_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              name: 'string',
              num_tunnels: 0,
              port_stat: {
                property1: {
                  full_duplex: true,
                  lldp_stats: {
                    mgmt_addr: 'string',
                    port_desc: 'string',
                    port_id: 'string',
                    system_desc: 'string',
                    system_name: 'string',
                  },
                  rx_bytes: 0,
                  rx_errors: 0,
                  rx_pkts: 0,
                  speed: 0,
                  tx_bytes: 0,
                  tx_pkts: 0,
                  up: true,
                },
                property2: {
                  full_duplex: true,
                  lldp_stats: {
                    mgmt_addr: 'string',
                    port_desc: 'string',
                    port_id: 'string',
                    system_desc: 'string',
                    system_name: 'string',
                  },
                  rx_bytes: 0,
                  rx_errors: 0,
                  rx_pkts: 0,
                  speed: 0,
                  tx_bytes: 0,
                  tx_pkts: 0,
                  up: true,
                },
              },
              status: 'string',
              tunterm_registered: true,
              tunterm_stat: { monitoring_failed: true },
              uptime: 0,
              version: 'string',
              virtualization_type: 'string',
            },
          ],
        },
      },
      schema: resolver(type(StatsMxedgeSchema).array()),
    },
  },
  description: 'OK',
}
export const MxtunnelResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            cluster_ids: ['string'],
            created_time: 0,
            for_site: true,
            hello_interval: 60,
            hello_retries: 7,
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            ipsec: {
              dns_servers: ['string'],
              enabled: true,
              extra_routes: [{ dest: 'string', next_hop: '192.168.0.1' }],
              split_tunnel: true,
              use_mxedge: true,
            },
            modified_time: 0,
            org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            vlan_ids: [0],
          },
        },
      },
      schema: resolver(MxtunnelSchema),
    },
  },
  description: 'OK',
}
export const MxtunnelsArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              hello_interval: 60,
              hello_retries: 3,
              ipsec: {
                dns_servers: ['172.16.0.8'],
                enabled: true,
                extra_routes: [{ dest: '172.16.0.0/12', next_hop: '172.16.0.1' }],
                split_tunnel: true,
              },
              mxcluster_ids: ['572586b7-f97b-a22b-526c-8b97a3f609c4'],
              name: 'HQ',
              protocol: 'udp',
              vlan_ids: [3, 4, 5],
            },
          ],
        },
      },
      schema: resolver(type(MxtunnelSchema).array()),
    },
  },
  description: 'OK',
}
export const NacRuleResponse = {
  content: { 'application/json': { schema: resolver(NacRuleSchema) } },
  description: 'Example response',
}
export const NacRulesArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              action: 'allow',
              apply_tags: ['string'],
              created_time: 0,
              id: '455f6eca-6276-4993-bfeb-53cbbbba6f08',
              matching: {
                auth_type: 'cert',
                nactags: ['string'],
                port_types: ['wireless'],
                site_ids: ['454f6eca-6276-4993-bfeb-53cbbbba6f08'],
                sitegroup_ids: ['453f6eca-6276-4993-bfeb-53cbbbba6f08'],
              },
              modified_time: 0,
              name: 'string',
              not_matching: {
                auth_type: 'cert',
                nactags: ['string'],
                port_types: ['wireless'],
                site_ids: ['452f6eca-6276-4993-bfeb-53cbbbba6f08'],
                sitegroup_ids: ['451f6eca-6276-4993-bfeb-53cbbbba6f08'],
              },
              order: 0,
              org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
            },
          ],
        },
      },
      schema: resolver(type(NacRuleSchema).array()),
    },
  },
  description: 'Example response',
}
export const NacTagResponse = {
  content: { 'application/json': { schema: resolver(NacTagSchema) } },
  description: 'Example response',
}
export const NacTagsArrayResponse = {
  content: { 'application/json': { schema: resolver(type(NacTagSchema).array()) } },
  description: 'Example response',
}
export const NetworkResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            created_time: 0,
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            modified_time: 0,
            name: 'string',
            org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            subnet: 'string',
            vlan_id: 1,
          },
        },
      },
      schema: resolver(NetworkSchema),
    },
  },
  description: 'OK',
}
export const NetworksArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              created_time: 0,
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              modified_time: 0,
              name: 'string',
              org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              subnet: 'string',
              vlan_id: 1,
            },
          ],
        },
      },
      schema: resolver(type(NetworkSchema).array()),
    },
  },
  description: 'OK',
}
export const NetworktemplateResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            created_time: 0,
            dns_servers: ['string'],
            dns_suffix: ['string'],
            group_tags: {},
            id: '497f6eca-6276-5002-bfeb-53cbbbba6f08',
            modified_time: 0,
            name: 'string',
            networks: {
              property1: {
                dns: ['string'],
                dns_suffix: ['string'],
                gateway: 'string',
                ospf_interface_type: 'string',
                subnet: 'string',
                vlan_id: 0,
                zone: 'string',
              },
              property2: {
                dns: ['string'],
                dns_suffix: ['string'],
                gateway: 'string',
                ospf_interface_type: 'string',
                subnet: 'string',
                vlan_id: 0,
                zone: 'string',
              },
            },
            org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
            port_usages: {
              dynamic: {
                mode: 'dynamic',
                reset_default_when: 'link_down',
                rules: [
                  {
                    equals: 'string',
                    equals_any: ['string'],
                    expression: 'string',
                    src: 'lldp_chassis_id',
                    usage: 'string',
                  },
                ],
              },
              property1: {
                all_networks: false,
                allow_dhcpd: true,
                bypass_auth_when_server_down: true,
                description: 'string',
                disable_autoneg: false,
                disabled: false,
                duplex: 'auto',
                dynamic_vlan: {
                  default_network: 0,
                  enabled: true,
                  networks: { property1: 0, property2: 0 },
                  type: 'standard',
                },
                enable_mac_auth: true,
                enable_qos: true,
                guest_network: 'string',
                mac_auth_only: true,
                mac_limit: 0,
                mode: 'access',
                mtu: 0,
                networks: ['string'],
                persist_mac: false,
                poe_disabled: false,
                port_auth: 'string',
                port_network: 'string',
                rejected_network: true,
                speed: 'string',
                storm_control: {
                  no_broadcast: false,
                  no_multicast: false,
                  no_registered_multicast: false,
                  no_unknown_unicast: false,
                  percentage: 80,
                },
                stp_edge: true,
                voip_network: 'string',
              },
              property2: {
                all_networks: false,
                allow_dhcpd: true,
                bypass_auth_when_server_down: true,
                description: 'string',
                disable_autoneg: false,
                disabled: false,
                duplex: 'auto',
                dynamic_vlan: {
                  default_network: 0,
                  enabled: true,
                  networks: { property1: 0, property2: 0 },
                  type: 'standard',
                },
                enable_mac_auth: true,
                enable_qos: true,
                guest_network: 'string',
                mac_auth_only: true,
                mac_limit: 0,
                mode: 'access',
                mtu: 0,
                networks: ['string'],
                persist_mac: false,
                poe_disabled: false,
                port_auth: 'string',
                port_network: 'string',
                rejected_network: true,
                speed: 'string',
                storm_control: {
                  no_broadcast: false,
                  no_multicast: false,
                  no_registered_multicast: false,
                  no_unknown_unicast: false,
                  percentage: 80,
                },
                stp_edge: true,
                voip_network: 'string',
              },
            },
            radius_config: {
              acct_interim_interval: 0,
              acct_servers: [
                {
                  host: 'string',
                  keywrap_enabled: true,
                  keywrap_format: 'string',
                  keywrap_kek: 'string',
                  keywrap_mack: 'string',
                  port: 1813,
                  secret: 'string',
                },
              ],
              auth_servers: [
                {
                  host: 'string',
                  keywrap_enabled: true,
                  keywrap_format: 'string',
                  keywrap_kek: 'string',
                  keywrap_mack: 'string',
                  port: 1812,
                  secret: 'string',
                },
              ],
              auth_servers_retries: 3,
              auth_servers_timeout: 5,
              coa_enabled: false,
              coa_port: 3799,
              network: 'string',
              source_ip: 'string',
            },
            snmp_config: {
              client_list: [{ client_list_name: 'clist-1', clients: ['151.140.101.218/32'] }],
              contact: 'cns@juniper.net',
              description: 'Juniper QFX Series Switch - 1K_5LA',
              engine_id: 'local',
              location: 'Las Vegas, NV',
              name: 'TGH-1K-QFX10K',
              trap_groups: [
                {
                  categories: ['authentication'],
                  group_name: 'profiler',
                  targets: ['172.29.158.19'],
                  version: 'v2',
                },
              ],
              v2c_config: [
                {
                  authorization: 'read-only',
                  client_list_name: 'clist-1',
                  community_name: 'abc123',
                },
              ],
              v3_config: {
                notify: [{ name: 'string', tag: 'string', type: 'trap' }],
                notify_filter: [
                  { contents: [{ include: true, oid: '1.3.6.1.4.1' }], profile_name: 'string' },
                ],
                target_address: [
                  {
                    address: 'string',
                    address_mask: 'string',
                    port: 161,
                    tag_list: 'string',
                    target_address_name: 'string',
                    target_parameters: 'string',
                  },
                ],
                target_parameters: [
                  {
                    message_processing_model: 'v1',
                    name: 'string',
                    notify_filter: 'string',
                    security_level: 'authentication',
                    security_model: 'usm',
                    security_name: 'm01620',
                  },
                ],
                usm: {
                  'engine-id': '00:00:00:0b:00:00:70:10:6f:08:b6:3f',
                  engine_type: 'remote_engine',
                  users: [
                    {
                      authentication_password: 'strings',
                      authentication_type: 'authentication-md5',
                      encryption_password: 'stringst',
                      encryption_type: 'privacy-aes128',
                      name: 'string',
                    },
                  ],
                },
                vacm: {
                  access: [
                    {
                      group_name: 'string',
                      prefix_list: [
                        {
                          context_prefix: 'iil',
                          notify_view: 'all',
                          read_view: 'all',
                          security_level: 'privacy',
                          security_model: 'any',
                          type: 'default_context_prefix',
                          write_view: 'all',
                        },
                      ],
                    },
                  ],
                  security_to_group: {
                    content: [{ group: 'string', security_name: 'string' }],
                    security_model: 'usm',
                  },
                },
              },
              views: { include: true, oid: '1.3.6.1', view_name: 'all' },
            },
            switch_matching: {
              enable: true,
              rules: [
                {
                  additional_config_cmds: ['string'],
                  match_role: 'string',
                  name: 'string',
                  port_config: {
                    property1: {
                      ae_disable_lacp: true,
                      ae_idx: 0,
                      aggregated: false,
                      description: 'string',
                      disable_autoneg: false,
                      duplex: 'auto',
                      dynamic_usage: 'string',
                      esilag: true,
                      mtu: 1514,
                      no_local_overwrite: true,
                      poe_disabled: false,
                      speed: 'auto',
                      usage: 'string',
                    },
                    property2: {
                      ae_disable_lacp: true,
                      ae_idx: 0,
                      aggregated: false,
                      description: 'string',
                      disable_autoneg: false,
                      duplex: 'auto',
                      dynamic_usage: 'string',
                      esilag: true,
                      mtu: 1514,
                      no_local_overwrite: true,
                      poe_disabled: false,
                      speed: 'auto',
                      usage: 'string',
                    },
                  },
                  property1: 'string',
                  property2: 'string',
                  switch_mgmt: {
                    config_revert_timer: 10,
                    dhcp_option_fqdn: false,
                    mxedge_proxy_host: 'string',
                    mxedge_proxy_port: 2222,
                    use_mxedge_proxy: false,
                  },
                },
              ],
            },
          },
        },
      },
      schema: resolver(NetworktemplateSchema),
    },
  },
  description: 'OK',
}
export const NetworktemplatesArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              created_time: 0,
              dns_servers: ['string'],
              dns_suffix: ['string'],
              group_tags: {},
              id: '497f6eca-6276-5003-bfeb-53cbbbba6f08',
              modified_time: 0,
              name: 'string',
              networks: {
                property1: {
                  dns: ['string'],
                  dns_suffix: ['string'],
                  gateway: 'string',
                  ospf_interface_type: 'string',
                  subnet: 'string',
                  vlan_id: 0,
                  zone: 'string',
                },
                property2: {
                  dns: ['string'],
                  dns_suffix: ['string'],
                  gateway: 'string',
                  ospf_interface_type: 'string',
                  subnet: 'string',
                  vlan_id: 0,
                  zone: 'string',
                },
              },
              org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
              port_usages: {
                dynamic: {
                  mode: 'dynamic',
                  reset_default_when: 'link_down',
                  rules: [
                    {
                      equals: 'string',
                      equals_any: ['string'],
                      expression: 'string',
                      src: 'lldp_chassis_id',
                      usage: 'string',
                    },
                  ],
                },
                property1: {
                  all_networks: false,
                  allow_dhcpd: true,
                  bypass_auth_when_server_down: true,
                  description: 'string',
                  disable_autoneg: false,
                  disabled: false,
                  duplex: 'auto',
                  dynamic_vlan: {
                    default_network: 0,
                    enabled: true,
                    networks: { property1: 0, property2: 0 },
                    type: 'standard',
                  },
                  enable_mac_auth: true,
                  enable_qos: true,
                  guest_network: 'string',
                  mac_auth_only: true,
                  mac_limit: 0,
                  mode: 'access',
                  mtu: 0,
                  networks: ['string'],
                  persist_mac: false,
                  poe_disabled: false,
                  port_auth: 'string',
                  port_network: 'string',
                  rejected_network: true,
                  speed: 'string',
                  storm_control: {
                    no_broadcast: false,
                    no_multicast: false,
                    no_registered_multicast: false,
                    no_unknown_unicast: false,
                    percentage: 80,
                  },
                  stp_edge: true,
                  voip_network: 'string',
                },
                property2: {
                  all_networks: false,
                  allow_dhcpd: true,
                  bypass_auth_when_server_down: true,
                  description: 'string',
                  disable_autoneg: false,
                  disabled: false,
                  duplex: 'auto',
                  dynamic_vlan: {
                    default_network: 0,
                    enabled: true,
                    networks: { property1: 0, property2: 0 },
                    type: 'standard',
                  },
                  enable_mac_auth: true,
                  enable_qos: true,
                  guest_network: 'string',
                  mac_auth_only: true,
                  mac_limit: 0,
                  mode: 'access',
                  mtu: 0,
                  networks: ['string'],
                  persist_mac: false,
                  poe_disabled: false,
                  port_auth: 'string',
                  port_network: 'string',
                  rejected_network: true,
                  speed: 'string',
                  storm_control: {
                    no_broadcast: false,
                    no_multicast: false,
                    no_registered_multicast: false,
                    no_unknown_unicast: false,
                    percentage: 80,
                  },
                  stp_edge: true,
                  voip_network: 'string',
                },
              },
              radius_config: {
                acct_interim_interval: 0,
                acct_servers: [
                  {
                    host: 'string',
                    keywrap_enabled: true,
                    keywrap_format: 'string',
                    keywrap_kek: 'string',
                    keywrap_mack: 'string',
                    port: 1813,
                    secret: 'string',
                  },
                ],
                auth_servers: [
                  {
                    host: 'string',
                    keywrap_enabled: true,
                    keywrap_format: 'string',
                    keywrap_kek: 'string',
                    keywrap_mack: 'string',
                    port: 1812,
                    secret: 'string',
                  },
                ],
                auth_servers_retries: 3,
                auth_servers_timeout: 5,
                coa_enabled: false,
                coa_port: 3799,
                network: 'string',
                source_ip: 'string',
              },
              snmp_config: {
                client_list: [{ client_list_name: 'clist-1', clients: ['151.140.101.218/32'] }],
                contact: 'cns@juniper.net',
                description: 'Juniper QFX Series Switch - 1K_5LA',
                engine_id: 'local',
                location: 'Las Vegas, NV',
                name: 'TGH-1K-QFX10K',
                trap_groups: [
                  {
                    categories: ['authentication'],
                    group_name: 'profiler',
                    targets: ['172.29.158.19'],
                    version: 'v2',
                  },
                ],
                v2c_config: [
                  {
                    authorization: 'read-only',
                    client_list_name: 'clist-1',
                    community_name: 'abc123',
                  },
                ],
                v3_config: {
                  notify: [{ name: 'string', tag: 'string', type: 'trap' }],
                  notify_filter: [
                    { contents: [{ include: true, oid: '1.3.6.1.4.1' }], profile_name: 'string' },
                  ],
                  target_address: [
                    {
                      address: 'string',
                      address_mask: 'string',
                      port: 161,
                      tag_list: 'string',
                      target_address_name: 'string',
                      target_parameters: 'string',
                    },
                  ],
                  target_parameters: [
                    {
                      message_processing_model: 'v1',
                      name: 'string',
                      notify_filter: 'string',
                      security_level: 'authentication',
                      security_model: 'usm',
                      security_name: 'm01620',
                    },
                  ],
                  usm: {
                    'engine-id': '00:00:00:0b:00:00:70:10:6f:08:b6:3f',
                    engine_type: 'remote_engine',
                    users: [
                      {
                        authentication_password: 'strings',
                        authentication_type: 'authentication-md5',
                        encryption_password: 'stringst',
                        encryption_type: 'privacy-aes128',
                        name: 'string',
                      },
                    ],
                  },
                  vacm: {
                    access: [
                      {
                        group_name: 'string',
                        prefix_list: [
                          {
                            context_prefix: 'iil',
                            notify_view: 'all',
                            read_view: 'all',
                            security_level: 'privacy',
                            security_model: 'any',
                            type: 'default_context_prefix',
                            write_view: 'all',
                          },
                        ],
                      },
                    ],
                    security_to_group: {
                      content: [{ group: 'string', security_name: 'string' }],
                      security_model: 'usm',
                    },
                  },
                },
                views: { include: true, oid: '1.3.6.1', view_name: 'all' },
              },
              switch_matching: {
                enable: true,
                rules: [
                  {
                    additional_config_cmds: ['string'],
                    match_role: 'string',
                    name: 'string',
                    port_config: {
                      property1: {
                        ae_disable_lacp: true,
                        ae_idx: 0,
                        aggregated: false,
                        description: 'string',
                        disable_autoneg: false,
                        duplex: 'auto',
                        dynamic_usage: 'string',
                        esilag: true,
                        mtu: 1514,
                        no_local_overwrite: true,
                        poe_disabled: false,
                        speed: 'auto',
                        usage: 'string',
                      },
                      property2: {
                        ae_disable_lacp: true,
                        ae_idx: 0,
                        aggregated: false,
                        description: 'string',
                        disable_autoneg: false,
                        duplex: 'auto',
                        dynamic_usage: 'string',
                        esilag: true,
                        mtu: 1514,
                        no_local_overwrite: true,
                        poe_disabled: false,
                        speed: 'auto',
                        usage: 'string',
                      },
                    },
                    property1: 'string',
                    property2: 'string',
                    switch_mgmt: {
                      config_revert_timer: 10,
                      dhcp_option_fqdn: false,
                      mxedge_proxy_host: 'string',
                      mxedge_proxy_port: 2222,
                      use_mxedge_proxy: false,
                    },
                  },
                ],
              },
            },
          ],
        },
      },
      schema: resolver(type(NetworktemplateSchema).array()),
    },
  },
  description: 'OK',
}
export const OKResponse = {
  content: { 'application/json': { schema: resolver(type({})) } },
  description: 'OK',
}
export const OauthAppLinkStatusResponse = {
  content: {
    'application/json': {
      examples: {
        'Example 1': {
          value: {
            accounts: [
              {
                account_id: 'KkEM7orQSIWHZNFzwMLuRA',
                last_status: 'success',
                last_sync: 1665465339000,
                linked_by: 'Testname1',
                name: 'Test Compay1 Ltd',
              },
              {
                account_id: 'kojzWgIJQ0ujR73VvydOdg',
                error: 'OAuth token refresh failed, please re-link zoom',
                last_status: 'failed',
                last_sync: 1665465346000,
                linked_by: 'Testname2',
                name: 'Test Compay2 Ltd',
              },
              {
                account_id: 'iojzXIJWEuiD73ZvydOfg',
                last_status: 1665465538000,
                last_sync: 'failed',
                linked_by: 'Testname3',
                name: 'Test Compay3 Ltd',
              },
            ],
            linked: true,
          },
        },
      },
      schema: resolver(OauthAppStatusSchema),
    },
  },
  description: 'OK',
}
export const OrgResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            alarmtemplate_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            allow_mist: true,
            created_time: 0,
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            modified_time: 0,
            msp_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            name: 'string',
            orggroup_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
            session_expiry: 0,
          },
        },
      },
      schema: resolver(OrgSchema),
    },
  },
  description: 'OK',
}
export const OrgDeviceUpgradeResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            enable_p2p: true,
            force: true,
            id: '466f6eca-6276-4993-bfeb-53cbbbba6f88',
            start_time: 0,
            status: 'created',
            strategy: 'big_bang',
            target_version: 'string',
            upgrades: [
              {
                site_id: '72771e6a-6f5e-4de4-a5b9-1266c4197811',
                upgrade: {
                  id: '465f6eca-6276-4993-bfeb-53cbbbba6f98',
                  start_time: 0,
                  status: 'created',
                  targets: {
                    download_requested: ['464f6eca-6276-4993-bfeb-53cbbbba6fa8'],
                    downloaded: ['463f6eca-6276-4993-bfeb-53cbbbba6fb8'],
                    failed: ['462f6eca-6276-4993-bfeb-53cbbbba6fc8'],
                    reboot_in_progress: ['461f6eca-6276-4993-bfeb-53cbbbba6fd8'],
                    rebooted: ['460f6eca-6276-4993-bfeb-53cbbbba6fe8'],
                    skipped: ['459f6eca-6276-4993-bfeb-53cbbbba6ff8'],
                  },
                },
              },
            ],
          },
        },
      },
      schema: resolver(OrgDeviceUpgradeResponseSchema),
    },
  },
  description: 'OK',
}
export const OrgDevicesResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: { results: [{ mac: 'string', name: 'string' }] } } },
      schema: resolver(
        type({
          results: type(type(type({ mac: 'string', name: 'string' })).array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      ),
    },
  },
  description: 'OK',
}
export const OrgInventoryResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              created_time: 1542328276,
              deviceprofile_id: '6f4bf402-45f9-2a56-6c8b-7f83d3bc98e9',
              id: '00000000-0000-0000-0000-5c5b35000018',
              mac: '5c5b35000018',
              model: 'AP41',
              modified_time: 1542829778,
              name: 'hallway',
              serial: 'FXLH2015150025',
              site_id: '4ac1dcf4-9d8b-7211-65c4-057819f0862b',
              status: 'connected',
              type: 'ap',
            },
          ],
        },
      },
      schema: resolver(type(InventorySchema).array()),
    },
  },
  description: 'OK',
}
export const OrgInventoryAddResponse = {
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
      schema: resolver(ResponseInventorySchema),
    },
  },
  description: 'OK - if any of entries are valid or there’s no errors',
}
export const OrgInventoryChangesResponse = {
  content: {
    'application/json': {
      examples: {
        assign: { value: { error: [], op: 'assign', success: ['5c5b350e0001'] } },
        delete: {
          value: {
            error: ['FXLH2015150026'],
            op: 'delete',
            success: ['FXLH2015150025', '5c5b350e0001'],
          },
        },
      },
      schema: resolver(type({ error: 'string[]', op: "'delete' | 'assign'", success: 'string[]' })),
    },
  },
  description: 'OK',
}
export const OrgSettingResponse = {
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
            device_updown_threshold: 0,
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
                  facility: 'conflict-log',
                  host: 'string',
                  port: 0,
                  protocol: 'udp',
                  severity: 'any',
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
        'example-2': {
          value: {
            auto_device_naming: {
              enable: true,
              rules: [{ expression: '...', src: 'lldp_port_desc' }],
            },
            auto_deviceprofile_assignment: { enable: true },
            auto_site_assignment: {
              enable: true,
              rules: [
                { expression: '[0:3]', prefix: 'XX-', src: 'name', suffix: '-YY' },
                { src: 'subnet', subnet: '10.1.2.0/18', value: 's1351' },
                { expression: '...', src: 'lldp_system_name' },
                { expression: '...', src: 'dns_suffix' },
                { model: 'AP41', src: 'model', value: 's1351' },
              ],
            },
            cacerts: [
              '-----BEGIN CERTIFICATE-----\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\n-----END CERTIFICATE-----',
              '-----BEGIN CERTIFICATE-----\nBhMCRVMxFDASBgNVBAoMC1N0YXJ0Q29tIENBMSwwKgYDVn-----END CERTIFICATE-----',
            ],
            cloudshark: { apitoken: 'accbd6f10c6d05c3', url: 'https://cloudshark.hosted.domain' },
            device_cert: {
              cert: '-----BEGIN CERTIFICATE-----\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\n-----END CERTIFICATE-----',
              key: '-----BEGIN PRI...',
            },
            device_updown_threshold: 0,
            disable_pcap: false,
            installer: {
              allow_all_sites: false,
              extra_site_ids: [
                '4ac1dcf4-9d8b-7211-65c4-057819f0862b',
                '52f4347e-3e4b-186c-21ca-ad5b70eb23d6',
              ],
              grace_period: 14,
            },
            mgmt: {
              mxtunnel_ids: ['08cd7499-5841-51c8-e663-fb16b6f3b45e'],
              use_mxtunnel: true,
              use_wxtunnel: false,
            },
            password_policy: {
              enabled: true,
              freshness: 60,
              min_length: 8,
              requires_special_char: false,
              requires_two_factor_auth: true,
            },
            pcap: { bucket: 'myorg-pcap', max_pkt_len: 128 },
            pcap_bucket_verified: true,
            remote_syslog: {
              enabled: true,
              send_to_all_servers: true,
              servers: [
                {
                  facility: 'any',
                  host: 'syslogd.internal',
                  port: 514,
                  protocol: 'udp',
                  severity: 'info',
                  tag: '',
                },
              ],
            },
            security: {
              disable_local_ssh: false,
              fips_zeroize_password: 'NUKETHESITE',
              limit_ssh_access: false,
            },
            tags: ['beta'],
            ui_idle_timeout: 10,
          },
        },
      },
      schema: resolver(OrgSettingSchema),
    },
  },
  description: 'OK',
}
export const OrgSiteSleResponse = {
  content: {
    'application/json': {
      examples: {
        'WAN SLE': {
          value: {
            end: 1651323600,
            interval: 3600,
            limit: 1,
            page: 2,
            results: [
              {
                'application-health': 0.8250000047942866,
                'gateway-health': 1,
                num_clients: 65,
                num_gateways: 1,
                site_id: 'f5fcbee5-1234-5678-9101-1619ede87879',
                'wan-link-health': 0.9988471089272484,
              },
            ],
            start: 1651269600,
            total: 4,
          },
        },
        'Wifi SLE': {
          value: {
            end: 1651323600,
            interval: 3600,
            limit: 1,
            page: 2,
            results: [
              {
                'ap-availability': 1,
                'ap-health': 0.6735632316819553,
                capacity: 0.9802900770150502,
                coverage: 0.812181632387686,
                num_aps: 3,
                num_clients: 24,
                roaming: 1,
                site_id: 'f5fcbee5-1234-5678-9101-1619ede87879',
                'successful-connect': 0.9535864983932881,
                throughput: 1,
                'time-to-connect': 0.9791666666666666,
              },
            ],
            start: 1651269600,
            total: 4,
          },
        },
        'Wired SLE': {
          value: {
            end: 1651323600,
            interval: 3600,
            limit: 1,
            page: 2,
            results: [
              {
                num_clients: 6,
                num_switches: 1,
                site_id: 'f5fcbee5-1234-5678-9101-1619ede87879',
                'switch-health': 1,
                'switch-stc': 1,
                'switch-throughput': 0.9669529756744796,
              },
            ],
            start: 1651269600,
            total: 4,
          },
        },
      },
      schema: resolver(
        type(type(OrgSiteSleWifiResponseSchema).or(OrgSiteSleWiredResponseSchema)).or(
          OrgSiteSleWanResponseSchema,
        ),
      ),
    },
  },
  description: 'Example response',
}
export const OrgStatsResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            alarmtemplate_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            allow_mist: true,
            created_time: 0,
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            modified_time: 0,
            msp_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            name: 'string',
            num_devices: 0,
            num_devices_connected: 0,
            num_devices_disconnected: 0,
            num_inventory: 0,
            num_sites: 0,
            orggroup_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
            session_expiry: 0,
            sle: [{ path: 'string', user_minutes: { ok: 0, total: 0 } }],
          },
        },
      },
      schema: resolver(StatsOrgSchema),
    },
  },
  description: 'OK',
}
export const OrggroupResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            created_time: 0,
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            modified_time: 0,
            msp_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            name: 'string',
            org_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
          },
        },
      },
      schema: resolver(OrggroupSchema),
    },
  },
  description: 'OK',
}
export const OrggroupsArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              created_time: 0,
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              modified_time: 0,
              msp_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              name: 'string',
              org_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
            },
          ],
        },
      },
      schema: resolver(type(OrggroupSchema).array()),
    },
  },
  description: 'OK',
}
export const OrggroupsSearchResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            limit: 0,
            page: 0,
            results: [
              { id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1', text: 'string', type: 'string' },
            ],
            total: 0,
          },
        },
      },
      schema: resolver(
        type({
          limit: 'number.integer',
          'next?': 'string',
          page: 'number.integer',
          results: type(type(type({ id: 'string.uuid', text: 'string', type: 'string' })).array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          total: 'number.integer',
        }),
      ),
    },
  },
  description: 'OK',
}
export const OrgsArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              alarmtemplate_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              allow_mist: true,
              created_time: 0,
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              modified_time: 0,
              msp_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              name: 'string',
              orggroup_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
              session_expiry: 0,
            },
          ],
        },
      },
      schema: resolver(type(OrgSchema).array()),
    },
  },
  description: 'OK',
}
export const OrgsArrayStatsResponse = {
  content: { 'application/json': { schema: resolver(type(StatsOrgSchema).array()) } },
  description: 'OK',
}
export const OrgsSearchResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 1614383378.4365287,
            limit: 10,
            results: [
              {
                msp_id: 'd287e62f-0000-0000-0000-f2b9ba0a531f',
                name: 'Test Org',
                num_aps: 9,
                num_sites: 5,
                num_switches: 1,
                num_unassigned_aps: 1,
                org_id: 'bb1a8bf6-0000-0000-0000-8053a663cf65',
                sub_ana_required: 9,
                sub_ast_entitled: 5,
                sub_ast_required: 3,
                sub_eng_required: 3,
                sub_ex12_required: 1,
                sub_insufficient: true,
                sub_man_required: 9,
                sub_vna_entitled: 1,
                timestamp: 1614322563.513937,
                trial_enabled: false,
                usage_types: ['sub_eng'],
              },
              {
                msp_id: 'd287e62f-0000-0000-0000-f2b9ba0a531f',
                name: 'Rogue Test1',
                num_aps: 1,
                num_sites: 1,
                org_id: '0fb81690-0000-0000-0000-9596d1d1534f',
                sub_ana_entitled: 1,
                sub_ana_required: 1,
                sub_insufficient: false,
                sub_man_entitled: 1,
                sub_man_required: 1,
                timestamp: 1614309876.500955,
              },
            ],
            start: 1613778578.4365668,
            total: 2,
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const PcapStartResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            ap_count: 3,
            aps: [],
            duration: 600,
            enabled: true,
            expiry: 1614886726.5411825,
            format: 'stream',
            id: 'a9a84e13-a714-b1eb-152f-a434416217d5',
            include_mcast: false,
            invalid_aps: {},
            max_pkt_len: 68,
            num_packets: 100,
            org_id: 'a9346fba-f920-e99a-cc51-2e8dcc57fa3c',
            raw: true,
            site_id: '67970e46-4e12-11e6-9188-0242ac110007',
            ssid: '',
            timestamp: 1614886126.5411825,
            type: 'radiotap',
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const PcapStatusResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            aps: ['5c5b350e001c', '5c5b350e001b'],
            client_mac: '60a10a773412',
            duration: 300,
            failed: [],
            id: 'a9a84e13-a714-b1eb-152f-a434416217d5',
            includes_mcast: false,
            max_pkt_len: 128,
            num_packets: 1000,
            ok: ['5c5b350e001c', '5c5b350e001b'],
            started_time: 1435080709,
            type: 'client',
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const PcapsSearchResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 1461089816,
            limit: 100,
            next: '/api/v1/sites/67970e46-4e12-11e6-9188-0242ac110007/insights/marvis?start=1461099816&token=AAAAFgAIAAAAAFj6ohEAAAhzZXZlcml0eQB%2F%2F%2F%2F1&limit=100&end=1461089816',
            results: [
              {
                ap_macs: ['5c5b35000010'],
                timestamp: 1461869041,
                type: 'new_assoc',
                url: 'https://...',
              },
            ],
            start: 1461099816,
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const PortaltemplateResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            accessCodeAlternateEmail: 'string',
            alignment: 'string',
            authButtonAmazon: 'string',
            authButtonAzure: 'string',
            authButtonEmail: 'string',
            authButtonFacebook: 'string',
            authButtonGoogle: 'string',
            authButtonMicrosoft: 'string',
            authButtonPassphrase: 'string',
            authButtonSms: 'string',
            authButtonSponsor: 'string',
            authLabel: 'string',
            backLink: 'string',
            color: 'string',
            colorDark: 'string',
            colorLight: 'string',
            company: true,
            companyError: 'string',
            companyLabel: 'string',
            created_time: 0,
            email: true,
            emailAccessDomainError: 'string',
            emailCancel: 'string',
            emailCodeError: 'string',
            emailError: 'string',
            emailFieldLabel: 'string',
            emailLabel: 'string',
            emailMessage: 'string',
            emailSubmit: 'string',
            emailTitle: 'string',
            field1: true,
            field1Error: 'string',
            field1Label: 'string',
            field1Required: true,
            field2: true,
            field2Error: 'string',
            field2Label: 'string',
            field2Required: true,
            field3: true,
            field3Error: 'string',
            field3Label: 'string',
            field3Required: true,
            field4: true,
            field4Error: 'string',
            field4Label: 'string',
            field4Required: true,
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            message: 'string',
            modified_time: 0,
            name: true,
            nameError: 'string',
            nameLabel: 'string',
            optout: true,
            optoutLabel: 'string',
            org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            pageTitle: 'string',
            passphraseCancel: 'string',
            passphraseError: 'string',
            passphraseLabel: 'string',
            passphraseMessage: 'string',
            passphraseSubmit: 'string',
            passphraseTitle: 'string',
            poweredBy: true,
            requiredFieldLabel: 'string',
            signInLabel: 'string',
            site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            smsCarrierDefault: 'string',
            smsCarrierError: 'string',
            smsCarrierFieldLabel: 'string',
            smsCodeCancel: 'string',
            smsCodeError: 'string',
            smsCodeFieldLabel: 'string',
            smsCodeMessage: 'string',
            smsCodeSubmit: 'string',
            smsCodeTitle: 'string',
            smsCountryFieldLabel: 'string',
            smsCountryFormat: 'string',
            smsHaveAccessCode: 'string',
            smsMessageFormat: 'string',
            smsNumberCancel: 'string',
            smsNumberError: 'string',
            smsNumberFieldLabel: 'string',
            smsNumberFormat: 'string',
            smsNumberMessage: 'string',
            smsNumberSubmit: 'string',
            smsNumberTitle: 'string',
            smsUsernameFormat: 'string',
            smsValidityDuration: 0,
            sponsorBackLink: 'string',
            sponsorCancel: 'string',
            sponsorEmail: 'string',
            sponsorEmailError: 'string',
            sponsorEmailTemplate: 'string',
            sponsorInfoApproved: 'string',
            sponsorInfoDenied: 'string',
            sponsorInfoPending: 'string',
            sponsorName: 'string',
            sponsorNameError: 'string',
            sponsorNotePending: 'string',
            sponsorStatusApproved: 'string',
            sponsorStatusDenied: 'string',
            sponsorStatusPending: 'string',
            sponsorSubmit: 'string',
            tos: true,
            tosAcceptLabel: 'string',
            tosError: 'string',
            tosLink: 'string',
            tosText: 'string',
          },
        },
      },
      schema: resolver(PortalTemplateSchema),
    },
  },
  description: 'OK',
}
export const PskResponse = {
  content: { 'application/json': { schema: resolver(PskSchema) } },
  description: 'OK',
}
export const PskPortalResponse = {
  content: { 'application/json': { schema: resolver(PskPortalSchema) } },
  description: 'Example response',
}
export const PskPortalsArrayResponse = {
  content: { 'application/json': { schema: resolver(type(PskPortalSchema).array()) } },
  description: 'Example response',
}
export const PsksArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              created_time: 0,
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              mac: 'string',
              modified_time: 0,
              name: 'string',
              org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              passphrase: 'stringst',
              site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              ssid: 'string',
              usage: 'multi',
              vlan_id: 1,
            },
          ],
        },
      },
      schema: resolver(type(PskSchema).array()),
    },
  },
  description: 'OK',
}
export const RfdiagResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              asset_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              asset_name: 'string',
              client_name: 'string',
              duration: 0,
              end_time: 0,
              frame_count: 0,
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              mac: 'string',
              map_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              name: 'string',
              next: 'string',
              raw_events: 'string',
              ready: true,
              sdkclient_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              sdkclient_name: 'string',
              sdkclient_uuid: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              start_time: 0,
              type: 'sdkclient',
              url: 'string',
            },
          ],
        },
      },
      schema: resolver(RfdiagResponseSchema),
    },
  },
  description: 'OK',
}
export const RfdiagsArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            [
              {
                asset_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                asset_name: 'string',
                client_name: 'string',
                duration: 0,
                end_time: 0,
                frame_count: 0,
                id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                mac: 'string',
                map_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                name: 'string',
                next: 'string',
                raw_events: 'string',
                ready: true,
                sdkclient_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                sdkclient_name: 'string',
                sdkclient_uuid: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                start_time: 0,
                type: 'sdkclient',
                url: 'string',
              },
            ],
          ],
        },
      },
      schema: resolver(type(RfdiagResponseSchema).array()),
    },
  },
  description: 'OK',
}
export const RftemplateResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            ant_gain_24: 0,
            ant_gain_5: 0,
            band_24: {
              allow_rrm_disable: true,
              ant_gain: 0,
              bandwidth: 20,
              channels: [1, 6, 11],
              disabled: false,
              power_max: 11,
              power_min: 3,
              preamble: 'short',
            },
            band_24_usage: 'auto',
            band_5: {
              allow_rrm_disable: false,
              ant_gain: 0,
              bandwidth: 80,
              channels: [36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 149, 153, 157, 161],
              disabled: false,
              power_max: 16,
              power_min: 9,
              preamble: 'short',
            },
            country_code: 'FR',
            created_time: 1594743723,
            id: 'b3f20330-f76a-49f1-bc65-0d8727140b1d',
            model_specific: {},
            modified_time: 1613582192,
            name: 'Lab',
            org_id: '203d3d02-dbc0-4c1b-9f41-76896a3330f4',
          },
        },
      },
      schema: resolver(RftemplateSchema),
    },
  },
  description: 'OK',
}
export const RftemplatesArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              ant_gain_24: 0,
              ant_gain_5: 0,
              band_24: {
                allow_rrm_disable: true,
                ant_gain: 0,
                bandwidth: 20,
                channels: [1, 6, 11],
                disabled: false,
                power_max: 11,
                power_min: 3,
                preamble: 'short',
              },
              band_24_usage: 'auto',
              band_5: {
                allow_rrm_disable: false,
                ant_gain: 0,
                bandwidth: 80,
                channels: [36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 149, 153, 157, 161],
                disabled: false,
                power_max: 16,
                power_min: 9,
                preamble: 'short',
              },
              country_code: 'FR',
              created_time: 1594743723,
              id: 'b3f20330-f76a-49f1-bc65-0d8727140b1d',
              model_specific: {},
              modified_time: 1613582192,
              name: 'Lab',
              org_id: '203d3d02-dbc0-4c1b-9f41-76896a3330f4',
            },
          ],
        },
      },
      schema: resolver(type(RftemplateSchema).array()),
    },
  },
  description: 'OK',
}
export const RogueEventsSearchResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 1538074800,
            limit: 10,
            results: [
              {
                ap: '5c5b350e10030',
                bssid: '38ff363c8c4c',
                channel: 136,
                rssi: -54,
                ssid: 'MyHomeNetwork',
                timestamp: 1538074612,
              },
              {
                ap: '5c5b350e10030',
                bssid: '60d02c2394cc',
                channel: 11,
                rssi: -59,
                ssid: 'Home-Office',
                timestamp: 1538074612,
              },
            ],
            start: 1538071200,
            total: 2,
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const RrmResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            band_24: {},
            band_24_metric: {
              avg_aps_per_channel: 0,
              channel_distribution_uniformity: 0,
              cochannel_neighbors: 0,
              density: 0,
              naps_by_channel: {},
              naps_by_power: {},
              neighbors: 0,
              noise: 0,
            },
            band_5: {},
            band_5_metric: {
              avg_aps_per_channel: 0,
              channel_distribution_uniformity: 0,
              cochannel_neighbors: 0,
              density: 0,
              naps_by_channel: {},
              naps_by_power: {},
              neighbors: 0,
              noise: 0,
            },
            rftemplate: {
              band_24: {
                allow_rrm_disable: true,
                antenna_mode: 'default',
                bandwidth: 20,
                channel: 0,
                disabled: true,
                power: 0,
                power_max: 0,
                power_min: 0,
                preamble: 'auto',
                usage: '24',
              },
              band_5: {
                allow_rrm_disable: true,
                antenna_mode: 'default',
                bandwidth: 20,
                channel: 0,
                disabled: true,
                power: 0,
                power_max: 0,
                power_min: 0,
                preamble: 'auto',
                usage: '24',
              },
              country_code: 'string',
              created_time: 0,
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              model_specific: {
                property1: {
                  band_24: {
                    allow_rrm_disable: true,
                    antenna_mode: 'default',
                    bandwidth: 20,
                    channel: 0,
                    disabled: true,
                    power: 0,
                    power_max: 0,
                    power_min: 0,
                    preamble: 'auto',
                    usage: '24',
                  },
                  band_5: {
                    allow_rrm_disable: true,
                    antenna_mode: 'default',
                    bandwidth: 20,
                    channel: 0,
                    disabled: true,
                    power: 0,
                    power_max: 0,
                    power_min: 0,
                    preamble: 'auto',
                    usage: '24',
                  },
                },
                property2: {
                  band_24: {
                    allow_rrm_disable: true,
                    antenna_mode: 'default',
                    bandwidth: 20,
                    channel: 0,
                    disabled: true,
                    power: 0,
                    power_max: 0,
                    power_min: 0,
                    preamble: 'auto',
                    usage: '24',
                  },
                  band_5: {
                    allow_rrm_disable: true,
                    antenna_mode: 'default',
                    bandwidth: 20,
                    channel: 0,
                    disabled: true,
                    power: 0,
                    power_max: 0,
                    power_min: 0,
                    preamble: 'auto',
                    usage: '24',
                  },
                },
              },
              modified_time: 0,
              name: 'string',
              org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            },
            rftemplate_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            rftemplate_name: 'string',
            status: 'updating',
            timestamp: 0,
          },
        },
      },
      schema: resolver(RrmSchema),
    },
  },
  description: 'OK',
}
export const RrmConsiderationResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            results: [
              {
                channel: 36,
                noise: -78,
                non_wifi: 0.08,
                other_rssi: -66,
                other_ssid: 'Rivendell5G',
                rssi: -48,
                util_score: 0.1,
                util_score_non_wifi: 0.01,
                util_score_other: 0.05,
                wifi: 0.13,
              },
            ],
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const RrmEventsResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 1428954000,
            limit: 100,
            next: '/api/v1/sites/dca0a44b-324c-11e6-a776-0243ad110007/events/rrm?start=1428939600&end=1428949600&limit=200&token=001a0010000000120010000005005880ec18000004776c616e007fffffeb067ab8e29c1d659b6a7c8cf698bf81490003',
            results: [
              {
                ap_id: '00000000-0000-0000-1000-5c5b359e4fe0',
                band: '24',
                bandwidth: 20,
                channel: 6,
                event: 'scheduled-site-rrm',
                power: 5,
                pre_bandwidth: 20,
                pre_channel: 1,
                pre_power: 11,
                pre_usage: '24',
                timestamp: 1428939600,
                usage: '24',
              },
            ],
            start: 1428939600,
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const RssizoneResponse = {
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
            site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
          },
        },
      },
      schema: resolver(RssizoneSchema),
    },
  },
  description: 'OK',
}
export const RssizonesArrayResponse = {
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
              site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            },
          ],
        },
      },
      schema: resolver(type(RssizoneSchema).array()),
    },
  },
  description: 'OK',
}
export const SdkinviteResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            created_time: 1428954000,
            enabled: true,
            expire_time: 1428954000,
            id: '5034b980-b49e-501c-66e0-9de4c38f18a2',
            name: "Macy's",
            quota: -1,
          },
        },
      },
      schema: resolver(SdkinviteSchema),
    },
  },
  description: 'OK',
}
export const SdkinvitesArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              created_time: 1428954000,
              enabled: true,
              expire_time: 1428954000,
              id: '5034b980-b49e-501c-66e0-9de4c38f18a2',
              name: "Macy's",
              quota: -1,
            },
          ],
        },
      },
      schema: resolver(type(SdkinviteSchema).array()),
    },
  },
  description: 'OK',
}
export const SdktemplateResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            bg_image: 'http://p.imgci.com/db/PICTURES/CMS/227700/227791.4.jpg',
            btn_flr_bgcolor: '#282828',
            default: true,
            header_txt: 'Mist',
            name: 'default',
            search_txtcolor: '#282828',
            welcome_msg: 'Welcome to Mist',
          },
        },
      },
      schema: resolver(SdktemplateSchema),
    },
  },
  description: 'OK',
}
export const SdktemplatesArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              bg_image: 'http://p.imgci.com/db/PICTURES/CMS/227700/227791.4.jpg',
              btn_flr_bgcolor: '#282828',
              default: true,
              header_txt: 'Mist',
              name: 'default',
              search_txtcolor: '#282828',
              welcome_msg: 'Welcome to Mist',
            },
          ],
        },
      },
      schema: resolver(type(SdktemplateSchema).array()),
    },
  },
  description: 'Example response',
}
export const SecpoliciesArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              created_time: 0,
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              modified_time: 0,
              name: 'string',
              org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              wlans: [
                {
                  acct_interim_interval: 0,
                  acct_servers: [{ host: 'string', port: 0, secret: 'string' }],
                  airwatch: {
                    api_key: 'string',
                    console_url: 'string',
                    enabled: true,
                    password: 'string',
                    username: 'string',
                  },
                  allow_ipv6_ndp: true,
                  allow_mdns: true,
                  ap_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
                  app_limit: { apps: {}, enabled: true, wxtag_ids: {} },
                  app_qos: {
                    apps: {
                      'skype-business-video': {
                        dscp: 0,
                        dst_subnet: 'string',
                        src_subnet: 'string',
                      },
                      'skype-business-voice': { dscp: 0 },
                    },
                    enabled: true,
                    others: [
                      {
                        dscp: 0,
                        dst_subnet: 'string',
                        port_ranges: 'string',
                        protocol: 'string',
                        src_subnet: 'string',
                      },
                    ],
                  },
                  apply_to: 'site',
                  arp_filter: true,
                  auth: {
                    eap_reauth: true,
                    enable_mac_auth: true,
                    key_idx: 1,
                    keys: ['string'],
                    multi_psk_only: true,
                    owe: 'string',
                    pairwise: ['string'],
                    private_wlan: true,
                    psk: 'string123',
                    type: 'open',
                    wep_as_secondary_auth: true,
                  },
                  auth_server_selection: 'ordered',
                  auth_servers: [{ host: 'string', port: 0, secret: 'string' }],
                  auth_servers_nas_id: 'string',
                  auth_servers_nas_ip: 'string',
                  auth_servers_retries: 0,
                  auth_servers_timeout: 0,
                  band: 'string',
                  band_steer: true,
                  band_steer_force_band5: true,
                  block_blacklist_clients: true,
                  bonjour: {
                    additional_vlan_ids: [0],
                    enabled: true,
                    services: {
                      property1: {
                        disable_local: true,
                        radius_groups: ['string'],
                        scope: 'string',
                      },
                      property2: {
                        disable_local: true,
                        radius_groups: ['string'],
                        scope: 'string',
                      },
                    },
                  },
                  cisco_cwa: {
                    allowed_hostnames: ['string'],
                    allowed_subnets: ['string'],
                    enabled: true,
                  },
                  client_limit_down: 0,
                  client_limit_down_enabled: true,
                  client_limit_up: 0,
                  client_limit_up_enabled: true,
                  coa_servers: [
                    {
                      disable_event_timestamp_check: true,
                      enabled: true,
                      ip: '192.168.1.1',
                      port: '3799',
                      secret: 'string',
                    },
                  ],
                  created_time: 0,
                  disable_11ax: true,
                  disable_uapsd: true,
                  disable_wmm: true,
                  dns_server_rewrite: { enabled: true, radius_groups: {} },
                  dtim: 0,
                  dynamic_psk: {
                    default_vlan_id: 1,
                    enabled: true,
                    source: 'radius',
                    vlan_ids: [1],
                  },
                  dynamic_vlan: {
                    default_vlan_id: 1,
                    enabled: true,
                    local_vlan_ids: [1],
                    type: 'standard',
                    vlans: {},
                  },
                  enable_wireless_bridging: true,
                  enabled: true,
                  hide_ssid: true,
                  hostname_ie: true,
                  hotspot20: { enabled: true, operators: ['string'], venue_name: 'string' },
                  id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                  interface: 'all',
                  isolation: true,
                  legacy_overds: true,
                  limit_bcast: true,
                  limit_probe_response: true,
                  max_idletime: 60,
                  modified_time: 0,
                  msp_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                  mxtunnel_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                  no_static_dns: true,
                  no_static_ip: true,
                  org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                  portal: {
                    amazon_client_id: 'string',
                    amazon_client_secret: 'string',
                    amazon_email_domains: ['string'],
                    amazon_enabled: true,
                    auth: 'none',
                    azure_client_id: 'string',
                    azure_client_secret: 'string',
                    azure_enabled: true,
                    azure_tenant_id: 'string',
                    bypass_when_cloud_down: true,
                    email_enabled: true,
                    enabled: true,
                    expire: 0,
                    external_portal_url: 'string',
                    facebook_client_id: 'string',
                    facebook_client_secret: 'string',
                    facebook_email_domains: ['string'],
                    facebook_enabled: true,
                    forward: true,
                    forward_url: 'string',
                    google_email_domains: ['string'],
                    google_enabled: true,
                    microsoft_client_id: 'string',
                    microsoft_client_secret: 'string',
                    microsoft_email_domains: ['string'],
                    microsoft_enabled: true,
                    passphrase_enabled: true,
                    password: 'string',
                    portal_allowed_hostnames: 'string',
                    portal_allowed_subnets: 'string',
                    portal_api_secret: 'string',
                    portal_denied_hostnames: 'string',
                    portal_image: 'string',
                    portal_sso_url: 'string',
                    privacy: true,
                    sms_enabled: true,
                    sms_provider: 'manual',
                    sponsor_email_domains: ['string'],
                    sponsor_enabled: true,
                    sponsor_link_validity_duration: '60',
                    sponsors: { property1: 'string', property2: 'string' },
                    sso_default_role: 'string',
                    sso_idp_cert: 'string',
                    sso_idp_sign_algo: 'string',
                    sso_idp_sso_url: 'string',
                    sso_issuer: 'string',
                    thumbnail: 'string',
                    twilio_auth_token: 'string',
                    twilio_phone_number: 'string',
                    twilio_sid: 'string',
                  },
                  portal_allowed_hostnames: ['string'],
                  portal_allowed_subnets: ['string'],
                  portal_api_secret: 'string',
                  portal_denied_hostnames: ['string'],
                  portal_image: 'http://example.com',
                  portal_sso_url: 'string',
                  portal_template_url: 'string',
                  qos: { class: 'best_effort', overwrite: true },
                  radsec: {
                    enabled: true,
                    server_name: 'string',
                    servers: [{ host: 'string', port: 0 }],
                    use_mxedge: true,
                  },
                  rateset: {
                    '5': {
                      ht: 'string',
                      legacy: ['string'],
                      min_rssi: 0,
                      template: 'string',
                      vht: 'string',
                    },
                    '24': {
                      ht: 'string',
                      legacy: ['string'],
                      min_rssi: 0,
                      template: 'string',
                      vht: 'string',
                    },
                  },
                  roam_mode: '11r',
                  schedule: { enabled: true, hours: {} },
                  site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                  sle_excluded: true,
                  ssid: 'string',
                  thumbnail: 'http://example.com',
                  use_eapol_v1: true,
                  vlan_enabled: true,
                  vlan_id: 1,
                  vlan_ids: [1],
                  vlan_pooling: true,
                  wlan_limit_down: 0,
                  wlan_limit_down_enabled: true,
                  wlan_limit_up: 0,
                  wlan_limit_up_enabled: true,
                  wxtag_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
                  wxtunnel_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                  wxtunnel_remote_id: 'string',
                },
              ],
            },
          ],
        },
        'example-2': {
          value: [
            {
              name: 'corporate only',
              wlans: [
                {
                  auth: { pairwise: ['wpa1-tkip', 'wpa2-tkip'], type: 'psk' },
                  band: 'both',
                  ssid: 'office',
                },
                { auth: { type: 'open' }, band: '5', ssid: 'office-guest' },
              ],
            },
          ],
        },
      },
      schema: resolver(type(SecpolicySchema).array()),
    },
  },
  description: 'OK',
}
export const SecpolicyResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            created_time: 0,
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            modified_time: 0,
            name: 'string',
            org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            wlans: [
              {
                acct_interim_interval: 0,
                acct_servers: [{ host: 'string', port: 0, secret: 'string' }],
                airwatch: {
                  api_key: 'string',
                  console_url: 'string',
                  enabled: true,
                  password: 'string',
                  username: 'string',
                },
                allow_ipv6_ndp: true,
                allow_mdns: true,
                ap_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
                app_limit: { apps: {}, enabled: true, wxtag_ids: {} },
                app_qos: {
                  apps: {
                    'skype-business-video': { dscp: 0, dst_subnet: 'string', src_subnet: 'string' },
                    'skype-business-voice': { dscp: 0 },
                  },
                  enabled: true,
                  others: [
                    {
                      dscp: 0,
                      dst_subnet: 'string',
                      port_ranges: 'string',
                      protocol: 'string',
                      src_subnet: 'string',
                    },
                  ],
                },
                apply_to: 'site',
                arp_filter: true,
                auth: {
                  eap_reauth: true,
                  enable_mac_auth: true,
                  key_idx: 1,
                  keys: ['string'],
                  multi_psk_only: true,
                  owe: 'string',
                  pairwise: ['string'],
                  private_wlan: true,
                  psk: 'string123',
                  type: 'open',
                  wep_as_secondary_auth: true,
                },
                auth_server_selection: 'ordered',
                auth_servers: [{ host: 'string', port: 0, secret: 'string' }],
                auth_servers_nas_id: 'string',
                auth_servers_nas_ip: 'string',
                auth_servers_retries: 0,
                auth_servers_timeout: 0,
                band: 'string',
                band_steer: true,
                band_steer_force_band5: true,
                block_blacklist_clients: true,
                bonjour: {
                  additional_vlan_ids: [0],
                  enabled: true,
                  services: {
                    property1: { disable_local: true, radius_groups: ['string'], scope: 'string' },
                    property2: { disable_local: true, radius_groups: ['string'], scope: 'string' },
                  },
                },
                cisco_cwa: {
                  allowed_hostnames: ['string'],
                  allowed_subnets: ['string'],
                  enabled: true,
                },
                client_limit_down: 0,
                client_limit_down_enabled: true,
                client_limit_up: 0,
                client_limit_up_enabled: true,
                coa_servers: [
                  {
                    disable_event_timestamp_check: true,
                    enabled: true,
                    ip: '192.168.1.1',
                    port: '3799',
                    secret: 'string',
                  },
                ],
                created_time: 0,
                disable_11ax: true,
                disable_uapsd: true,
                disable_wmm: true,
                dns_server_rewrite: { enabled: true, radius_groups: {} },
                dtim: 0,
                dynamic_psk: { default_vlan_id: 1, enabled: true, source: 'radius', vlan_ids: [1] },
                dynamic_vlan: {
                  default_vlan_id: 1,
                  enabled: true,
                  local_vlan_ids: [1],
                  type: 'standard',
                  vlans: {},
                },
                enable_wireless_bridging: true,
                enabled: true,
                hide_ssid: true,
                hostname_ie: true,
                hotspot20: { enabled: true, operators: ['string'], venue_name: 'string' },
                id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                interface: 'all',
                isolation: true,
                legacy_overds: true,
                limit_bcast: true,
                limit_probe_response: true,
                max_idletime: 60,
                modified_time: 0,
                msp_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                mxtunnel_id: '6f4bf402-45f9-2a56-6c8b-7f83d3bc98e9',
                no_static_dns: true,
                no_static_ip: true,
                org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                portal: {
                  amazon_client_id: 'string',
                  amazon_client_secret: 'string',
                  amazon_email_domains: ['string'],
                  amazon_enabled: true,
                  auth: 'none',
                  azure_client_id: 'string',
                  azure_client_secret: 'string',
                  azure_enabled: true,
                  azure_tenant_id: 'string',
                  bypass_when_cloud_down: true,
                  email_enabled: true,
                  enabled: true,
                  expire: 0,
                  external_portal_url: 'string',
                  facebook_client_id: 'string',
                  facebook_client_secret: 'string',
                  facebook_email_domains: ['string'],
                  facebook_enabled: true,
                  forward: true,
                  forward_url: 'string',
                  google_email_domains: ['string'],
                  google_enabled: true,
                  microsoft_client_id: 'string',
                  microsoft_client_secret: 'string',
                  microsoft_email_domains: ['string'],
                  microsoft_enabled: true,
                  passphrase_enabled: true,
                  password: 'string',
                  portal_allowed_hostnames: 'string',
                  portal_allowed_subnets: 'string',
                  portal_api_secret: 'string',
                  portal_denied_hostnames: 'string',
                  portal_image: 'string',
                  portal_sso_url: 'string',
                  privacy: true,
                  sms_enabled: true,
                  sms_provider: 'manual',
                  sponsor_email_domains: ['string'],
                  sponsor_enabled: true,
                  sponsor_link_validity_duration: '60',
                  sponsors: { property1: 'string', property2: 'string' },
                  sso_default_role: 'string',
                  sso_idp_cert: 'string',
                  sso_idp_sign_algo: 'string',
                  sso_idp_sso_url: 'string',
                  sso_issuer: 'string',
                  thumbnail: 'string',
                  twilio_auth_token: 'string',
                  twilio_phone_number: 'string',
                  twilio_sid: 'string',
                },
                portal_allowed_hostnames: ['string'],
                portal_allowed_subnets: ['string'],
                portal_api_secret: 'string',
                portal_denied_hostnames: ['string'],
                portal_image: 'http://example.com',
                portal_sso_url: 'string',
                portal_template_url: 'string',
                qos: { class: 'best_effort', overwrite: true },
                radsec: {
                  enabled: true,
                  server_name: 'string',
                  servers: [{ host: 'string', port: 0 }],
                  use_mxedge: true,
                },
                rateset: {
                  '5': {
                    ht: 'string',
                    legacy: ['string'],
                    min_rssi: 0,
                    template: 'string',
                    vht: 'string',
                  },
                  '24': {
                    ht: 'string',
                    legacy: ['string'],
                    min_rssi: 0,
                    template: 'string',
                    vht: 'string',
                  },
                },
                roam_mode: '11r',
                schedule: { enabled: true, hours: {} },
                site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                sle_excluded: true,
                ssid: 'string',
                thumbnail: 'http://example.com',
                use_eapol_v1: true,
                vlan_enabled: true,
                vlan_id: 1,
                vlan_ids: [1],
                vlan_pooling: true,
                wlan_limit_down: 0,
                wlan_limit_down_enabled: true,
                wlan_limit_up: 0,
                wlan_limit_up_enabled: true,
                wxtag_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
                wxtunnel_id: '6f4bf402-45f9-2a56-6c8b-7f83d3bc98e9',
                wxtunnel_remote_id: 'string',
              },
            ],
          },
        },
        'example-2': {
          value: {
            name: 'corporate only',
            wlans: [
              {
                auth: { pairwise: ['wpa1-tkip', 'wpa2-tkip'], type: 'psk' },
                band: 'both',
                ssid: 'office',
              },
              { auth: { type: 'open' }, band: '5', ssid: 'office-guest' },
            ],
          },
        },
      },
      schema: resolver(SecpolicySchema),
    },
  },
  description: 'OK',
}
export const ServiceResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            addresses: ['string'],
            app_caetgories: ['string'],
            apps: ['string'],
            created_time: 0,
            dscp: 0,
            failover_policy: 'revertable',
            hostnames: ['string'],
            id: '497f6eca-6276-5004-bfeb-53cbbbba6f08',
            max_jitter: 0,
            max_latency: 'string',
            max_loss: 0,
            modified_time: 0,
            name: 'string',
            org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
            sle_enabled: false,
            specs: [{ port_range: 0, protocol: 'any' }],
            traffic_class: 'best_effort',
            traffic_type: 'data_best_effort',
            type: 'custom',
            vpn_name: 'addresses',
          },
        },
      },
      schema: resolver(ServiceSchema),
    },
  },
  description: 'OK',
}
export const ServicePoliciesArrayResponse = {
  content: { 'application/json': { schema: resolver(type(ServicePolicySchema).array()) } },
  description: 'Example response',
}
export const ServicePolicyResponse = {
  content: { 'application/json': { schema: resolver(ServicePolicySchema) } },
  description: 'Example response',
}
export const ServicesArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              addresses: ['string'],
              apps: ['string'],
              dscp_class: 'string',
              hostnames: ['string'],
              max_jitter: 0,
              max_latency: 'string',
              max_loss: 0,
              name: 'string',
              specs: [{ port_range: 0, protocol: 'any' }],
              traffic_class: 'best_effort',
              traffic_type: 'default',
              type: 'custom',
              vpn_name: 'addresses',
            },
          ],
        },
      },
      schema: resolver(type(ServiceSchema).array()),
    },
  },
  description: 'OK',
}
export const SessionResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: { session: 'session_id' } } },
      schema: resolver(type({ session: 'string' })),
    },
  },
  description: 'OK',
}
export const SiteResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            address: '1601 S. Deanza Blvd., Cupertino, CA, 95014',
            alarmtemplate_id: '684dfc5c-fe77-2290-eb1d-ef3d677fe168',
            apporttemplate_id: 'string',
            aptemplate_id: '16bdf952-ade2-4491-80b0-85ce506c760b',
            country_code: 'US',
            created_time: 0,
            gatewaytemplate_id: '6f9b2e75-9b2f-b5ae-81e3-e14c76f1a90f',
            id: '497f6eca-6276-5005-bfeb-53cbbbba6f08',
            latlng: { lat: 37.295833, lng: -122.032946 },
            modified_time: 0,
            name: 'Mist Office',
            networktemplate_id: '12ae9bd2-e0ab-107b-72e8-a7a005565ec2',
            notes: 'string',
            org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
            rftemplate_id: 'bb8a9017-1e36-5d6c-6f2b-551abe8a76a2',
            secpolicy_id: '3bcd0beb-5d0a-4cbd-92c1-14aea91e98ef',
            sitegroup_ids: ['497f6eca-6276-5006-bfeb-53cbbbba6f08'],
            timezone: 'America/Los_Angeles',
          },
        },
      },
      schema: resolver(SiteSchema),
    },
  },
  description: 'OK',
}
export const SiteSettingsResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            additional_config_cmds: ['string'],
            analytic: { enabled: false },
            auto_upgrade: {
              custom_versions: { property1: 'string', property2: 'string' },
              day_of_week: 'any',
              enabled: false,
              time_of_day: 'string',
              version: 'stable',
            },
            bgp_groups: { property1: { type: 'external' }, property2: { type: 'external' } },
            ble_config: {
              beacon_enabled: true,
              beacon_rate: 0,
              beacon_rate_mode: 'default',
              beam_disabled: [0],
              eddystone_uid_adv_power: -100,
              eddystone_uid_beams: 'string',
              eddystone_uid_enabled: true,
              eddystone_uid_freq_msec: 0,
              eddystone_uid_instance: 'string',
              eddystone_uid_namespace: 'string',
              eddystone_url_adv_power: 0,
              eddystone_url_beams: 'string',
              eddystone_url_enabled: true,
              eddystone_url_freq_msec: 0,
              eddystone_url_url: 'string',
              ibeacon_adv_power: -100,
              ibeacon_beams: 'string',
              ibeacon_enabled: false,
              ibeacon_freq_msec: 0,
              ibeacon_major: 0,
              ibeacon_minor: 0,
              ibeacon_uuid: '1f89bc00-d0af-481b-82fe-a6629259a39f',
              power: 9,
              power_mode: 'string',
            },
            config_auto_revert: false,
            created_time: 0,
            device_updown_threshold: 0,
            dns_servers: ['string'],
            dns_suffix: ['string'],
            enable_channel_144: false,
            engagement: {
              dwell_tag_names: {
                bounce: 'string',
                engaged: 'string',
                passerby: 'string',
                stationed: 'string',
              },
              dwell_tags: {
                bounce: 'string',
                engaged: 'string',
                passerby: 'string',
                stationed: 'string',
              },
              hours: {
                fri: 'string',
                mon: 'string',
                sta: 'string',
                sun: 'string',
                thu: 'string',
                tue: 'string',
                wed: 'string',
              },
              max_dwell: 43200,
              min_dwell: 0,
            },
            evpn_options: { overlay: { as: 0 }, underlay: { as_base: 0, subnet: 'string' } },
            flags: { property1: 'string', property2: 'string' },
            for_site: true,
            gateway_mgmt: { app_usage: true, config_revert_timer: 10 },
            id: '458f6ec2-6276-4993-bfeb-53abbbba6f08',
            led: { brightness: 0, enabled: true },
            modified_time: 0,
            mxtunnels: {
              property1: {
                ap_subnets: ['string'],
                clusters: [{ name: 'string', tunterm_hosts: ['string'] }],
                created_time: 0,
                for_site: true,
                hello_interval: 60,
                hello_retries: 7,
                hosts: ['string'],
                id: '457f6ec3-6276-4993-bfeb-53cbbbba6f08',
                modified_time: 0,
                mtu: 0,
                org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
                protocol: 'udp',
                radsec: {
                  acct_servers: [{ host: 'string', port: 1813, secret: 'string' }],
                  auth_servers: [{ host: 'string', port: 1812, secret: 'string' }],
                  enabled: true,
                  use_mxedge: true,
                },
                site_id: '72771e6a-6f5e-4de4-a5b9-1266c4197811',
                vlan_ids: [0],
              },
              property2: {
                ap_subnets: ['string'],
                clusters: [{ name: 'string', tunterm_hosts: ['string'] }],
                created_time: 0,
                for_site: true,
                hello_interval: 60,
                hello_retries: 7,
                hosts: ['string'],
                id: '456f6ec4-6276-4993-bfeb-53cbbbba6f08',
                modified_time: 0,
                mtu: 0,
                org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
                protocol: 'udp',
                radsec: {
                  acct_servers: [{ host: 'string', port: 1813, secret: 'string' }],
                  auth_servers: [{ host: 'string', port: 1812, secret: 'string' }],
                  enabled: true,
                  use_mxedge: true,
                },
                site_id: '72771e6a-6f5e-4de4-a5b9-1266c4197811',
                vlan_ids: [0],
              },
            },
            networks: {
              property1: {
                dns: ['string'],
                dns_suffix: ['string'],
                gateway: 'string',
                ospf_interface_type: 'string',
                subnet: 'string',
                vlan_id: 0,
                zone: 'string',
              },
              property2: {
                dns: ['string'],
                dns_suffix: ['string'],
                gateway: 'string',
                ospf_interface_type: 'string',
                subnet: 'string',
                vlan_id: 0,
                zone: 'string',
              },
            },
            ntp_servers: ['string'],
            occupancy: {
              assets_enabled: false,
              clients_enabled: true,
              min_duration: 3000,
              sdkclients_enabled: false,
              unconnected_clients_enabled: false,
            },
            org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
            ospf_areas: {
              property1: {
                networks: {
                  property1: {
                    auth_keys: { property1: 'string', property2: 'string' },
                    auth_password: 'string',
                    auth_type: 'none',
                    interface_type: 'nbma',
                    passive: false,
                  },
                  property2: {
                    auth_keys: { property1: 'string', property2: 'string' },
                    auth_password: 'string',
                    auth_type: 'none',
                    interface_type: 'nbma',
                    passive: false,
                  },
                },
                type: 'default',
              },
              property2: {
                networks: {
                  property1: {
                    auth_keys: { property1: 'string', property2: 'string' },
                    auth_password: 'string',
                    auth_type: 'none',
                    interface_type: 'nbma',
                    passive: false,
                  },
                  property2: {
                    auth_keys: { property1: 'string', property2: 'string' },
                    auth_password: 'string',
                    auth_type: 'none',
                    interface_type: 'nbma',
                    passive: false,
                  },
                },
                type: 'default',
              },
            },
            persist_config_on_device: false,
            port_usages: {
              dynamic: {
                mode: 'dynamic',
                rules: [
                  {
                    equals: 'string',
                    expression: 'string',
                    src: 'lldp_chassis_id',
                    usage: 'string',
                  },
                ],
              },
              property1: {
                all_networks: false,
                bypass_auth_when_server_down: true,
                description: 'string',
                disable_autoneg: false,
                disabled: false,
                duplex: 'auto',
                dynamic_vlan: {
                  default_network: 0,
                  enabled: true,
                  networks: { property1: 0, property2: 0 },
                  type: 'standard',
                },
                enable_mac_auth: true,
                enable_qos: true,
                guest_network: 'string',
                mac_limit: 0,
                mode: 'access',
                mtu: 0,
                networks: ['string'],
                persist_mac: false,
                poe_disabled: false,
                port_auth: 'string',
                port_network: 'string',
                speed: 'string',
                storm_control: {
                  no_broadcast: false,
                  no_multicast: false,
                  no_registered_multicast: false,
                  no_unknown_unicast: false,
                  percentage: 80,
                },
                stp_edge: true,
                voip_network: 'string',
              },
              property2: {
                all_networks: false,
                bypass_auth_when_server_down: true,
                description: 'string',
                disable_autoneg: false,
                disabled: false,
                duplex: 'auto',
                dynamic_vlan: {
                  default_network: 0,
                  enabled: true,
                  networks: { property1: 0, property2: 0 },
                  type: 'standard',
                },
                enable_mac_auth: true,
                enable_qos: true,
                guest_network: 'string',
                mac_limit: 0,
                mode: 'access',
                mtu: 0,
                networks: ['string'],
                persist_mac: false,
                poe_disabled: false,
                port_auth: 'string',
                port_network: 'string',
                speed: 'string',
                storm_control: {
                  no_broadcast: false,
                  no_multicast: false,
                  no_registered_multicast: false,
                  no_unknown_unicast: false,
                  percentage: 80,
                },
                stp_edge: true,
                voip_network: 'string',
              },
            },
            proxy: { url: 'string' },
            radio_config: {
              ant_gain_24: 0,
              ant_gain_5: 0,
              band_24: {
                allow_rrm_disable: true,
                ant_gain: 0,
                antenna_mode: 'default',
                bandwidth: 20,
                channel: 0,
                channels: [0],
                disabled: true,
                power: 0,
                power_max: 0,
                power_min: 0,
                preamble: 'short',
                usage: '24',
              },
              band_24_usage: '24',
              band_5: {
                allow_rrm_disable: true,
                ant_gain: 0,
                antenna_mode: 'default',
                bandwidth: 20,
                channel: 0,
                channels: [0],
                disabled: true,
                power: 0,
                power_max: 0,
                power_min: 0,
                preamble: 'short',
                usage: '24',
              },
              band_5_on_24_radio: {
                allow_rrm_disable: true,
                ant_gain: 0,
                antenna_mode: 'default',
                bandwidth: 20,
                channel: 0,
                channels: [0],
                disabled: true,
                power: 0,
                power_max: 0,
                power_min: 0,
                preamble: 'short',
                usage: '24',
              },
              scanning_enabled: true,
            },
            radius_config: {
              acct_interim_interval: 0,
              acct_servers: [{ host: 'string', port: 1813, secret: 'string' }],
              auth_servers: [{ host: 'string', port: 1812, secret: 'string' }],
              auth_servers_retries: 3,
              auth_servers_timeout: 5,
            },
            remote_syslog: {
              enabled: true,
              send_to_all_servers: true,
              servers: [
                {
                  facility: 'any',
                  host: 'string',
                  port: 0,
                  protocol: 'udp',
                  severity: 'alert',
                  tag: 'string',
                },
              ],
            },
            report_gatt: false,
            rogue: {
              enabled: true,
              honeypot_enabled: true,
              min_duration: 10,
              min_rssi: -80,
              whitelisted_bssids: ['string'],
              whitelisted_ssids: ['string'],
            },
            rtsa: {
              app_waking: false,
              disable_dead_reckoning: true,
              disable_pressure_sensor: true,
              enabled: true,
              track_asset: true,
            },
            site_id: '72771e6a-6f5e-4de4-a5b9-1266c4197811',
            skyatp: { enabled: true, send_ip_mac_mapping: true },
            ssh_keys: ['string'],
            status_portal: { enabled: true, hostnames: ['string'] },
            switch_matching: {
              enable: true,
              rules: [
                {
                  additional_config_cmds: ['string'],
                  name: 'string',
                  port_config: {
                    property1: {
                      ae_disable_lacp: true,
                      ae_idx: 0,
                      aggregated: false,
                      description: 'string',
                      esilag: true,
                      usage: 'string',
                    },
                    property2: {
                      ae_disable_lacp: true,
                      ae_idx: 0,
                      aggregated: false,
                      description: 'string',
                      esilag: true,
                      usage: 'string',
                    },
                  },
                  property1: 'string',
                  property2: 'string',
                },
              ],
            },
            switch_mgmt: { config_revert_timer: 10, root_password: 'string' },
            track_anonymous_devices: false,
            vars: { property1: 'string', property2: 'string' },
            vrf_instances: {
              property1: {
                extra_routes: {
                  property1: { via: '192.168.0.1' },
                  property2: { via: '192.168.0.1' },
                },
                networks: ['string'],
              },
              property2: {
                extra_routes: {
                  property1: { via: '192.168.0.1' },
                  property2: { via: '192.168.0.1' },
                },
                networks: ['string'],
              },
            },
            vrrp_groups: {
              property1: {
                auth_key: 'string',
                auth_password: 'string',
                auth_type: 'md5',
                networks: { property1: { ip: 'string' }, property2: { ip: 'string' } },
              },
              property2: {
                auth_key: 'string',
                auth_password: 'string',
                auth_type: 'md5',
                networks: { property1: { ip: 'string' }, property2: { ip: 'string' } },
              },
            },
            wids: { repeated_auth_failures: { duration: 0, threshold: 0 } },
            wifi: {
              cisco_enabled: true,
              disable_11k: false,
              disable_radios_when_power_constrained: true,
              enable_arp_spoof_check: false,
              enable_channel_144: false,
              enable_shared_radio_scanning: true,
              enable_vna: false,
              enabled: true,
              locate_connected: false,
              locate_unconnected: false,
              mesh_allow_dfs: false,
              mesh_enabled: false,
              proxy_arp: 'default',
            },
            zone_occupancy_alert: { email_notifiers: ['string'], enabled: false, threshold: 5 },
          },
        },
      },
      schema: resolver(SiteSettingSchema),
    },
  },
  description: 'OK',
}
export const SiteTemplateResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            auto_upgrade: {
              day_of_week: 'string',
              enabled: true,
              time_of_day: 'string',
              version: 'string',
            },
            name: 'string',
            vars: { SSID_STR: 'string', VLAN_ID: 'string' },
          },
        },
      },
      schema: resolver(SitetemplateSchema),
    },
  },
  description: 'Example response',
}
export const SiteTemplatesArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              auto_upgrade: {
                day_of_week: 'string',
                enabled: true,
                time_of_day: 'string',
                version: 'string',
              },
              name: 'string',
              vars: { SSID_STR: 'string', VLAN_ID: 'string' },
            },
          ],
        },
      },
      schema: resolver(type(SitetemplateSchema).array()),
    },
  },
  description: 'Example response',
}
export const SitegroupResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            created_time: 0,
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            modified_time: 0,
            name: 'string',
            org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            site_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
          },
        },
      },
      schema: resolver(SitegroupSchema),
    },
  },
  description: 'OK',
}
export const SitegroupsArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              created_time: 0,
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              modified_time: 0,
              name: 'string',
              org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              site_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
            },
          ],
        },
      },
      schema: resolver(
        type(type(SitegroupSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    },
  },
  description: 'OK',
}
export const SitesArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              address: '1601 S. Deanza Blvd., Cupertino, CA, 95014',
              alarmtemplate_id: '684dfc5c-fe77-2290-eb1d-ef3d677fe168',
              apporttemplate_id: 'string',
              aptemplate_id: '16bdf952-ade2-4491-80b0-85ce506c760b',
              country_code: 'US',
              created_time: 0,
              gatewaytemplate_id: '6f9b2e75-9b2f-b5ae-81e3-e14c76f1a90f',
              id: '497f6eca-6276-5007-bfeb-53cbbbba6f08',
              latlng: { lat: 37.295833, lng: -122.032946 },
              modified_time: 0,
              name: 'Mist Office',
              networktemplate_id: '12ae9bd2-e0ab-107b-72e8-a7a005565ec2',
              notes: 'string',
              org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
              rftemplate_id: 'bb8a9017-1e36-5d6c-6f2b-551abe8a76a2',
              secpolicy_id: '3bcd0beb-5d0a-4cbd-92c1-14aea91e98ef',
              sitegroup_ids: ['497f6eca-6276-5008-bfeb-53cbbbba6f08'],
              timezone: 'America/Los_Angeles',
            },
          ],
        },
      },
      schema: resolver(type(SiteSchema).array()),
    },
  },
  description: 'OK',
}
export const SitesSearchResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 0,
            limit: 0,
            next: 'string',
            results: [
              {
                auto_upgrade_enabled: true,
                auto_upgrade_version: 'string',
                country_code: 'string',
                honeypot_enabled: true,
                id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                name: 'string',
                org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                timestamp: 0,
                timezone: 'string',
                vna_enabled: true,
                wifi_enabled: true,
              },
            ],
            start: 0,
            total: 0,
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const SleClassifierSummaryResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            classifier: {
              impact: { num_aps: 2, num_users: 17 },
              interval: 3600,
              name: 'wifi-interference',
              samples: {
                degraded: [
                  0, 0, 210.03334, 3.1333334, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 102.5, 108.03333,
                  0, 0, 201.9, 566.48334, 135.63333, 0,
                ],
                duration: [
                  0, 0, 210.03334, 3.1333334, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 102.5, 108.03333,
                  0, 0, 201.9, 566.48334, 135.63333, 0,
                ],
                total: [
                  1302.3, 1289.0167, 1396.3167, 1423.6666, 1439.2167, 1414.7, 1361.0834, 1371.5834,
                  1372.0667, 1339.1, 1374.3667, 1369.9, 1352.4833, 1382.8, 1426.7167, 1425.6333,
                  1403.9333, 1420.75, 1416.8334, 1437.3334, 1425.1, 1485.3667, 1426.4333, 444.13333,
                ],
              },
              x_label: 'seconds',
              y_label: 'user-minutes',
            },
            end: 1627312871,
            failures: [],
            impact: { num_aps: 2, num_users: 21, total_aps: 3, total_users: 26 },
            metric: 'capacity',
            start: 1627226471,
          },
        },
      },
      schema: resolver(SleClassifierSummarySchema),
    },
  },
  description: 'Example response',
}
export const SleHistogramResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            data: [
              { range: [null, 0], value: 0 },
              { range: [0, 10], value: 0 },
              { range: [10, 20], value: 5105 },
              { range: [20, 30], value: 10616 },
              { range: [30, 40], value: 40051 },
              { range: [40, 50], value: 141201 },
              { range: [50, 60], value: 949823 },
              { range: [60, 70], value: 686308 },
              { range: [70, 80], value: 177670 },
              { range: [80, 90], value: 689 },
              { range: [90, 100], value: 0 },
              { range: [100, null], value: 0 },
            ],
            end: 1627055181,
            metric: 'capacity',
            start: 1626968781,
            x_label: 'available-bandwidth(%)',
            y_label: 'seconds',
          },
        },
      },
      schema: resolver(SleHistogramSchema),
    },
  },
  description: 'Example response',
}
export const SleImpactSummaryResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            ap: [
              {
                ap_mac: '5c5b3550bd2e',
                degraded: 1486,
                duration: 0,
                name: 'ap43-off.lab',
                total: 27406,
              },
              {
                ap_mac: 'd420b083e17a',
                degraded: 3,
                duration: 0,
                name: 'ap33-ent.lab',
                total: 1193,
              },
            ],
            band: [
              { band: '24', degraded: 1410, duration: 0, name: '24', total: 28536 },
              { band: '5', degraded: 78, duration: 0, name: '5', total: 4679 },
            ],
            classifier: '',
            device_os: [
              { degraded: 1329, device_os: '', duration: 0, name: 'unknown', total: 27165 },
              { degraded: 81, device_os: 'Linux', duration: 0, name: 'Linux', total: 1437 },
              {
                degraded: 36,
                device_os: 'Android 11',
                duration: 0,
                name: 'Android 11',
                total: 761,
              },
              { degraded: 39, device_os: '14.6', duration: 0, name: '14.6', total: 2413 },
              { degraded: 2, device_os: 'Catalina', duration: 0, name: 'Catalina', total: 1438 },
            ],
            device_type: [
              { degraded: 1410, device_type: '', duration: 0, name: 'unknown', total: 28603 },
              { degraded: 2, device_type: 'iPhone', duration: 0, name: 'iPhone', total: 1263 },
              { degraded: 36, device_type: 'OnePlus', duration: 0, name: 'OnePlus', total: 761 },
              { degraded: 37, device_type: 'iPad', duration: 0, name: 'iPad', total: 1150 },
              { degraded: 2, device_type: 'Mac', duration: 0, name: 'Mac', total: 1438 },
            ],
            end: 1627312734,
            failure: '',
            metric: 'capacity',
            start: 1627226334,
            wlan: [
              {
                degraded: 37,
                duration: 0,
                name: 'MlN.ADM',
                total: 1150,
                wlan_id: 'ba3f85fc-ba48-4d8f-ad89-152e5c42db18',
              },
              {
                degraded: 1410,
                duration: 0,
                name: 'MlN',
                total: 28603,
                wlan_id: '649a2336-b1e0-47bd-961c-f637dbe50e7b',
              },
              {
                degraded: 41,
                duration: 0,
                name: 'MlN.1X',
                total: 3462,
                wlan_id: 'a937da77-fe3c-4784-86c4-f2134d7b1483',
              },
            ],
          },
        },
      },
      schema: resolver(SleImpactSummarySchema),
    },
  },
  description: 'Example response',
}
export const SleImpactedApplicationsResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            apps: [
              {
                app: 'ZOOM',
                degraded: 371103,
                duration: 0,
                name: 'ZOOM',
                threshold: 173,
                total: 1771274,
              },
            ],
            classifier: '',
            end: 1668760746,
            failure: '',
            limit: '1000',
            metric: 'application-health',
            page: 1,
            start: 1668121200,
            total_count: 1,
          },
        },
      },
      schema: resolver(SleImpactedApplicationsSchema),
    },
  },
  description: 'Example response',
}
export const SleImpactedApsResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            aps: [
              {
                ap_mac: '5c5b35500000',
                degraded: 1486,
                duration: 0,
                name: 'ap43.lab',
                total: 27377,
              },
              { ap_mac: 'd420b0830000', degraded: 3, duration: 0, name: 'ap33.lab', total: 1189 },
            ],
            classifier: '',
            end: 1627313016,
            failure: '',
            limit: 1000,
            metric: 'capacity',
            page: 1,
            start: 1627226616,
            total_count: 2,
          },
        },
      },
      schema: resolver(SleImpactedApsSchema),
    },
  },
  description: 'Example response',
}
export const SleImpactedChassisResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            chassis: [
              {
                chassis: '1',
                degraded: 12.283334,
                duration: 13655.167,
                role: 'master',
                switch_mac: 'd0dd49012345',
                switch_name: 'test-chassis',
                total: 13655.167,
              },
            ],
            classifier: '',
            end: 1668760643,
            failure: '',
            limit: 1000,
            metric: 'switch-health',
            page: 1,
            start: 1668121200,
            total_count: 1,
          },
        },
      },
      schema: resolver(SleImpactedChassisSchema),
    },
  },
  description: 'Example response',
}
export const SleImpactedClientsResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            classifier: '',
            clients: [
              {
                degraded: 40,
                duration: 11014,
                mac: '001122334455',
                name: 'test-device',
                switches: [
                  { interfaces: ['ge-0/0/6'], switch_mac: '2c2131001122', switch_name: 'test-ex' },
                ],
                total: 11014,
              },
            ],
            end: 1668760198,
            failure: '',
            limit: 1000,
            metric: 'switch-throughput',
            page: 1,
            start: 1668726000,
            total_count: 1,
          },
        },
      },
      schema: resolver(SleImpactedClientsSchema),
    },
  },
  description: 'Example response',
}
export const SleImpactedGatewaysResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            classifier: '',
            end: 1668760746,
            failure: '',
            gateways: [
              {
                degraded: 758573.1,
                duration: 2770997,
                gateway_mac: 'fc3342001122',
                gateway_model: 'SRX320',
                gateway_version: '20.4R1.12',
                name: 'test-SRX',
                total: 2770997,
              },
            ],
            limit: 1000,
            metric: 'application-health',
            page: 1,
            start: 1668121200,
            total_count: 1,
          },
        },
      },
      schema: resolver(SleImpactedGatewaysSchema),
    },
  },
  description: 'Example response',
}
export const SleImpactedInterfacesResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            classifier: '',
            end: 1668760198,
            failure: '',
            interfaces: [
              {
                degraded: 11.583333,
                duration: 765.4667,
                interface_name: 'ge-0/0/10',
                switch_mac: '2c2131001122',
                switch_name: 'test-ex',
                total: 765.4667,
              },
              {
                degraded: 191.08333,
                duration: 13775.35,
                interface_name: 'xe-0/1/0',
                switch_mac: '2c2131001122',
                switch_name: 'test-ex',
                total: 13775.35,
              },
            ],
            limit: 1000,
            metric: 'switch-throughput',
            page: 1,
            start: 1668726000,
            total_count: 5,
          },
        },
      },
      schema: resolver(SleImpactedInterfacesSchema),
    },
  },
  description: 'Example response',
}
export const SleImpactedSwitchesResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            classifier: '',
            end: 1668760198,
            failure: '',
            limit: 1000,
            metric: 'switch-throughput',
            page: 1,
            start: 1668726000,
            switches: [
              {
                degraded: 109.88333,
                duration: 5753.75,
                interface: ['ge-0/0/11', 'xe-0/1/0'],
                name: 'test-ex',
                switch_mac: '2c2131001122',
                switch_model: 'EX2300-C-12P',
                switch_version: '20.4R3-S3.4',
                total: 5753.75,
              },
            ],
            total_count: 1,
          },
        },
      },
      schema: resolver(SleImpactedSwitchesSchema),
    },
  },
  description: 'Example response',
}
export const SleImpactedUsersResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            classifier: '',
            end: 1627313103,
            failure: '',
            limit: 1000,
            metric: 'capacity',
            page: 1,
            start: 1627226703,
            total_count: 21,
            users: [
              {
                ap_mac: 'd420b0830000',
                ap_name: 'ap33.lab',
                degraded: 2,
                device_os: '14.6',
                device_type: 'iPhone',
                duration: 1270,
                mac: 'dc080f360000',
                name: 'aPhone-20973',
                ssid: 'lab.1X',
                total: 1270,
                wlan_id: 'a937da77-0000-0000-0000-f2134d7b1483',
              },
              {
                ap_mac: '5c5b35500000',
                ap_name: 'ap43.lab',
                degraded: 36,
                device_os: 'Android 11',
                device_type: 'OnePlus',
                duration: 767,
                mac: '4c4feedc0000',
                name: 'OnePlus-8',
                ssid: 'lab.1X',
                total: 767,
                wlan_id: 'a937da77-0000-0000-0000-f2134d7b1483',
              },
              {
                ap_mac: '5c5b35500000',
                ap_name: 'ap43.lab',
                degraded: 2,
                device_os: 'Catalina',
                device_type: 'Mac',
                duration: 1405,
                mac: 'a483e7390000',
                name: 'tmunzer-mbp',
                ssid: 'lab.1X',
                total: 1405,
                wlan_id: 'a937da77-0000-0000-0000-f2134d7b1483',
              },
              {
                ap_mac: '5c5b35500000',
                ap_name: 'ap43.lab',
                degraded: 81,
                device_os: 'Linux',
                device_type: 'unknown',
                duration: 1403,
                mac: '5caafd0d0000',
                name: 'SonosZP',
                ssid: 'lab',
                total: 1403,
                wlan_id: '649a2336-0000-0000-0000-f637dbe50e7b',
              },
            ],
          },
        },
      },
      schema: resolver(SleImpactedUsersSchema),
    },
  },
  description: 'Example response',
}
export const SleSummaryResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            classifiers: [
              {
                impact: { num_aps: 1, num_users: 4, total_aps: 3, total_users: 26 },
                interval: 3600,
                name: 'client-count',
                samples: {
                  degraded: [
                    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5.8, 0, 0, 0, 4.65, 0, 7.55, 47.55,
                    13.266666,
                  ],
                  duration: [
                    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5.8, 0, 0, 0, 4.65, 0, 7.55, 47.55,
                    13.266666,
                  ],
                  total: [
                    1302.3, 1289.0167, 1396.3167, 1423.6666, 1439.2167, 1414.7, 1361.0834,
                    1371.5834, 1372.0667, 1339.1, 1374.3667, 1369.9, 1352.4833, 1382.8, 1426.7167,
                    1425.6333, 1403.9333, 1420.75, 1416.8334, 1437.3334, 1425.1, 1485.3667,
                    1426.4333, 289.83334,
                  ],
                },
                x_label: 'seconds',
                y_label: 'user-minutes',
              },
              {
                impact: { num_aps: 2, num_users: 17, total_aps: 3, total_users: 26 },
                interval: 3600,
                name: 'wifi-interference',
                samples: {
                  degraded: [
                    0, 0, 210.03334, 3.1333334, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 102.5,
                    108.03333, 0, 0, 201.9, 566.48334, 135.63333, 0,
                  ],
                  duration: [
                    0, 0, 210.03334, 3.1333334, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 102.5,
                    108.03333, 0, 0, 201.9, 566.48334, 135.63333, 0,
                  ],
                  total: [
                    1302.3, 1289.0167, 1396.3167, 1423.6666, 1439.2167, 1414.7, 1361.0834,
                    1371.5834, 1372.0667, 1339.1, 1374.3667, 1369.9, 1352.4833, 1382.8, 1426.7167,
                    1425.6333, 1403.9333, 1420.75, 1416.8334, 1437.3334, 1425.1, 1485.3667,
                    1426.4333, 289.83334,
                  ],
                },
                x_label: 'seconds',
                y_label: 'user-minutes',
              },
              {
                impact: { num_aps: 0, num_users: 0, total_aps: 3, total_users: 26 },
                interval: 3600,
                name: 'client-usage',
                samples: {
                  degraded: [
                    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
                  ],
                  duration: [
                    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
                  ],
                  total: [
                    1302.3, 1289.0167, 1396.3167, 1423.6666, 1439.2167, 1414.7, 1361.0834,
                    1371.5834, 1372.0667, 1339.1, 1374.3667, 1369.9, 1352.4833, 1382.8, 1426.7167,
                    1425.6333, 1403.9333, 1420.75, 1416.8334, 1437.3334, 1425.1, 1485.3667,
                    1426.4333, 289.83334,
                  ],
                },
                x_label: 'seconds',
                y_label: 'user-minutes',
              },
              {
                impact: { num_aps: 1, num_users: 17, total_aps: 3, total_users: 26 },
                interval: 3600,
                name: 'non-wifi-interference',
                samples: {
                  degraded: [
                    0, 0, 0, 0, 16.65, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 31.15, 17.616667, 17.85,
                    0, 0, 0, 0,
                  ],
                  duration: [
                    0, 0, 0, 0, 16.65, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 31.15, 17.616667, 17.85,
                    0, 0, 0, 0,
                  ],
                  total: [
                    1302.3, 1289.0167, 1396.3167, 1423.6666, 1439.2167, 1414.7, 1361.0834,
                    1371.5834, 1372.0667, 1339.1, 1374.3667, 1369.9, 1352.4833, 1382.8, 1426.7167,
                    1425.6333, 1403.9333, 1420.75, 1416.8334, 1437.3334, 1425.1, 1485.3667,
                    1426.4333, 289.83334,
                  ],
                },
                x_label: 'seconds',
                y_label: 'user-minutes',
              },
            ],
            end: 1627312606,
            events: [],
            impact: { num_aps: 2, num_users: 21, total_aps: 3, total_users: 26 },
            sle: {
              interval: 3600,
              name: 'capacity',
              samples: {
                degraded: [
                  0, 0, 210.03334, 3.1333334, 16.65, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5.8, 102.5,
                  139.18333, 17.616667, 22.5, 201.9, 574.0333, 183.18333, 13.266666,
                ],
                total: [
                  1302.3, 1289.0167, 1396.3167, 1423.6666, 1439.2167, 1414.7, 1361.0834, 1371.5834,
                  1372.0667, 1339.1, 1374.3667, 1369.9, 1352.4833, 1382.8, 1426.7167, 1425.6333,
                  1403.9333, 1420.75, 1416.8334, 1437.3334, 1425.1, 1485.3667, 1426.4333, 289.83334,
                ],
                value: [
                  0.6764934, 0.6783766, 0.641645, 0.6934629, 0.68676674, 0.6834809, 0.6961604,
                  0.6979584, 0.7033722, 0.70410794, 0.7025278, 0.70305353, 0.70292175, 0.7009334,
                  0.69344264, 0.68596864, 0.5952168, 0.62183666, 0.68161446, 0.65352744, 0.6183489,
                  0.54178274, 0.6044712, 0.66845906,
                ],
              },
              x_label: 'seconds',
              y_label: '%',
            },
            start: 1627226206,
          },
        },
      },
      schema: resolver(SleSummarySchema),
    },
  },
  description: 'Example response',
}
export const SleThresholdResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            default: -72,
            direction: 'left',
            maximum: -60,
            metric: 'coverage',
            minimum: -90,
            threshold: '-66',
            units: 'dBm',
          },
        },
      },
      schema: resolver(SleThresholdSchema),
    },
  },
  description: 'Example response',
}
export const SsoResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            created_time: 0,
            custom_logout_url: 'string',
            default_role: 'string',
            domain: 'string',
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            idp_cert: 'string',
            idp_sign_algo: 'string',
            idp_sso_url: 'string',
            ignore_unmatched_roles: true,
            issuer: 'string',
            modified_time: 0,
            msp_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            name: 'string',
            nameid_format: 'email',
            org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            type: 'string',
          },
        },
      },
      schema: resolver(SsoSchema),
    },
  },
  description: 'OK',
}
export const SsoLatestFailuresResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: { results: [{ detail: 'string', saml_assertion_xml: 'string', timestamp: 0 }] },
        },
      },
      schema: resolver(
        type({
          results: type(
            type(
              type({ detail: 'string', saml_assertion_xml: 'string', timestamp: 'number' }),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      ),
    },
  },
  description: 'OK',
}
export const SsoSamlMetadataResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            acs_url: 'https://api.mist.com/api/v1/saml/llDfa13f/login',
            entity_id: 'https://api.mist.com/api/v1/saml/llDfa13f/login',
            logout_url: 'https://api.mist.com/api/v1/saml/llDfa13f/logout',
            metadata_xml:
              '<?xml version="1.0" encoding="UTF-8"?><md:EntityDescriptor xmlns:md="urn:oasis:names:tc:SAML:2.0:metadata" entityID="https://api.mist.com/api/v1/saml/llDfa13f/login" validUntil="2027-10-12T21:59:01Z" xmlns:ds="http://www.w3.org/2000/09/xmldsig#"><md:SPSSODescriptor AuthnRequestsSigned="false" WantAssertionsSigned="true" protocolSupportEnumeration="urn:oasis:names:tc:SAML:2.0:protocol"><md:NameIDFormat>urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified</md:NameIDFormat><md:AssertionConsumerService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://api.mist.com/api/v1/saml/llDfa13f/login" index="0" isDefault="true"/></md:SPSSODescriptor></md:EntityDescriptor>',
          },
        },
      },
      schema: resolver(
        type({
          acs_url: 'string',
          entity_id: 'string',
          logout_url: 'string',
          metadata_xml: 'string',
        }),
      ),
    },
  },
  description: 'OK',
}
export const SsoroleResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            created_time: 0,
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            modified_time: 0,
            msp_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            name: 'string',
            org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            privileges: [
              {
                msp_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                msp_name: 'string',
                name: 'string',
                org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                org_name: 'string',
                orggroup_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
                role: 'admin',
                scope: 'org',
                site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                sitegroup_ids: ['6f4bf402-45f9-2a56-6c8b-7f83d3bc98e9'],
              },
            ],
            site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
          },
        },
      },
      schema: resolver(SsoroleSchema),
    },
  },
  description: 'OK',
}
export const SsorolesArrayResponse = {
  content: { 'application/json': { schema: resolver(type(SsoroleSchema).array()) } },
  description: 'Example response',
}
export const SsosArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              created_time: 0,
              custom_logout_url: 'string',
              default_role: 'string',
              domain: 'string',
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              idp_cert: 'string',
              idp_sign_algo: 'string',
              idp_sso_url: 'string',
              ignore_unmatched_roles: true,
              issuer: 'string',
              modified_time: 0,
              msp_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              name: 'string',
              nameid_format: 'email',
              org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              type: 'string',
            },
          ],
        },
      },
      schema: resolver(type(SsoSchema).array()),
    },
  },
  description: 'OK',
}
export const SsrUpgradeResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            channel: 'stable',
            counts: { failed: 0, queued: 1, success: 0, upgrading: 1 },
            device_type: 'gateway',
            id: 'ceef2c8a-e2e6-447a-8b27-cb4f3ec1adae',
            status: 'upgrading',
            strategy: 'serial',
            versions: {},
          },
        },
      },
      schema: resolver(SsrUpgradeResponseSchema),
    },
  },
  description: 'Example response',
}
export const SsrUpgradesArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              channel: 'stable',
              counts: { failed: 0, queued: 1, success: 0, upgrading: 1 },
              device_type: 'gateway',
              id: 'ceef2c8a-e2e6-447a-8b27-cb4f3ec1adae',
              status: 'upgrading',
              strategy: 'serial',
              versions: {},
            },
          ],
        },
      },
      schema: resolver(type(SsrUpgradeResponseSchema).array()),
    },
  },
  description: 'Example response',
}
export const TemplateResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            applies: {
              org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              site_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
              sitegroup_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
            },
            created_time: 0,
            deviceprofile_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
            exceptions: {
              site_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
              sitegroup_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
            },
            filter_by_deviceprofile: true,
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            modified_time: 0,
            name: 'string',
            org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
          },
        },
      },
      schema: resolver(TemplateSchema),
    },
  },
  description: 'OK',
}
export const TemplatesArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              applies: {
                org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
                site_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
                sitegroup_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
              },
              created_time: 0,
              deviceprofile_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
              exceptions: {
                site_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
                sitegroup_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
              },
              filter_by_deviceprofile: true,
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              modified_time: 0,
              name: 'string',
              org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            },
          ],
        },
      },
      schema: resolver(type(TemplateSchema).array()),
    },
  },
  description: 'OK',
}
export const TicketResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            comments: [
              {
                attachments: [{ content_type: 'string', content_url: 'string', size: 0 }],
                author: 'string',
                comment: 'string',
                created_at: 0,
              },
            ],
            created_at: 0,
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            requester: 'string',
            status: 'open',
            subject: 'string',
            type: 'string',
            updated_at: 0,
          },
        },
      },
      schema: resolver(TicketSchema),
    },
  },
  description: 'OK',
}
export const TicketsArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              comments: [
                {
                  attachments: [{ content_type: 'string', content_url: 'string', size: 0 }],
                  author: 'string',
                  comment: 'string',
                  created_at: 0,
                },
              ],
              created_at: 0,
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              requester: 'string',
              status: 'open',
              subject: 'string',
              type: 'string',
              updated_at: 0,
            },
          ],
        },
      },
      schema: resolver(type(TicketSchema).array()),
    },
  },
  description: 'OK',
}
export const TunnelsSearchResponse = {
  content: {
    'application/json': {
      examples: {
        '`type`==`wan`': {
          value: {
            end: 1531862583,
            limit: 10,
            results: [
              {
                auth_algo: 'hmac-md5-96',
                encrypt_algo: 'aes-256-cbc',
                ike_version: '2',
                ip: '192.168.233.0',
                last_event: 'down reason',
                mac: '020001ae9dd5',
                node: 'node0',
                org_id: '78c11da8-f984-4425-bedb-a7ddd7d0f6da',
                peer_host: 'sunnyvale1-vpn.zscalerbeta.net',
                peer_ip: '10.224.8.16',
                protocol: 'ipsec',
                rx_bytes: 150,
                rx_pkts: 75,
                site_id: 'e83e7928-eda1-4e93-82db-df3dd42ab726',
                tunnel_name: 'Device-ipsec-1',
                tx_bytes: 100,
                tx_pkts: 50,
                up: true,
                uptime: 10,
              },
            ],
            start: 1531776183,
            total: 1,
          },
        },
        '`type`==`wxtunnel`': {
          value: {
            end: 1531862583,
            limit: 10,
            results: [
              {
                ap: '5c5b35000010',
                last_seen: 1547437078,
                mxcluster_id: '572586b7-f97b-a22b-526c-8b97a3f609c4',
                mxedge_id: '387804a7-3474-85ce-15a2-f9a9684c9c90',
                mxtunnel_id: '7dae216d-7c98-a51b-e068-dd7d477b7216',
                org_id: '2818e386-8dec-2562-9ede-5b8a0fbbdc71',
                peer_mxedge_id: '09320a5c-bc23-441e-80a0-b96c632d45f5',
                remote_ip: '172.16.1.2',
                remote_port: 13535,
                rx_control_pkts: 7571,
                sessions: [
                  { local_sid: 31, remote_id: 'mxtunnel', remote_sid: 13, state: 'established' },
                ],
                site_id: '4ac1dcf4-9d8b-7211-65c4-057819f0862b',
                state: 'established_with_sessions',
                tx_control_pkts: 14862,
                uptime: 135,
              },
            ],
            start: 1531776183,
            total: 1,
          },
        },
      },
      schema: resolver(
        type({
          end: 'number.integer',
          limit: 'number.integer',
          'next?': 'string',
          results: type(type(StatsMxtunnelSchema).or(StatsWantunnelSchema)).array(),
          start: 'number.integer',
          total: 'number.integer',
        }),
      ),
    },
  },
  description: 'OK',
}
export const UpgradeStatusResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': { value: { status: 'inprogress', status_id: 5, timestamp: 1428949501 } },
      },
      schema: resolver(
        type({
          status: "'starting' | 'inprogress' | 'success' | 'error' | 'scheduled'",
          status_id: type('number.integer').describe('the internal status id'),
          timestamp: type('number').describe('timestamp'),
        }),
      ),
    },
  },
  description: 'OK',
}
export const VBeaconResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            created_time: 0,
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            major: 0,
            map_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            message: 'string',
            minor: 0,
            modified_time: 0,
            name: 'string',
            org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            power: 4,
            power_mode: 'default',
            site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            url: 'string',
            uuid: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            wayfinding_nodename: 'string',
            x: 0,
            y: 0,
          },
        },
      },
      schema: resolver(VbeaconSchema),
    },
  },
  description: 'OK',
}
export const VBeaconsArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              created_time: 0,
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              major: 0,
              map_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              message: 'string',
              minor: 0,
              modified_time: 0,
              name: 'string',
              org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              power: 4,
              power_mode: 'default',
              site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              url: 'string',
              uuid: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              wayfinding_nodename: 'string',
              x: 0,
              y: 0,
            },
          ],
        },
      },
      schema: resolver(type(VbeaconSchema).array()),
    },
  },
  description: 'OK',
}
export const VcResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            id: {
              members: [{ mac: 'string', member: 0, vc_ports: ['string'], vc_role: 'master' }],
              op: 'add',
            },
          },
        },
      },
      schema: resolver(type({ 'id?': DeviceSwitchVcSchema })),
    },
  },
  description: 'Example response',
}
export const VpnResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            created_time: 0,
            id: '497f6eca-6276-5009-bfeb-53cbbbba6f08',
            modified_time: 0,
            name: 'string',
            org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
            paths: {
              property1: { bfd_profile: 'broadband', ip: 'string' },
              property2: { bfd_profile: 'broadband', ip: 'string' },
            },
          },
        },
      },
      schema: resolver(VpnSchema),
    },
  },
  description: 'Example response',
}
export const VpnsArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              name: 'string',
              paths: {
                property1: { bfd_profile: 'broadband', ip: 'string' },
                property2: { bfd_profile: 'lte', ip: 'string' },
              },
            },
          ],
        },
      },
      schema: resolver(type(VpnSchema).array()),
    },
  },
  description: 'Example response',
}
export const WebhookResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            created_time: 0,
            enabled: true,
            headers: {},
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            modified_time: 0,
            name: 'string',
            org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            secret: 'string',
            site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            splunk_token: 'string',
            topics: ['location'],
            type: 'http-post',
            url: 'string',
            verify_cert: true,
          },
        },
      },
      schema: resolver(WebhookSchema),
    },
  },
  description: 'OK',
}
export const WebhooksArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              created_time: 0,
              enabled: true,
              headers: {},
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              modified_time: 0,
              name: 'string',
              org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              secret: 'string',
              site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              splunk_token: 'string',
              topics: ['location'],
              type: 'http-post',
              url: 'string',
              verify_cert: true,
            },
          ],
        },
      },
      schema: resolver(type(WebhookSchema).array()),
    },
  },
  description: 'OK',
}
export const WiredClientsSearchResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 1648529800.8221116,
            limit: 1000,
            results: [
              {
                device_mac: ['001122334455'],
                device_mac_port: [
                  {
                    device_mac: '001122334455',
                    ip: '',
                    port_id: 'et-0/0/1',
                    port_parent: '',
                    start: '2020-12-10T00:07:36.262+0000',
                    vlan: 1,
                    when: '2022-03-29T04:56:05.172+0000',
                  },
                ],
                ip: ['11.216.202.61'],
                mac: '112233445566',
                org_id: 'c168ddee-c14c-11e5-8e81-1258369c38a9',
                port_id: ['et-0/0/1'],
                site_id: 'c168ddee-c14c-11e5-8e81-1258369c38a9',
                timestamp: 1571174567.807,
                vlan: [0, 1001],
              },
            ],
            start: 1648443400.8221116,
            total: 1,
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const WirelessClientSessionsSearchResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            end: 1513177200,
            limit: 10,
            results: [
              {
                ap: '5c5b350e0262',
                band: '5',
                client_manufacture: 'Apple',
                connect: 1565208388,
                disconnect: 1565208448,
                duration: 60.09423865,
                mac: 'b019c66c8348',
                org_id: '3139f2c2-fac6-11e5-8156-0242ac110006',
                site_id: '70e0f468-fc13-11e5-85ad-0242ac110008',
                ssid: 'Dummy WLAN 2',
                tags: ['disassociate'],
                timestamp: 1565208448.662,
                wlan_id: '99bb4c74-f954-4f36-b844-6b030faffabc',
              },
            ],
            start: 1511967600,
            total: 100,
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const WlanResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            acct_interim_interval: 0,
            acct_servers: [{ host: 'string', port: 1813, secret: 'string' }],
            airwatch: {
              api_key: 'string',
              console_url: 'string',
              enabled: true,
              password: 'string',
              username: 'string',
            },
            allow_ipv6_ndp: true,
            allow_mdns: false,
            ap_ids: ['097f6eca-6276-4993-bfeb-53cbbbba6f08'],
            app_limit: { apps: {}, enabled: true, wxtag_ids: {} },
            app_qos: {
              apps: {
                'skype-business-video': { dscp: 0, dst_subnet: 'string', src_subnet: 'string' },
                'skype-business-voice': { dscp: 0 },
              },
              enabled: true,
              others: [
                {
                  dscp: 0,
                  dst_subnet: 'string',
                  port_ranges: 'string',
                  protocol: 'string',
                  src_subnet: 'string',
                },
              ],
            },
            apply_to: 'site',
            arp_filter: false,
            auth: {
              eap_reauth: false,
              enable_mac_auth: false,
              key_idx: 1,
              keys: ['string'],
              multi_psk_only: false,
              owe: 'string',
              pairwise: ['wpa2-ccmp'],
              private_wlan: true,
              psk: 'stringst',
              type: 'open',
              wep_as_secondary_auth: true,
            },
            auth_server_selection: 'ordered',
            auth_servers: [{ host: 'string', port: 1812, secret: 'string' }],
            auth_servers_nas_id: 'string',
            auth_servers_nas_ip: 'string',
            auth_servers_retries: 3,
            auth_servers_timeout: 5,
            band: 'string',
            band_steer: false,
            band_steer_force_band5: false,
            block_blacklist_clients: true,
            bonjour: {
              additional_vlan_ids: [0],
              enabled: false,
              services: {
                property1: { disable_local: false, radius_groups: ['string'], scope: 'string' },
                property2: { disable_local: false, radius_groups: ['string'], scope: 'string' },
              },
            },
            cisco_cwa: {
              allowed_hostnames: ['string'],
              allowed_subnets: ['string'],
              enabled: true,
            },
            client_limit_down: 0,
            client_limit_down_enabled: false,
            client_limit_up: 0,
            client_limit_up_enabled: false,
            coa_servers: [
              {
                disable_event_timestamp_check: true,
                enabled: true,
                ip: '192.168.0.1',
                port: 'string',
                secret: 'string',
              },
            ],
            created_time: 0,
            disable_11ax: false,
            disable_ht_vht_rates: false,
            disable_uapsd: false,
            disable_wmm: false,
            dns_server_rewrite: { enabled: true, radius_groups: {} },
            dtim: 2,
            dynamic_psk: {
              default_psk: 'stringst',
              default_vlan_id: 0,
              enabled: true,
              source: 'radius',
              vlan_ids: [1],
            },
            dynamic_vlan: {
              default_vlan_id: 999,
              enabled: false,
              local_vlan_ids: [1],
              type: 'standard',
              vlans: { property1: 'string', property2: 'string' },
            },
            enable_wireless_bridging: true,
            enabled: true,
            for_site: true,
            hide_ssid: false,
            hostname_ie: false,
            hotspot20: { enabled: true, operators: ['string'], venue_name: 'string' },
            id: '197f6eca-6276-4993-bfeb-53cbbbba6f08',
            interface: 'all',
            isolation: false,
            legacy_overds: true,
            limit_bcast: false,
            limit_probe_response: true,
            max_idletime: 1800,
            modified_time: 0,
            msp_id: 'c0cf23fc-d82f-4219-988c-82fb61d8c875',
            mxtunnel: {},
            mxtunnel_id: '6741baab-cbd6-45bd-9e5b-93e8eede3c80',
            mxtunnel_name: 'default',
            no_static_dns: false,
            no_static_ip: false,
            org_id: 'a40f5d1f-d889-42e9-94ea-b9b33585fc6b',
            portal: {
              amazon_client_id: 'string',
              amazon_client_secret: 'string',
              amazon_email_domains: ['string'],
              amazon_enabled: true,
              auth: 'none',
              azure_client_id: 'string',
              azure_client_secret: 'string',
              azure_enabled: true,
              azure_tenant_id: 'string',
              broadnet_password: 'string',
              broadnet_sid: 'string',
              broadnet_user_id: 'string',
              bypass_when_cloud_down: false,
              clickatell_api_key: 'string',
              email_enabled: true,
              enabled: false,
              expire: 1440,
              external_portal_url: 'string',
              facebook_client_id: 'string',
              facebook_client_secret: 'string',
              facebook_email_domains: ['string'],
              facebook_enabled: true,
              forward: false,
              forward_url: 'string',
              google_client_id: 'string',
              google_client_secret: 'string',
              google_email_domains: ['string'],
              google_enabled: true,
              gupshup_password: 'string',
              gupshup_userid: 'string',
              microsoft_client_id: 'string',
              microsoft_client_secret: 'string',
              microsoft_email_domains: ['string'],
              microsoft_enabled: true,
              passphrase_enabled: true,
              password: 'string',
              portal_allowed_hostnames: 'string',
              portal_allowed_subnets: 'string',
              portal_api_secret: 'string',
              portal_denied_hostnames: 'string',
              portal_image: 'string',
              portal_sso_url: 'string',
              predefined_sponsors_enabled: true,
              privacy: true,
              puzzel_password: 'string',
              puzzel_service_id: 'string',
              puzzel_username: 'string',
              smsMessageFormat: 'string',
              sms_enabled: true,
              sms_provider: 'manual',
              sponsor_email_domains: ['string'],
              sponsor_enabled: true,
              sponsor_link_validity_duration: 'string',
              sponsor_notify_all: false,
              sponsors: { property1: 'string', property2: 'string' },
              sso_default_role: 'string',
              sso_forced_role: 'string',
              sso_idp_cert: 'string',
              sso_idp_sign_algo: 'string',
              sso_idp_sso_url: 'string',
              sso_issuer: 'string',
              sso_nameid_format: 'email',
              thumbnail: 'string',
              twilio_auth_token: 'string',
              twilio_phone_number: 'string',
              twilio_sid: 'string',
            },
            portal_allowed_hostnames: ['string'],
            portal_allowed_subnets: ['string'],
            portal_api_secret: 'string',
            portal_denied_hostnames: ['string'],
            portal_image: 'http://example.com',
            portal_sso_url: 'string',
            portal_template_url: 'string',
            qos: { class: 'best_effort', overwrite: false },
            radsec: {
              enabled: true,
              idle_timeout: 0,
              server_name: 'string',
              servers: [{ host: 'string', port: 0 }],
              use_mxedge: true,
            },
            rateset: {
              '5': {
                ht: 'string',
                legacy: ['string'],
                min_rssi: 0,
                template: 'string',
                vht: 'string',
              },
              '24': {
                ht: 'string',
                legacy: ['string'],
                min_rssi: 0,
                template: 'string',
                vht: 'string',
              },
            },
            roam_mode: 'none',
            schedule: { enabled: false, hours: {} },
            site_id: '72771e6a-6f5e-4de4-a5b9-1266c4197811',
            sle_excluded: false,
            ssid: 'string',
            template_id: 'c6d67e98-83ea-49f0-8812-e4abae2b68bc',
            thumbnail: 'http://example.com',
            use_eapol_v1: false,
            vlan_enabled: false,
            vlan_id: 1,
            vlan_ids: [1],
            vlan_pooling: false,
            wlan_limit_down: 0,
            wlan_limit_down_enabled: false,
            wlan_limit_up: 0,
            wlan_limit_up_enabled: false,
            wxtag_ids: ['297f6eca-6276-4993-bfeb-53cbbbba6f08'],
            wxtunnel_id: 'string',
            wxtunnel_remote_id: 'string',
          },
        },
      },
      schema: resolver(WlanSchema),
    },
  },
  description: 'OK',
}
export const WlansArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              acct_interim_interval: 0,
              acct_servers: [{ host: 'string', port: 0, secret: 'string' }],
              airwatch: {
                api_key: 'string',
                console_url: 'string',
                enabled: true,
                password: 'string',
                username: 'string',
              },
              allow_ipv6_ndp: true,
              allow_mdns: true,
              ap_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
              app_limit: { apps: {}, enabled: true, wxtag_ids: {} },
              app_qos: {
                apps: {
                  'skype-business-video': { dscp: 0, dst_subnet: 'string', src_subnet: 'string' },
                  'skype-business-voice': { dscp: 0 },
                },
                enabled: true,
                others: [
                  {
                    dscp: 0,
                    dst_subnet: 'string',
                    port_ranges: 'string',
                    protocol: 'string',
                    src_subnet: 'string',
                  },
                ],
              },
              apply_to: 'site',
              arp_filter: true,
              auth: {
                eap_reauth: true,
                enable_mac_auth: true,
                key_idx: 1,
                keys: ['string'],
                multi_psk_only: true,
                owe: 'string',
                pairwise: ['string'],
                private_wlan: true,
                psk: 'string123',
                type: 'open',
                wep_as_secondary_auth: true,
              },
              auth_server_selection: 'ordered',
              auth_servers: [{ host: 'string', port: 0, secret: 'string' }],
              auth_servers_nas_id: 'string',
              auth_servers_nas_ip: 'string',
              auth_servers_retries: 0,
              auth_servers_timeout: 0,
              band: 'string',
              band_steer: true,
              band_steer_force_band5: true,
              block_blacklist_clients: true,
              bonjour: {
                additional_vlan_ids: [0],
                enabled: true,
                services: {
                  property1: { disable_local: true, radius_groups: ['string'], scope: 'string' },
                  property2: { disable_local: true, radius_groups: ['string'], scope: 'string' },
                },
              },
              cisco_cwa: {
                allowed_hostnames: ['string'],
                allowed_subnets: ['string'],
                enabled: true,
              },
              client_limit_down: 0,
              client_limit_down_enabled: true,
              client_limit_up: 0,
              client_limit_up_enabled: true,
              coa_servers: [
                {
                  disable_event_timestamp_check: true,
                  enabled: true,
                  ip: '192.168.1.1',
                  port: '3799',
                  secret: 'string',
                },
              ],
              created_time: 0,
              disable_11ax: true,
              disable_uapsd: true,
              disable_wmm: true,
              dns_server_rewrite: { enabled: true, radius_groups: {} },
              dtim: 0,
              dynamic_psk: { default_vlan_id: 1, enabled: true, source: 'radius', vlan_ids: [1] },
              dynamic_vlan: {
                default_vlan_id: 1,
                enabled: true,
                local_vlan_ids: [1],
                type: 'standard',
                vlans: {},
              },
              enable_wireless_bridging: true,
              enabled: true,
              hide_ssid: true,
              hostname_ie: true,
              hotspot20: { enabled: true, operators: ['string'], venue_name: 'string' },
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              interface: 'all',
              isolation: true,
              legacy_overds: true,
              limit_bcast: true,
              limit_probe_response: true,
              max_idletime: 60,
              modified_time: 0,
              msp_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              mxtunnel_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              no_static_dns: true,
              no_static_ip: true,
              org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              portal: {
                amazon_client_id: 'string',
                amazon_client_secret: 'string',
                amazon_email_domains: ['string'],
                amazon_enabled: true,
                auth: 'none',
                azure_client_id: 'string',
                azure_client_secret: 'string',
                azure_enabled: true,
                azure_tenant_id: 'string',
                bypass_when_cloud_down: true,
                email_enabled: true,
                enabled: true,
                expire: 0,
                external_portal_url: 'string',
                facebook_client_id: 'string',
                facebook_client_secret: 'string',
                facebook_email_domains: ['string'],
                facebook_enabled: true,
                forward: true,
                forward_url: 'string',
                google_email_domains: ['string'],
                google_enabled: true,
                microsoft_client_id: 'string',
                microsoft_client_secret: 'string',
                microsoft_email_domains: ['string'],
                microsoft_enabled: true,
                passphrase_enabled: true,
                password: 'string',
                portal_allowed_hostnames: 'string',
                portal_allowed_subnets: 'string',
                portal_api_secret: 'string',
                portal_denied_hostnames: 'string',
                portal_image: 'string',
                portal_sso_url: 'string',
                privacy: true,
                sms_enabled: true,
                sms_provider: 'manual',
                sponsor_email_domains: ['string'],
                sponsor_enabled: true,
                sponsor_link_validity_duration: '60',
                sponsors: { property1: 'string', property2: 'string' },
                sso_default_role: 'string',
                sso_idp_cert: 'string',
                sso_idp_sign_algo: 'string',
                sso_idp_sso_url: 'string',
                sso_issuer: 'string',
                thumbnail: 'string',
                twilio_auth_token: 'string',
                twilio_phone_number: 'string',
                twilio_sid: 'string',
              },
              portal_allowed_hostnames: ['string'],
              portal_allowed_subnets: ['string'],
              portal_api_secret: 'string',
              portal_denied_hostnames: ['string'],
              portal_image: 'http://example.com',
              portal_sso_url: 'string',
              portal_template_url: 'string',
              qos: { class: 'best_effort', overwrite: true },
              radsec: {
                enabled: true,
                server_name: 'string',
                servers: [{ host: 'string', port: 0 }],
                use_mxedge: true,
              },
              rateset: {
                '5': {
                  ht: 'string',
                  legacy: ['string'],
                  min_rssi: 0,
                  template: 'string',
                  vht: 'string',
                },
                '24': {
                  ht: 'string',
                  legacy: ['string'],
                  min_rssi: 0,
                  template: 'string',
                  vht: 'string',
                },
              },
              roam_mode: '11r',
              schedule: { enabled: true, hours: {} },
              site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              sle_excluded: true,
              ssid: 'string',
              thumbnail: 'http://example.com',
              use_eapol_v1: true,
              vlan_enabled: true,
              vlan_id: 1,
              vlan_ids: [1],
              vlan_pooling: true,
              wlan_limit_down: 0,
              wlan_limit_down_enabled: true,
              wlan_limit_up: 0,
              wlan_limit_up_enabled: true,
              wxtag_ids: ['b069b358-4c97-5319-1f8c-7c5ca64d6ab1'],
              wxtunnel_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              wxtunnel_remote_id: 'string',
            },
          ],
        },
      },
      schema: resolver(type(WlanSchema).array()),
    },
  },
  description: 'OK',
}
export const WxruleResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            action: 'allow',
            blocked_apps: ['string'],
            created_time: 0,
            dst_allow_wxtags: ['string'],
            dst_deny_wxtags: ['string'],
            enabled: true,
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            modified_time: 0,
            name: 'string',
            order: 0,
            org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            src_wxtags: ['string'],
          },
        },
      },
      schema: resolver(WxlanRuleSchema),
    },
  },
  description: 'OK',
}
export const WxruleArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              action: 'allow',
              blocked_apps: ['string'],
              created_time: 0,
              dst_allow_wxtags: ['string'],
              dst_deny_wxtags: ['string'],
              enabled: true,
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              modified_time: 0,
              name: 'string',
              order: 0,
              org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              src_wxtags: ['string'],
            },
          ],
        },
      },
      schema: resolver(type(WxlanRuleSchema).array()),
    },
  },
  description: 'OK',
}
export const WxtagResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            created_time: 0,
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            last_ips: ['string'],
            mac: 'string',
            match: 'wlan_id',
            modified_time: 0,
            name: 'string',
            op: 'in',
            org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            resource_mac: 'string',
            services: ['string'],
            site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            specs: [{ port_range: 'string', protocol: 'tcp', subnet: ['string'] }],
            subnet: 'string',
            type: 'match',
            values: ['string'],
          },
        },
      },
      schema: resolver(WxlanTagSchema),
    },
  },
  description: 'OK',
}
export const WxtagAppsResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': { value: [{ group: 'Emails', key: 'gmail', name: 'Gmail - web/app' }] },
      },
      schema: resolver(
        type(type(type({ group: 'string', key: 'string', name: 'string' })).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    },
  },
  description: 'OK',
}
export const WxtagArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              created_time: 0,
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              last_ips: ['string'],
              mac: 'string',
              match: 'wlan_id',
              modified_time: 0,
              name: 'string',
              op: 'in',
              org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              resource_mac: 'string',
              services: ['string'],
              site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              specs: [{ port_range: 'string', protocol: 'tcp', subnet: ['string'] }],
              subnet: 'string',
              type: 'match',
              values: ['string'],
            },
          ],
        },
      },
      schema: resolver(type(WxlanTagSchema).array()),
    },
  },
  description: 'OK',
}
export const WxtagClientsResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: [{ mac: '5684dae9ac8b', since: 1428939600 }] } },
      schema: resolver(
        type(type(type({ mac: 'string', since: 'number' })).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    },
  },
  description: 'OK',
}
export const WxtunnelResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            created_time: 0,
            dmvpn: { enabled: true, holding_time: 0, host_routes: ['string'] },
            for_mgmt: true,
            hello_interval: 1,
            hello_retries: 3,
            hostname: 'string',
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            ipsec: { enabled: true, psk: 'string123' },
            is_static: true,
            modified_time: 0,
            mtu: 0,
            name: 'string',
            org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            peers: ['string'],
            router_id: 'string',
            secret: 'string',
            sessions: [
              {
                ap_as_session_id: 'string',
                comment: 'string',
                enable_cookie: true,
                ethertype: 'ethernet',
                local_session_id: 1,
                'pseudo_802.1ad_enabled': true,
                remote_id: 'string',
                remote_session_id: 1,
                use_ap_as_session_ids: true,
              },
            ],
            site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            udp_port: 0,
            use_udp: true,
          },
        },
      },
      schema: resolver(WxlanTunnelSchema),
    },
  },
  description: 'OK',
}
export const WxtunnelArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              created_time: 0,
              dmvpn: { enabled: true, holding_time: 0, host_routes: ['string'] },
              for_mgmt: true,
              hello_interval: 1,
              hello_retries: 3,
              hostname: 'string',
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              ipsec: { enabled: true, psk: 'string123' },
              is_static: true,
              modified_time: 0,
              mtu: 1500,
              name: 'string',
              org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              peers: ['string'],
              router_id: 'string',
              secret: 'string',
              sessions: [
                {
                  ap_as_session_id: 'string',
                  comment: 'string',
                  enable_cookie: true,
                  ethertype: 'ethernet',
                  local_session_id: 1,
                  'pseudo_802.1ad_enabled': true,
                  remote_id: 'string',
                  remote_session_id: 1,
                  use_ap_as_session_ids: true,
                },
              ],
              site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              udp_port: 0,
              use_udp: true,
            },
          ],
        },
      },
      schema: resolver(type(type(WxlanTunnelSchema).array()).and(type('unknown[] >= 0'))),
    },
  },
  description: 'OK',
}
export const ZoneResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            created_time: 0,
            id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            map_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            modified_time: 0,
            name: 'string',
            org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
            vertices: [{ x: 0, y: 0 }],
          },
        },
      },
      schema: resolver(ZoneSchema),
    },
  },
  description: 'OK',
}
export const ZonesArrayResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: [
            {
              created_time: 0,
              id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              map_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              modified_time: 0,
              name: 'string',
              org_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              site_id: 'b069b358-4c97-5319-1f8c-7c5ca64d6ab1',
              vertices: [{ x: 0, y: 0 }],
            },
          ],
        },
      },
      schema: resolver(type(ZoneSchema).array()),
    },
  },
  description: 'OK',
}
export const AssignSuccessResponse = {
  content: {
    'application/json': {
      examples: { 'example-1': { value: { success: ['5c5b350e0001'] } } },
      schema: resolver(type({ success: 'string[]' })),
    },
  },
  description: 'OK - list only devices that has deviceprofile_id changed',
}
export const ClaimLicenseResponse = {
  content: {
    'application/json': {
      examples: {
        'license(s) successfully claimed and applied': {
          value: {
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
            license_added: [
              { end: 1520380800, quantity: 180, start: 1504828800, type: 'SUB-MAN' },
              { end: 1520380800, quantity: 120, start: 1504828800, type: 'SUB-LOC' },
            ],
            license_duplicated: [
              { end: 1520380800, quantity: 180, start: 1504828800, type: 'SUB-MAN' },
            ],
            license_error: [{ order: '00000464', reason: '' }],
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const ClaimMxedgeResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            id: '95ddd29a-6a3c-929e-a431-51a5b09f36a6',
            magic: 'ExNpT5gi-ADR8WTFd4EiQPY3cP5WdSoD',
          },
        },
      },
      schema: resolver(type({ id: 'string.uuid', magic: 'string' }).describe('')),
    },
  },
  description: 'OK',
}
export const CountResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            distinct: 'string',
            end: 0,
            limit: 0,
            percentage: 0,
            results: [{ count: 0, property: 'string' }],
            start: 0,
            total: 0,
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
export const GetLicenceUsageResponse = {
  content: {
    'application/json': {
      examples: {
        'example-1': {
          value: {
            org_entitled: { 'SUB-LOC': 30, 'SUB-MAN': 60 },
            svna_enabled: false,
            trial_enabled: false,
            usages: { 'SUB-LOC': 30, 'SUB-MAN': 60 },
            vna_enabled: false,
            wvna_enabled: false,
          },
        },
      },
      schema: resolver(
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
      ),
    },
  },
  description: 'OK',
}
